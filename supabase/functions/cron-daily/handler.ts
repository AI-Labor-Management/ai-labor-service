// Edge Function `cron-daily` — 하루 1번(pg_cron) 기한 알림을 만들고 보관 기간을 정리한다 (verify_jwt = false, x-cron-secret 검사)
// 알림 규칙(11_F4): 30·7·3일 전 + 당일, 매달 반복(급여일)은 3일 전·당일, 기한이 지나면 다음 날 한 번 위험 알림.
// 동네 행사(2026-11-15~, 운영자 결정으로 11-22 예정을 앞당김): 행사 알림을 켠 사업장은 그 지역 축제·행사 중 3일 뒤 · 내일 시작하는 것을 같은 알림에 더한다 (_shared/eventalerts*.ts).
// 채널: 앱 안 알림은 늘 쌓는다. 카카오톡(나에게 보내기)은 키(KAKAO_REST_KEY·KAKAO_CLIENT_SECRET)가 있고
//       사장님이 연결했을 때만 같은 내용을 한 번 보낸다 (_shared/kakao.ts). 아니면 발송 기록에 'not-connected'.
// 동네 가게 소식(2026-11-30~): 관리자 확인을 기다리는 소식이 있으면 하루 한 번 카카오톡을 연결한 관리자에게 알린다 (_shared/shopnews*.ts).
import { engine as E } from '../_shared/engine.ts';
import { kstToday, loadWorkplace, must, serviceClient } from '../_shared/db.ts';
import { corsHeaders, handleError, HttpError, json } from '../_shared/http.ts';
import * as K from '../_shared/kakao.ts';
import { dataGoKrConfigured, ensureHolidays, syncHolidays, tourEvents } from '../_shared/datagokr.ts';
import { allEventRegions } from '../_shared/eventalerts.ts';
import { EVENT_ALERT_POLICY_FROM, eventAlertKey, eventAlertText, pickEventAlerts } from '../_shared/eventalerts-core.ts';
import { lastLawWatchAt, lawApiConfigured, runLawWatch } from '../_shared/lawapi.ts';
import { alertPendingShopNews } from '../_shared/shopnews.ts';

