NexoEcommerce adjusted source files

This archive contains the complete updated contents of every file changed for the requested adjustments.
Copy each file into the matching path in your project, replacing the existing file.

Changes included:
- Stop the homepage from rendering the raw product-list HTML; retain product-detail crawler previews.
- Invalidate the old offline service-worker cache and prevent stale homepage HTML caching.
- Connect the landing-page seller carousel to live award standings and profile links.
- Add horizontal award tabs, public live leaderboard, podium, profile photos, metric values, and Show More.
- Automatically enroll and notify active premium members when an award is published.
- Pass admin user statistics from the API service to the Admin Users page.
- Reset scroll position to the top on route navigation.
- Keep product-video uploads alive across in-app route changes and show upload percentage/progress.
- Correct the product-video endpoint to update the product using the existing backend PUT endpoint.

Important:
- Update/deploy the backend and frontend together.
- The upload manager continues while navigating inside the app, but a browser/tab close or device shutdown can still interrupt a normal HTTP upload. Truly resumable uploads across browser restarts require a separate resumable upload protocol.
- Build/test verification was limited by this environment: npm dependencies could not be fully installed, and backend pytest could not start because psycopg2 is missing. Python syntax compilation passed.
