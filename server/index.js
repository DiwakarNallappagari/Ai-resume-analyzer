require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const path = require('path');

const authRoutes = require('./routes/auth');
const resumeRoutes = require('./routes/resume');
const interviewRoutes = require('./routes/interview');
const quizRoutes = require('./routes/quiz');
const skillGapRoutes = require('./routes/skillGap');
const mockTestRoutes = require('./routes/mockTest'); // ✅ Mock Test

const app = express();


// ================= SECURITY =================
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));


// ================= RATE LIMIT =================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP. Try again later."
});

app.use("/api/", limiter);


// ================= BODY PARSER =================
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


// ================= STATIC FILES =================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// ================= ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/skill-gap", skillGapRoutes);
app.use("/api/mocktest", mockTestRoutes); // ✅ NEW FEATURE


// ================= HEALTH CHECK =================
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "AI Resume Analyzer API",
    timestamp: new Date().toISOString()
  });
});


// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});


// ================= 404 HANDLER =================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});


// ================= DATABASE =================
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB connected successfully");

  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};


// ================= START SERVER =================
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  const server = app.listen(PORT, () => {
    const backendURL = `http://localhost:${PORT}`;
    const frontendURL = process.env.CLIENT_URL || "http://localhost:5173";

    console.log("\n=================================");
    console.log("🚀 AI Resume Analyzer Started");
    console.log("=================================");
    console.log(`🌐 Frontend : ${frontendURL}`);
    console.log(`⚙️ Backend  : ${backendURL}`);
    console.log(`📡 Environment : ${process.env.NODE_ENV || "development"}`);
    console.log("=================================\n");
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ Port ${PORT} is already in use. Please stop the other process and try again.`);
    } else {
      console.error('❌ Server error:', err.message);
    }
  });
});