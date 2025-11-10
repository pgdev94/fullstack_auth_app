import mongoose from 'mongoose';

const businessCardSchema = mongoose.Schema(
  {
    // Link to the user who owns this card
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      unique: true, // Each user can only have one card
    },
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    title: {
      type: String,
      default: '',
    },
    company: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    email: {
      type: String,
      default: '',
    },
    website: {
      type: String,
      default: '',
    },
    linkedin: {
      type: String,
      default: '',
    },
    github: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const BusinessCard = mongoose.model('BusinessCard', businessCardSchema);

export default BusinessCard;