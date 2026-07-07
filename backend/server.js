require("dotenv").config();

const express     = require("express");
const cors        = require("cors");
const helmet      = require("helmet");
const morgan      = require("morgan");
const compression = require("compression");
const rateLimit   = require("express-rate-limit");

const app = express();

app.use(helmet());
app.use(compression());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173")
  .split(",").map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error("CORS: origin not allowed"));
  },
  credentials: true,
}));

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200, standardHeaders: true, legacyHeaders: false });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });

app.use("/api/", apiLimiter);
app.use("/api/auth/login",    authLimiter);
app.use("/api/auth/register", authLimiter);

// ─── ROUTES ───────────────────────────────────────────────────
app.use("/api/auth",         require("./routes/auth"));
app.use("/api/destinations", require("./routes/destinations"));
app.use("/api/tours",        require("./routes/tours"));
app.use("/api/bookings",     require("./routes/bookings"));
app.use("/api/blog",         require("./routes/blog"));
app.use("/api/admin",        require("./routes/admin"));
app.use("/api",              require("./routes/misc"));

// ─── SITE REVIEWS ─────────────────────────────────────────────
const siteReviewsCtrl = require("./controllers/siteReviewsController");
const { authenticate, requireAdmin } = require("./middleware/auth");

app.get   ("/api/site-reviews",           siteReviewsCtrl.getAll);
app.post  ("/api/site-reviews",           siteReviewsCtrl.create);
app.get   ("/api/admin/site-reviews",     authenticate, requireAdmin, siteReviewsCtrl.adminGetAll);
app.put   ("/api/admin/site-reviews/:id", authenticate, requireAdmin, siteReviewsCtrl.adminUpdate);
app.delete("/api/admin/site-reviews/:id", authenticate, requireAdmin, siteReviewsCtrl.adminDelete);

// ─── INTERNAL MESSAGES ────────────────────────────────────────
const msgCtrl = require("./controllers/messageController");

// User routes
app.get ("/api/messages",              authenticate, msgCtrl.getUserThreads);
app.get ("/api/messages/:contactId",   authenticate, msgCtrl.getThread);

// Admin routes
app.get ("/api/admin/contacts/:id/messages", authenticate, requireAdmin, msgCtrl.adminGetThread);
app.post("/api/admin/contacts/:id/reply",    authenticate, requireAdmin, msgCtrl.adminReply);

// ─── HEALTH ───────────────────────────────────────────────────
app.get("/api/health", (_req, res) =>
  res.json({ success: true, env: process.env.NODE_ENV, ts: new Date().toISOString() })
);

app.use((_req, res) => res.status(404).json({ success: false, message: "Endpoint not found." }));

app.use((err, _req, res, _next) => {
  console.error(err.stack || err.message);
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === "production" ? "Internal server error." : err.message,
  });
});

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => console.log(`✓ Meridian API running on http://localhost:${PORT}`));