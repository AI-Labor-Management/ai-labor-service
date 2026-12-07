-- 마이그레이션 27: 관리자 카카오톡 알림 기록 · 관리자 집계 '카톡 알림 발송' (2026-12-07 운영자 "응, 고쳐 줘")
-- 관리자 집계(admin_stats)의 kakaoSent는 사장님 알림 기록(notification_log)만 세서, 관리자에게 바로 가는 카톡
-- (법령 변경 확인 · 동네 가게 소식 확인 대기)은 보내도 0건으로 보였다. 보낸 카톡마다 한 줄 남기고 집계에 더한다.
--   · 서버(서비스 키)만 쓰고 읽는다 — 정책 없음(law_watch_runs와 같음). 받은 관리자와 종류 · 날짜만, 글 내용은 남기지 않는다.
--   · 사장님 기록처럼 90일 뒤 지운다(run_retention) → 화면 이름도 '최근 90일'.
--   · 사장님 쪽도 보낸 카톡 하나 = 1건으로 센다(전에는 카톡 하나에 묶인 기한 · 행사 수만큼 셌다).

create table public.admin_kakao_log (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete set null,
  kind text not null check (kind in ('lawWatch', 'shopNews')),
  sent_on date not null,
  created_at timestamptz not null default now()
);
comment on table public.admin_kakao_log is '관리자에게 보낸 카카오톡 알림 기록(법령 변경 · 동네 가게 소식 확인 대기) — 관리자 집계용, 90일 후 삭제(run_retention)';
create index admin_kakao_log_user_id_idx on public.admin_kakao_log (user_id);
alter table public.admin_kakao_log enable row level security;
revoke all on public.admin_kakao_log from anon, authenticated;
grant select, insert, delete on public.admin_kakao_log to service_role;

-- 지금까지 보낸 것 채우기: 법령 변경 알림은 실행 기록의 받은 관리자 수(notified)만큼(누가 받았는지는 기록 없음 → user_id 비움),
-- 동네 가게 소식 알림은 마지막으로 보낸 날(shop_news_alerted_on) 한 번(받은 관리자 수 기록 없음 → 1건).
insert into public.admin_kakao_log (kind, sent_on, created_at)
select 'lawWatch', (r.ran_at at time zone 'Asia/Seoul')::date, r.ran_at
from public.law_watch_runs r cross join lateral generate_series(1, r.notified)
where r.notified > 0 and r.ran_at > now() - interval '90 days';

insert into public.admin_kakao_log (kind, sent_on, created_at)
select 'shopNews', d, (d + time '09:00') at time zone 'Asia/Seoul'
from (select (value #>> '{}')::date as d from public.app_settings where key = 'shop_news_alerted_on' and jsonb_typeof(value) = 'string') s
where d > app.kst_today() - 90;

-- 90일 지난 관리자 카톡 기록도 지운다 (나머지는 그대로)
create or replace function public.run_retention() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_log integer;
  v_admin_kakao integer;
  v_guest integer;
  v_admin integer;
  v_ai integer;
  v_emp integer := 0;
  v_e record;
begin
  perform set_config('app.allow_purge', 'on', true);
  delete from public.notification_log where created_at < now() - interval '90 days';
  get diagnostics v_log = row_count;
  delete from public.admin_kakao_log where created_at < now() - interval '90 days';
  get diagnostics v_admin_kakao = row_count;
  delete from public.guest_consults where purge_after < app.kst_today();
  get diagnostics v_guest = row_count;
  delete from public.admin_access_log where at < now() - interval '1 year';
  get diagnostics v_admin = row_count;
  delete from public.ai_usage where day < app.kst_today() - 30;
  get diagnostics v_ai = row_count;
  for v_e in select id from public.employees where resign_date is not null and resign_date < app.kst_today() - interval '3 years' loop
    delete from public.payroll_lines where employee_id = v_e.id;
    delete from public.statement_deliveries where employee_id = v_e.id;
    delete from public.payroll_edits where employee_id = v_e.id;
    delete from public.employees where id = v_e.id;
    v_emp := v_emp + 1;
  end loop;
  return jsonb_build_object('notificationLog', v_log, 'adminKakaoLog', v_admin_kakao, 'guestConsults', v_guest, 'adminAccessLog', v_admin, 'aiUsage', v_ai, 'employees', v_emp, 'at', now());
end $$;

-- 관리자 집계: kakaoSent = 사장님에게 보낸 카톡(가게 · 날짜당 1건) + 관리자에게 보낸 카톡, kakaoSentAdmin = 그중 관리자
create or replace function public.admin_stats() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_owner_kakao bigint;
  v_admin_kakao bigint;
begin
  if not app.is_admin() then
    raise exception '관리자만 볼 수 있어요' using errcode = '42501';
  end if;
  insert into public.admin_access_log (admin_id, screen) values ((select auth.uid()), 'admin_stats');
  select count(*) into v_owner_kakao
    from (select distinct workplace_id, sent_on from public.notification_log where channel = 'kakao' and status = 'delivered') s;
  select count(*) into v_admin_kakao from public.admin_kakao_log;
  return jsonb_build_object(
    'workplaces', (select count(*) from public.workplaces),
    'employees', (select count(*) from public.employees),
    'joinedEmployees', (select count(*) from public.employees where account_status = 'joined'),
    'payrollsConfirmed', (select count(*) from public.payroll_months where status = 'confirmed'),
    'consults', (select count(*) from public.consult_requests),
    'guestConsults', (select count(*) from public.guest_consults),
    'notifications7d', (select count(*) from public.notifications where created_at > now() - interval '7 days'),
    'kakaoSent', v_owner_kakao + v_admin_kakao,
    'kakaoSentAdmin', v_admin_kakao,
    'settings', (select jsonb_object_agg(key, value) from public.app_settings)
  );
end $$;
comment on function public.admin_stats() is '관리자 화면 — 개인 데이터 없이 집계만. 호출은 접근 기록에 남는다. 카톡 발송은 최근 90일(사장님 + 관리자)';
