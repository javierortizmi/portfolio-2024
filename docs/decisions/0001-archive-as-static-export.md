# 0001. Archive the portfolio as a static export

- Status: accepted
- Date: 2026-12-13
- Deciders: Javier Ortiz

## Context

This 2024 portfolio is no longer developed but stays online as a showcase of past work.
It ran on Next.js 14 (end-of-life) with a server runtime: a locale middleware, the image
optimizer and a contact-form Server Action that sent email through Resend.

`pnpm audit` reported 84 advisories (4 critical, 46 high), including unauthenticated RCE in
the Image Optimization API and DoS/SSRF in Server Actions, with fixes only in Next >= 15.5.28.
The contact form was a public, unthrottled endpoint that could be abused to send spam.

The site should stay up with as little maintenance as possible.

## Options considered

1. **Static export on current Next.js** — remove the contact form and build with
   `output: "export"`. Pros: no server code at runtime, so server-side Next.js CVEs no longer
   apply; nothing to patch to stay safe. Cons: middleware and image optimization are gone;
   locale detection moves to the browser and images must be pre-sized.
2. **Upgrade Next.js and keep the server runtime** — remove the form, keep middleware and SSR.
   Pros: smaller refactor. Cons: still a server runtime that needs patching for every new CVE.
3. **Minimal bump to the patched 15.5.x line** — Pros: smallest diff. Cons: keeps the most
   surface and outdated tooling; same maintenance burden as option 2.

## Decision

Option 1. A read-only showcase does not need a server, and removing it removes the risk
instead of postponing it to the next advisory.

- The contact form, `sendEmail` Server Action, React Email template and Resend are removed.
  The Contact section keeps a `mailto:` link and LinkedIn.
- `/` is a static page that redirects to `/en/` or `/es/` from `navigator.languages`
  (`lib/locale.ts`), with a `<noscript>` fallback to `/en/`.
- Images are served unoptimized; `public/photo.jpg` was downscaled to 384 px.
- Tooling aligned with the current stack: Biome, `typecheck`, Vitest.

## Consequences

- No runtime secrets are needed. `RESEND_API_KEY` must be revoked in Resend and removed from
  the Vercel project.
- The site root no longer serves English content directly; it redirects to `/en/`.
- Dependency advisories will only affect build-time tooling, not visitors. Revisit if the site
  ever needs dynamic features again.
