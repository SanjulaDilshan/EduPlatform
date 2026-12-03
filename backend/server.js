require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(
    cors({
        origin: process.env.CLIENT_URL || [
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ]
    })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "EduPlatform API is running"
    });
});

app.use("/api/courses", courseRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/test-db", async (req, res) => {
    try {
        const [result] = await db.query("SELECT 1 AS connection_test");

        res.json({
            message: "Database connection successful!",
            result: result
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
