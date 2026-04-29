require("dotenv").config({ path: "./.env" }); // ✅ IMPORTANT FIX

const express = require("express");
const cors = require("cors");
const db = require("./src/models");

const authRoutes = require("./src/routes/auth.routes");
const incomeRoutes = require("./src/routes/income.routes");
const expenseRoutes = require("./src/routes/expense.routes");

const swaggerDocs = require("./src/docs/swagger");

const app = express();

/* =========================
   DEBUG (REMOVE LATER)
========================= */
console.log("JWT SECRET LOADED:", process.env.JWT_SECRET);
console.log("DB NAME:", process.env.DB_NAME);

/* =========================
   CORS CONFIG
========================= */
app.use(cors({
  origin: "*",   // allow Swagger + frontend testing
  credentials: true
}));

/* =========================
   MIDDLEWARE
========================= */
app.use(express.json());

/* =========================
   ROUTES
========================= */
app.use("/api/auth", authRoutes);
app.use("/api/income", incomeRoutes);
app.use("/api/expenses", expenseRoutes);

/* =========================
   SWAGGER
========================= */
swaggerDocs(app);

/* =========================
   DATABASE
========================= */
db.sequelize.sync()
  .then(() => console.log("Database connected!"))
  .catch((err) => console.log("DB Error:", err));

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});