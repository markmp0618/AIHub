-- ============================================================================
-- PHASE 2: BUSINESS LOGIC & REVENUE FIXES
-- ============================================================================
-- Generated: 2026-02-02
-- Description: Fixes identified in Phase 2 analysis report
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. PURCHASES: item_type CHECK 제약 수정
-- ============================================================================
-- Issue: CHECK constraint only allows ('preset', 'guide') but Edge Function
--        sends 6 specific types (guide, preset_agent, preset_workflow, etc.)
-- Fix: Expand CHECK to match verify-payment Edge Function types
-- ============================================================================

ALTER TABLE public.purchases
DROP CONSTRAINT IF EXISTS purchases_item_type_check;

ALTER TABLE public.purchases
ADD CONSTRAINT purchases_item_type_check
CHECK (item_type IN (
    'preset',
    'guide',
    'preset_agent',
    'preset_workflow',
    'preset_prompt_template',
    'preset_design',
    'preset_template'
));

-- Update handle_new_purchase RPC to accept the expanded types
CREATE OR REPLACE FUNCTION handle_new_purchase(
    p_user_id UUID,
    p_order_id TEXT,
    p_item_type TEXT,
    p_item_id UUID,
    p_amount INTEGER,
    p_payment_key TEXT,
    p_payment_method TEXT,
    p_receipt_url TEXT,
    p_raw_response JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    existing_purchase JSONB;
    new_purchase_id UUID;
    v_creator_id UUID;
BEGIN
    -- 1. Idempotency Check
    SELECT to_jsonb(p) INTO existing_purchase
    FROM purchases p
    WHERE p.order_id = p_order_id;

    IF existing_purchase IS NOT NULL THEN
        RETURN jsonb_build_object(
            'status', 'success',
            'message', 'Purchase already exists (Idempotent)',
            'data', existing_purchase
        );
    END IF;

    -- 2. Resolve creator_id from the item's user_id
    IF p_item_type = 'guide' THEN
        -- guides don't have user_id, skip
        v_creator_id := NULL;
    ELSIF p_item_type = 'preset_agent' THEN
        SELECT user_id INTO v_creator_id FROM preset_agents WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_workflow' THEN
        SELECT user_id INTO v_creator_id FROM preset_workflows WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_prompt_template' THEN
        SELECT user_id INTO v_creator_id FROM preset_prompt_templates WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_design' THEN
        SELECT user_id INTO v_creator_id FROM preset_designs WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_template' THEN
        SELECT user_id INTO v_creator_id FROM preset_templates WHERE id = p_item_id;
    END IF;

    -- 3. Insert purchase record
    INSERT INTO purchases (
        user_id, order_id, item_type, item_id, amount,
        payment_key, payment_method, status, raw_response,
        paid_at, creator_id
    ) VALUES (
        p_user_id, p_order_id, p_item_type, p_item_id, p_amount,
        p_payment_key, p_payment_method, 'COMPLETED', p_raw_response,
        NOW(), v_creator_id
    ) RETURNING id INTO new_purchase_id;

    RETURN jsonb_build_object(
        'status', 'success',
        'message', 'Purchase recorded successfully',
        'purchase_id', new_purchase_id
    );

EXCEPTION WHEN OTHERS THEN
    RAISE;
END;
$$;

-- ============================================================================
-- 2. PURCHASES: creator_id 컬럼 추가
-- ============================================================================
-- Issue: No way to track which creator earns revenue from a purchase
-- ============================================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'purchases' AND column_name = 'creator_id'
    ) THEN
        ALTER TABLE public.purchases
        ADD COLUMN creator_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_purchases_creator_id ON public.purchases(creator_id);

-- ============================================================================
-- 3. GUIDE_SUBMISSIONS: CHECK 제약에 'draft' 추가
-- ============================================================================
-- Issue: Code saves with status='draft' but DB only allows pending/approved/rejected
-- ============================================================================

ALTER TABLE public.guide_submissions
DROP CONSTRAINT IF EXISTS guide_submissions_status_check;

ALTER TABLE public.guide_submissions
ADD CONSTRAINT guide_submissions_status_check
CHECK (status IN ('draft', 'pending', 'approved', 'rejected'));

-- ============================================================================
-- 4. WEBHOOK_EVENTS 테이블 생성
-- ============================================================================
-- Issue: toss-webhook Edge Function references this table but no migration exists
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type TEXT NOT NULL,
    order_id TEXT NOT NULL,
    payment_key TEXT,
    amount INTEGER,
    status TEXT,
    raw_data JSONB,
    needs_review BOOLEAN DEFAULT TRUE,
    reviewed_at TIMESTAMPTZ,
    reviewed_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;

