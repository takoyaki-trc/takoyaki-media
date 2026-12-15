# Takomin Chronicle API — bootstrap v0.1.0
Existing Worker: takomin-chronicle-api
Repository: takoyaki-trc/takoyaki-media
Production branch: main
Root directory: cloudflare/takomin-chronicle-api
Build command: empty
Deploy command: npx wrangler deploy
Build watch paths: cloudflare/takomin-chronicle-api/** (if available)
Disable non-production branch builds until isolated preview resources are configured.
DB and CARD_IMAGES bind to existing resources. Keep ADMIN_KEY only as an encrypted runtime secret in Cloudflare; do not commit or put in build variables. GET /health reports binding presence without storage requests. GET / and authenticated POST /test provide a bounded temporary-data diagnostic. No production player-save or trade API is enabled. Verify deployed version and bindings before introducing game writes.
