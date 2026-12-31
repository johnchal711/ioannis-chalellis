# Ioannis Chalellis website AI agent — Stage 1 (local only)

**Nothing published. Live site untouched.** Original repo preserved.

## What was built
- `ai-agent.js` / `ai-agent.css` — floating assistant, bottom-right; mobile-friendly; accessible
  (aria labels, `role=log/dialog`, Esc to close, focus outlines, reduced-motion).
- English/Greek auto-detection (browser + typed/spoken Greek) with manual toggle.
- Text chat + voice input/output via browser Web Speech API where available, graceful fallback.
- Demo/offline mode (`WORKER_URL = ""`): canned answers from public site knowledge only —
  DBA in progress (never “Dr”), thesis, OpenClassrooms, Brilliant Club, Ariadni, Greek
  interpreting, services £497 / £995 / £1,995 / £750-per-month, contact johnchal711@gmail.com.
  No home address, family, taxi/Uber, property or phone data anywhere.
- Email enquiry + Book a call forms with explicit confirmation checkbox. Demo mode:
  enquiry opens a pre-filled email in the visitor's own mail app (nothing auto-sent);
  booking clearly states nothing is booked yet.
- `worker/` — Cloudflare Worker for Groq: key only as Worker secret `GROQ_API_KEY`,
  CORS restricted to the site origin + localhost, per-IP rate limit (20 / 10 min),
  1,000-char input cap, history cap, 500-token replies, system prompt with the same
  public knowledge and EN/EL rule. `/enquiry` and `/booking` are confirmation-first
  stubs returning “not connected yet” until Stage 3 providers are wired.

## Preview locally
```bash
cd ~/workspace/websites/ioannis-chalellis-ai-agent
python3 -m http.server 8000
# open http://localhost:8000/preview.html
```
Try: “What are your AI service prices?” · “Τι έρευνα κάνεις;” · 🎤 voice · 🔊 read-aloud ·
Email enquiry · Book a call. Resize to phone width to check mobile layout.

## Integrate into the real site (Stage 2, on branch `ai-agent-stage1`, after approval)
Add two lines to `index.html` — design/content otherwise unchanged:
```html
<link rel="stylesheet" href="ai-agent.css">   <!-- in <head>, after style.css -->
<script src="ai-agent.js"></script>          <!-- before </body>, after script.js -->
```
Copy `ai-agent.js` + `ai-agent.css` into the repo root on that branch. Do not merge/publish
without John's approval.

## Connect the AI backend (Stage 2)
1. Create free Groq account → API key (enter only via secure prompt, never chat/Git).
2. Create free Cloudflare account → install Wrangler, `wrangler login`.
3. In `worker/`: `wrangler secret put GROQ_API_KEY` (paste key there), then `wrangler deploy`.
4. Put the deployed `https://ioannis-chalellis-ai.<account>.workers.dev` URL into
   `WORKER_URL` in `ai-agent.js`, re-test, then ask John before publishing.

## Stage 3 (needs John's choices + approval)
- Email enquiries: choose provider (e.g. Resend/MailChannels free tier or Gmail API),
  verify sending domain/address, store key as Worker secret.
- Google Calendar booking: Google Cloud project + Calendar API credentials (Worker secrets),
  availability rules, confirmation email to visitor + John. Nothing booked without confirmation.

## Costs (free tiers, check current limits before launch)
- GitHub Pages: free. Cloudflare Workers: free tier ample for a personal site.
- Groq: free tier with rate limits; small model (`llama-3.1-8b-instant`) + caps above keep
  usage minimal. Voice uses the visitor's browser — free.
- Main risk is abuse: rate limit + CORS + input/token caps are in place; add Cloudflare
  Turnstile / KV rate limiting in Stage 2 if traffic grows.

## Credentials needed next (secure entry only, never in chat)
Groq API key · Cloudflare account access · (Stage 3) email provider + Google Calendar access.