-- Only service role (Edge Functions) can insert
-- No client-side policies needed
COMMENT ON TABLE public.webhook_events IS 'Stores unmatched Toss webhook events for admin review. Only accessible via service role.';

CREATE INDEX IF NOT EXISTS idx_webhook_events_order_id ON public.webhook_events(order_id);
CREATE INDEX IF NOT EXISTS idx_webhook_events_needs_review ON public.webhook_events(needs_review) WHERE needs_review = TRUE;

-- ============================================================================
-- 5. CONTENT_SUBMISSIONS: Admin SELECT RLS 정책 추가
-- ============================================================================
-- Issue: Admins/moderators cannot view all submissions via RLS
-- ============================================================================

DROP POLICY IF EXISTS "Admins can view all content submissions" ON content_submissions;

CREATE POLICY "Admins can view all content submissions" ON content_submissions
FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true
    )
    OR
    EXISTS (
        SELECT 1 FROM admin_users
        WHERE admin_users.email = (SELECT email FROM auth.users WHERE id = auth.uid())
    )
);

-- ============================================================================
-- 6. 유료 콘텐츠 서버 측 보호 - RLS로 민감 필드 제한
-- ============================================================================
-- Issue: Paid content (prompt text) sent in plaintext to all clients
-- Fix: Create a secure view / RPC that checks purchase status
-- ============================================================================

