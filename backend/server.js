const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const app = express();
const notificationRoutes = require("./routes/notificationRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/interviews", interviewRoutes);
app.get("/", (req, res) => {
    res.json({
        message: "CareerTrack API is running!"
    });
});
app.use("/api/notifications", notificationRoutes);
app.get("/api/health", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            message: "PostgreSQL connected successfully!",
            databaseTime: result.rows[0].now
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/interviews", interviewRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT,"0.0.0.0",  () => {
    console.log(`CareerTrack backend running on port ${PORT}`);
});
