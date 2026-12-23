undefined

v0.3.28: authenticated /pilot/cards POST creator lifetime registration cap 100 → 500, including transferred cards. Existing-card retries and duplicate creation-number protection are unchanged. GET /pilot/collection returns creatorLimit:500; cap error returns CREATOR_LIMIT. No D1/R2 schema or data migration, wallet or listing change. Deploy via the existing main Workers Builds integration and verify GET /version.
