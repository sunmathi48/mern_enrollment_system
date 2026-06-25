const express = require("express");
const router = express.Router();

// 🔥 STATIC DASHBOARD DATA
router.get("/students", async (req, res) => {
  try {
    res.json({
      totalStudents: 64,
      totalEnrollments: 64,
      totalCourses: 6
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;