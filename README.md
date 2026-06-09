# Cortex Studio — Agency Website

Modern single-page agency site for a studio offering **website development** and **AI automation** services.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui-style primitives
- lucide-react icons
- framer-motion (available, used sparingly)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Sections

Hero · Trusted-by marquee · Services (web dev + AI automation) · Process · Work · Stats · Testimonials · Pricing · FAQ · CTA · Contact form · Footer

## Design system

Dark cinematic theme — violet/cyan accents, Inter typography, generous whitespace, subtle grid + glow background. Adapted from the `ui-ux-pro-max` skill recommendation (Storytelling + Feature-Rich pattern, Inter font pairing, premium dark palette).

## Customize

- **Agency name & logo**: `components/ui/logo.tsx` and the title in `app/layout.tsx`
- **Palette**: HSL tokens in `app/globals.css` (`:root` block)
- **Copy**: section components in `components/sections/`
- **Trusted-by logos**: `components/sections/marquee.tsx`
- **Case studies**: `components/sections/work.tsx`
- **Pricing tiers**: `components/sections/pricing.tsx`
