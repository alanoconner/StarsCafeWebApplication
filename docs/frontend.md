# Front-end Guide

The Stars Cafe front-end is deliberately lightweight to make the user journey easy to review during interviews. It relies on static HTML pages, SCSS-free CSS, and modern ES modules for behaviour.

## Modules

- `scripts/config/index.js` – Centralised configuration such as the API base URL and storage keys. The base URL can be overridden by defining `window.__STARS_CAFE_API_BASE_URL__` before the modules load.
- `scripts/storage/cartStorage.js` – Encapsulates all access to `localStorage`. This isolation keeps the rest of the front-end testable and makes it simple to swap storage strategies in the future.
- `scripts/pages/indexPage.js` – Controls the menu page. Handles modal state, quantity adjustments, and cart submissions while keeping DOM interactions minimal and well-scoped.
- `scripts/pages/cartPage.js` – Powers the cart workflow, including rendering line items, generating order IDs, and submitting the aggregated order to the API.
- `scripts/pages/managerPage.js` – Fetches orders for the manager dashboard and provides a streamlined completion workflow.
- `scripts/utils` – Shared utilities such as currency parsing and order ID generation.

## Coding standards

- Prefer semantic HTML and avoid inline event handlers. All interactions are bound in JavaScript modules to keep concerns separated.
- Use dataset attributes (`data-*`) to store metadata on DOM nodes instead of custom attributes.
- Keep user messaging in Japanese (the primary locale for the sample app) and favour consistent typography across pages.
- Reuse CSS classes across components to minimise duplication and ensure theme consistency.

## Local development tips

- Serve the `pages/` directory from a lightweight static server to avoid CORS restrictions when using modules (e.g. `npx serve pages`).
- When pointing the front-end at a remote API, define `window.__STARS_CAFE_API_BASE_URL__` in a small inline script before the module import:
  ```html
  <script>
    window.__STARS_CAFE_API_BASE_URL__ = 'https://api.example.com';
  </script>
  <script type="module" src="../scripts/pages/indexPage.js"></script>
  ```
- Use browser dev tools to inspect `localStorage` entries under the key `stars-cafe-cart` to debug cart state during demos.
