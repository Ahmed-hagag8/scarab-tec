# Scarab Tec — Official Website (`scarab-tec.com`)

Bilingual (**English `/en` · Arabic RTL `/ar`**) corporate flagship and portfolio for **Scarab Tec** (*Scarab Tech · Scarab Technology & Software Solutions*), built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, **Three.js WebGL**, **Lenis**, and **Resend**.

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your `RESEND_API_KEY`:
   ```bash
   cp .env.example .env.local
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Verify lint & production build:
   ```bash
   npm run lint
   npm run build