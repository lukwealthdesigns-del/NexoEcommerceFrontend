# NexoEcommerce implementation notes

## Product video uploads

- Product video upload now uses `POST /products/{product_id}/video`.
- The API validates the uploaded file, stages it on the shared uploads volume and enqueues a durable `media.video` job.
- The worker transfers the staged file to Cloudinary (or the configured local storage fallback) and attaches the resulting URL and thumbnail to the product.
- The frontend upload manager survives route changes, reports transfer progress, then polls `GET /products/{product_id}/video/status` while background processing completes.
- Video-only product creation also stages and queues the video rather than holding the create request open for Cloudinary processing.

## Awards

- Competition criteria now calculate additive points (`qualifying metric value × points per unit`) instead of normalizing every criterion to a 0–100 scale.
- Published awards automatically enroll active, non-suspended, non-deleted users in the configured audience.
- Audience filters: all active users, members with listed products, verified sellers, and active Premium members.
- Admins can choose in-app notifications, email, both, or neither. Email delivery is queued through the existing worker.
- Admins can create a draft from supported natural-language descriptions. Supported metric families include followers, product listings, completed orders, units sold, buyers, ratings and verified reviews. The generated draft should be reviewed before publishing.
- The public overall leaderboard uses default all-time weights: 5 points per follower, 2 per approved product listing and 10 per delivered paid order. Its top 10 feed the existing landing-page seller carousel without changing the card layout; the data refreshes every 15 seconds.
- Award countdowns update every second; competition leaderboards refresh on the existing 15-second interval.

## Deployment

1. Back up the production database.
2. Deploy the backend and frontend together.
3. Run `alembic upgrade head` before starting the updated API. Migration `0005_award_notifications` adds `competitions.notification_settings`.
4. Ensure the API and worker share the configured uploads volume and that the worker process is running (`python -m app.worker`).
5. Configure Cloudinary credentials and an upload preset as already required by the deployment. Confirm the proxy permits request bodies up to the configured video limit.
6. Test one small and one large video upload, then confirm the product's `videos`, `has_video` and `video_thumbnail` fields are populated after worker completion.
7. Test award creation, audience selection, notifications and leaderboard updates in staging before publishing production awards.

## Verification performed for this source update

- Python source compilation and AST parsing passed.
- Changed JSX/JavaScript files passed TypeScript's syntax transpilation check.
- Full backend runtime tests and the production frontend build were not run in this environment because backend test dependencies (including `bcrypt`/`psycopg2`) and frontend `node_modules` are not installed.

## Premium auto-entry and personal scorecards

- Active Premium members are automatically entered into every published challenge, regardless of the admin's additional audience filter; no manual join action is required.
- A Premium member who upgrades while a challenge is upcoming or live is automatically enrolled on their next authenticated awards or scorecard request.
- Every authenticated account can view its personal all-time points breakdown in the user dashboard: followers (5 points each), approved products (2 each), and delivered paid orders (10 each), plus challenge score/rank and practical improvement tips.
- Award countdowns use the API server timestamp to compensate for client clock drift and tick once per second.

## Award transparency UI implementation (2026-12-31)

- Preserved the Premium sellers carousel design and added each seller's overall rank, combined points, last-calculated time, and expandable category-by-category calculation explanations.
- Added expandable calculation explanations to each category competition leaderboard, including the podium standings list and the separate Award Section leaderboard.
- Added a public `/awards/transparency` page describing overall award eligibility, metric definitions, points per unit, published competition criteria, rule lock timing, and pre-start rule-change history.
- Added private score-history display to the user dashboard.
- Added an administrator reason field for pre-start published-award changes and requires a reason when saving manual judge scores.

Validation: Source edits were reviewed and the matching backend Python syntax passed. A complete Vite build was not possible because npm dependency installation did not complete in this environment.
