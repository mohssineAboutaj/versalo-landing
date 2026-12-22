---
category: decision
subject: design-and-scope
---

User's choices, 2026-12-22. Colors: teal primary with amber accent, in the themes versalo-light and versalo-dark (src/styles/global.css); dark follows the device setting. Every call-to-action button says "Translate my store" and leads to the signup form (#signup). Page order: header, hero with a language-switching product card, three benefits (fast setup, whole store translated, found in local search), Starter price card beside the form, footer. The form runs only in the browser and stores nothing. No invented ratings, customers or statistics: Versalo is fictional. Icons: Material Symbols through astro-icon (inline SVG). Hosting: Netlify site versalo-app, which publishes every push to master, at https://versalo-app.netlify.app (versalo-landing.netlify.app belongs to someone else). The headline, the price text and the generate_lead event are fixed text: do not reword them.
