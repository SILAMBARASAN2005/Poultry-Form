# Blessing Egg Mart

A responsive egg wholesale admin portal built with React and Vite, with an optional Express + MySQL API.

The workspace also includes a farm dashboard and registers for flocks, production, health, vaccination, treatment, lab tests, feed, inventory, returnable trays, sales, brokers, suppliers, payroll, assets, payments, finance, market rates, reports and master data. Blessing Egg Mart includes customer and ledger screens, daily sales entry, deliveries, collections, inventory, day closing, invoices, bulk billing and reports. Registers support searchable sample data, add/edit/delete, CSV export and relevant status or category filters.

## Run the interface

```sh
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Use the workspace selector to switch between the Sri Krishna Poultry Farm and Blessing Egg Mart workspaces. The screens start with sample data, so every module can be explored without a database. Changes are saved in this browser in demo mode.

## Enable MySQL persistence

1. Create a MySQL database and tables by running `server/schema.sql`.
2. Copy `.env.example` to `.env` and set your MySQL connection values.
3. Run `npm run start` to start the API and Vite together.

The API is available at `http://localhost:3001/api`. Vite proxies `/api` requests to it. Customer and sale workflows use their own relational tables; other module registers use the `module_records` table. The API reports when MySQL is not configured instead of silently pretending that data was persisted.

Available routes:

- `GET /api/health`
- `GET /api/dashboard`
- `GET, POST /api/customers`
- `GET, POST /api/sales`
- `GET, POST, PATCH, DELETE /api/modules/:moduleKey`
