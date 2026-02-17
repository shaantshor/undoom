import express from 'express';

const router = express.Router();

// @route   GET /api/ping
// @desc    Health check endpoint
// @access  Public
router.get('/', (req, res) => {
  res.json({ message: 'pong' });
});

export default router;
