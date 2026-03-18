const express = require('express');
const authenticate = require('../middleware/auth');
const { skillGap } = require('../controllers/resumeController');

const router = express.Router();

router.use(authenticate);
router.post('/analyze', skillGap);

module.exports = router;
