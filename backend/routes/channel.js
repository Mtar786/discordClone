const express = require('express');
const jwt = require('jsonwebtoken');
const Channel = require('../models/Channel');
const User = require('../models/User');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key_here';

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Create a new channel
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Channel name is required' });
    const channel = await Channel.create({ name, members: [req.user.id] });
    res.status(201).json(channel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get channels for the authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const channels = await Channel.find({ members: req.user.id }).populate('members', 'username');
    res.json(channels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;