import BusinessCard from '../models/BusinessCard.js';

// @desc    Get user's business card
// @route   GET /api/card
// @access  Private
const getCard = async (req, res) => {
  try {
    const card = await BusinessCard.findOne({ user: req.user._id });

    if (card) {
      res.json(card);
    } else {
      res.json({}); 
    }
  } catch (error) {
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};

// @desc    Create or update user's business card
// @route   POST /api/card
// @access  Private
const createOrUpdateCard = async (req, res) => {
  const {
    name,
    title,
    company,
    phone,
    email,
    website,
    linkedin,
    github,
  } = req.body;

  try {
    const cardFields = {
      user: req.user._id,
      name,
      title,
      company,
      phone,
      email,
      website,
      linkedin,
      github,
    };

    const card = await BusinessCard.findOneAndUpdate(
      { user: req.user._id }, // Find by user ID
      { $set: cardFields }, // The data to set
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json(card);
  } catch (error) {
    res.status(500).json({ message: `Server Error: ${error.message}` });
  }
};

export { getCard, createOrUpdateCard };