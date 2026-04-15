const express = require('express');
const router = express.Router();
const { generateIdea } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/generate-idea', protect, generateIdea);

module.exports = router;
