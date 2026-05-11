# 코드 복잡성 핫스팟 분석

## 개요

| 지표               | 임계값 | 초과 파일 수 | 상태    |
| ------------------ | ------ | ------------ | ------- |
| 파일 크기 > 200줄  | 200줄  | 35+          | ⚠️ 주의 |
| 파일 크기 > 500줄  | 500줄  | 18           | ❌ 위험 |
| 파일 크기 > 1000줄 | 1000줄 | 7            | 🚨 심각 |
| 깊은 중첩 (4+레벨) | 3레벨  | 28           | ⚠️ 주의 |

---

## 파일 크기별 핫스팟

### 🚨 심각 (1000줄 초과) - 7개 파일

| 순위 | 파일                                           | 라인 수  | 훅 사용 | 권장 조치          |
| ---- | ---------------------------------------------- | -------- | ------- | ------------------ |
| 1    | `src/pages/PostDetail.tsx`                     | **1524** | 36      | 컴포넌트 분리 필수 |
| 2    | `src/components/guide/StepBlockComponents.tsx` | **1507** | 6       | 블록 타입별 분리   |
| 3    | `src/pages/Community.tsx`                      | **1383** | 24      | 탭/필터 로직 분리  |
| 4    | `src/pages/Profile.tsx`                        | **1215** | -       | 섹션별 분리        |
| 5    | `src/pages/SellPreset.tsx`                     | **1030** | -       | 폼 스텝별 분리     |
| 6    | `src/pages/NewHome.tsx`                        | **1015** | -       | 섹션 컴포넌트화    |
| 7    | `src/pages/ToolDetail.tsx`                     | **1011** | -       | 탭 컨텐츠 분리     |

### ❌ 위험 (500-1000줄) - 11개 파일

| 파일                                                  | 라인 수 | 권장 조치          |
| ----------------------------------------------------- | ------- | ------------------ |
| `src/pages/ToolCompare.tsx`                           | 951     | 비교 로직 훅 추출  |
| `src/pages/PromptEngineering.tsx`                     | 846     | 섹션 분리          |
| `src/pages/Guides.tsx`                                | 836     | 필터/검색 분리     |
| `src/components/ui/sidebar.tsx`                       | 761     | UI 컴포넌트 분리   |
| `src/components/guide-builder/BuilderBlock.tsx`       | 742     | 블록 타입별 분리   |
| `src/pages/GuideDetail.tsx`                           | 687     | 단계별 컴포넌트화  |
| `src/pages/Tools.tsx`                                 | 627     | 그리드/필터 분리   |
| `src/components/guide/StepCard.tsx`                   | 545     | 서브 컴포넌트 추출 |
| `src/components/preset-store/PresetDetailModal.tsx`   | 462     | 탭 컨텐츠 분리     |
| `src/components/guide-builder/GuideBuilderLayout.tsx` | 452     | 사이드바 분리      |
| `src/pages/Careers.tsx`                               | 429     | 섹션 컴포넌트화    |

### ⚠️ 주의 (200-500줄) - 17개 파일

| 파일                                                   | 라인 수 |
| ------------------------------------------------------ | ------- |
| `src/pages/EditPost.tsx`                               | 425     |
| `src/pages/MyTools.tsx`                                | 399     |
| `src/pages/Auth.tsx`                                   | 391     |
| `src/components/preset-store/modals/PromptModal.tsx`   | 398     |
| `src/components/preset-store/modals/DesignModal.tsx`   | 391     |
| `src/components/ui/chart.tsx`                          | 363     |
| `src/pages/Bookmarks.tsx`                              | 358     |
| `src/pages/Contact.tsx`                                | 356     |
| `src/components/preset-store/modals/AgentModal.tsx`    | 321     |
| `src/components/ui/notifications.tsx`                  | 314     |
| `src/components/feedback/GuideFeedbackModal.tsx`       | 309     |
| `src/pages/Team.tsx`                                   | 306     |
| `src/components/preset-store/SelectedCategoryView.tsx` | 292     |
| `src/components/ui/navbar.tsx`                         | 291     |
| `src/pages/NewPost.tsx`                                | 290     |
| `src/hooks/usePoints.tsx`                              | 286     |
| `src/components/guide-builder/GuidePreview.tsx`        | 283     |

---

## 중첩 깊이 분석

### 깊은 중첩 핫스팟 (4+ 레벨)

| 파일                                                  | 깊은 중첩 수 | 주요 원인             |
| ----------------------------------------------------- | ------------ | --------------------- |
| `src/components/guide/StepBlockComponents.tsx`        | 20           | map 내 조건문 중첩    |
| `src/components/guide-builder/GuideBuilderLayout.tsx` | 12           | 복잡한 렌더 로직      |
| `src/pages/NewHome.tsx`                               | 10           | 다중 섹션 조건 렌더링 |
| `src/pages/SellPreset.tsx`                            | 8            | 다단계 폼 로직        |
| `src/hooks/useGuideSave.ts`                           | 7            | 비동기 처리 중첩      |
| `src/pages/GuideDetail.tsx`                           | 5            | 단계별 렌더링         |
| `src/pages/WorkflowDetail.tsx`                        | 5            | 워크플로우 상태 처리  |

---

## 함수 복잡성 분석

### PostDetail.tsx 내부 컴포넌트/함수 (17개)

