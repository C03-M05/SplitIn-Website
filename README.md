# SplitIn website

Local React + TypeScript foundation for the SplitIn App Store landing page. Uses Vite, Tailwind CSS v4, and Radix UI. English is the default; Indonesian and light/dark themes are supported.

## Run

Requires Node.js 22.12+ (Node 24 recommended) and npm.

```sh
npm install
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
design/brand/                 Original Icon Composer archive; not shipped to visitors
docs/                        Product decisions and release checklist
public/assets/
  apple/                     Official App Store badge artwork
  brand/                     Supplied light/dark icons
  screenshots/               Supplied app screenshots and overview montage
src/
  app/                       Application composition
  components/
    apple/                   App Store integration components
    layout/                  Shared navigation and layout
    sections/                Landing page sections
    ui/                      Reusable presentation primitives
  config/                    Site configuration and release URL
  content/locales/           English and Indonesian copy
  hooks/                     Language and theme preferences
  lib/                       Utilities, including IDR formatting
  styles/                    Tailwind import, theme tokens, global accessibility styles
```

## Component conventions

- Use `components/ui` for reusable web UI and `components/sections` for page content.
- Radix UI provides accessible interaction primitives; the FAQ demonstrates Accordion. This is web UI inspired by iOS, not SwiftUI or an official Apple web component library.
- Use the system font stack. Apple devices use their installed system font; no Apple font files are distributed.
- Theme values live in `src/styles/globals.css`. `brand` is the orange accent; `accent-ink` provides readable orange text on each surface.
- All visitor-facing copy belongs in both locale files. Keep the same structure in each.
- Store original design files outside `public`; only optimized browser assets should ship.
- Supplied app screenshots live under `public/assets/screenshots`. The hero uses a generated photographic cafe scene with the supplied SplitIn screen as reference, over a page-wide orange gradient with light/dark variants. Its prompt and provenance are in `docs/hero-photo.md`. Below it, `AppPreview` displays the supplied overview montage and original group creation, item splitting, and repayment screenshots. The one pager is excluded from the website.

## Enable App Store download

Copy `.env.example` to `.env.local`, then set:

```dotenv
VITE_APP_STORE_URL=https://apps.apple.com/id/app/your-app/id1234567890
```

Replace the example with SplitIn's actual product URL. Restart the dev server or rebuild after changing it. The official English download badge appears in both website languages. It becomes a link when a valid HTTPS `apps.apple.com` product URL is configured; until then, it displays as an image without a link.

Official badge source: [Apple Marketing Resources and Identity Guidelines](https://developer.apple.com/app-store/marketing/guidelines/). Badge artwork must remain unmodified. See `public/assets/apple/README.md` for provenance.

This project has not been deployed. See `docs/release-checklist.md` for remaining launch work.
