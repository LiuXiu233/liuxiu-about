# Liu Xiu · Metro UI Personal Homepage (`liuxiu.us`)

Personal homepage for **Liu Xiu (`6thSh0w`)**, rebuilt in authentic **Windows 8 / Windows Phone 8 Metro UI** style with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**.

- **English Site**: [liuxiu.us](https://liuxiu.us) (`liuxiu-about`)
- **Chinese Site**: [liuxiu233.com](https://liuxiu233.com) (`liuxiu-about-chinese`)

## Architecture

Both repositories share an identical Metro UI core engine (`src/components`, `src/layouts`, `src/pages`, `src/scripts`, `src/styles`, `src/types`). Only two files differ by language & domain:

- `src/config/site.ts` — domain, locale, alternate `hreflang` URL, source link, and theme defaults
- `src/data/profile.ts` — typed profile, blogs, social links, contacts, and all 12 career identities

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start local Astro dev server
npm run check      # Run Astro & TypeScript diagnostics
npm run build      # Generate static production site into dist/
npm run preview    # Preview the built production bundle locally
npm run sync:cn    # Sync shared Metro UI core into ../liuxiu-about-chinese
```
