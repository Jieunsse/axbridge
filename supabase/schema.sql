-- 리드(강사 매칭 문의) 저장 테이블 — 분자(유효 문의) ground truth의 원천.
-- 실행: Supabase 대시보드 > SQL Editor 에 붙여넣고 Run.
-- 쓰기 경로: anon key + RLS insert-only (POC). 읽기는 사람이 콘솔에서.

create table if not exists public.leads (
  id           uuid        primary key default gen_random_uuid(),
  created_at   timestamptz not null    default now(),
  company      text        not null,
  name         text        not null,
  email        text        not null,
  phone        text        not null    default '',
  dept         text        not null    default '',
  msg          text        not null    default '',
  topics       text[]      not null
);

-- RLS: anon은 insert만, select 불가(리드 열람은 사람이 콘솔/서비스롤로만).
alter table public.leads enable row level security;

drop policy if exists "anon can insert leads" on public.leads;
create policy "anon can insert leads"
  on public.leads for insert
  to anon
  with check (true);


-- 상호작용 신호(관심 세션 측정) 저장 테이블 — 분모(관심 세션) 집계 ground truth의 원천.
-- 분모 = count(distinct session_id) where engaged. engaged=false(진단용)는 제외.
create table if not exists public.events (
  id          uuid        primary key default gen_random_uuid(),
  created_at  timestamptz not null    default now(),
  session_id  text        not null,                    -- 탭 단위 익명 식별자(리드와 무관)
  type        text        not null,                    -- 'cta_click' | 'form_start' | 'form_submit' | 'scroll_depth'
  engaged     boolean     not null                     -- 관심 세션(분모)에 드는 신호인지 — 저장 시점에 굳힌 판정
);

create index if not exists events_session_idx on public.events (session_id);

-- RLS: leads와 동일 — anon은 insert만, 읽기는 사람이 콘솔/서비스롤로만.
alter table public.events enable row level security;

drop policy if exists "anon can insert events" on public.events;
create policy "anon can insert events"
  on public.events for insert
  to anon
  with check (true);
