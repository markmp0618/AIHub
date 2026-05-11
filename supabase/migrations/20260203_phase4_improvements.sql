-- Phase 4 개선 사항 마이그레이션
-- R-02: target_id 검증 로직 추가
-- R-03: 동시성 제어 추가
-- R-04: is_locked 게시글에 댓글 차단 RLS 정책
-- R-05: 주간/월간 포인트 리셋 함수
-- R-06: 일일 한도 조정
-- R-07: Lv9→10 갭 증가
-- R-08: 소비 활동 업적 추가

-- ============================================
-- R-02 & R-03: 포인트 적립 함수 개선
-- target_id 검증 + 동시성 제어 (SELECT FOR UPDATE)
-- ============================================

CREATE OR REPLACE FUNCTION public.add_points_to_user(
    p_user_id UUID,
    p_action_type VARCHAR(50),
    p_points INTEGER,
    p_description TEXT DEFAULT NULL,
    p_target_type VARCHAR(50) DEFAULT NULL,
    p_target_id INTEGER DEFAULT NULL
)
RETURNS BOOLEAN AS $$
DECLARE
    v_daily_limit INTEGER;
    v_today_points INTEGER;
    v_current_level INTEGER;
    v_next_level INTEGER;
    v_next_level_exp INTEGER;
    v_target_exists BOOLEAN;
    v_target_author_id UUID;
BEGIN
    -- R-02: target_id 실존 여부 검증
    IF p_target_id IS NOT NULL AND p_target_type IS NOT NULL THEN
        CASE p_target_type
            WHEN 'post' THEN
                SELECT EXISTS(SELECT 1 FROM public.posts WHERE id = p_target_id) INTO v_target_exists;
                IF NOT v_target_exists THEN
                    RAISE NOTICE 'Target post does not exist: %', p_target_id;
                    RETURN FALSE;
                END IF;
            WHEN 'comment' THEN
                SELECT EXISTS(SELECT 1 FROM public.comments WHERE id = p_target_id) INTO v_target_exists;
                IF NOT v_target_exists THEN
                    RAISE NOTICE 'Target comment does not exist: %', p_target_id;
                    RETURN FALSE;
                END IF;
            ELSE
                -- 다른 타입은 검증 생략
                NULL;
        END CASE;
    END IF;

    -- R-03: 동시성 제어를 위한 행 잠금
    PERFORM 1 FROM public.profiles WHERE id = p_user_id FOR UPDATE;

    -- 포인트 규칙 확인
    SELECT daily_limit INTO v_daily_limit
    FROM public.point_rules
    WHERE action_type = p_action_type AND is_active = TRUE;

    -- 일일 제한 확인
    IF v_daily_limit > 0 THEN
        SELECT COALESCE(SUM(points), 0) INTO v_today_points
        FROM public.point_history
        WHERE user_id = p_user_id
        AND action_type = p_action_type
        AND created_at >= CURRENT_DATE;

        IF v_today_points >= v_daily_limit THEN
            RETURN FALSE; -- 일일 제한 초과
        END IF;
    END IF;

    -- 포인트 이력 기록
    INSERT INTO public.point_history (user_id, action_type, points, description, target_type, target_id)
    VALUES (p_user_id, p_action_type, p_points, p_description, p_target_type, p_target_id);

    -- 사용자 프로필 업데이트
    UPDATE public.profiles
    SET
        experience_points = experience_points + p_points,
        total_points = total_points + p_points,
        points_this_week = points_this_week + p_points,
        points_this_month = points_this_month + p_points,
        last_activity_date = CURRENT_DATE
    WHERE id = p_user_id;

    -- 레벨 업 확인
    SELECT level INTO v_current_level FROM public.profiles WHERE id = p_user_id;

    SELECT level, min_experience INTO v_next_level, v_next_level_exp
    FROM public.level_config
    WHERE min_experience <= (SELECT experience_points FROM public.profiles WHERE id = p_user_id)
    ORDER BY min_experience DESC
    LIMIT 1;

    IF v_next_level IS NOT NULL AND v_next_level > v_current_level THEN
        UPDATE public.profiles SET level = v_next_level WHERE id = p_user_id;

        -- 레벨업 보너스 포인트
        INSERT INTO public.point_history (user_id, action_type, points, description)
        VALUES (p_user_id, 'level_up', 10, '레벨업 보너스!');

        UPDATE public.profiles
        SET
            experience_points = experience_points + 10,
            total_points = total_points + 10,
            points_this_week = points_this_week + 10,
            points_this_month = points_this_month + 10
        WHERE id = p_user_id;
    END IF;

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- R-04: is_locked 게시글에 댓글 INSERT 차단 RLS 정책
-- ============================================