-- Create a function that returns preset content only if purchased or free
CREATE OR REPLACE FUNCTION get_preset_prompt_content(p_preset_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_user_id UUID;
    v_price INTEGER;
    v_prompt TEXT;
    v_prompt_en TEXT;
    v_example_io JSONB;
    v_tips JSONB;
    v_is_purchased BOOLEAN := FALSE;
BEGIN
    v_user_id := auth.uid();

    -- Get the preset details
    SELECT price, prompt, prompt_en, example_io, tips
    INTO v_price, v_prompt, v_prompt_en, v_example_io, v_tips
    FROM preset_prompt_templates
    WHERE id = p_preset_id;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('error', 'Preset not found');
    END IF;

    -- Free content: return everything
    IF v_price IS NULL OR v_price = 0 THEN
        RETURN jsonb_build_object(
            'prompt', v_prompt,
            'prompt_en', v_prompt_en,
            'example_io', v_example_io,
            'tips', v_tips,
            'is_purchased', TRUE
        );
    END IF;

    -- Check purchase status
    IF v_user_id IS NOT NULL THEN
        SELECT EXISTS(
            SELECT 1 FROM purchases
            WHERE user_id = v_user_id
              AND item_id = p_preset_id
              AND status = 'COMPLETED'
        ) INTO v_is_purchased;
    END IF;

    IF v_is_purchased THEN
        RETURN jsonb_build_object(
            'prompt', v_prompt,
            'prompt_en', v_prompt_en,
            'example_io', v_example_io,
            'tips', v_tips,
            'is_purchased', TRUE
        );
    ELSE
        -- Return redacted content for unpurchased items
        RETURN jsonb_build_object(
            'prompt', NULL,
            'prompt_en', NULL,
            'example_io', NULL,
            'tips', NULL,
            'is_purchased', FALSE
        );
    END IF;
END;
$$;

-- ============================================================================
-- 7. 프리셋 승인 RPC 함수 (content_submissions용)
-- ============================================================================
-- Issue: Preset approval runs client-side INSERT directly to target tables
-- Fix: Server-side RPC function with admin verification
-- ============================================================================

CREATE OR REPLACE FUNCTION approve_content_submission(p_submission_id UUID, p_admin_notes TEXT DEFAULT NULL)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_submission RECORD;
    v_content JSONB;
    v_is_admin BOOLEAN := FALSE;
    v_caller_id UUID;
    v_author_name TEXT;
    v_common_fields JSONB;
    v_insert_error TEXT;
    v_badges JSONB;
    v_platform_name TEXT;
    v_model_id INTEGER;
    v_related_model_ids JSONB;
    v_main_image TEXT;
    v_after_image TEXT;
BEGIN
    v_caller_id := auth.uid();

    -- Verify caller is admin/moderator
    SELECT EXISTS(
        SELECT 1 FROM profiles WHERE id = v_caller_id AND is_moderator = true
    ) OR EXISTS(
        SELECT 1 FROM admin_users
        WHERE email = (SELECT email FROM auth.users WHERE id = v_caller_id)
    ) INTO v_is_admin;

    IF NOT v_is_admin THEN
        RETURN jsonb_build_object('success', false, 'error', 'Unauthorized: Admin access required');
    END IF;

    -- Fetch submission
    SELECT * INTO v_submission
    FROM content_submissions
    WHERE id = p_submission_id AND status = 'pending';

    IF v_submission IS NULL THEN
        RETURN jsonb_build_object('success', false, 'error', 'Submission not found or not pending');
    END IF;

    v_content := v_submission.content;

    -- Fetch author name
    SELECT COALESCE(username, full_name, 'Unknown')
    INTO v_author_name
    FROM profiles
    WHERE id = v_submission.user_id;

    -- Insert into target table based on type
    IF v_submission.type = 'prompt' THEN
        v_badges := '[]'::jsonb;
        IF v_content->>'difficulty' = 'Beginner' THEN v_badges := '[{"text":"초급","color":"green"}]'::jsonb;
        ELSIF v_content->>'difficulty' = 'Intermediate' THEN v_badges := '[{"text":"중급","color":"blue"}]'::jsonb;
        ELSIF v_content->>'difficulty' = 'Advanced' THEN v_badges := '[{"text":"고급","color":"red"}]'::jsonb;
        END IF;

        INSERT INTO preset_prompt_templates (
            title, one_liner, price, author, user_id, prompt, description,
            example_io, difficulty, compatible_tools, tips, prompt_en,
            variables, tags, badges, created_at
        ) VALUES (
            v_submission.title,
            v_content->>'one_liner',
            COALESCE((v_content->>'price')::INTEGER, 0),
            v_author_name,
            v_submission.user_id,
            v_content->>'prompt',
            v_content->>'one_liner',
            v_content->'example_io',
            v_content->>'difficulty',
            v_content->'compatible_tools',
            v_content->'tips',
            v_content->>'prompt_en',
            v_content->'variables',
            v_content->'tags',
            v_badges,
            NOW()
        );

    ELSIF v_submission.type = 'agent' THEN
        v_platform_name := COALESCE(v_content->>'platform', 'GPT');
        IF v_platform_name = 'ChatGPT' OR v_platform_name = 'ChatGPT (GPTs)' THEN v_platform_name := 'GPT'; END IF;
        IF v_platform_name = 'Gemini (Gems)' THEN v_platform_name := 'Gemini'; END IF;

        v_related_model_ids := '[]'::jsonb;
        SELECT id INTO v_model_id FROM ai_models
        WHERE name ILIKE '%' || CASE WHEN v_platform_name = 'GPT' THEN 'ChatGPT' ELSE v_platform_name END || '%'
        LIMIT 1;
        IF v_model_id IS NOT NULL THEN
            v_related_model_ids := jsonb_build_array(v_model_id);
        END IF;

        INSERT INTO preset_agents (
            title, one_liner, price, author, user_id, description, url,
            instructions, capabilities, requirements, example_questions,
            example_conversation, platform, related_ai_model_ids, created_at
        ) VALUES (
            v_submission.title,
            v_content->>'one_liner',
            COALESCE((v_content->>'price')::INTEGER, 0),
            v_author_name,
            v_submission.user_id,
            v_content->>'one_liner',
            v_content->>'url',
            v_content->>'instructions',
            v_content->'capabilities',
            v_content->'requirements',
            v_content->'example_questions',
            v_content->'example_conversation',
            v_platform_name,
            v_related_model_ids,
            NOW()
        );

    ELSIF v_submission.type = 'workflow' THEN
        INSERT INTO preset_workflows (
            title, one_liner, price, author, user_id, description,
            complexity, duration, apps, diagram_url, download_url,
            steps, requirements, warnings, platform, import_info,
            related_ai_model_ids, created_at
        ) VALUES (
            v_submission.title,
            v_content->>'one_liner',
            COALESCE((v_content->>'price')::INTEGER, 0),
            v_author_name,
            v_submission.user_id,
            COALESCE(v_content->>'description', v_content->>'one_liner'),
            v_content->>'complexity',
            v_content->>'duration',
            v_content->'apps',
            v_content->>'diagram_url',
            v_content->>'download_url',
            v_content->'steps',
            v_content->'requirements',
            v_content->'warnings',
            v_content->>'platform',
            v_content->'import_info',
            CASE WHEN v_content->>'related_ai_model_id' IS NOT NULL
                 THEN jsonb_build_array((v_content->>'related_ai_model_id')::INTEGER)
                 ELSE '[]'::jsonb END,
            NOW()
        );

    ELSIF v_submission.type = 'template' THEN
        INSERT INTO preset_templates (
            title, one_liner, price, author, user_id,
            category, duplicate_url, setup_steps, includes,
            description, image_url, preview_images,
            related_ai_model_ids, created_at
        ) VALUES (
            v_submission.title,
            v_content->>'one_liner',
            COALESCE((v_content->>'price')::INTEGER, 0),
            v_author_name,
            v_submission.user_id,
            CASE WHEN v_content->>'format' = 'Google Sheets' THEN 'Sheets'
                 ELSE COALESCE(v_content->>'format', 'Other') END,
            v_content->>'url',
            v_content->'setup_steps',
            COALESCE(v_content->'includes', '[]'::jsonb),
            COALESCE(v_content->>'description', v_content->>'one_liner'),
            CASE WHEN v_submission.images IS NOT NULL AND array_length(v_submission.images, 1) > 0
                 THEN v_submission.images[1] ELSE NULL END,
            v_submission.images,
            CASE WHEN v_content->>'related_ai_model_id' IS NOT NULL
                 THEN jsonb_build_array((v_content->>'related_ai_model_id')::INTEGER)
                 ELSE '[]'::jsonb END,
            NOW()
        );

    ELSIF v_submission.type = 'design' THEN
        v_main_image := v_content->>'after_image';
        v_after_image := NULL;
        IF v_content->>'generation_type' = 'image-to-image' THEN
            v_main_image := v_content->>'before_image';
            v_after_image := v_content->>'after_image';
        END IF;

        INSERT INTO preset_designs (
            title, one_liner, price, author, user_id,
            prompt_text, image_url, after_image_url, description,
            input_tips, related_ai_model_ids, params, created_at
        ) VALUES (
            v_submission.title,
            v_content->>'one_liner',
            COALESCE((v_content->>'price')::INTEGER, 0),
            v_author_name,
            v_submission.user_id,
            v_content->>'prompt_text',
            v_main_image,
            v_after_image,
            COALESCE(v_content->>'description', v_content->>'one_liner'),
            v_content->'input_tips',
            CASE WHEN v_content->>'related_ai_model_id' IS NOT NULL
                 THEN jsonb_build_array((v_content->>'related_ai_model_id')::INTEGER)
                 ELSE '[]'::jsonb END,
            (
                SELECT jsonb_agg(item) FROM (
                    SELECT jsonb_build_object('key', k, 'value', v) AS item
                    FROM (VALUES
                        ('Generation Type', CASE WHEN v_content->>'generation_type' = 'image-to-image' THEN 'Image-to-Image' ELSE 'Text-to-Image' END),
                        ('Model Info', v_content->>'model_info'),
                        ('Aspect Ratio', v_content->>'aspect_ratio')
                    ) AS t(k, v)
                    WHERE v IS NOT NULL
                ) sub
            ),
            NOW()
        );
    END IF;

    -- Update submission status
    UPDATE content_submissions
    SET status = 'approved',
        reviewed_at = NOW(),
        admin_notes = p_admin_notes
    WHERE id = p_submission_id;

    RETURN jsonb_build_object('success', true, 'message', 'Content approved and published');

EXCEPTION WHEN OTHERS THEN
    RETURN jsonb_build_object('success', false, 'error', SQLERRM);
END;
$$;

-- Also create a reject function for completeness
CREATE OR REPLACE FUNCTION reject_content_submission(p_submission_id UUID, p_admin_notes TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_is_admin BOOLEAN := FALSE;
    v_caller_id UUID;
BEGIN
    v_caller_id := auth.uid();

    SELECT EXISTS(
        SELECT 1 FROM profiles WHERE id = v_caller_id AND is_moderator = true
    ) OR EXISTS(
        SELECT 1 FROM admin_users
        WHERE email = (SELECT email FROM auth.users WHERE id = v_caller_id)
    ) INTO v_is_admin;

    IF NOT v_is_admin THEN
        RETURN jsonb_build_object('success', false, 'error', 'Unauthorized');
    END IF;

    UPDATE content_submissions
    SET status = 'rejected',
        reviewed_at = NOW(),
        admin_notes = p_admin_notes
    WHERE id = p_submission_id AND status = 'pending';

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'error', 'Submission not found or not pending');
    END IF;

    RETURN jsonb_build_object('success', true, 'message', 'Submission rejected');
END;
$$;

COMMIT;
