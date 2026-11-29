-- 마이그레이션 24 — 동네 가게 소식 (2026-11-30, 사람샘각 '지역 상생' 2단계 — 운영자 "응, 이대로 진행")
-- 사람샘각에 가입하고 사업장 동네(마이그레이션 23)를 켠 가게 사장님이 한 줄 소식을 올리면(가게 이름 20자 · 소식 40자 · 기간 최대 31일 ·
-- 동백전 가맹점 표시), 관리자가 확인(승인)한 뒤 같은 시·군·구(동네를 시·도 전체로 고른 가게에는 같은 시·도) 다른 가게의
-- 임금명세서 '이번 달 우리 동네'에 하나씩 돌아가며 나간다. 사진 · 링크 · 전화번호 · 이메일은 받지 않는다(광고 · 스팸 줄이기).
-- 표는 직접 접근 없음 — 아래 함수(security definer)로만. 올린 가게가 동네를 끄면 그 가게 소식도 나가지 않는다.
-- 끝난 날 30일 뒤 자동 삭제(pg_cron), 사장님이 지우거나 탈퇴(사업장 삭제)하면 바로 삭제.
-- 개인정보 처리방침 변경(2026-11-30 알림) 시행일 전에는 올리기를 받지 않는다 — app_settings.shop_news_from (알림 + 7일 = 2026-12-07).

create table public.shop_news (
  id uuid primary key default gen_random_uuid(),
  workplace_id uuid not null references public.workplaces (id) on delete cascade,
  shop_name text not null check (char_length(shop_name) between 1 and 20),
  body text not null check (char_length(body) between 1 and 40),
  starts_on date not null,
  ends_on date not null,
  dongbaek boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text not null default '' check (char_length(review_note) <= 100),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (ends_on >= starts_on and ends_on - starts_on <= 31)
);
create index shop_news_workplace on public.shop_news (workplace_id, created_at desc);
create index shop_news_live on public.shop_news (status, ends_on);

alter table public.shop_news enable row level security;
-- 직접 접근 없음: 정책을 두지 않고 권한도 거둔다 (함수만 security definer로 다룬다)
revoke all on table public.shop_news from anon, authenticated;
grant all on table public.shop_news to service_role;

comment on table public.shop_news is '동네 가게 소식 — 가게가 올린 한 줄 소식. 관리자 승인 뒤 같은 동네 다른 가게 명세서에. 끝난 날 30일 뒤 자동 삭제';

insert into public.app_settings (key, value, note) values
  ('shop_news_from', '"2026-12-07"'::jsonb, '동네 가게 소식 올리기 시작일 — 개인정보 처리방침 개정 시행일 (2026-11-30 알림 + 7일)')
on conflict (key) do nothing;

/** 동네 가게 소식 올리기 시작일 (처리방침 개정 시행일) */
create or replace function app.shop_news_from() returns date
language sql stable security definer set search_path = '' as $$
  select coalesce((select (s.value #>> '{}')::date from public.app_settings s where s.key = 'shop_news_from'), date '2026-12-07');
$$;

/** 글 검사 — 인터넷 주소 · 이메일 · 전화번호는 받지 않는다 (사람샘각 src/adapters/shopNews.ts shopNewsTextOk와 같게) */
create or replace function app.shop_news_text_ok(p text) returns boolean
language sql immutable set search_path = '' as $$
  select p !~* '(https?://|www\.|[a-z0-9-]+\.(com|net|org|kr|co|me|io|ly|kakao)\y|@)'
     and p !~ '[0-9]{2,4}[- .]?[0-9]{3,4}[- .]?[0-9]{4}'
     and p !~ '\y1[0-9]{3}-[0-9]{4}\y';
$$;

/** 사장님 — 내 가게가 올린 소식과 올리기 시작일 */
create or replace function public.owner_shop_news() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'from', app.shop_news_from(),
    'open', app.kst_today() >= app.shop_news_from(),
    'items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', n.id, 'shopName', n.shop_name, 'text', n.body, 'startsOn', n.starts_on, 'endsOn', n.ends_on, 'dongbaek', n.dongbaek,
        'status', n.status, 'reviewNote', nullif(n.review_note, ''), 'createdAt', n.created_at) order by n.created_at desc)
      from public.shop_news n where n.workplace_id = app.my_workplace_id()), '[]'::jsonb));
