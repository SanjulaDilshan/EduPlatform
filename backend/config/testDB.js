const db = require("./db");

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log("MySQL connected successfully!");

        connection.release();

    } catch (error) {
        console.error("Database connection failed:", error);
    }
}

testConnection();