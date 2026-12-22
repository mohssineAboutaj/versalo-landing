# Versalo landing page

A one-page landing page for Versalo, a fictional app that translates Shopify stores into 30 languages in one click.

Live page: https://versalo-app.netlify.app

Versalo isn't a real product. The signup form runs only in the browser: it stores nothing and sends nothing.

## What's on the page

- A headline with a product card that switches between six languages, including Arabic right to left
- Three benefits
- The Starter plan, next to a signup form
- Light and dark themes that follow the device setting

A valid signup shows a message without a reload and runs:

```js
window.dataLayer.push({event: "generate_lead", plan: "starter"})
```

## Built with

- [Astro](https://astro.build) for a static page with very little JavaScript
- [Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com) for the styling
- [Zod Mini](https://zod.dev/packages/mini) for the form rules
- [Material Symbols](https://fonts.google.com/icons), added as inline SVG with [astro-icon](https://www.astroicon.dev)
- [Vitest](https://vitest.dev) and [Playwright](https://playwright.dev) for the tests

## Run it

Needs Node.js 22.23.4 or later.

```sh
npm install
npm run dev
```

The page opens at http://localhost:4321.

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run build`     | Builds the page into `dist/`                    |
| `npm run preview`   | Shows the built page locally                    |
| `npm run test:unit` | Tests the form rules                            |
| `npm run test:e2e`  | Tests the built page on desktop and at 390 px   |

The browser tests need Chromium once: `npx playwright install chromium`.

## Checked on the live page

Results from 22 December 2026:

- PageSpeed Insights, mobile: 100 for performance, accessibility, best practices and SEO ([report](https://pagespeed.web.dev/analysis/https-versalo-app-netlify-app/05xgghw0ll0cid7p86mkqi?form_factor=mobile))
- Browser tests: all pass on desktop and at 390 px. They cover empty, invalid and valid form entries, the `generate_lead` event, and sideways scrolling.
- Canonical link and sharing image: both open

Netlify publishes every push to `master`.

## Where things are

| File                                | What it holds                                |
| ----------------------------------- | -------------------------------------------- |
| `src/pages/index.astro`             | The page and its title and description       |
| `src/layouts/Layout.astro`          | Search and sharing tags                      |
| `src/components/`                   | One file per section                         |
| `src/scripts/signup-schema.ts`      | The Zod rules and error messages             |
| `src/scripts/signup-form.ts`        | Form behavior and the `generate_lead` event  |
| `src/data/product-translations.ts`  | The texts in the product card                |
| `src/styles/global.css`             | Theme colors                                 |
| `tests/`                            | Unit and browser tests                       |