-- 기존 댓글 INSERT 정책 삭제 후 재생성 (잠금 확인 포함)
DROP POLICY IF EXISTS "Users can create comments" ON public.comments;
DROP POLICY IF EXISTS "Authenticated users can create comments" ON public.comments;

-- 잠금되지 않은 게시글에만 댓글 작성 가능
CREATE POLICY "Users can create comments on unlocked posts" ON public.comments
    FOR INSERT
    WITH CHECK (
        auth.uid() IS NOT NULL
        AND NOT EXISTS (
            SELECT 1 FROM public.posts
            WHERE id = post_id AND is_locked = TRUE
        )
    );

-- ============================================
-- R-05: 주간/월간 포인트 리셋 함수
-- pg_cron으로 스케줄링 필요 (Supabase Dashboard에서 설정)
-- ============================================

-- 주간 포인트 리셋 함수
CREATE OR REPLACE FUNCTION public.reset_weekly_points()
RETURNS void AS $$
BEGIN
    UPDATE public.profiles SET points_this_week = 0;
    RAISE NOTICE 'Weekly points reset completed at %', NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 월간 포인트 리셋 함수
CREATE OR REPLACE FUNCTION public.reset_monthly_points()
RETURNS void AS $$
BEGIN
    UPDATE public.profiles SET points_this_month = 0;
    RAISE NOTICE 'Monthly points reset completed at %', NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 크론 작업 (Supabase에서 pg_cron 확장이 활성화된 경우)
-- 매주 월요일 00:00 (KST 기준 UTC+9, 일요일 15:00 UTC)
-- SELECT cron.schedule('reset-weekly-points', '0 15 * * 0', 'SELECT public.reset_weekly_points()');

-- 매월 1일 00:00 (KST 기준 UTC+9, 전월 말일 15:00 UTC)
-- SELECT cron.schedule('reset-monthly-points', '0 15 1 * *', 'SELECT public.reset_monthly_points()');

-- ============================================
-- R-06: 일일 한도 조정 (게시글 10/일, 댓글 30/일)
-- ============================================

UPDATE public.point_rules
SET daily_limit = 10
WHERE action_type = 'post_created';

UPDATE public.point_rules
SET daily_limit = 30
WHERE action_type = 'comment_added';

-- ============================================
-- R-07: Lv9→10 갭 1000→2000으로 증가
-- Lv10 최소 경험치: 4000 → 6000
-- ============================================

UPDATE public.level_config
SET min_experience = 6000
WHERE level = 10;

-- ============================================
-- R-08: 소비 활동 업적 5개 추가
-- ============================================

INSERT INTO public.achievements (name, description, icon, badge_color, points_reward, requirement_type, requirement_value) VALUES
    ('가이드 탐험가', '3개의 가이드를 완료했습니다', 'book-open', '#10B981', 30, 'guides_completed', 3),
    ('도구 수집가', '10개의 AI 도구를 탐색했습니다', 'wrench', '#3B82F6', 50, 'tools_explored', 10),
    ('북마크 마스터', '20개의 게시글을 북마크했습니다', 'bookmark', '#F59E0B', 40, 'bookmarks', 20),
    ('프롬프트 수집가', '5개의 프리셋 프롬프트를 사용했습니다', 'sparkles', '#8B5CF6', 30, 'presets_used', 5),
    ('꾸준한 학습자', '10개의 가이드를 완료했습니다', 'graduation-cap', '#EC4899', 100, 'guides_completed', 10)
ON CONFLICT (name) DO NOTHING;

-- ============================================
-- 추가 인덱스 (누락된 인덱스 추가)
-- ============================================

-- F-14: 누락 인덱스 추가
CREATE INDEX IF NOT EXISTS idx_comments_parent ON public.comments(parent_comment_id);
CREATE INDEX IF NOT EXISTS idx_posts_section ON public.posts(community_section_id);
CREATE INDEX IF NOT EXISTS idx_post_reports_status ON public.post_reports(status);
CREATE INDEX IF NOT EXISTS idx_comment_reports_status ON public.comment_reports(status);
CREATE INDEX IF NOT EXISTS idx_posts_popular ON public.posts(upvotes_count DESC, created_at DESC);
