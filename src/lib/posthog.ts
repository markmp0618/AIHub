import posthog from 'posthog-js';

/**
 * PostHog 싱글톤 인스턴스를 초기화합니다.
 * main.tsx에서 최초 1회 호출됩니다.
 *
 * 환경 변수:
 *  - VITE_POSTHOG_KEY: PostHog 프로젝트 API Key
 *  - VITE_POSTHOG_HOST: PostHog 인스턴스 호스트 (기본: US Cloud)
 */
export const initPostHog = () => {
  const apiKey = import.meta.env.VITE_POSTHOG_KEY;

  if (!apiKey) {
    console.warn('[PostHog] VITE_POSTHOG_KEY가 설정되지 않았습니다. 분석이 비활성화됩니다.');
    return posthog;
  }

  if (typeof window !== 'undefined') {
    posthog.init(apiKey, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only', // 익명 유저는 프로필 미생성 → 비용 절감
      capture_pageview: true, // SPA 히스토리 변경 자동 감지
      capture_pageleave: true,
      autocapture: true, // 클릭·폼 자동 캡처 (초기 분석용)
      session_recording: {
        maskAllInputs: true, // 개인정보 입력 마스킹
        maskTextSelector: '.ph-no-capture',
      },
    });
  }

  return posthog;
};

export { posthog };
