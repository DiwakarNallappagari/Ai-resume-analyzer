const express = require("express");
const router = express.Router();

const {
  rewriteResume,
  careerRoadmap
} = require("../controllers/aiToolsController");

router.post("/rewrite", rewriteResume);
router.post("/roadmap", careerRoadmap);

module.exports = router;