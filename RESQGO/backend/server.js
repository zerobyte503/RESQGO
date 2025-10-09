require('dotenv').config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const sosRoutes = require("./routes/sosRoutes");
const userRoutes = require("./routes/userRoutes");
const helperRoutes = require("./routes/helperRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");

// Connect to the database
connectDB();

const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});
app.use(express.json()); // To parse JSON request bodies
app.use(express.urlencoded({ extended: false })); // To parse URL-encoded bodies

// API Routes
app.use("/api/sos", sosRoutes);
app.use("/api/users", userRoutes);
app.use("/api/helpers", helperRoutes);
app.use("/api/assignments", assignmentRoutes);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// 404 JSON handler
app.use((req, res) => {
    res.status(404).json({ message: "Not found", path: req.originalUrl });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});