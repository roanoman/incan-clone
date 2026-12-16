# Incan Clone

A frontend-only rebuild of the [Incan Project Group](https://incan-project-group.vercel.app) construction and design-build landing page.

## Screenshots

| Desktop (1440px) | Mobile (375px) |
| --- | --- |
| ![Desktop view of the hero, benefit cards and navigation](docs/screenshot-desktop.jpg) | ![Mobile view of the hero with the menu button](docs/screenshot-mobile.jpg) |

## Tech Stack

- **Framework:** Next.js 16 (App Router) with React 19 and TypeScript
- **Styling:** Tailwind CSS v4 (theme tokens in `src/app/globals.css`)
- **Animations:** Motion (`motion`), with reduced-motion support via `MotionConfig`
- **Icons:** Lucide React (`lucide-react`)
- **Class Utilities:** `clsx` + `tailwind-merge`
- **Linting:** ESLint (`eslint-config-next`)

## Setup Steps

Requires **Node.js 20.9 or newer**.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Creates the optimized production build |
| `npm start` | Serves the production build (run `build` first) |
| `npm run lint` | Checks the code with ESLint |

## Architecture

```
src/
├── app/
│   ├── layout.tsx        # Fonts, metadata, <body> and Providers
│   ├── page.tsx          # Assembles the homepage from sections
│   ├── globals.css       # Tailwind import, theme colors, base styles
│   └── icon.svg          # Favicon
├── components/
│   ├── layout/           # TopBar, Navbar, MobileMenu, Footer
│   ├── sections/         # One component per page section (Hero, About, Markets…)
│   ├── ui/               # Reusable pieces: Button, AppLink, FadeIn, SectionHeading…
│   └── Providers.tsx     # Client wrapper for Motion's reduced-motion setting
├── data/
│   └── content.ts        # All text, links, images and lists used on the page
└── lib/
    └── utils.ts          # cn() helper for merging class names
public/images/            # Page photos
docs/                     # README screenshots
```

- **Data lives in `src/data/content.ts`.** To change text, links or images, edit this file. The components only read from it.
- **Sections live in `src/components/sections`.** Each section of the homepage is its own component, and `src/app/page.tsx` lists them in order.
- In-page navigation uses `#id` links (for example `#markets`), and each section has a matching `id`.
