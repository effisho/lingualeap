# LinguaLeap

A mobile-first language-learning app built by Afoh Ephesians N with React, Vite, TypeScript, Tailwind CSS, Supabase, Stripe, and OpenAI.

## Features

- Six beginner language paths: English, French, Spanish, German, Italian, and Portuguese
- Twenty real vocabulary words per language, grouped by greetings, family, food, and travel
- Ten-word lesson flow with pronunciation, translations, examples, and a ten-question quiz
- Friendly AI tutor chat with quick prompts and grammar corrections
- Guest mode, Supabase email authentication, profile, streak, XP, progress, and Premium status
- Stripe recurring Premium checkout
- Responsive mobile-first UI and installable PWA

## Run locally

```sh
npm install
cp .env.example .env.local
npm run dev
```

The app works in guest/local mode without environment variables. Add the variables in `.env.local` to enable Supabase, Stripe, and the live OpenAI tutor.

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

The `profiles` table stores the selected language, progress, streak, XP, and `is_premium`.

## Stripe

Create a Stripe Payment Link for a recurring `$6.99/month` LinguaLeap Premium product. Set the success URL to `/premium-success` and the cancel URL to `/premium`, then add the link to `VITE_STRIPE_PREMIUM_PAYMENT_LINK`. Set `VITE_STRIPE_PUBLISHABLE_KEY` to your publishable key.

For production, verify Stripe payment events on a trusted server before granting account entitlements. The browser app updates the Premium flag after the configured success redirect.

## OpenAI

Set `VITE_OPENAI_API_KEY` to enable the live tutor. The tutor function is in `src/lib/ai.ts`. For production, proxy OpenAI requests through a trusted server to keep the key private.

## Scripts

- `npm run dev` — start the Vite development server.
- `npm run build` — type-check and create a production build.
- `npm run lint` — run Oxlint.
- `npm run preview` — preview the production build.
