# HireLoop — Figma → Code Integration Rules

This document is the agent-facing rules file for translating Figma designs into this codebase. It reflects the repository as of `Nov 29 2026`. It complements the root `AGENTS.md` (Next.js version warning) — do not remove that file.

> **Repository state note:** `package.json`, `src/app/globals.css`, and `src/app/layout.js` have uncommitted modifications, and `src/images/`, `src/logos/` are untracked. Treat these as the user's work: preserve them, do not revert, and integrate Figma output around them.

---

## 0. Stack snapshot

| Concern | Current choice | Evidence |
| --- | --- | --- |
| Framework | Next.js `16.4.6`, App Router, JavaScript (`.js`, no TypeScript) | `package.json`, `src/app/` |
| React | React / React DOM `19.3.0` | `package.json` |
| UI library | HeroUI v3 (`@heroui/react` + `@heroui/styles` `3.2.8`), React Aria Components based | `package.json`, `node_modules/@heroui/react/docs/` |
| Styling | Tailwind CSS `4.3.3`, CSS-first config, `@tailwindcss/turbopack` loader | `src/app/globals.css`, `next.config.mjs` |
| Icons | `@gravity-ui/icons` `2.24.0` (named React SVG components) | `package.json`, `node_modules/@gravity-ui/icons/index.d.ts` |
| Bundler | Turbopack (default in Next 16) with custom CSS rule | `node_modules/next/dist/docs/01-app/01-getting-started/01-installation.md`, `next.config.mjs` |
| Path alias | `@/*` → `./src/*` | `jsconfig.json` |
| Caching | `cacheComponents: true`, `partialPrefetching: true` | `next.config.mjs` |
| Deploy target | Vercel implied (README); no CDN config in repo | `README.md` |

Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`.

---

## 1. Design System Structure

### 1.1 Token Definitions

**Where tokens live**

1. **HeroUI design tokens (the active token system)** are installed, not authored locally:
   - `node_modules/@heroui/styles/dist/themes/default/variables.css` — light/dark CSS custom properties in `@layer base`.
   - `node_modules/@heroui/styles/dist/themes/shared/theme.css` — Tailwind v4 `@theme inline` mapping from CSS variables to utility names (`bg-background`, `text-foreground`, `bg-accent`, `rounded-field`, etc.).
   - `node_modules/@heroui/styles/dist/base/base.css` — spacing/radius/border/width knobs.
   - `node_modules/@heroui/styles/dist/components/*.css` — component structure + BEM classes.
2. **App token overrides:** `src/app/globals.css` currently contains only the two imports — no project tokens are defined yet.
3. **Fonts:** `src/app/layout.js` generates CSS variables via `next/font/google` (`--font-geist-sans`, `--font-geist-mono`). Note: the original `@theme inline` font mapping was removed from `globals.css`, so `font-sans` currently resolves to Tailwind's default stack, not Geist. Re-add the mapping when a Figma spec calls for Geist.

**Format / structure**

Tokens are plain CSS custom properties in OKLCH, with derived values via `color-mix()` and `calc()`. Semantic roles (not raw palettes) are the convention:

```css
/* node_modules/@heroui/styles/dist/themes/default/variables.css (abridged) */
:root, :host {
  --white: oklch(100% 0 0);
  --spacing: 0.25rem;        /* 4px rhythm */
  --radius: 0.5rem;
  --accent: oklch(0.6204 0.195 253.83);
  --accent-foreground: var(--snow);
}
:root, [data-theme="light"] { --background: oklch(0.9702 0 0); --foreground: var(--eclipse); }
.dark, [data-theme="dark"]  { --background: oklch(12% 0.005 285.823); --foreground: var(--snow); }
```

```css
/* node_modules/@heroui/styles/dist/themes/shared/theme.css (abridged) */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-field: var(--field-background, var(--default));
  --radius-field: var(--field-radius, calc(var(--radius) * 1.5));
}
```

**Token transformation systems**

- No Style Dictionary, token JSON, Figma Tokens plugin, or build-time token generator exists in the repo.
- The transformation layer is Tailwind v4's `@theme inline` inside `@heroui/styles`, which maps runtime CSS variables to utility classes.
- Token values are consumed at runtime (theme switching is pure CSS), so Figma variable exports should be transcribed into CSS variables, not compiled into a JS token package.

**How to apply Figma tokens here**

```css
/* src/app/globals.css — keep import order: tailwindcss FIRST */
@import "tailwindcss";
@import "@heroui/styles";

