// 동네 가게 소식 관리자 알림 — 하루 한 번, 확인 대기 수와 새로 온 수 (2026-11-30)
import { describe, expect, it } from 'vitest';
import { alertedOn, SHOP_NEWS_ALERT_KEY, shopNewsAlertText } from '../../supabase/functions/_shared/shopnews-core';

const now = Date.parse('2026-12-08T00:10:00Z'); // KST 12-08 09:10 (cron-daily 시각 근처)
const today = '2026-12-08';
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();

describe('관리자 알림 글', () => {
  it('확인 대기가 없으면 보내지 않는다', () => {
    expect(shopNewsAlertText([], null, today, now)).toBeNull();
  });
  it('오늘 이미 보냈으면 보내지 않는다 (하루 한 번)', () => {
    expect(shopNewsAlertText([hoursAgo(2)], today, today, now)).toBeNull();
    expect(shopNewsAlertText([hoursAgo(2)], '2026-12-07', today, now)).not.toBeNull();
  });
  it('모두 새로 왔으면 건수만', () => {
    expect(shopNewsAlertText([hoursAgo(2), hoursAgo(20)], null, today, now)).toBe(
      '[사람샘각] 확인을 기다리는 동네 가게 소식 2건 — 관리자 화면 ‘서비스 현황’에서 승인 · 반려해 주세요',
    );
  });
  it('오래 기다린 것과 새로 온 것이 섞이면 새로 온 수를 덧붙인다', () => {
    const t = shopNewsAlertText([hoursAgo(2), hoursAgo(30), hoursAgo(60)], '2026-12-07', today, now);
    expect(t).toContain('3건 (새로 1건)');
  });
  it('새로 온 것이 없어도 기다리는 것이 있으면 매일 다시 알린다', () => {
    expect(shopNewsAlertText([hoursAgo(50)], '2026-12-07', today, now)).toContain('1건 —');
  });
  it('카카오톡 나에게 보내기 200자 안쪽', () => {
    const many = Array.from({ length: 120 }, (_, i) => hoursAgo(i));
    expect(shopNewsAlertText(many, null, today, now)!.length).toBeLessThanOrEqual(200);
  });
});

describe('마지막으로 보낸 날 읽기', () => {
  it('YYYY-MM-DD 문자열만 날짜로 본다', () => {
    expect(SHOP_NEWS_ALERT_KEY).toBe('shop_news_alerted_on');
    expect(alertedOn('2026-12-07')).toBe('2026-12-07');
    expect(alertedOn('')).toBeNull();
    expect(alertedOn(null)).toBeNull();
    expect(alertedOn(20261207)).toBeNull();
  });
});
