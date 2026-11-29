-- 마이그레이션 23 — 사업장 동네 (2026-11-30, 사람샘각 운영자 요청 "지역 상생부터")
-- 사장님이 근무 일정 '우리 동네 행사'에서 '직원 임금명세서에도 넣기'를 켜면, 고른 지역(시·도 · 시·군·구 코드와 이름)을 사업장에 저장한다.
-- 끄면 비운다. 직원이 명세서를 열면 아래 '이번 달 우리 동네' 띠가 이 지역의 한국관광공사 축제·행사를 보여 준다
-- (행사를 찾을 때는 지역 코드만 관광공사에 보낸다). 다음 단계(동네 가게 소식)도 같은 지역으로 묶는다.
-- 개인정보 처리방침 변경(2026-11-30 알림) 시행일 전에는 저장을 받지 않는다 — app_settings.workplace_area_from (알림 + 7일 = 2026-12-07).
-- 시행일을 바꿀 때는 이 값만 고치면 된다 (사람샘각 Privacy.tsx AREA_CHANGE 날짜도 함께).

alter table public.workplaces
  add column area_sido text check (area_sido is null or area_sido ~ '^[0-9]{2}$'),
  add column area_sido_name text not null default '' check (char_length(area_sido_name) <= 20),
  add column area_sigungu text check (area_sigungu is null or area_sigungu ~ '^[0-9]{3}$'),
  add column area_sigungu_name text not null default '' check (char_length(area_sigungu_name) <= 30),
  add constraint workplaces_area_sigungu_needs_sido check (area_sigungu is null or area_sido is not null);

comment on column public.workplaces.area_sido is '사업장 동네 — 시·도 코드(법정동 2자리). null = 명세서에 동네 행사를 넣지 않음';
comment on column public.workplaces.area_sigungu is '사업장 동네 — 시·군·구 코드(3자리). null = 시·도 전체';

insert into public.app_settings (key, value, note) values
  ('workplace_area_from', '"2026-12-07"'::jsonb, '사업장 동네(명세서 우리 동네 행사) 저장 시작일 — 개인정보 처리방침 개정 시행일 (2026-11-30 알림 + 7일)')
on conflict (key) do nothing;

/** 사업장 동네 저장 시작일 (처리방침 개정 시행일) */
create or replace function app.workplace_area_from() returns date
language sql stable security definer set search_path = '' as $$
  select coalesce((select (s.value #>> '{}')::date from public.app_settings s where s.key = 'workplace_area_from'), date '2026-12-07');
$$;

/** 시행일 전에는 동네를 새로 넣거나 바꾸지 못한다 (비우기는 언제나 됨) */
create or replace function app.guard_workplace_area() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.area_sido is not null
     and (tg_op = 'INSERT' or new.area_sido is distinct from old.area_sido or new.area_sigungu is distinct from old.area_sigungu)
     and app.kst_today() < app.workplace_area_from() then
    raise exception '우리 동네는 %부터 저장할 수 있어요 (개인정보 처리방침 변경 시행일)', app.workplace_area_from();
  end if;
  return new;
end $$;

create trigger workplaces_area_guard before insert or update of area_sido, area_sigungu on public.workplaces
  for each row execute function app.guard_workplace_area();
