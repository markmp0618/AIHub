# 린팅 보고서 요약

## 개요

| 항목               | 수치           |
| ------------------ | -------------- |
| **총 문제 수**     | 290개          |
| **에러**           | 273개          |
| **경고**           | 17개           |
| **자동 수정 가능** | 8 에러, 1 경고 |

---

## 규칙별 위반 횟수 (상위 10개)

| 순위 | 규칙                                      | 위반 수 | 우선순위 | 설명                                  |
| ---- | ----------------------------------------- | ------- | -------- | ------------------------------------- |
| 1    | `@typescript-eslint/no-explicit-any`      | 236     | P1       | 명시적 any 타입 사용                  |
| 2    | `react-refresh/only-export-components`    | 11      | P2       | HMR 최적화 관련                       |
| 3    | `prefer-const`                            | 8       | P2       | let 대신 const 사용 권장              |
| 4    | `no-useless-escape`                       | 7       | P2       | 불필요한 이스케이프 문자              |
| 5    | `react-hooks/rules-of-hooks`              | 6       | **P0**   | 조건부 Hook 호출 (치명적)             |
| 6    | `no-case-declarations`                    | 6       | P1       | switch case 내 선언                   |
| 7    | `react-hooks/exhaustive-deps`             | 5       | P1       | useEffect 의존성 누락                 |
| 8    | `@typescript-eslint/no-empty-object-type` | 3       | P2       | 빈 객체 타입                          |
| 9    | `@typescript-eslint/ban-ts-comment`       | 3       | P1       | @ts-ignore 대신 @ts-expect-error 사용 |
| 10   | `@typescript-eslint/no-require-imports`   | 2       | P2       | require() 사용 금지                   |

---

## 치명적 이슈 (P0 - 즉시 수정 필요)

### 1. react-hooks/rules-of-hooks (6개)

조건부 Hook 호출로 인한 런타임 오류 가능성

**위치:**

- `src/components/guide/StepBlockComponents.tsx:260` - 소문자 함수 내 useState 호출
- `src/pages/WorkflowDetail.tsx:65` - 조건부 useEffect 호출
- 기타 4개 위치

### 2. no-constant-binary-expression (1개)

항상 참인 조건문으로 인한 논리 오류

**위치:**

- `src/components/guide-builder/GuidePreview.tsx:152`

---

## 파일별 오류 밀도 (상위 핫스팟)

| 파일                                                   | `: any` 사용 | `as any` 사용 | 총 이슈 |
| ------------------------------------------------------ | ------------ | ------------- | ------- |
| `src/pages/NewHome.tsx`                                | 16           | 6             | 22+     |
| `src/pages/Guides.tsx`                                 | 15           | 13            | 28+     |
| `src/pages/GuideDetail.tsx`                            | 7            | 10            | 17+     |
| `src/pages/ToolDetail.tsx`                             | 7            | 5             | 12+     |
| `src/components/preset-store/SelectedCategoryView.tsx` | 4            | 13            | 17+     |
| `src/components/preset-store/SearchResults.tsx`        | 0            | 13            | 13+     |
| `src/pages/admin/SubmissionDetail.tsx`                 | 3            | 5             | 8+      |

---

## 타입 안전성 위반 현황

### any 타입 직접 사용

- **총 106개** 위치 (38개 파일)

### `as any` 타입 단언

- **총 127개** 위치 (37개 파일)

### @ts-ignore 주석

- **총 3개** 위치 (2개 파일)
  - `src/hooks/useGuideSubmit.ts:28`
  - `src/pages/admin/GuideSubmissionDetail.tsx:62, 64`

---

## 자동 수정 가능 항목

`npm run lint -- --fix` 실행 시 자동 수정 가능:

| 규칙                | 수정 가능 수 |
| ------------------- | ------------ |
| `prefer-const`      | 8개          |
| `no-useless-escape` | 가능         |

---

## 권장 조치사항

### 즉시 수정 (P0)

1. `react-hooks/rules-of-hooks` 위반 6개 수정
2. `no-constant-binary-expression` 위반 1개 수정

### 1주 내 수정 (P1)

1. `any` 타입 사용 최소화 - 핵심 비즈니스 로직부터
2. `react-hooks/exhaustive-deps` 경고 해결
3. `@ts-ignore` → `@ts-expect-error` 변경

### 점진적 개선 (P2)

1. `npm run lint -- --fix` 실행으로 자동 수정
2. 나머지 스타일 이슈 점진적 해결
3. ESLint 규칙 강화 고려

---

## ESLint 설정 현황

**파일:** `eslint.config.js`

```javascript
rules: {
  ...reactHooks.configs.recommended.rules,
  "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
  "@typescript-eslint/no-unused-vars": "off",  // 꺼져 있음
}
```

### 권장 추가 규칙

```javascript
rules: {
  "@typescript-eslint/no-explicit-any": "warn",  // error로 변경 권장
  "@typescript-eslint/explicit-function-return-type": "warn",
  "react-hooks/rules-of-hooks": "error",
}
```

---

_생성일: 2026-02-04_
_분석 도구: ESLint + typescript-eslint_
