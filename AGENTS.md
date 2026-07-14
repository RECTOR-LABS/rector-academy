<!-- Satellite context file — extends the global hub (~/.claude/CLAUDE.md | ~/.pi/agent/AGENTS.md). Host-neutral; project-specific only. Do not duplicate hub standards here. -->

# RECTOR Academy

> An interactive, on-chain developer-education experience for the Solana ecosystem — structured course tracks, in-browser coding challenges, soulbound credential NFTs, XP, levels, and a live leaderboard.

> **This is an interactive portfolio demo by RECTOR LABS — not a live platform.** It runs in demo mode with a seeded sample learner, so you can explore the full experience end to end without a wallet or any on-chain setup.

**Live:** https://academy.rectorspace.com

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · next-intl · Monaco (in-browser code editor) · Vitest · Playwright · Solana web3.js / wallet-adapter · Metaplex (mpl-core, umi) · `@coral-xyz/anchor` · `@jup-ag/wallet-adapter` · `@anthropic-ai/sdk` · Sanity (CMS, `@sanity/image-url`) · Sentry. Deployed on Vercel.

## Common Commands

```bash
pnpm dev · pnpm build · pnpm start
pnpm lint
pnpm test · pnpm test:run · pnpm test:coverage
pnpm test:e2e · pnpm test:e2e:ui
```

## Structure

`src/` · `app/` (Next.js) · `sanity/` (CMS schema/config) · `scripts/` · `e2e/` (Playwright) · `public/` · `sentry.{client,edge,server}.config.ts` · `components.json` (shadcn) · `pnpm-workspace.yaml` · docs: `ARCHITECTURE.md`, `CMS_GUIDE.md`, `CUSTOMIZATION.md`.

## Notes

- Demo mode: seeded sample learner, no wallet/on-chain setup required to explore.
- Credential NFTs are soulbound (Metaplex Core). XP via Token-2022 (NonTransferable + PermanentDelegate) — see the related `rz1989s/superteam-academy` repo for the production on-chain program.
- i18n via next-intl. Content via Sanity (with `CMS_GUIDE.md`).