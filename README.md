# RECTOR Academy

An interactive, on-chain developer-education experience for the Solana ecosystem — structured course tracks, in-browser coding challenges, soulbound credential NFTs, XP, levels, and a live leaderboard.

> **This is an interactive portfolio demo by [RECTOR LABS](https://rectorspace.com) — not a live platform.** It runs in demo mode with a seeded sample learner, so you can explore the full experience end to end without a wallet or any on-chain setup.

**Live:** https://academy.rectorspace.com

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · next-intl · Monaco · Vitest · Playwright · Solana web3.js / wallet-adapter. Deployed on Vercel.

## Local development

```bash
pnpm install
pnpm dev            # dev server
pnpm build          # production build
pnpm test:run       # unit tests (Vitest)
pnpm exec playwright test --project=chromium   # e2e (needs a built server on :3000)
```

Demo mode (seed data — no wallet or RPC needed) is gated behind `NEXT_PUBLIC_DEMO_MODE=true`; set it for the build to run the seeded portfolio experience.

## License

[MIT](./LICENSE) © 2026 RECTOR LABS
