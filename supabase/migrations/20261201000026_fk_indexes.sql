-- 마이그레이션 26: 외래 키 색인 5개 (2026-12-01 마지막 점검 — Supabase 성능 점검 'unindexed foreign keys')
-- 지금 표들이 작아 속도 차이는 거의 없지만, 사용자 탈퇴 등으로 참조 행을 지울 때 표 전체를 훑지 않게 미리 둔다.
-- 데이터 · 권한 · 화면 변화 없음.

create index if not exists calendar_feeds_created_by_idx on public.calendar_feeds (created_by);
create index if not exists event_alerts_updated_by_idx on public.event_alerts (updated_by);
create index if not exists job_applicants_workplace_id_idx on public.job_applicants (workplace_id);
create index if not exists shop_news_reviewed_by_idx on public.shop_news (reviewed_by);
create index if not exists terms_consents_terms_version_idx on public.terms_consents (terms_version);
