# 분모(관심 세션)의 ground truth를 GA4에서 Supabase events로 옮긴다 (ADR-0004 개정)

ADR-0004는 측정을 도구별로 역할분리하면서 분모(관심 세션)의 ground truth를 **GA4**에 두었다. 그 선택의 결정적 근거는 정밀도가 아니라 "수요 판단 소유자가 이미 GA4를 쓰니 대시보드 정합성"이었다. 본 ADR은 그 **역할분리 원칙(분자=Supabase ground truth · 분모≠분자 · 정성=Clarity)은 그대로 유지**하되, 분모의 sink만 **GA4 → Supabase `events`**로 바꾼다.

바꾸는 이유는 빌드 과정에서 분모 측정을 단일 진입점 `track()`으로 Supabase `events`에 기록하도록 이미 구현했고(관심 세션 측정 모듈), 그쪽이 분모 정본으로 더 단단하기 때문이다:

- **검증 가능** — 우리가 데이터를 소유하므로 deletion test·단위 테스트(insert를 fake seam으로)로 분모 측정을 보증할 수 있다. GA4에 둔 분모는 우리 테스트 밖이다.
- **판정 보존** — engaged/diagnostic 분류를 저장 시점에 `events.engaged`로 굳힌다. taxonomy가 나중에 바뀌어도 과거 행은 당시 판정을 보존한다.
- **분자와 일관** — 분자(leads)와 같은 Supabase·같은 insert-only RLS. 두 ground truth가 한 도구·한 콘솔에 모인다.
- **직접 공급** — `supabase/queries.sql`로 수요 판단 소유자에게 분모 숫자(`count(distinct session_id) where engaged`)를 GA4 대시보드 의존 없이 바로 공급한다.

GA4를 고르게 했던 "수요 판단 소유자 대시보드 정합성"은 분모 정본 자리에서 내려온다. 수요 판단 소유자가 GA4 대시보드를 계속 원하면 GA4는 **분모 정본이 아니라 optional mirror**로만 둘 수 있고, 합격선 판정의 분모 ground truth는 Supabase `events`다. 현재 GA4는 코드에 미구현이며, 분모 정본이 아니게 됐으므로 더는 필수 게이트가 아니다 — 정본을 vaporware에 두지 않는다.

## Considered Options

- **Supabase events 정본 (채택)**: 분모 = `count(distinct session_id) where engaged`. 우리가 소유·검증·공급. GA4는 빠지거나 optional mirror.
- **GA4 정본 유지 (기각)**: 수요 판단 소유자 대시보드 정합 이점은 있으나, 분모가 우리 검증·테스트 밖에 있어 deletion test·단위 테스트로 보증할 수 없다. 게다가 GA4는 아직 미구현이라 분모 정본을 구현되지 않은 도구에 두는 꼴이 된다.

## Consequences

- 빌더 DoD의 **"GA4 측정 발화 검증" 필수 게이트는 "Supabase events 발화 검증"으로 대체**된다 — `cta_click`/`form_start`/`form_submit`이 `engaged=true`로, `scroll_depth`가 `engaged=false`로 실제 기록되는지 확인.
- 분모 산식 입력 = `count(distinct session_id) where engaged`. 공급 쿼리는 `supabase/queries.sql`. (전환율 계산·합격선·판정은 여전히 수요 판단 몫.)
- GA4는 분모 정본에서 빠진다. 수요 판단 소유자가 원하면 optional mirror로만 두며, ADR-0004의 GA4 이벤트 스키마(`engaged_intent`/`form_submit`)는 더 이상 분모 정본 계약이 아니다(역사적 기록).
- `CONTEXT.md`의 '관심 세션 측정'은 이미 events를 ground truth로 기술하고 있어 본 ADR과 일치한다.
- `PLAN.md` §5(도구 역할 분리 표의 분모=GA4)·§8(GA4 측정 발화 검증 게이트)은 종합 뷰이며 정본과 어긋나므로 갱신 대상이다.
