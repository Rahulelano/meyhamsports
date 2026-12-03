const mongoose = require('mongoose');

const eventItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      default: 'Multi-Sport',
      trim: true,
    },
    eventDate: {
      type: String,
      required: true,
      trim: true,
    },
    eventTime: {
      type: String,
      default: '',
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Upcoming', 'Open for Registration', 'Completed'],
      default: 'Upcoming',
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    filename: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('EventItem', eventItemSchema);
