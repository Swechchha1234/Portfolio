# Swechchha Sahu — Interactive Developer Portfolio

A warm, editorial, character-guided developer portfolio built for **Swechchha Sahu** (Software Engineer | Full-Stack Developer | AI Enthusiast) using **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP**, **Framer Motion**, **React Hook Form**, **Zod**, and **Resend**.

## Highlights

- **Warm Editorial Design System** — Cream (`#FFF8EF`), Terracotta (`#B7654D`), Soft Peach (`#F2C5AE`), Deep Charcoal (`#342B29`), and Muted Amber (`#D4955F`) with `Fraunces`, `DM Sans`, and `JetBrains Mono`.
- **Futuristic Female Android Companion (`Character.tsx`)** — Cohesive articulated SVG character adapted to the terracotta/amber palette with 11 states: `idle`, `waving`, `walking`, `standing`, `pointing`, `presenting`, `sitting`, `eating` (snack break after ~3s idle in Experience), `working` (laptop in Projects), `certificate` (Education & Certifications), and `goodbye` (Contact). Respects `prefers-reduced-motion` and pauses when the tab is hidden.
- **Reusable Side Preview Drawer (`ProjectPreviewDrawer.tsx`)** — Explore projects and certificates without ever leaving the portfolio or losing scroll position. Supports Escape key, scroll locking, Prev/Next project navigation, fullscreen expansion, live iframe embedding where headers allow (`axipays.com`), and graceful fallback previews where headers restrict framing (`dianapps.com` sends `X-Frame-Options: SAMEORIGIN`).
- **Dual-Path Contact System (`/api/contact`)** — Separate Full-Time Hiring and Freelance Project inquiry forms with Zod client & server validation, honeypot spam protection, rate limiting, and Resend email delivery.

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts    # Validated server-side contact handler (Resend)
│   ├── globals.css             # Theme tokens & character keyframes
│   ├── layout.tsx              # Fonts, SEO & Open Graph metadata
│   └── page.tsx                # Entry Server Component
├── components/
│   ├── About.tsx
│   ├── Certifications.tsx
│   ├── Character.tsx           # 11-state futuristic female android companion
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── FreelanceForm.tsx
│   ├── Hero.tsx
│   ├── HiringForm.tsx
│   ├── Navbar.tsx
│   ├── PortfolioShell.tsx
│   ├── ProjectPreviewDrawer.tsx
│   ├── ProjectVisual.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── data/
│   ├── education.ts
│   ├── experience.ts
│   ├── profile.ts
│   ├── projects.ts
│   └── skills.ts
├── hooks/
│   └── useCharacterScroll.ts   # Scroll state & Experience idle snack timer
└── lib/
    ├── email.ts                # Resend email templates & transport
    └── validations.ts          # Shared Zod schemas
```

## Local Setup

```bash
npm install
cp .env.example .env.local
# Add your Resend API key inside .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key from [Resend](https://resend.com) for sending contact form inquiries |
| `CONTACT_FROM_EMAIL` | Verified sender email (use `onboarding@resend.dev` while testing) |
| `CONTACT_TO_EMAIL` | Destination inbox (`sahuswechchha482@gmail.com`) |
| `NEXT_PUBLIC_SITE_URL` | Deployed URL used for Open Graph metadata |

## Assets to Add Later

- `public/resume.pdf` — Place your latest PDF resume so **Download Resume** links serve it directly.
- Optional certificate scans in `public/certificates/` and custom `.riv` / reference image artwork in `public/character/`.

## Deployment

Deploy seamlessly on **Vercel**: import the GitHub repository, configure the environment variables above under **Project Settings → Environment Variables**, and deploy.
