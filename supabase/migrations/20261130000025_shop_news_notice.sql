-- 마이그레이션 25: 동네 가게 소식 알림 (2026-11-30 운영자 "응, 만들어 줘")
-- 1) 관리자가 승인 · 반려하면 그 가게 사장님 앱 안 알림에 결과를 남긴다 (반려면 사유까지).
-- 2) 관리자 카카오톡 알림(확인 대기 소식이 있으면 하루 한 번, cron-daily)이 마지막으로 보낸 날을 app_settings에 적는다.
--    카카오톡 알림 내용은 관리자 본인 계정으로 가는 운영 알림이라 새 개인정보 항목이 없다.

insert into public.app_settings (key, value, note)
values ('shop_news_alerted_on', '""'::jsonb, '동네 가게 소식 관리자 알림을 마지막으로 보낸 날 (cron-daily)')
on conflict (key) do nothing;

/** 관리자 — 승인 또는 반려(사유). 결과를 그 가게 사장님 앱 안 알림으로 남긴다 */
create or replace function public.review_shop_news(p_id uuid, p_approve boolean, p_note text default '') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_status text;
  v_wp uuid;
  v_body text;
  v_from date;
  v_note text := left(btrim(coalesce(p_note, '')), 100);
begin
  if not app.is_admin() then
    raise exception '관리자만 할 수 있어요' using errcode = '42501';
  end if;
  update public.shop_news
     set status = case when p_approve then 'approved' else 'rejected' end,
         review_note = case when p_approve then '' else v_note end,
         reviewed_at = now(),
         reviewed_by = (select auth.uid())
   where id = p_id
  returning status, workplace_id, body, starts_on into v_status, v_wp, v_body, v_from;
  if v_status is null then
    raise exception '없는 소식이에요' using errcode = 'P0002';
  end if;
  insert into public.admin_access_log (admin_id, screen) values ((select auth.uid()), 'review_shop_news');
  perform app.push_notification(
    v_wp, 'owner', null, 'shopNews',
    case when p_approve
      then format('동네 가게 소식이 승인됐어요. %s월 %s일부터 같은 동네 다른 가게 명세서에 나가요: %s',
                  extract(month from v_from)::int, extract(day from v_from)::int, v_body)
      else format('동네 가게 소식이 반려됐어요%s: %s', case when v_note <> '' then format(' (사유: %s)', v_note) else '' end, v_body)
    end,
    '/owner/work');
  return jsonb_build_object('id', p_id, 'status', v_status);
end $$;

revoke all on function public.review_shop_news(uuid, boolean, text) from public, anon;
grant execute on function public.review_shop_news(uuid, boolean, text) to authenticated;
