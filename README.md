# Ashritha Supermarket

Brand-elevating corporate website for **Ashritha Supermarket**, part of **Ashritha Group**.

This is a static, frontend-only editorial website built with Next.js App Router, strict TypeScript, and Tailwind CSS. It showcases the brand, six core grocery departments, the in-store experience, and an informational store directory with sample entries (`Demo Market A` and `Demo Market B`). E-commerce, pricing, promotions engines, shopping lists, and client-side persistence are explicitly excluded.

## Routes

- `/` — Homepage (brand hero, corporate intro, departments preview, experience highlights, sample stores preview, customer assistance)
- `/departments/` — Editorial overview of the six core departments (Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, Home care)
- `/experience/` — Store atmosphere, quality pillars, and static kitchen inspiration stories (Tomato Pappu, Lemon Rice, Vegetable Upma)
- `/stores/` — Informational store directory with search and area filtering
- `/about/` — Corporate introduction and Ashritha Group identity
- `/contact/` — Customer assistance information and help topics (informational only)
- `/privacy/` — Draft informational privacy notice
- `/404` — Custom 404 page

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Testing

Run unit tests (Vitest):

```bash
npm test
```

Run typechecking and linting:

```bash
npm run typecheck
npm run lint
```

Run browser acceptance tests (Playwright, requires `npm run build` first):

```bash
npm run build
npm run test:e2e
```

## Static Build & Preview

Generate the static `out/` directory:

```bash
npm run build
```

Preview the exported `out/` directory locally:

```bash
npm run start
```

## Screenshots

Desktop (`1440x900`) and mobile (`390x844`) screenshots are stored in `docs/screenshots/`.
