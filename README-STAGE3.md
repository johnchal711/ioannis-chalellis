# Stage 3 — Google Calendar booking (not published)

Worker endpoints: `POST /availability`, `POST /booking` (existing `/chat`, `/enquiry` unchanged).
Availability: Europe/London, next 14 days, Mon–Sat 09:00–20:00, 30-minute meetings.
Slots are proposed adjacent to existing busy blocks — 1 hour before a busy start,
immediately before it, immediately after the busy end, and 1 hour after it —
deduplicated, future and free only. Only free/busy start/end times are read;
event titles/details are never fetched or shown to visitors.
Booking requires `confirmed: true`, name + email, rechecks the slot is still free,
then creates the event with the visitor as attendee and a Google Meet link.
If Google secrets are missing, both endpoints return `501 not_configured` clearly.

Configurable Worker vars (wrangler.toml `[vars]` / dashboard):
`GOOGLE_CALENDAR_ID=primary`, `WORK_START_HOUR=9`, `WORK_END_HOUR=20`,
`WORK_DAYS=1,2,3,4,5,6` (Mon=1…Sat=6), `MEETING_MINUTES=30`, `BOOKING_DAYS_AHEAD=14`.

## What John must do (never paste any key/secret in chat)

### 1. Google Cloud OAuth — get a refresh token
1. Go to https://console.cloud.google.com/ signed in as johnchal711@gmail.com.
2. Create/select a project, e.g. `ioannis-website`.
3. APIs & Services → Library → enable **Google Calendar API**.
4. APIs & Services → OAuth consent screen: External, app name `Ioannis Chalellis website`,
   your email as support/developer contact; add scope
   `https://www.googleapis.com/auth/calendar.events` and
   `https://www.googleapis.com/auth/calendar.freebusy`;
   add johnchal711@gmail.com as a test user (test mode is fine for your own calendar,
   but refresh tokens in test mode can expire after 7 days — publish the app to
   "In production" on the consent screen to avoid that; no Google review is needed
   for your own use of these scopes, you may see an "unverified app" warning to click through).
5. APIs & Services → Credentials → Create credentials → OAuth client ID →
   Application type **Web application**, name `website-worker`.
   Authorised redirect URI: `https://developers.google.com/oauthplayground`
6. Copy the **Client ID** and **Client secret** (keep them private, not in chat).
7. Go to https://developers.google.com/oauthplayground → gear icon (top right) →
   tick "Use your own OAuth credentials" → paste Client ID + Client secret.
8. Left panel: enter scope `https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.freebusy`
   → Authorize APIs → sign in as johnchal711@gmail.com → allow.
9. Click "Exchange authorization code for tokens" → copy the **Refresh token**
   (keep private, not in chat).

### 2. Cloudflare Worker secrets
Cloudflare dashboard → Workers & Pages → `ioannis-chalellis-ai` → Settings →
Variables and Secrets → Add variable, Production, tick **Secret**, one at a time:
- `GOOGLE_CLIENT_ID` = Client ID from step 6
- `GOOGLE_CLIENT_SECRET` = Client secret from step 6
- `GOOGLE_REFRESH_TOKEN` = Refresh token from step 9
Then "Add variable and deploy". Also add plain var `GOOGLE_CALENDAR_ID=primary`
if not already set. Tell Muse "done" — do not send the values.

### 3. Then Muse does
Deploy updated Worker, test `/availability` (adjacent slots, no titles) and a test
`/booking`, update the website branch, and ask John's approval before publishing live.

## Tests
`node --check` on Worker/frontend JS; `node test/calendar.test.mjs`
(mock busy Mon 15:00–16:00 → proposes 14:00, 14:30, 16:00, 17:00 UK).
