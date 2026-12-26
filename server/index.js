import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
const port = Number(process.env.API_PORT || 3001);
const hasDatabaseConfig = Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME);
const pool = hasDatabaseConfig
  ? mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      decimalNumbers: true,
      timezone: "Z",
    })
  : null;
const allowedModuleKeys = new Set([
  "farm:dashboard", "farm:flock-birds", "farm:egg-production", "farm:daily-farm-entry",
  "farm:feed-management", "farm:health-vaccination", "farm:inventory-stock",
  "farm:sales-customers", "farm:purchases-suppliers", "farm:accounts-finance",
  "farm:reports-analytics", "farm:master-data", "farm:settings",
  "farm:flock-health-weight", "farm:vaccination-management", "farm:medicine-treatment",
  "farm:lab-management", "farm:tray-returnable-management", "farm:broker-commission-management",
  "farm:supplier-master", "farm:vehicles-assets", "farm:attendance-salary",
  "farm:payments-customer-ledger", "farm:income-expense", "farm:daily-market-rates",
  "farm:farm-production-reports", "farm:sales-payment-reports", "farm:purchase-inventory-reports",
  "farm:profit-loss-reports", "farm:customer-master", "farm:employee-management",
  "mart:customer-profile", "mart:deliveries", "mart:collections", "mart:egg-inventory",
  "mart:day-closing", "mart:invoices", "mart:whatsapp-email", "mart:notification-logs",
  "mart:reports", "mart:excel-import", "mart:settings", "mart:daily-sales-grid",
  "mart:record-customer-payment", "mart:invoice-preview", "mart:bulk-whatsapp-email-billing",
]);

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", async (_req, res) => {
  if (!pool) return res.json({ ok: true, database: "not-configured" });
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    console.error("MySQL health check failed:", error.message);
    res.status(503).json({ ok: false, database: "unavailable" });
  }
});

