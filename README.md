likefon-website

Website for Likefon, a phone-accessories store with two shops in Narva (Fama and Astri).
Most visitors come from Google on their phone, so the site is mainly about finding the
store, calling it and getting directions.

Still in progress. The frontend is done and runs on mock data, the backend (Supabase) is next.
I wrote about how it's built here: case study

<!-- ![Home page](docs/home.png) -->

Running it locally

Needs Node 20.9+.

npm install
npm run dev

Then open http://localhost:3000. It redirects to /en (or /ru, /et, depending on your browser language).

npm run build and npm run lint work as usual.

Optional: set SITE_URL (e.g. https://example.ee) so canonical and hreflang links use the real domain.
Without it, Vercel uses the deployment URL and local links stay relative.

Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, next-intl, lucide-react.
Font is Manrope via next/font. Hosted on Vercel.

For the backend I'm planning Supabase (Postgres, Auth, Storage) with Server Actions and Zod.

Structure

app/[locale]/   pages
components/     UI
lib/            data functions, metadata, formatting
data/           mock data for now
types/          types for each content type
i18n/           routing and request config
messages/       en.json, ru.json, et.json
proxy.ts        adds the language to URLs that don't have one

Components don't import from data/ directly. Everything goes through async functions
in lib/, so when the data moves to Supabase I only need to change lib/.

A few things worth knowing

• All language settings are in i18n/routing.ts. The chosen language is saved in the
NEXT_LOCALE cookie for a year. If there's no cookie, the browser's Accept-Language
header decides. No IP-based detection.
• Titles, descriptions and hreflang links for every page come from one helper, lib/metadata.ts.
• Promotions have an end date. getActivePromotions() checks it against today's date in
Tallinn and is cached for an hour, otherwise the date would be stuck at build time and
old offers would stay on the page.
• Most components are server components. "use client" is only in the mobile menu,
language switcher, hero carousel, search form and the category cards that expand.
• Search only looks through category names for now.
• No tests yet. The date filter and the language proxy are first on the list.

Next

☐︎ Supabase tables for promotions and services
☐︎ Row Level Security
☐︎ Admin login, protected /admin routes
☐︎ Server Actions + Zod, banner uploads
☐︎ LocalBusiness JSON-LD, Google Business Profile for both shops
☐︎ Lighthouse check, launch

Made by Kristina Dunajeva.
