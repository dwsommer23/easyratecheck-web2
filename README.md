# EasyRateCheck (Next.js + Tailwind)

**Deploy steps (GitHub → Vercel):**
1) Create a new GitHub repo (e.g. `easyratecheck-web2`).
2) Upload all files from this folder to your repo root.
3) In Vercel, import the repo. Framework preset: **Next.js**.
4) Build command: `npm run build` (default). Output: `.vercel/output` (handled automatically by Next).
5) Set `NODE_VERSION` to 18 or 20 in Project Settings if needed.
6) Click **Deploy**.

**Local dev:**
```bash
npm i
npm run dev
```

**What’s included:**
- App Router (Next 14)
- TailwindCSS
- Sample Rates page, Payment calculator, Contact form (Formspree placeholder)