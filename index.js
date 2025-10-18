import express from "express";
import session from "express-session";
import flash from "connect-flash";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import hbs from "hbs";

// routes
import indexRoutes from "./routes/index.js";
import authRoutes from "./routes/auth.js";
import experienceRoutes from "./routes/experience.js";
import projectRoutes from "./routes/project.js";

// database
import db from "./config/database.js";
import { registerHelpers } from "./utils/hbsHelpers.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Configure Handlebars
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views/partials"));

// Register Handlebars helpers
registerHelpers();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/src", express.static("src"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
    },
  })
);

app.use(flash());

// Global variables, flash messages and user session
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/experience", experienceRoutes);
app.use("/project", projectRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).send("Server Error");
});

// Start server after database connection
const startServer = async () => {
  try {
    const client = await db.pool.connect();
    client.release();
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Unable to connect to the database:", err);
    process.exit(1);
  }
};

startServer();