app.get("/api/customers", async (_req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  try {
    const [rows] = await pool.query(`
      SELECT c.id, c.customer_code AS code, c.name, c.business_name AS business,
        c.phone, c.whatsapp_number AS whatsapp, c.email, c.area, c.address,
        c.opening_due AS openingDue, c.opening_egg_balance AS openingEggBalance,
        c.credit_limit AS creditLimit, c.payment_preference AS paymentPreference,
        c.delivery_route AS deliveryRoute, c.status, c.notes,
        c.opening_due + COALESCE(s.sales_total, 0) - COALESCE(p.payment_total, 0) AS due,
        c.opening_egg_balance + COALESCE(s.egg_total, 0) AS eggBalance,
        0 AS todayQty, 6.9 AS todayRate, 0 AS cash, 0 AS upi
      FROM customers c
      LEFT JOIN (
        SELECT customer_id, SUM(amount) AS sales_total, SUM(quantity) AS egg_total
        FROM sales GROUP BY customer_id
      ) s ON s.customer_id = c.id
      LEFT JOIN (
        SELECT customer_id, SUM(amount) AS payment_total FROM payments GROUP BY customer_id
      ) p ON p.customer_id = c.id
      ORDER BY c.name
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

app.post("/api/customers", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { code, name, business, phone, whatsapp = null, email = null, area, address = null, openingDue = 0, openingEggBalance = 0, creditLimit = 0, paymentPreference = "Cash + UPI", deliveryRoute = null, status = "Active", notes = null } = req.body || {};
  if (typeof code !== "string" || !code.trim() || typeof name !== "string" || !name.trim() ||
      typeof business !== "string" || !business.trim() || typeof phone !== "string" || !phone.trim() ||
      typeof area !== "string" || !area.trim() || !Number.isFinite(Number(openingDue)) || Number(openingDue) < 0 ||
      !Number.isInteger(Number(openingEggBalance)) || Number(openingEggBalance) < 0 ||
      !Number.isFinite(Number(creditLimit)) || Number(creditLimit) < 0) {
    return res.status(400).json({ error: "Customer code, name, business, phone, area and valid opening balances are required." });
  }
  try {
    const [result] = await pool.execute(
      `INSERT INTO customers (customer_code, name, business_name, phone, whatsapp_number, email, area, address, opening_due, opening_egg_balance, credit_limit, payment_preference, delivery_route, status, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [code.trim(), name.trim(), business.trim(), phone.trim(), whatsapp, email, area.trim(), address, openingDue, openingEggBalance, creditLimit, paymentPreference, deliveryRoute, status, notes],
    );
    res.status(201).json({ id: result.insertId, code: code.trim(), name: name.trim(), business: business.trim(), phone, whatsapp, email, area, address, openingDue: Number(openingDue), openingEggBalance: Number(openingEggBalance), creditLimit: Number(creditLimit), paymentPreference, deliveryRoute, status, notes, due: Number(openingDue), eggBalance: Number(openingEggBalance) });
  } catch (error) {
    next(error);
  }
});

app.get("/api/sales", async (_req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  try {
    const [rows] = await pool.query(`
      SELECT s.invoice_number AS id, DATE_FORMAT(s.sale_date, '%d %b %Y') AS date,
        c.business_name AS name, s.quantity AS qty, s.amount, s.payment_status AS payment,
        s.delivery_status AS delivery
      FROM sales s JOIN customers c ON c.id = s.customer_id
      ORDER BY s.sale_date DESC, s.id DESC LIMIT 100
    `);
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

app.post("/api/sales", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { customer_id: customerId, quantity, rate, payment_method: paymentMethod, cash_amount: cashAmount = 0, upi_amount: upiAmount = 0 } = req.body || {};
  if (!Number.isInteger(Number(customerId)) || !Number.isInteger(Number(quantity)) || Number(quantity) <= 0 ||
      !Number.isFinite(Number(rate)) || Number(rate) <= 0 || !["Cash", "UPI", "Split", "Credit"].includes(paymentMethod) ||
      !Number.isFinite(Number(cashAmount)) || Number(cashAmount) < 0 || !Number.isFinite(Number(upiAmount)) || Number(upiAmount) < 0) {
    return res.status(400).json({ error: "Provide a valid customer, positive quantity and rate, and payment method." });
  }
  const paidAmount = Number(cashAmount) + Number(upiAmount);
  if (paidAmount > Number(quantity) * Number(rate) || (paymentMethod === "Credit" && paidAmount > 0) ||
      (paymentMethod === "Cash" && Number(upiAmount) > 0) || (paymentMethod === "UPI" && Number(cashAmount) > 0)) {
    return res.status(400).json({ error: "Payment amounts must match the selected method and cannot exceed the sale total." });
  }
  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    const [customers] = await connection.execute("SELECT id FROM customers WHERE id = ? FOR UPDATE", [customerId]);
    if (!customers.length) {
      await connection.rollback();
      return res.status(404).json({ error: "Customer not found." });
    }
    const [latest] = await connection.query("SELECT COALESCE(MAX(id), 0) + 1 AS next_id FROM sales");
    const invoice = `BEM-${String(latest[0].next_id).padStart(6, "0")}`;
    const amount = Number(quantity) * Number(rate);
    const paymentStatus = paidAmount >= amount ? "Paid" : paidAmount > 0 ? "Partial" : "Pending";
    const [result] = await connection.execute(
      `INSERT INTO sales (invoice_number, customer_id, quantity, rate_per_egg, amount, payment_method, payment_status, sale_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, CURDATE())`,
      [invoice, customerId, quantity, rate, amount, paymentMethod, paymentStatus],
    );
    if (Number(cashAmount) > 0) await connection.execute("INSERT INTO payments (customer_id, sale_id, amount, method) VALUES (?, ?, ?, 'Cash')", [customerId, result.insertId, cashAmount]);
    if (Number(upiAmount) > 0) await connection.execute("INSERT INTO payments (customer_id, sale_id, amount, method) VALUES (?, ?, ?, 'UPI')", [customerId, result.insertId, upiAmount]);
    await connection.execute("INSERT INTO stock_movements (movement_type, quantity, note, movement_date) VALUES ('Sale', ?, ?, CURDATE())", [quantity, invoice]);
    await connection.commit();
    res.status(201).json({ id: invoice, amount, payment: paymentStatus });
  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

app.get("/api/modules/:moduleKey", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { moduleKey } = req.params;
  if (!allowedModuleKeys.has(moduleKey)) return res.status(404).json({ error: "Unknown workspace module." });
  try {
    const [rows] = await pool.execute("SELECT id, payload FROM module_records WHERE module_key = ? ORDER BY id DESC", [moduleKey]);
    res.json(rows.map(({ id, payload }) => ({ ...(typeof payload === "string" ? JSON.parse(payload) : payload), _id: id })));
  } catch (error) {
    next(error);
  }
});

app.post("/api/modules/:moduleKey", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { moduleKey } = req.params;
  const { record, records } = req.body || {};
  if (!allowedModuleKeys.has(moduleKey)) return res.status(404).json({ error: "Unknown workspace module." });
  const toInsert = Array.isArray(records) ? records : [record];
  if (!toInsert.length || toInsert.length > 1000 || toInsert.some((item) => !item || typeof item !== "object" || Array.isArray(item))) {
    return res.status(400).json({ error: "Provide between 1 and 1,000 record objects." });
  }
  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    const saved = [];
    for (const item of toInsert) {
      const [result] = await connection.execute("INSERT INTO module_records (module_key, payload) VALUES (?, ?)", [moduleKey, JSON.stringify(item)]);
      saved.push({ ...item, _id: result.insertId });
    }
    await connection.commit();
    res.status(201).json(Array.isArray(records) ? saved : saved[0]);
  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

app.patch("/api/modules/:moduleKey", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { moduleKey } = req.params;
  const { id, changes } = req.body || {};
  if (!allowedModuleKeys.has(moduleKey)) return res.status(404).json({ error: "Unknown workspace module." });
  if (!Number.isInteger(Number(id)) || Number(id) <= 0 || !changes || typeof changes !== "object" || Array.isArray(changes)) {
    return res.status(400).json({ error: "A valid record ID and changes object are required." });
  }
  try {
    const [result] = await pool.execute("UPDATE module_records SET payload = ? WHERE id = ? AND module_key = ?", [JSON.stringify(changes), id, moduleKey]);
    if (!result.affectedRows) return res.status(404).json({ error: "Module record not found." });
    res.json({ ...changes, _id: Number(id) });
  } catch (error) {
    next(error);
  }
});

app.delete("/api/modules/:moduleKey/:id", async (req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  const { moduleKey, id } = req.params;
  if (!allowedModuleKeys.has(moduleKey)) return res.status(404).json({ error: "Unknown workspace module." });
  if (!Number.isInteger(Number(id)) || Number(id) <= 0) return res.status(400).json({ error: "A valid record ID is required." });
  try {
    const [result] = await pool.execute("DELETE FROM module_records WHERE id = ? AND module_key = ?", [id, moduleKey]);
    if (!result.affectedRows) return res.status(404).json({ error: "Module record not found." });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.get("/api/dashboard", async (_req, res, next) => {
  if (!pool) return res.status(503).json({ error: "MySQL is not configured. Set DB_* values in .env." });
  try {
    const [[sales]] = await pool.query(`
      SELECT COUNT(*) AS orderCount, COALESCE(SUM(amount), 0) AS salesTotal,
        COALESCE(SUM(quantity), 0) AS eggTotal FROM sales WHERE sale_date = CURDATE()
    `);
    const [[payments]] = await pool.query(`
      SELECT COALESCE(SUM(amount), 0) AS collectionTotal,
        COALESCE(SUM(CASE WHEN method = 'Cash' THEN amount ELSE 0 END), 0) AS cashTotal,
        COALESCE(SUM(CASE WHEN method = 'UPI' THEN amount ELSE 0 END), 0) AS upiTotal
      FROM payments WHERE DATE(paid_at) = CURDATE()
    `);
    const [[customers]] = await pool.query("SELECT COUNT(*) AS customerCount, COALESCE(SUM(opening_due), 0) AS openingDue FROM customers");
    res.json({ ...sales, ...payments, ...customers });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error("API request failed:", error.message);
  res.status(500).json({ error: "The request could not be completed." });
});

const server = app.listen(port, () => {
  console.log(`Blessing Egg Mart API listening on http://localhost:${port}`);
  if (!pool) console.log("MySQL is not configured; add DB_* values to .env to enable persistence.");
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(async () => {
      if (pool) await pool.end();
      process.exit(0);
    });
  });
}
