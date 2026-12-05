# Getting AI Sarvesh's leads

AI Sarvesh asks interested visitors what they need, their budget, timeline, name and email/WhatsApp.
It handles four kinds of visitor: project clients, consulting, companies hiring developers, and recruiters hiring you.
A lead is saved as soon as the visitor shares any detail (status `partial`), and becomes `complete`
when it has a name plus email or phone. One row per chat, updated as the chat goes on, with the full transcript.

- **Supabase (main store)**: run `supabase/leads.sql` once in the SQL editor, then set `SUPABASE_URL` and
  `SUPABASE_SERVICE_ROLE_KEY` (in `.env.local` and in Vercel). See every lead in Table editor → `portfolio_leads`.
  Tick `followed_up` once you've replied.
- **On your computer** (`npm run dev`): each chat is also saved as `leads/<chat id>.json`.
- **Instant alert (optional)**: set `LEAD_WEBHOOK_URL` to get one message when a lead is complete. Pick one:

## Option A: Google Sheet (recommended, free)
1. Create a Google Sheet. Row 1: `at | type | name | contact | company | need | budget | timeline | transcript`
2. Extensions → Apps Script, paste this and save:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSheet().appendRow([d.at, d.type, d.name, d.contact, d.company, d.need, d.budget, d.timeline, d.transcript]);
     MailApp.sendEmail(Session.getActiveUser().getEmail(), "New lead: " + d.name, d.need + "\n\n" + d.contact);
     return ContentService.createTextOutput("ok");
   }
   ```
3. Deploy → New deployment → type **Web app**, Execute as **Me**, Who has access **Anyone** → Deploy.
4. Copy the web app URL into `LEAD_WEBHOOK_URL`. You get a new row and an email for every lead.

## Option B: Discord (instant phone notification, free)
Server settings → Integrations → Webhooks → New webhook → Copy URL → put it in `LEAD_WEBHOOK_URL`.

## Option C: Slack
Create an Incoming Webhook for a channel and put its URL in `LEAD_WEBHOOK_URL`.

## Training the AI
Edit `content/ai-training.ts`: tone, FAQ answers, budget buttons, what to collect, and what never to say.
Your projects, journey and services come from `content/profile.ts` automatically.
