const express = require("express");
const router = express.Router();

const { generateMockTest } = require("../controllers/mockTestController");

const authMiddleware = require("../middleware/auth");

router.post("/generate", authMiddleware, generateMockTest);

module.exports = router;