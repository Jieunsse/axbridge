-- 수요 판단(부대표) 공급용 콘솔 쿼리 — Supabase 대시보드 > SQL Editor 에 붙여넣고 Run.
-- 경계: 우리(검증 도구)는 분모·분자 '숫자'를 공급할 뿐이다.
--   전환율 계산(나눗셈)·합격선·유효 문의 최종 판별·합격/기각 판정은 수요 판단(부대표) 몫.
--   그래서 이 파일에는 전환율(분자/분모)을 계산하는 쿼리를 의도적으로 넣지 않는다.
-- RLS: 두 테이블 모두 anon insert-only. 아래 select는 콘솔(서비스롤)에서만 동작한다.


-- ─────────────────────────────────────────────────────────────
-- 1. 분모 후보 — 관심 세션 수 (Engaged Sessions)
--    CTA 클릭 / 폼 입력 시작 / 폼 제출 중 하나라도 한 세션. engaged=false(스크롤 등 진단)는 제외.
--    부대표가 합격선의 '분모'로 쓸 수 있는 숫자. (전환율 계산은 부대표가 한다.)
-- ─────────────────────────────────────────────────────────────
select count(distinct session_id) as engaged_sessions
from public.events
where engaged;


-- ─────────────────────────────────────────────────────────────
-- 2. 분자 raw — 저장된 리드 수 (Stored Leads)
--    ⚠️ 유효 문의 수가 아니다. 저장된 리드 ≠ 유효 문의 — 가짜·경쟁사 정탐 제외는 사람(부대표)이
--    아래 5번으로 리드를 직접 보고 판별한다. 여기 숫자는 '판별 전' 상한이다.
-- ─────────────────────────────────────────────────────────────
select count(*) as stored_leads
from public.leads;


-- ─────────────────────────────────────────────────────────────
-- 3. 신호별 분해 (진단용)
--    분모 산식에는 안 들어가지만, 세션이 어디서 멈췄는지 보는 정성 보조.
--    engaged 신호(cta_click·form_start·form_submit)와 진단 신호(scroll_depth)가 한눈에.
-- ─────────────────────────────────────────────────────────────
select
  type,
  engaged,
  count(*)                     as event_count,
  count(distinct session_id)   as sessions
from public.events
group by type, engaged
order by engaged desc, event_count desc;


-- ─────────────────────────────────────────────────────────────
-- 4. 관심 세션 목록 (분모에 든 세션을 신호 구성과 함께)
--    한 세션이 어떤 engaged 신호들을 냈는지. 폼 제출까지 간 세션 식별 등에 사용.
-- ─────────────────────────────────────────────────────────────
select
  session_id,
  array_agg(distinct type order by type)              as signals,
  bool_or(type = 'form_submit')                       as reached_submit,
  min(created_at)                                      as first_seen
from public.events
where engaged
group by session_id
order by first_seen desc;


-- ─────────────────────────────────────────────────────────────
-- 5. 최근 리드 열람 (유효 문의 판별용)
--    부대표가 회사/담당자 식별 가능성·도입 의사를 보고 유효 여부를 직접 판정한다.
-- ─────────────────────────────────────────────────────────────
select
  created_at,
  company, name, email, phone, dept,
  topics,
  msg
from public.leads
order by created_at desc;
