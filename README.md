# Stars Cafe

Stars Cafe is a full-stack sample application for a specialty coffee shop. It demonstrates how to build a modular static front-end paired with a cleanly architected Node.js/Express API that persists orders to a MySQL database. The codebase emphasises readability, SOLID principles, and a layered architecture suitable for technical interviews and production hardening.

## Features

- 📋 Curated beverage menu with a guided ordering workflow.
- 🛒 Client-side cart backed by persistent local storage.
- ☕ Order submission pipeline that records each line item in MySQL.
- 📊 Manager dashboard for monitoring and closing orders in real time.
- 🧱 Clean architecture with clearly separated domain, application, infrastructure, and interface layers.

## Project structure

```
.
├── backend
│   └── src
│       ├── application
│       │   ├── services
│       │   └── use-cases
│       ├── config
│       ├── domain
│       │   ├── models
│       │   └── repositories
│       ├── infrastructure
│       │   ├── repositories
│       │   └── time
│       └── interfaces
│           └── http
├── components
├── docs
├── pages
├── scripts
│   ├── config
│   ├── pages
│   ├── storage
│   └── utils
├── styles
└── package.json
```

## Requirements

- Node.js 18+
- npm 9+
- MySQL 8+ (or a compatible equivalent)

## Backend setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment configuration and adjust it for your setup:
   ```bash
   cp .env.example .env
   ```
3. Ensure a MySQL schema named `starsCafe` exists with a table `orderList` that matches the following shape:
   ```sql
   CREATE TABLE orderList (
     Id INT NOT NULL,
     OrderId VARCHAR(255) NOT NULL,
     ItemName VARCHAR(255) NOT NULL,
     Temp VARCHAR(20),
     Size VARCHAR(20),
     Quantity INT NOT NULL,
     TotalPrice INT NOT NULL,
     Price INT NOT NULL,
     Place VARCHAR(50) NOT NULL,
     OrderTime VARCHAR(32) NOT NULL
   );
   ```
4. Start the API:
   ```bash
   npm run start:backend
   ```

The service exposes REST endpoints under `http://localhost:3000/api/orders`.

## Front-end usage

The front-end is comprised of static HTML, CSS, and JavaScript assets under `pages/`. Any static server (e.g. VS Code Live Server, `python -m http.server`, or Apache/Nginx) can host the directory. When developing locally you can open `pages/index.html` directly in the browser or via a static server.

The front-end JavaScript uses modern ES modules. When serving locally ensure your static host keeps the folder structure intact so relative module imports resolve correctly.

## Testing the user journey

1. Visit `pages/index.html` and add one or more beverages to the cart.
2. Proceed to the cart to review line items and choose a pick-up option.
3. Confirm the order; you should receive a generated order number and see line items persisted in the database.
4. Navigate to `pages/manager.html` to monitor active orders and mark them as completed.

## Documentation

Additional documentation lives under the [`docs/`](docs) directory:

- [`architecture.md`](docs/architecture.md) – overview of the layered backend and design rationale.
- [`api.md`](docs/api.md) – REST contract for the orders API.
- [`frontend.md`](docs/frontend.md) – guidance on the static front-end modules.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes with accompanying tests or documentation updates.
4. Submit a pull request detailing your improvements.

Enjoy brewing ☕️ great user experiences!
