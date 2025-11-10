import express from 'express';
import { getCard, createOrUpdateCard } from '../controllers/cardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/card
// @desc    Get user's business card
// @access  Private
router.get('/', protect, getCard);

// @route   POST /api/card
// @desc    Create or update user's business card
// @access  Private
router.post('/', protect, createOrUpdateCard);

export default router;