/* Re-map the already-generated Next.js font variables to Tailwind utilities */
@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

/* Semantic overrides: both modes, inside the theme layer */
@layer theme {
  :root, [data-theme="light"] {
    --accent: oklch(0.62 0.19 260);      /* Figma "Brand/Primary" */
    --radius: 0.375rem;                  /* Figma corner radius base */
  }
  .dark, [data-theme="dark"] {
    --accent: oklch(0.75 0.14 260);      /* Figma dark-mode counterpart */
  }
}

/* Component-level overrides use BEM in the components layer */
@layer components {
  .button { @apply font-semibold tracking-wide; }
}
```

Rules:
- Prefer an existing HeroUI semantic token (`--background`, `--foreground`, `--surface`, `--overlay`, `--muted`, `--accent`, `--success`, `--warning`, `--danger`, `--border`, `--separator`, `--focus`, `--link`) over inventing a raw color utility.
- Define **both** light and dark values; keep `*-foreground` pairs readable.
- For a new token (e.g. `--info`), also add `@theme inline { --color-info: var(--info); }` to get `bg-info` / `text-info`.
- Apply theme attributes on `<html>`; overlays (modals, popovers, tooltips) portal to `body` and soft/hover colors are calculated on the root element.
- For a large new visual identity, create `src/themes/<name>/{index.css,variables.css,components/*.css}` and import it after `@heroui/styles` (HeroUI agent guide pattern). Activate with `data-theme="<name>-light|dark"` on `<html>`.

### 1.2 Component Library

**Where components are defined**

- Library components: `node_modules/@heroui/react/dist/` with per-component subpath exports (`@heroui/react/button`, `/card`, `/input`, `/modal`, `/table`, `/typography`, etc.). The barrel `@heroui/react` works too.
- Styling/behavior split: behavior & accessibility in `@heroui/react`; all visuals in `@heroui/styles` (CSS variables + BEM classes + `tailwind-variants` variant functions).
- **No local component library exists yet.** `src/app/` contains only `layout.js`, `page.js`, `globals.css`, `favicon.ico`. There is no `src/components/`, `src/ui/`, or design-system wrapper layer.

**Component architecture**

- HeroUI v3 is built on React Aria Components and uses **compound components**:
  ```jsx
  import { Alert, Button } from "@heroui/react";
  import { Gear } from "@gravity-ui/icons"; // installed icon, PascalCase named export

  export function Notice() {
    return (
      <Alert>
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>Saved</Alert.Title>
          <Alert.Description>Your changes are live.</Alert.Description>
        </Alert.Content>
        <Alert.Close />
      </Alert>
    );
  }
  ```
  `.Root` suffix and separate named exports (`AlertRoot`, `AlertTitle`, …) are also valid; prefer the compound pattern without `.Root`.
- Interactive components need `"use client"` (React Aria event handling). See `node_modules/@heroui/react/docs/components/button.md`.
- Reusable design variants should be wrapped with `tv()` extending HeroUI variants:
  ```jsx
  import { Button as HeroButton } from "@heroui/react";
  import { buttonVariants, tv } from "@heroui/styles";

  const ctaButton = tv({
    extend: buttonVariants,
    base: "font-semibold shadow-surface",
    variants: { intent: { primary: "bg-accent text-accent-foreground" } },
    defaultVariants: { intent: "primary" },
  });

  export function CtaButton({ intent, className, ...props }) {
    return <HeroButton className={ctaButton({ intent, className })} {...props} />;
  }
  ```
- For purely visual Figma elements (e.g. a link that looks like a button), use BEM classes or variant functions without pulling in behavior:
  ```jsx
  import Link from "next/link";
  import { buttonVariants } from "@heroui/styles";

  <Link className={buttonVariants({ variant: "primary", size: "md" })} href="/jobs">
    Browse jobs
  </Link>
  // or: <Link className="button button--primary" href="/jobs">Browse jobs</Link>
  ```

**Documentation / Storybook**

- No Storybook configured in this repo.
- Local docs are available in `node_modules/@heroui/react/docs/` (`guides/*.md`, `components/*.md`). Relevant guides: `quick-start.md`, `styling.md`, `composition.md`, `colors.md`, `dark-mode.md`, `theming-for-agents.md`, `design-md.md`, `mcp-server.md`.
- HeroUI's own MCP server (`@heroui/react-mcp`) can expose `list_components`, `get_component_docs`, `get_component_source_code`, `get_component_source_styles`, `get_theme_variables`, `get_docs`. It is **not configured** here (no `.mcp.json` / `opencode.json`). If added for OpenCode:
  ```json
  { "$schema": "https://opencode.ai/config.json",
    "mcp": { "heroui-react": { "type": "local", "command": ["npx", "-y", "@heroui/react-mcp@latest"] } } }
  ```
- Optional upstream docs to link (not present): `npx heroui-cli@latest agents-md --react` generates `.heroui-docs/` + an index; `DESIGN.md` can be downloaded from `https://heroui.com/react/DESIGN.md` and linked from this file.

### 1.3 Frameworks & Libraries

- **UI framework:** React 19 + Next.js 16 App Router. Files are `.js` (JSX), not `.tsx`; `jsconfig.json` supplies the `@/*` alias. Keep new code JavaScript unless the user migrates to TypeScript.
- **Styling:** Tailwind CSS 4 utility-first; HeroUI styles layer on top. No CSS-in-JS, Sass, or Emotion in the app.
- **Build/bundler:** Next's default Turbopack (`next dev`, `next build`). `next.config.mjs` registers the Tailwind loader:
  ```js
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  ```
  There is **no** `tailwind.config.*` and **no** `postcss.config.*` — Tailwind 4 is configured in CSS.
- **Peer deps worth knowing:** HeroUI v3 lists `react-aria`, `react-aria-components`, `@react-aria/ssr`, `@internationalized/date` as peers; installed via the lockfile.
- **Lint:** ESLint 9 flat config (`eslint.config.mjs`) using `eslint-config-next/core-web-vitals`.

### 1.4 Asset Management

**Storage and referencing**

- `public/` — served at root URL. Currently holds create-next-app SVGs: `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`.
- `src/images/` — untracked PNGs: `cta-bg.png`, `globe.png`, `logo.png`.
- `src/logos/` — untracked brand PNGs: `adobe.png`, `airbnb.png`, `amazon.png`, `apple.png`, `google.png`, `meta.png`, `microsoft.png`, `netflix.png`, `nvidia.png`, `spotify.png`, `tesla.png`, `uber.png`.
- `src/app/favicon.ico` — App Router metadata convention.
- Files under `src/` are **not** URL-served; they must be imported (which also gives intrinsic dimensions). Files under `public/` are referenced as `/filename`.

```jsx
import Image from "next/image";
import Logo from "@/images/logo.png";        // static import → width/height inferred
import CtaBg from "@/images/cta-bg.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image src={CtaBg} alt="" fill className="object-cover -z-10" priority />
      <Image src={Logo} alt="HireLoop" className="h-8 w-auto" />
      {/* public asset: explicit dimensions */}
      <Image src="/globe.svg" alt="" width={24} height={24} priority />
    </section>
  );
}
```

**Optimization**

- `<Image>` handles resizing, modern formats (WebP), lazy loading, and CLS prevention. Use `priority` for above-the-fold hero/logo images; use `fill` + `object-cover` for Figma background frames; provide meaningful `alt` (empty string for decorative).
- Static imports from `src/images`/`src/logos` are preferred for bundled, dimension-known assets; use `/public` paths for URLs that must be stable or referenced from CSS/metadata.

**CDN / remote images**

- No CDN or `images.remotePatterns` configured in `next.config.mjs`. If a Figma design references remote image URLs, either download them into `public/` (recommended) or add explicit remote patterns:
  ```js
  images: { remotePatterns: [{ protocol: "https", hostname: "images.example.com" }] },
  ```
- Treat external URLs as untrusted input; never inject arbitrary hostnames.

### 1.5 Icon System

- Source: `@gravity-ui/icons` (currently a **devDependency**; move it to `dependencies` if app code imports it at runtime).
- Names: **PascalCase named exports** matching capitalized icon names (`ArrowChevronDown`, `Gear`, `TrashBin`, `Envelope`, `Ellipsis`, `Globe`, `Plus`). Raw SVGs are available at `@gravity-ui/icons/svgs/<Name>.svg`; metadata in `@gravity-ui/icons/metadata.json`.
- Implementation: each export is a React component rendering a 16×16 `<svg>` with `currentColor` fills and accepting `SVGProps<SVGSVGElement>` (`className`, `width`, `height`, `aria-hidden`, etc.).

```jsx
import { ArrowRight, Gear } from "@gravity-ui/icons";
import { Button } from "@heroui/react";

