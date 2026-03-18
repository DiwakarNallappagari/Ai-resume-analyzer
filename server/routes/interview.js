const express = require('express');
const authenticate = require('../middleware/auth');
const { startInterview, submitAnswer, completeSession, getHistory } = require('../controllers/interviewController');

const router = express.Router();

router.use(authenticate);

router.post('/start', startInterview);
router.post('/answer', submitAnswer);
router.post('/complete', completeSession);
router.get('/history', getHistory);

module.exports = router;
