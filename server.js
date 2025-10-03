const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
const mongoSanitize = require("express-mongo-sanitize")

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

console.log("Starting SkinCeuticals E-commerce Server...")
console.log("Environment:", process.env.NODE_ENV || "development")
console.log("Port:", PORT)

// ---------------- SECURITY MIDDLEWARE ----------------
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  }),
)

// Rate limiting (global)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === "production" ? 100 : 1000,
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
})
app.use("/api/", limiter)

// Stricter rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many authentication attempts, please try again later.",
})
app.use("/api/auth/", authLimiter)

// CORS configuration
const corsOptions = {
  origin:
    process.env.NODE_ENV === "production"
      ? [process.env.FRONTEND_URL, process.env.ADMIN_URL].filter(Boolean)
      : true,
  credentials: true,
  optionsSuccessStatus: 200,
}
app.use(cors(corsOptions))

// Body parsing
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))

// Prevent NoSQL injection
app.use(mongoSanitize())

// ---------------- DATABASE CONNECTION ----------------
const mongoOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  bufferCommands: false,
}

console.log("Connecting to MongoDB...")
mongoose
  .connect(process.env.MONGO_URI, mongoOptions)
  .then(() => {
    console.log("✅ MongoDB connected successfully")
    console.log("Database:", process.env.MONGO_DB_NAME || "skinceuticel")
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message)
    console.error("Check your MONGO_URI in .env file")
    process.exit(1)
  })

process.on("SIGINT", async () => {
  console.log("Received SIGINT. Graceful shutdown...")
  await mongoose.connection.close()
  process.exit(0)
})

process.on("SIGTERM", async () => {
  console.log("Received SIGTERM. Graceful shutdown...")
  await mongoose.connection.close()
  process.exit(0)
})

// ---------------- ROUTES ----------------
console.log("Loading API routes...")
app.use("/api/products", require("./routes/products"))
app.use("/api/auth", require("./routes/auth"))
app.use("/api/orders", require("./routes/orders"))
app.use("/api/admin", require("./routes/admin"))
console.log("✅ All routes loaded successfully")

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    message: "Server is running",
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
  })
})

// ---------------- ERROR HANDLING ----------------
// Global error handler
app.use((err, req, res, next) => {
  console.error("Global error handler:", err.stack)

  const message =
    process.env.NODE_ENV === "production"
      ? "Something went wrong!"
      : err.message

  res.status(err.status || 500).json({
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  })
})

// ✅ Express 5–safe 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
    method: req.method,
  })
})

// ---------------- START SERVER ----------------
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`🌐 Environment: ${process.env.NODE_ENV || "development"}`)
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`)
  console.log("✅ Backend ready!")
})

server.on("close", () => {
  console.log("Server closed")
})

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason)
})

module.exports = app