```
PostDetail.tsx (1524줄)
├── CommentForm 컴포넌트 (107-231줄) - 125줄
├── Comment 컴포넌트 (232-674줄) - 443줄 🚨
│   ├── handleCommentVote
│   ├── handleEditComment
│   ├── handleDeleteComment
│   └── 렌더링 로직
├── PostDetail 메인 컴포넌트 (675-1524줄) - 850줄 🚨
│   ├── handleReplyToReply
│   ├── handleProfileClick
│   ├── closeProfilePopup
│   ├── handleDeletePost
│   ├── handleVote
│   ├── handleBookmark
│   └── isNewComment
└── 총 36개 훅 사용
```

### 함수 길이 > 50줄 예상 목록

| 파일                      | 함수/컴포넌트 | 예상 길이 | 권장 조치        |
| ------------------------- | ------------- | --------- | ---------------- |
| `PostDetail.tsx`          | Comment       | ~443줄    | 분리 필수        |
| `PostDetail.tsx`          | PostDetail    | ~850줄    | 분리 필수        |
| `StepBlockComponents.tsx` | 전체          | ~1507줄   | 블록별 분리      |
| `Community.tsx`           | Community     | ~1383줄   | 탭별 분리        |
| `BuilderBlock.tsx`        | BuilderBlock  | ~742줄    | 블록 타입별 분리 |

---

## 훅 사용 복잡성

### 훅 과다 사용 파일

| 파일                                           | useState + useEffect + useQuery + useMutation |
| ---------------------------------------------- | --------------------------------------------- |
| `src/pages/PostDetail.tsx`                     | 36                                            |
| `src/pages/Community.tsx`                      | 24                                            |
| `src/components/guide/StepBlockComponents.tsx` | 6                                             |

### 권장 사항

- 10개 이상 훅 사용 시 커스텀 훅 추출 권장
- 관련 상태들을 useReducer로 통합 고려

---

## 리팩토링 우선순위

### P0 - 즉시 리팩토링 필요

1. **`PostDetail.tsx` (1524줄)**
   - [ ] `Comment` 컴포넌트 → `components/community/Comment.tsx`로 분리
   - [ ] `CommentForm` 컴포넌트 → `components/community/CommentForm.tsx`로 분리
   - [ ] 투표/북마크 로직 → `hooks/usePostActions.ts`로 추출
   - [ ] 프로필 팝업 로직 → `hooks/useProfilePopup.ts`로 추출

2. **`StepBlockComponents.tsx` (1507줄)**
   - [ ] 블록 타입별 파일 분리:
     - `TextBlock.tsx`
     - `ImageBlock.tsx`
     - `VideoBlock.tsx`
     - `CodeBlock.tsx`
     - `QuizBlock.tsx`
     - 등...
   - [ ] 공통 로직 → `hooks/useBlockRenderer.ts`

3. **`Community.tsx` (1383줄)**
   - [ ] 탭 컨텐츠 분리: `CommunityTabs/`
   - [ ] 필터 로직 → `hooks/useCommunityFilters.ts`
   - [ ] 정렬 로직 → `hooks/useCommunitySort.ts`

### P1 - 1주 내 리팩토링 권장

4. **`Profile.tsx` (1215줄)**
   - [ ] 탭별 컴포넌트 분리
   - [ ] 프로필 편집 로직 훅 추출

5. **`SellPreset.tsx` (1030줄)**
   - [ ] 스텝별 폼 컴포넌트 분리
   - [ ] 폼 상태 관리 → `usePresetForm.ts`

6. **`NewHome.tsx` (1015줄)**
   - [ ] 섹션별 컴포넌트 분리
   - [ ] Hero, Features, Testimonials 등

7. **`ToolDetail.tsx` (1011줄)**
   - [ ] 탭 컨텐츠 분리
   - [ ] 리뷰/평점 로직 분리

### P2 - 점진적 개선

8-18. 나머지 500줄 초과 파일들

---

## 컴포넌트 분리 권장 구조

### PostDetail.tsx 분리 예시

```
src/
├── pages/
│   └── PostDetail.tsx (200줄 이하)
├── components/
│   └── community/
│       ├── Comment.tsx
│       ├── CommentForm.tsx
│       ├── CommentList.tsx
│       ├── PostContent.tsx
│       ├── PostHeader.tsx
│       ├── PostActions.tsx
│       └── index.ts
└── hooks/
    ├── usePostDetail.ts
    ├── useComments.ts
    ├── usePostVote.ts
    └── usePostBookmark.ts
```

### StepBlockComponents.tsx 분리 예시

```
src/components/guide/blocks/
├── index.ts
├── BaseBlock.tsx
├── TextBlock.tsx
├── ImageBlock.tsx
├── VideoBlock.tsx
├── CodeBlock.tsx
├── QuizBlock.tsx
├── InputBlock.tsx
├── ChecklistBlock.tsx
└── hooks/
    ├── useBlockState.ts
    └── useBlockRenderer.ts
```

---

## 복잡성 지표 요약

| 지표                    | 목표    | 현재          | 격차      |
| ----------------------- | ------- | ------------- | --------- |
| 최대 파일 크기          | < 500줄 | 1524줄        | 3x 초과   |
| 최대 함수 길이          | < 50줄  | ~850줄        | 17x 초과  |
| 최대 중첩 깊이          | 3레벨   | 4+레벨 (28개) | 초과      |
| 훅 사용 < 10개/컴포넌트 | 10      | 36            | 3.6x 초과 |

---

_생성일: 2026-02-04_
_분석 도구: 코드 라인 카운트, 패턴 분석_
