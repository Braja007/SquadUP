const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SquadUp API is up and runnning 🎮",
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString(),
    });
});

module.exports = router;