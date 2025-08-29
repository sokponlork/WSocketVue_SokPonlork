const express = require('express');
const Message = require('../models/Message');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

// Get all messages (protected)
router.get('/', auth, async (req, res) => {
  const messages = await Message.find().sort({ createdAt: 1 });
  res.json(messages);
});

module.exports = router;
