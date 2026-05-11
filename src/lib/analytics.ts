import { posthog } from './posthog';

/**
 * 트래킹 이벤트 타입 정의.
 * 이벤트명 오타를 컴파일 타임에 방지합니다.
 * 새 이벤트 추가 시 이 타입을 먼저 확장하세요.
 */
type AnalyticsEvent =
  // P0 — 수익/전환 직결
  | 'purchase_completed'
  | 'purchase_button_clicked'
  | 'checkout_started'
  | 'signup_completed'
  | 'login_completed'
  // P1 — 활성화/참여
  | 'guide_viewed'
  | 'guide_step_completed'
  | 'guide_completed'
  | 'tool_viewed'
  | 'tool_bookmarked'
  | 'preset_viewed'
  | 'chatbot_query_sent'
  | 'search_performed'
  // P2 — 리텐션/커뮤니티
  | 'guide_step_viewed'
  | 'preset_copied'
  | 'tool_external_link_clicked'
  | 'post_created'
  | 'comment_created'
  | 'post_upvoted'
  | 'content_submitted'
  | 'bookmark_folder_created'
  | 'achievement_unlocked'
  | 'streak_continued';

/**
 * 중앙 집중 이벤트 발송 함수.
 * PostHog SDK가 초기화되지 않은 경우에도 안전하게 no-op 처리됩니다.
 *
 * @example
 * track('guide_viewed', { guide_id: '123', title: 'ChatGPT 101', is_paid: true });
 */
export const track = (event: AnalyticsEvent, properties?: Record<string, unknown>) => {
  posthog.capture(event, properties);
};