$$;

/** 사장님 — 소식 올리기 (관리자 확인 대기로 들어간다) */
create or replace function public.create_shop_news(p_shop_name text, p_text text, p_starts_on date, p_ends_on date, p_dongbaek boolean)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_wp uuid := app.my_workplace_id();
  v_today date := app.kst_today();
  v_name text := btrim(coalesce(p_shop_name, ''));
  v_body text := btrim(coalesce(p_text, ''));
  v_id uuid;
begin
  if v_wp is null then
    raise exception '사업장을 먼저 만들어 주세요' using errcode = '42501';
  end if;
  if v_today < app.shop_news_from() then
    raise exception '동네 가게 소식은 %부터 올릴 수 있어요 (개인정보 처리방침 변경 시행일)', app.shop_news_from() using errcode = '22023';
  end if;
  if (select w.area_sido from public.workplaces w where w.id = v_wp) is null then
    raise exception '먼저 근무 관리 ''우리 동네 행사''에서 직원 임금명세서에 동네를 켜 주세요' using errcode = '22023';
  end if;
  if char_length(v_name) not between 1 and 20 then
    raise exception '가게 이름은 1~20자로 적어 주세요' using errcode = '22023';
  end if;
  if char_length(v_body) not between 1 and 40 then
    raise exception '소식은 1~40자로 적어 주세요' using errcode = '22023';
  end if;
  if not app.shop_news_text_ok(v_name || ' ' || v_body) then
    raise exception '인터넷 주소 · 전화번호 · 이메일은 넣을 수 없어요' using errcode = '22023';
  end if;
  if p_starts_on is null or p_starts_on < v_today or p_starts_on > v_today + 60 then
    raise exception '시작일은 오늘부터 60일 안으로 골라 주세요' using errcode = '22023';
  end if;
  if p_ends_on is null or p_ends_on < p_starts_on or p_ends_on - p_starts_on > 31 then
    raise exception '기간은 시작일부터 최대 31일이에요' using errcode = '22023';
  end if;
  if (select count(*) from public.shop_news n where n.workplace_id = v_wp and n.status <> 'rejected' and n.ends_on >= v_today) >= 2 then
    raise exception '확인 중이거나 나가는 중인 소식은 2개까지예요' using errcode = '22023';
  end if;
  insert into public.shop_news (workplace_id, shop_name, body, starts_on, ends_on, dongbaek)
  values (v_wp, v_name, v_body, p_starts_on, p_ends_on, coalesce(p_dongbaek, false))
  returning id into v_id;
  return jsonb_build_object('id', v_id);
end $$;

/** 사장님 — 내 소식 지우기 (바로 삭제) */
create or replace function public.delete_shop_news(p_id uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.shop_news n where n.id = p_id and n.workplace_id = app.my_workplace_id();
$$;

/** 명세서 — 내 가게(사장님) 또는 내가 직원인 가게(p_employee_id)와 같은 동네의, 승인된 다른 가게 소식 (지급일부터 5주 안에 열린 것, 20개까지).
 *  동네를 켜지 않은 가게에는 주지 않는다. 가게를 가리키는 정보는 가게 이름뿐 */
create or replace function public.payslip_shop_news(p_on date, p_employee_id uuid default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  v_wp uuid;
  v_sido text;
  v_sgg text;
begin
  if p_on is null then
    return '[]'::jsonb;
  end if;
  if p_employee_id is not null then
    select e.workplace_id into v_wp from public.employees e
     where e.id = p_employee_id and e.user_id = (select auth.uid()) and e.account_status = 'joined';
  else
    v_wp := app.my_workplace_id();
  end if;
  if v_wp is null then
    return '[]'::jsonb;
  end if;
  select w.area_sido, w.area_sigungu into v_sido, v_sgg from public.workplaces w where w.id = v_wp;
  if v_sido is null then
    return '[]'::jsonb;
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', s.id, 'shopName', s.shop_name, 'text', s.body, 'startsOn', s.starts_on, 'endsOn', s.ends_on, 'dongbaek', s.dongbaek) order by s.created_at)
    from (
      select n.* from public.shop_news n join public.workplaces w on w.id = n.workplace_id
       where n.status = 'approved' and n.workplace_id <> v_wp
         and w.area_sido = v_sido and (v_sgg is null or w.area_sigungu = v_sgg)
         and n.ends_on >= p_on and n.starts_on <= p_on + 35
       order by n.created_at
       limit 20
    ) s), '[]'::jsonb);
