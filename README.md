# sarvesh.mulsetu.com — portfolio

A Next.js site built to win international clients:

- **Intro video** with captions, plus a live "your time / my time" clock that sells the follow-the-sun advantage
- **3 case studies** that tell problem → what I built → results, with real screenshots and a **Listen** button (narrated in your own voice once you create it in Gemini)
- **More work** grid with filters
- **Ask AI Sarvesh** (powered by Gemini): your photo as the avatar, a chat + voice assistant that answers only from your real work and pushes interested visitors to book a call
- **Packages in USD**, process, working hours, testimonials (hidden until you add real ones), about, contact

All text lives in **`content/profile.ts`**. Edit it and redeploy. The AI assistant reads the same file, so it never says anything that isn't on your site.

## Before you go live (checklist)

1. **Prices:** check the USD "from" prices in `content/profile.ts` → `packages`.
2. **Booking link:** create a free Cal.com or Calendly 20-minute event and put the link in `person.booking`. Until then, buttons open WhatsApp.
3. **Screenshots:** run `npx playwright install chromium` then `npm run shots`. It saves screenshots of your live products into `public/work/`. Swap in better ones (e.g. logged-in dashboards) any time; keep the same file names.
4. **Intro video:** record it with `INTRO_SCRIPT.md`, save as `public/intro/intro.mp4` + `public/intro/poster.jpg`.
5. **Photo:** add a square photo of yourself as `public/me.jpg` (hero + AI Sarvesh avatar). Until then an "SG" badge shows.
6. **Testimonials:** ask TLB, TrackMyStartup and Growwmatics for one or two sentences each. Add them to `testimonials` (real quotes only).

## Run locally

```bash
npm install
cp .env.example .env.local      # add GEMINI_API_KEY to try the AI assistant
npm run dev                      # http://localhost:3000
```

## Deploy to sarvesh.mulsetu.com on Vercel

1. Push this folder to a GitHub repo, then **Vercel → Add New → Project → import the repo**. Framework: Next.js (auto-detected).
2. **Settings → Environment Variables:** add `GEMINI_API_KEY`, `GEMINI_VOICE` and (once billing is on) `GEMINI_BILLING=on`.
3. **Settings → Domains:** add `sarvesh.mulsetu.com`. Vercel shows a CNAME record; add it where mulsetu.com's DNS is managed. Your current digital visiting card lives at that address, so either move the card to `card.mulsetu.com` first, or use `www.sarvesh...`/another subdomain for the portfolio and link the card from it.
4. Redeploy. Test the AI assistant on the live site.

## AI Sarvesh on Gemini

1. Get a key at **aistudio.google.com/apikey** and put it in `GEMINI_API_KEY`.
2. **Free tier rule:** Google does not allow the free tier in apps used by people in the **UK, EU/EEA and Switzerland**. The site respects this: until you set `GEMINI_BILLING=on`, visitors from those countries see "message me on WhatsApp" instead of the AI. Free-tier prompts may also be read by Google to improve its products, so don't rely on it for anything private.
3. **Recommended:** link a billing account to the key's project in AI Studio, set a small budget alert, and set `GEMINI_BILLING=on`. A portfolio chat with short answers usually costs very little, and paid prompts are not used to train Google's models.

## Your own voice (Gemini voice replication)

1. Record two clips in a quiet room: `sample.wav` (you talking naturally, 10–30 seconds) and `consent.wav` (you reading Google's consent sentence from ai.google.dev/gemini-api/docs/voice-replication).
2. Easiest: Google AI Studio → Generate speech → Voice replication, then copy the `voice_...` id. Or run `GEMINI_API_KEY=... npm run voice -- sample.wav consent.wav`.
3. Put the id in `GEMINI_VOICE`. Without it, a prebuilt Gemini voice (Charon) speaks; set `GEMINI_VOICE_ENABLED=off` to use the visitor's browser voice instead.
4. AI Sarvesh always says it is an AI when asked, and the chat is labelled as AI. Keep it that way: clients trust it more.

## Costs

- **Vercel:** free Hobby plan is fine to start.
- **AI assistant:** Gemini Flash-Lite for answers, rate-limited to 30 questions and 40 voice clips per visitor per 10 minutes. Free tier works outside the UK/EU; paid use is cheap. Check ai.google.dev/pricing for current rates.

## Credits

- The 3D globe uses [three.js](https://threejs.org/) (MIT License).
