# Bin Ghannam Accountancy — Website

Next.js 15 (App Router) + React 19 marketing site.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Contact form — where submissions go

When a customer submits the contact form (`/contact`), the server delivers it to
**every channel you have configured**. Each is optional and independent — set up
one, two, or all three. Copy `.env.example` to `.env.local` and fill in values,
then restart the dev server.

### Option A — Google Sheet + email (recommended, free, fastest)

One Google Apps Script appends each submission to a Sheet **and** emails you.
No paid service, no domain setup.

1. Create a Google Sheet (visit `sheets.new`).
2. **Extensions → Apps Script**, delete the sample, paste
   [`integrations/google-apps-script.gs`](integrations/google-apps-script.gs).
3. Set `NOTIFY_EMAIL` at the top of that script to your chosen email address.
4. **Deploy → New deployment → Web app** → *Execute as: Me*, *Access: Anyone* →
   Deploy → authorise → copy the **Web app URL**.
5. In `.env.local`: `GOOGLE_SHEET_WEBHOOK_URL=<that URL>`

### Option B — Supabase database (permanent record you can browse)

1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor** → paste [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
3. **Project Settings → API** → copy into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. View submissions under **Table Editor → consultations**.

### Option C — Email via Resend (alternative email channel)

1. Get an API key at [resend.com](https://resend.com).
2. In `.env.local`: `RESEND_API_KEY=...`, `CONTACT_TO_EMAIL=you@example.com`
   (sending from a custom domain requires verifying it in Resend; otherwise the
   default `onboarding@resend.dev` sender works for testing).

> **Delivery caveat:** with the default `onboarding@resend.dev` sender, Resend
> typically only delivers to the email address registered on your Resend
> account. If `CONTACT_TO_EMAIL` is a different inbox and nothing arrives,
> verify a sending domain in Resend and set `CONTACT_FROM_EMAIL` to an address
> on that domain.

> If **none** are configured, the form returns a clear "not connected yet"
> message instead of silently losing the submission.