<Button variant="secondary" isIconOnly aria-label="Settings">
  <Gear className="size-5" />
</Button>

<Button>
  Browse jobs <ArrowRight className="ml-2 size-4" aria-hidden="true" />
</Button>
```

Rules for Figma icons:
1. Map Figma icon names to an existing Gravity icon by meaning first (`chevron-right` → `ArrowChevronRight`, `delete` → `TrashBin`).
2. Size with Tailwind (`size-4`, `size-5`) or SVG props; color with `currentColor` / `text-*`; avoid hardcoded hex inside icons.
3. For brand logos (e.g. `src/logos/*.png`), use `next/image`, not the icon set. For custom one-off vector icons from Figma, export SVG to `public/icons/` or `src/icons/`, keep `currentColor`, and inline as React SVG components if styling must react to theme.
4. Icon-only controls must have `aria-label` (HeroUI `isIconOnly` pattern).

### 1.6 Styling Approach

- **Methodology:** utility-first Tailwind CSS 4 classes directly in JSX; HeroUI's own styles use BEM (`.button`, `.accordion__trigger`, `.button--primary`) in layered CSS.
- **Global styles:** only `src/app/globals.css`, imported by the root layout. Cascade layer order declared by HeroUI: `theme, base, components, utilities`. Put token overrides in `@layer theme`, component reshapes in `@layer components`.
- **Theme mode:** currently forced dark in `src/app/layout.js`:
  ```jsx
  <html lang="en" data-theme="dark"
        className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
    <body className="min-h-full flex flex-col">{children}</body>
  </html>
  ```
  HeroUI is CSS-driven and needs no provider. Keep `class="dark"` and `data-theme="dark"` in sync. Don't add `useTheme` from HeroUI in a Next app; if theme switching is needed, install `next-themes`, add `suppressHydrationWarning` to `<html>`, and wrap children in a client `Providers` component with `attribute="class"` (or `"data-theme"` for custom themes).
- **Fonts:** `Geist` / `Geist_Mono` via `next/font/google` with `variable` names on `<html>`; map them with `@theme inline` (see 1.1) to use `font-sans` / `font-mono`.
- **Responsive design:** mobile-first Tailwind breakpoints (`sm:` 640, `md:` 768, `lg:` 1024, `xl:` 1280, `2xl:` 1536). Translate Figma desktop frames into base + `md:` / `lg:` overrides; use `dark:` for one-off dark adjustments and HeroUI state selectors for interaction states:
  ```css
  .button[data-hovered="true"], .button:hover { background: var(--accent-hover); }
  .button[data-pressed="true"], .button:active { transform: scale(0.97); }
  .button[data-focus-visible="true"] { outline: 2px solid var(--focus); }
  ```
- **CSS Modules** are supported by Next but unused here; avoid introducing them unless complex scoped animation/geometry warrants it.

### 1.7 Project Structure

```
hire-loop/
├── AGENTS.md                 # Next 16 warning (keep)
├── CLAUDE.md                 # this file
├── jsconfig.json             # @/* → ./src/*
├── next.config.mjs           # Turbopack/Tailwind, cacheComponents, partialPrefetching
├── eslint.config.mjs
├── package.json
├── public/                   # URL-served static assets (/next.svg, etc.)
└── src/
    ├── app/                  # App Router only route surface today
    │   ├── favicon.ico
    │   ├── globals.css       # global CSS: imports + token overrides
    │   ├── layout.js         # root layout: fonts, theme attrs, body shell
    │   └── page.js           # "/" — still create-next-app starter content
    ├── images/               # untracked PNG artwork (cta-bg, globe, logo)
    └── logos/                # untracked brand PNGs
```

**Feature organization patterns**

- Folders under `src/app/` define routes; colocate route-only UI in `_components/` (private folder) or use route groups `(marketing)` without changing URLs.
- Recommended additions when implementing Figma screens:
  ```
  src/
  ├── app/
  │   ├── (marketing)/page.js     # landing page from Figma
  │   └── _components/            # page-specific sections (Hero, Features, CTA)
  ├── components/
  │   ├── ui/                     # reusable wrappers around HeroUI (CtaButton, etc.)
  │   └── <feature>/              # feature-specific composed components
  ├── lib/                        # constants, helpers, Figma token notes
  ├── themes/                     # optional named HeroUI theme folders
  └── assets|images|logos/        # statically imported images
  ```
- Naming: `kebab-case` filenames, PascalCase component names; default export for App Router `page.js`/`layout.js`, named exports for reusable components.

---

## 2. Figma MCP Integration Playbook

### 2.1 URL parsing

- `figma.com/design/:fileKey/:fileName?node-id=:nodeId` → fileKey + nodeId; convert `-` to `:` in nodeId.
- `.../branch/:branchKey/...` → use `branchKey` as fileKey.
- `figma.com/make/:makeFileKey/...` → use `makeFileKey`.
- `figma.com/board/...` → FigJam (`get_figjam`); `figma.com/slides/...` → Figma Slides.

### 2.2 Figma → code (design-to-code)

1. **Load the `/figma-design-to-code` skill before calling `get_design_context`.** This is mandatory.
2. Call `create_session` with the fileKey and a concise task description; reuse the returned sessionId for all file tools.
3. Use `get_design_context` with the nodeId as the primary reference. Treat its output as a reference to adapt, not final code.
4. Use `get_screenshot` (and `get_metadata` when needed) for visual QA and structure. Delete any screenshot reference artifacts you create for handoff when done.
5. Optionally `search_design_system` / `get_libraries` to discover existing Figma components/variables before building anything new.
6. Reuse "Code Connect" mappings via `get_code_connect_map` when available.
7. Adapt to this repo using the mapping rules in 2.3; do not paste framework-agnostic MCP output verbatim.

### 2.3 Translation rules (Figma → HireLoop)

| Figma artifact | Target in this repo |
| --- | --- |
| Color variable / style | Existing HeroUI semantic CSS var; else add var in `@layer theme` (light **and** dark) + `@theme inline` mapping in `src/app/globals.css` |
| Typography style | Tailwind utilities (`text-sm`, `font-medium`, `tracking-tight`) + `--font-sans` / `--font-mono` mapping to Geist variables |
| Auto layout / frames | `flex` / `grid`, `gap-*`, `p-*`, `max-w-*` on a 4px (`--spacing: 0.25rem`) rhythm |
| Breakpoint frames | Mobile-first base classes + `md:` / `lg:` variants |
| Component matching a HeroUI primitive | `@heroui/react` component with compound parts; preserve keyboard/focus/disabled states |
| Repeated custom variant | `src/components/ui/*` wrapper using `tv({ extend: <component>Variants })` |
| Global component reshape | BEM override in `@layer components` (`.button`, `.card__header`, …), not per-instance hacks |
| Icon | `@gravity-ui/icons` PascalCase named import with `currentColor`; custom SVG → `public/icons/` or inline component |
| Raster image / background | Static import from `src/images` or `src/logos`, or file in `public/`; render with `next/image` (`priority` above fold) |
| Dark-mode frame | `.dark` / `[data-theme="dark"]` token overrides + `dark:` utility variants |

**Decision ladder for styling a Figma element**

1. Can an existing HeroUI token + Tailwind utility express it? Use that.
2. Is it a component variant used in several places? Add a `src/components/ui/` wrapper via `tv()`.
3. Is it a global look-and-feel change for one component? Override its BEM class in `@layer components`.
4. Is it a whole theme (multiple components, light + dark)? Add `src/themes/<name>/` and activate via `data-theme` on `<html>`.
5. Only then consider bespoke CSS Modules — keep scope small.

**Never**
- Hardcode Figma hex values in JSX when a semantic token exists; never define only a light-mode token.
- Put theme attributes on nested elements (portaled overlays break).
- Replace HeroUI behavior with plain `<div>`/`<button>` markup when an accessible primitive exists.
- Import from `src/*` paths via URL strings (`/src/images/logo.png`); those files are not served.
- Add remote image hosts to `next.config.mjs` without an explicit allowlist.
- Revert or overwrite the uncommitted `src/images`, `src/logos`, `globals.css`, `layout.js`, or `package.json` changes.

### 2.4 Code → Figma / new Figma screens

- Load `/figma-generate-design` first.
- If no target file exists, `create_new_file`; then `create_session` with the fileKey.
- Always call `search_design_system` first (`get_libraries` too), and build from existing Figma components/variables/styles.
- For web app pages, call `generate_figma_design` (pixel-perfect screenshot) **and** `use_figma` (assemble from design-system components) in parallel, then refine `use_figma` output against the screenshot and delete the screenshot reference.
- `use_figma` requires the `/figma-use` skill; `generate_diagram` requires `/figma-generate-diagram`.
- For FigJam content use `get_figjam`; for updating an already-captured page use `use_figma`, even after source changes.

### 2.5 Suggested verification after integrating a design

1. `npm run lint`
2. `npm run build`
3. `npm run dev` and visually compare against the Figma screenshot at mobile + `md`/`lg` widths, in the active dark theme.
4. Verify focus rings, pressed/hover states, reduced motion, and alt text/aria labels.

---

## 3. Key file reference

| Path | Purpose |
| --- | --- |
| `src/app/globals.css` | All global styles; Tailwind + HeroUI imports and token overrides |
| `src/app/layout.js` | Root `<html>` theme attrs, Geist font variables, body shell |
| `src/app/page.js` | Current starter page (to be replaced by Figma implementation) |
| `next.config.mjs` | Turbopack CSS rule, cache settings; add `images.remotePatterns` only if needed |
| `jsconfig.json` | `@/*` alias |
| `node_modules/@heroui/styles/dist/themes/default/variables.css` | Authoritative token names + light/dark values |
| `node_modules/@heroui/styles/dist/themes/shared/theme.css` | CSS var → Tailwind utility mappings |
| `node_modules/@heroui/styles/README.md` | Import order, selective component imports, token reference |
| `node_modules/@heroui/react/docs/guides/` | Styling, theming, composition, dark mode, MCP server guides |
| `node_modules/@heroui/react/docs/components/` | Per-component props, anatomy, states, examples |
| `node_modules/@gravity-ui/icons/index.d.ts` | Icon export names |
| `node_modules/next/dist/docs/` | Version-correct Next.js 16 guides — read before writing code (per `AGENTS.md`) |
