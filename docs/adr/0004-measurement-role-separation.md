# 측정 책임을 도구별로 분리한다 (분자=Supabase, 분모=GA4, 정성=Clarity)

> **개정(2026-06-05) — ADR-0006:** 아래 "분모=GA4" 결정은 [ADR-0006](0006-engaged-denominator-ground-truth-supabase-events.md)으로 개정되어 **분모 ground truth = Supabase `events`**가 되었다. 측정을 도구별로 역할분리한다는 이 ADR의 핵심 원칙(분자=Supabase · 분모≠분자 · 정성=Clarity)은 유지되고, **분모의 sink만 GA4 → Supabase events로 바뀐다.** 따라서 아래의 GA4 이벤트 스키마와 "GA4 측정 발화 검증" 게이트는 역사적 기록이며, 현행 분모 정본·DoD 게이트는 ADR-0006을 따른다.

가설 검증에 필요한 측정을 세 도구로 역할 분리한다. **분자(유효 문의)의 ground truth는 Supabase에 저장된 리드를 사람이 보고 센다. 분모(관심 세션)는 GA4 이벤트로 집계한다. 정성 진단은 Microsoft Clarity로 본다.** 대안은 단일 도구로 funnel 전체를 재려는 것이었으나, GA4의 `form_submit` 수는 "유효 문의 수"가 아니다 — 유효 문의는 사람이 Supabase를 보고 판별·집계해야 하므로 분자의 출처를 GA4로 두면 측정이 오염된다.

도구 선택에서 GA4 + Clarity로 기운 결정적 이유는 **수요 판단 소유자가 이미 둘을 사용 중**이라는 점이다 — funnel 정밀도보다 그 대시보드와의 정합성을 택했다. 한국 PIPA에는 유럽식 쿠키 동의 배너 의무가 사실상 없고, 진짜 동의 트리거는 폼에서 회사/담당자 정보를 Supabase에 저장하는 행위이므로 쿠키리스 도구의 배너 회피 이점은 한국에선 거의 0이다.

## GA4 이벤트 스키마

- `engaged_intent` — 관심 세션 분모 신호. CTA 클릭 **또는** 문의 폼 입력 시작 시 1회 발화.
- `form_submit` — 폼 제출 시 발화. **유효 문의 수가 아님** — Supabase 리드를 사람이 보고 판별한 것이 분자다.

## 유효 문의 판별 (하이브리드)

폼에서 1차 자동 거름(형식·필수값) + 사람이 Supabase에서 최종 판별. 거를 대상:
- **가짜**: 회사명 "ㅁㄴㅇㄹ" / `test@test.com` 등 식별 불가 → 조건(1) 실패
- **경쟁사 정탐**: 형식상 통과해 보여도 도입 의사 부재 → 사람이 최종 기각

## Considered Options

- **도구별 역할 분리 (채택)**: 분자=Supabase ground truth, 분모=GA4, 정성=Clarity. 수요 판단 소유자 대시보드와 정합.
- **단일 도구 funnel (기각)**: GA4 하나로 분자·분모 모두. `form_submit`을 유효 문의로 오집계하게 됨.

## Consequences

- 빌더 DoD의 "GA4 측정 발화 검증"(`engaged_intent`/`form_submit`이 실제로 쏘는지)은 **완료 필수 게이트**다.
- PIPA 동의는 **최소 법적 요건**만, 전화번호는 **선택** 수집(수집항목 최소화 → PIPA 부담·이탈률 모두 유리).
- 저트래픽 POC라 GA4 샘플링·지연은 실질 문제 아님.
