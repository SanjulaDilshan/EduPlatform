const db = require("../config/db");

// Get all courses
exports.getCourses = async (req, res) => {
    try {
        const [courses] = await db.query(
            "SELECT * FROM courses"
        );

        res.json(courses);

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};

// Create a course
exports.createCourse = async (req, res) => {
    try {
        const { title, description, category } = req.body || {};

        if (!title) {
            return res.status(400).json({
                message: "Course title is required"
            });
        }

        const teacherId = req.user.id;

        const [result] = await db.query(
            `INSERT INTO courses
            (title, description, category, teacher_id)
            VALUES (?, ?, ?, ?)`,
            [title, description, category, teacherId]
        );

        res.status(201).json({
            message: "Course created successfully",
            courseId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
};