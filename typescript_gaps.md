# TypeScript Strict 모드 격차 분석

## 현재 설정 상태

### tsconfig.app.json

| 옵션                         | 현재값  | 권장값 | 격차      |
| ---------------------------- | ------- | ------ | --------- |
| `strict`                     | `false` | `true` | ❌ 미충족 |
| `noImplicitAny`              | `false` | `true` | ❌ 미충족 |
| `strictNullChecks`           | `false` | `true` | ❌ 미충족 |
| `strictFunctionTypes`        | 미설정  | `true` | ❌ 미충족 |
| `noUnusedLocals`             | `false` | `true` | ❌ 미충족 |
| `noUnusedParameters`         | `false` | `true` | ❌ 미충족 |
| `noFallthroughCasesInSwitch` | `false` | `true` | ❌ 미충족 |

### 현재 설정 파일

```json
// tsconfig.app.json
{
  "compilerOptions": {
    "strict": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noImplicitAny": false,
    "noFallthroughCasesInSwitch": false
  }
}
```

---

## any 타입 사용 현황

### 총계

| 유형               | 개수    | 파일 수 |
| ------------------ | ------- | ------- |
| 직접 `: any` 사용  | 106     | 38      |
| `as any` 타입 단언 | 127     | 37      |
| **총합**           | **233** | -       |

### 파일별 any 사용 현황 (상위 15개)

| 파일                                                   | `: any` | `as any` | 합계 |
| ------------------------------------------------------ | ------- | -------- | ---- |
| `src/pages/Guides.tsx`                                 | 15      | 13       | 28   |
| `src/pages/NewHome.tsx`                                | 16      | 6        | 22   |
| `src/components/preset-store/SelectedCategoryView.tsx` | 4       | 13       | 17   |
| `src/pages/GuideDetail.tsx`                            | 7       | 10       | 17   |
| `src/components/preset-store/SearchResults.tsx`        | 0       | 13       | 13   |
| `src/pages/ToolDetail.tsx`                             | 7       | 5        | 12   |
| `src/pages/admin/SubmissionDetail.tsx`                 | 3       | 5        | 8    |
| `src/pages/ToolCompare.tsx`                            | 3       | 1        | 4    |
| `src/pages/admin/ToolProposals.tsx`                    | 1       | 2        | 3    |
| `src/pages/Profile.tsx`                                | 3       | 1        | 4    |
| `src/hooks/useAuth.tsx`                                | 4       | 0        | 4    |
| `src/components/guide-builder/GuideBuilderLayout.tsx`  | 4       | 3        | 7    |
| `src/components/tools/BookmarkForm.tsx`                | 0       | 4        | 4    |
| `src/pages/CreatorDashboard.tsx`                       | 0       | 4        | 4    |
| `src/components/guide/StepBlockComponents.tsx`         | 5       | 4        | 9    |

---

## 타입 체크 무시 주석

### @ts-ignore 사용 현황 (3개)

| 파일                                        | 라인 | 이유                                         |
| ------------------------------------------- | ---- | -------------------------------------------- |
| `src/hooks/useGuideSubmit.ts`               | 28   | guide_submissions not in generated types yet |
| `src/pages/admin/GuideSubmissionDetail.tsx` | 62   | 타입 미일치                                  |
| `src/pages/admin/GuideSubmissionDetail.tsx` | 64   | 타입 미일치                                  |

**권장 조치**: `@ts-ignore` → `@ts-expect-error`로 변경

---

## 암묵적 any 패턴

### 타입 없는 catch 절

**총 35개** (23개 파일)

주요 위치:

- `src/hooks/useAuth.tsx` (6개)
- `src/lib/n8n.ts` (3개)
- `src/components/preset-store/modals/PromptModal.tsx` (2개)
- `src/components/ui/social-share.tsx` (2개)

**예시:**

```typescript
// 현재 (암묵적 any)
catch (error) {
  console.error(error);
}

// 권장
catch (error: unknown) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

### 타입 없는 화살표 함수 매개변수

**총 331개** (79개 파일) - 대부분 콜백에서 타입 추론 가능

주요 핫스팟:

- `src/components/guide-builder/BuilderBlock.tsx` (35개)
- `src/components/guide/StepBlockComponents.tsx` (24개)
- `src/pages/Community.tsx` (22개)
- `src/pages/ToolCompare.tsx` (19개)
- `src/pages/PostDetail.tsx` (16개)
- `src/pages/NewHome.tsx` (15개)

---

## 위험 패턴 분석

### 1. 타입 단언 남용

`as any`를 사용한 타입 단언이 127개 존재하며, 이는 타입 시스템을 우회하는 위험한 패턴입니다.

**위험도 높은 영역:**

- API 응답 처리: 타입 정의 불일치
- 이벤트 핸들러: 이벤트 객체 타입 문제
- 외부 라이브러리 통합: 타입 정의 미비

### 2. Supabase 타입 불일치

`guide_submissions` 테이블 등 데이터베이스 스키마와 생성된 타입 간 불일치가 확인됨.

**해결 방안:**

```bash
# Supabase 타입 재생성
npx supabase gen types typescript --project-id <project-id> > src/integrations/supabase/types.ts
```

### 3. 조건부 타입 체크 부재

`strictNullChecks: false`로 인해 null/undefined 체크가 강제되지 않음.

**위험 예시:**

```typescript
// 런타임 오류 가능
const user = getUser(); // User | null
console.log(user.name); // strictNullChecks 없이는 오류 미발생
```

---

## Strict 모드 전환 영향도 분석

### 예상 오류 증가량

| 옵션 활성화 시        | 예상 오류 수 | 영향도    |
| --------------------- | ------------ | --------- |
| `noImplicitAny`       | 300+         | 높음      |
| `strictNullChecks`    | 500+         | 매우 높음 |
| `noUnusedLocals`      | 50+          | 낮음      |
| `noUnusedParameters`  | 100+         | 중간      |
| `strictFunctionTypes` | 20+          | 낮음      |

### 단계적 전환 전략

#### Phase 1: 저위험 옵션 (1주)

```json
{
  "noUnusedLocals": true,
  "noFallthroughCasesInSwitch": true
}
```

#### Phase 2: 중위험 옵션 (2주)

```json
{
  "noImplicitAny": true,
  "noUnusedParameters": true
}
```

#### Phase 3: 고위험 옵션 (4주)

```json
{
  "strictNullChecks": true,
  "strictFunctionTypes": true,
  "strict": true
}
```

---

## 타입 안전성 개선 권장사항

### 1. 우선순위 높음 (P0)

- [ ] Supabase 타입 재생성 및 동기화
- [ ] `@ts-ignore` → `@ts-expect-error` 변경
- [ ] 결제 관련 코드 타입 안전성 강화

### 2. 우선순위 중간 (P1)

- [ ] catch 절에 `unknown` 타입 명시
- [ ] API 응답에 적절한 타입 정의
- [ ] `as any` 점진적 제거

### 3. 우선순위 낮음 (P2)

- [ ] 유틸리티 타입 활용 확대
- [ ] 제네릭 타입 적용
- [ ] 타입 가드 함수 작성

---

## 권장 tsconfig.json 설정

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",

    // Strict 모드 (단계적 활성화)
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "useUnknownInCatchVariables": true,

    // 추가 검사
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true,
    "noImplicitOverride": true,

    // 모듈
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "skipLibCheck": true
  }
}
```

---

_생성일: 2026-02-04_
_분석 대상: AIHub 프로젝트_
