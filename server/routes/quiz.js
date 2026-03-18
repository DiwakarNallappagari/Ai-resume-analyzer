const express = require('express');
const authenticate = require('../middleware/auth');
const { generateQuiz, submitQuiz, getHistory } = require('../controllers/quizController');

const router = express.Router();

router.use(authenticate);

router.get('/generate', generateQuiz);
router.post('/submit', submitQuiz);
router.get('/history', getHistory);

module.exports = router;
