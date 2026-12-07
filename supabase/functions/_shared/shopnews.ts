// 동네 가게 소식 관리자 알림 — DB 처리 (cron-daily가 하루 한 번 부른다). 표 shop_news는 서비스 키로만 읽는다 (마이그레이션 24 · 25).
// 발송 스위치(kakao_enabled) · 카카오 키 · 카카오 알림 처리방침 시행일을 법령 변경 알림(lawapi.ts)과 똑같이 따른다.
import type { Db } from './db.ts';
import * as K from './kakao.ts';
import { alertedOn, SHOP_NEWS_ALERT_KEY, shopNewsAlertText } from './shopnews-core.ts';

export interface ShopNewsAlertSummary {
  pending: number;
  /** 알림을 받은 관리자 수 */
  notified: number;
  /** 보내지 않은 까닭 (보냈거나 보낼 것이 없으면 null) */
  skipped: string | null;
}

export async function alertPendingShopNews(db: Db, today: string): Promise<ShopNewsAlertSummary> {
  const { data: rows, error } = await db.from('shop_news').select('created_at').eq('status', 'pending');
  if (error) throw error;
  const pending = (rows ?? []).map((r) => r.created_at);
  if (!pending.length) return { pending: 0, notified: 0, skipped: null };
  const { data: mark } = await db.from('app_settings').select('value').eq('key', SHOP_NEWS_ALERT_KEY).maybeSingle();
  const text = shopNewsAlertText(pending, alertedOn(mark?.value), today, Date.now());
  if (!text) return { pending: pending.length, notified: 0, skipped: '오늘 이미 알림' };

  const sw = await db.from('app_settings').select('value').eq('key', 'kakao_enabled').maybeSingle();
  if (sw.data?.value !== true || !K.kakaoConfigured() || today < K.KAKAO_POLICY_FROM) return { pending: pending.length, notified: 0, skipped: '카카오 발송 꺼짐' };
  const { data: admins } = await db.from('admins').select('user_id');
  const ids = (admins ?? []).map((a) => a.user_id);
  const { data: linked } = ids.length ? await db.from('kakao_links').select('user_id').in('user_id', ids) : { data: [] };
  let notified = 0;
  for (const l of linked ?? []) {
    try {
      await K.sendMemo(db, l.user_id, text, '/admin');
      notified++;
      await K.recordAdminSend(db, l.user_id, 'shopNews', today);
    } catch (e) {
      if (e instanceof K.KakaoError && e.code === 'TOKEN_EXPIRED') await K.recordResult(db, l.user_id, today, e);
    }
  }
  // 한 명이라도 받았으면 오늘은 끝 (못 받았으면 다음 실행 때 다시)
  if (notified) await db.from('app_settings').upsert({ key: SHOP_NEWS_ALERT_KEY, value: today, note: '동네 가게 소식 관리자 알림을 마지막으로 보낸 날 (cron-daily)', updated_at: new Date().toISOString() });
  return { pending: pending.length, notified, skipped: notified ? null : '카카오톡을 연결한 관리자 없음 또는 발송 실패' };
}
