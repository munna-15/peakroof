# Peekroof

Commercial roofing website. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

Needs Node 20.9 or newer. Fonts (Montserrat, Open Sans) load from Google Fonts at build time.

## Customize for a client
- Content: `src/config/site.ts` (brand, services, branches, posts, contact).
- Colors: `@theme` block in `src/app/globals.css`.
- Photos: see `IMAGES.md`. Missing photos show illustrated stand-ins.
- Contact form posts to `src/app/api/lead/route.ts`. Connect it to the client's CRM or email.
- Logo: `src/components/Logo.tsx`.
