# Acadia Venture Studio

Marketing site for **Acadia Venture Studio** (acadiaventurestudio.ca) — the New Brunswick–based parent company behind purpose-driven products for Atlantic Canadian businesses, starting with [Acadia CleanIQ](https://www.acadiacleaniq.ca).

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Resend** for contact-form email delivery
- Bilingual **EN/FR** with an in-page language toggle

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

| Variable           | Description                                              |
| ------------------ | -------------------------------------------------------- |
| `RESEND_API_KEY`   | Your Resend API key                                      |
| `CONTACT_TO_EMAIL` | Where contact submissions are delivered                  |
| `CONTACT_FROM`     | Verified Resend sender address                           |

## Project structure

```
app/
  layout.tsx        SEO metadata + root layout
  page.tsx          Landing page (hero, about, approach, portfolio, contact)
actions.ts          Resend email server action
translations/
  en.ts             English copy
  fr.ts             French copy
public/
  logo.png          Acadia Venture Studio logo
  cleaniq-logo.png  Portfolio card logo
```

## Deploy (Vercel)

1. Create a new Vercel project from this repo.
2. Add the environment variables above.
3. Point the domain **acadiaventurestudio.ca** at the project.

## Adding a new venture

Add an entry to the `ventures` array in both `translations/en.ts` and `translations/fr.ts`.
