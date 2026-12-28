
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import database connection
const connectDB = require("./database/db");

// Import routes
const medicineRoutes = require("./routes/medicineRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin: "https://silver-naiad-12dd68.netlify.app",
    credentials: true
}));

// Connect to MongoDB
connectDB();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Medicine Reminder Backend is Running!");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
