// 동네 가게 소식 관리자 알림 — 계산만 (Deno · 시험 공용). DB는 shopnews.ts, 매일 보내기는 cron-daily. (2026-11-30)
// 확인을 기다리는 소식이 있으면 하루 한 번 카카오톡을 연결한 관리자에게 알린다. 다 처리하면 멈춘다.

/** 마지막으로 알린 날을 적어 두는 app_settings 키 (값: "YYYY-MM-DD") */
export const SHOP_NEWS_ALERT_KEY = 'shop_news_alerted_on';

const DAY_MS = 86_400_000;

/** 오늘 보낼 알림 글. 확인 대기가 없거나 오늘 이미 보냈으면 null.
 *  pendingCreatedAt: 확인 대기 소식들의 올린 시각(ISO), lastAlertOn: 마지막으로 알린 날, nowMs: 지금 */
export function shopNewsAlertText(pendingCreatedAt: string[], lastAlertOn: string | null, today: string, nowMs: number): string | null {
  if (!pendingCreatedAt.length || lastAlertOn === today) return null;
  const fresh = pendingCreatedAt.filter((t) => nowMs - Date.parse(t) < DAY_MS).length;
  const n = pendingCreatedAt.length;
  return `[사람샘각] 확인을 기다리는 동네 가게 소식 ${n}건${fresh && fresh < n ? ` (새로 ${fresh}건)` : ''} — 관리자 화면 ‘서비스 현황’에서 승인 · 반려해 주세요`;
}

/** app_settings 값(jsonb)에서 날짜 꺼내기 */
export const alertedOn = (v: unknown): string | null => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