export async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders(req) });
  try {
    const db = serviceClient();
    const secret = req.headers.get('x-cron-secret') ?? '';
    const { data: ok, error } = await db.rpc('verify_cron_secret', { p_secret: secret });
    if (error) throw error;
    if (!ok) throw new HttpError(401, 'cron 비밀 값이 맞지 않아요');

    const today = kstToday();
    // 공휴일: 매달 1일, 또는 내년 자료가 아직 없으면 특일정보 API로 올해·내년을 받아 둔다 (실패해도 알림은 계속)
    let holidaySync: unknown = null;
    if (dataGoKrConfigured()) {
      const year = Number(today.slice(0, 4));
      const { count } = await db.from('holidays_api').select('date', { count: 'exact', head: true }).gte('date', `${year + 1}-01-01`);
      if (today.endsWith('-01') || !count) {
        try {
          holidaySync = await syncHolidays(db, year);
        } catch (e) {
          holidaySync = { error: String(e instanceof Error ? e.message : e).slice(0, 300) };
        }
      }
    }
    await ensureHolidays(db);
    const kakaoSwitch = (await must(db.from('app_settings').select('value').eq('key', 'kakao_enabled')))[0]?.value === true;
    const kakaoOn = kakaoSwitch && K.kakaoConfigured();
    const linked = new Set(kakaoOn ? (await must(db.from('kakao_links').select('user_id'))).map((l) => l.user_id) : []);
    const workplaces = await must(db.from('workplaces').select('id, owner_id, base_date_override'));
    // 동네 행사 알림을 켠 사업장의 지역 (처리방침 변경 시행일부터, 행사 자료 키가 있을 때만)
    const eventRegions = dataGoKrConfigured() && today >= EVENT_ALERT_POLICY_FROM ? await allEventRegions() : new Map();
    let eventErrors = 0;
    const summary: { workplaceId: string; alerts: number; events: number; skipped: number; kakao: 'sent' | 'failed' | 'not-connected' | null }[] = [];
    for (const wp of workplaces) {
      // 기준일을 고정한 데모 사업장은 그 날짜로 계산한다
      const base = wp.base_date_override ?? today;
      const { state } = await loadWorkplace(db, wp.id, today);
      const due = E.computeDeadlines(state, base).filter(
        (d) => d.status !== 'done' && d.status !== 'onboarding' && (d.alerts.includes(base) || d.days === -1),
      );
      let skipped = 0;
      const fresh: typeof due = [];
      for (const d of due) {
        // 같은 기한·같은 날에는 한 번만 (unique 제약)
        const { error: e1 } = await db.from('notification_log').insert({ workplace_id: wp.id, deadline_key: d.key, channel: 'inApp', sent_on: base, status: 'delivered' });
        if (e1) {
          skipped++;
          continue;
        }
        fresh.push(d);
      }
      // 동네 행사: 3일 뒤 · 내일 시작하는 행사 (같은 행사 · 같은 날은 한 번만). 행사 자료를 못 받아도 기한 알림은 그대로 보낸다
      const freshEvents: ReturnType<typeof pickEventAlerts> = [];
      const region = eventRegions.get(wp.id);
      if (region) {
        try {
          for (const p of pickEventAlerts(await tourEvents(region.sido, region.sigungu, base, 3), base)) {
            const { error: e2 } = await db.from('notification_log').insert({ workplace_id: wp.id, deadline_key: eventAlertKey(p.event, p.before), channel: 'inApp', sent_on: base, status: 'delivered' });
            if (!e2) freshEvents.push(p);
          }
        } catch {
          eventErrors++;
        }
      }
      let kakao: 'sent' | 'failed' | 'not-connected' | null = null;
      if (fresh.length || freshEvents.length) {
        const first = fresh[0];
        const dueText = first ? `오늘 처리할 노무 일 ${fresh.length}건: ${first.title} ${first.status === 'overdue' ? '(기한 지남)' : first.dLabel}${fresh.length > 1 ? ` 외 ${fresh.length - 1}건` : ''}` : '';
        const eventText = eventAlertText(freshEvents);
        const text = [dueText, eventText].filter(Boolean).join('\n');
        let detail = '카카오 연결 대기 — 보내지 않음';
        kakao = 'not-connected';
        if (kakaoOn && linked.has(wp.owner_id)) {
          try {
            await K.sendMemo(db, wp.owner_id, `[사람샘각] ${text}`, fresh.length ? '/owner/deadlines' : '/owner/work');
            await K.recordResult(db, wp.owner_id, base, null);
            kakao = 'sent';
            detail = '';
          } catch (e) {
            await K.recordResult(db, wp.owner_id, base, e);
            kakao = 'failed';
            detail = String(e instanceof Error ? e.message : e).slice(0, 200);
          }
        }
        const keys = [...fresh.map((d) => d.key), ...freshEvents.map((p) => eventAlertKey(p.event, p.before))];
        await db.from('notification_log').insert(
          keys.map((key) => ({ workplace_id: wp.id, deadline_key: key, channel: 'kakao', sent_on: base, status: kakao === 'sent' ? 'delivered' : kakao!, detail })),
        );
        if (dueText)
          await must(db.from('notifications').insert({ workplace_id: wp.id, recipient: 'owner', kind: 'dailyDigest', text: dueText, link: '/owner/deadlines', kakao_status: kakao }));
        if (eventText)
          await must(db.from('notifications').insert({ workplace_id: wp.id, recipient: 'owner', kind: 'eventAlert', text: eventText, link: '/owner/work', kakao_status: kakao }));
      }
      summary.push({ workplaceId: wp.id, alerts: fresh.length, events: freshEvents.length, skipped, kakao });
    }
    // 카카오 갱신 토큰은 2달 동안 안 쓰면 만료된다 — 만료 한 달 안쪽이면 오늘 미리 갱신해 둔다
    let kakaoRefreshed = 0;
    if (kakaoOn) {
      const soon = new Date(Date.now() + 31 * 86_400_000).toISOString();
      const stale = await must(db.from('kakao_links').select('user_id, last_sent_on').lt('refresh_expires_at', soon));
      for (const l of stale) {
        if (l.last_sent_on === today) continue;
        try {
          await K.refreshLink(db, l.user_id);
          kakaoRefreshed++;
        } catch (e) {
          // 만료·철회된 연결만 지운다 (다시 연결 안내). 일시 오류는 다음 날 다시 시도
          if (e instanceof K.KakaoError && e.code === 'TOKEN_EXPIRED') await db.from('kakao_links').delete().eq('user_id', l.user_id);
        }
      }
    }
    const { data: retention, error: re } = await db.rpc('run_retention');
    if (re) throw re;
    // 법령 변경 감지: 7일마다 계산에 쓰는 조문을 법제처 원문과 대조한다 (실패해도 다른 일은 끝난 뒤라 영향 없음)
    let lawWatch: unknown = null;
    if (lawApiConfigured() && Date.now() - (await lastLawWatchAt(db)) > 6.5 * 86_400_000) {
      try {
        const s = await runLawWatch(db, 'cron');
        lawWatch = { checked: s.checked, flagged: s.flagged, errors: s.errors, newly: s.newlyFlagged.length, notified: s.notified, ms: s.ms };
      } catch (e) {
        lawWatch = { error: String(e instanceof Error ? e.message : e).slice(0, 300) };
      }
    }
    // 동네 가게 소식: 확인을 기다리는 소식이 있으면 하루 한 번 관리자에게 카카오톡 (실패해도 다른 일은 끝난 뒤라 영향 없음)
    let shopNews: unknown = null;
    try {
      shopNews = await alertPendingShopNews(db, today);
    } catch (e) {
      shopNews = { error: String(e instanceof Error ? e.message : e).slice(0, 300) };
    }
    return json(req, { ok: true, date: today, workplaces: summary.length, summary, kakao: { on: kakaoOn, linked: linked.size, refreshed: kakaoRefreshed }, events: { regions: eventRegions.size, errors: eventErrors }, holidaySync, retention, lawWatch, shopNews });
  } catch (e) {
    return handleError(req, e);
  }
}
