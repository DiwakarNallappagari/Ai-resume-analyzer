const express = require('express');
const authenticate = require('../middleware/auth');
const { upload, handleMulterError } = require('../middleware/upload');
const {
  uploadResume,
  getATSScore,
  analyzeResume,
  checkResume,
  jobMatch,
  skillGap,
  getHistory,
} = require('../controllers/resumeController');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/upload', upload.single('resume'), handleMulterError, uploadResume);
router.post('/ats-score', upload.single('resume'), handleMulterError, getATSScore);
router.post('/analyze', upload.single('resume'), handleMulterError, analyzeResume);
router.post('/check', checkResume);
router.post('/job-match', upload.single('resume'), handleMulterError, jobMatch);
router.post('/skill-gap', skillGap);
router.get('/history', getHistory);

module.exports = router;