end $$;

/** 관리자 — 확인할 소식 (확인 대기 먼저, 100개까지). 부른 기록을 남긴다 */
create or replace function public.admin_shop_news() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not app.is_admin() then
    raise exception '관리자만 볼 수 있어요' using errcode = '42501';
  end if;
  insert into public.admin_access_log (admin_id, screen) values ((select auth.uid()), 'admin_shop_news');
  return coalesce((
    select jsonb_agg(x.j order by x.pending desc, x.created_at desc)
    from (
      select n.status = 'pending' as pending, n.created_at,
             jsonb_build_object('id', n.id, 'shopName', n.shop_name, 'text', n.body, 'startsOn', n.starts_on, 'endsOn', n.ends_on, 'dongbaek', n.dongbaek,
               'status', n.status, 'reviewNote', nullif(n.review_note, ''), 'createdAt', n.created_at, 'reviewedAt', n.reviewed_at,
               'area', btrim(coalesce(w.area_sido_name, '') || ' ' || coalesce(w.area_sigungu_name, ''))) as j
        from public.shop_news n join public.workplaces w on w.id = n.workplace_id
       order by (n.status = 'pending') desc, n.created_at desc
       limit 100
    ) x), '[]'::jsonb);
end $$;

/** 관리자 — 승인 또는 반려(사유) */
create or replace function public.review_shop_news(p_id uuid, p_approve boolean, p_note text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_status text;
begin
  if not app.is_admin() then
    raise exception '관리자만 할 수 있어요' using errcode = '42501';
  end if;
  update public.shop_news
     set status = case when p_approve then 'approved' else 'rejected' end,
         review_note = left(btrim(coalesce(p_note, '')), 100),
         reviewed_at = now(),
         reviewed_by = (select auth.uid())
   where id = p_id
  returning status into v_status;
  if v_status is null then
    raise exception '없는 소식이에요' using errcode = 'P0002';
  end if;
  insert into public.admin_access_log (admin_id, screen) values ((select auth.uid()), 'review_shop_news');
  return jsonb_build_object('id', p_id, 'status', v_status);
end $$;

/** 끝난 날 30일 뒤 삭제 (pg_cron 매일 00:35 UTC = 09:35 KST) */
create or replace function app.purge_shop_news() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  n integer;
begin
  delete from public.shop_news s where s.ends_on + 30 < app.kst_today();
  get diagnostics n = row_count;
  return n;
end $$;
select cron.schedule('shop-news-purge', '35 0 * * *', 'select app.purge_shop_news()');

revoke all on function app.shop_news_from(), app.shop_news_text_ok(text), app.purge_shop_news() from public, anon, authenticated;
revoke all on function public.owner_shop_news(), public.create_shop_news(text, text, date, date, boolean), public.delete_shop_news(uuid),
  public.payslip_shop_news(date, uuid), public.admin_shop_news(), public.review_shop_news(uuid, boolean, text) from public, anon;
grant execute on function public.owner_shop_news(), public.create_shop_news(text, text, date, date, boolean), public.delete_shop_news(uuid),
  public.payslip_shop_news(date, uuid), public.admin_shop_news(), public.review_shop_news(uuid, boolean, text) to authenticated;
