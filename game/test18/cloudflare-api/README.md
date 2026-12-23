undefined

v0.3.28: authenticated /pilot/cards POST creator lifetime registration cap 100 → 500, including transferred cards. Existing-card retries and duplicate creation-number protection are unchanged. GET /pilot/collection returns creatorLimit:500; cap error returns CREATOR_LIMIT. No D1/R2 schema or data migration, wallet or listing change. Deploy via the existing main Workers Builds integration and verify GET /version.

### v0.3.29
Authenticated POST `/pilot/tower-quests`: view/claim daily and weekly dice rewards. Server-side event progress, unique period claims, monthly dice ledger integrated into live tower CAS; no daily automatic grant. New D1 tables created on demand. No binding changes.

### v0.3.30
Seven daily quests (choose five) and five weekly (choose three). Added authenticated activity records for local training completion and market visits, per-player unique activity keys and atomic reward cap. Training remains client-reported; no binding changes.
