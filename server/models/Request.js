const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    projectTitle: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    requirements: {
      type: String,
      required: [true, 'Requirements are required'],
    },
    budget: {
      type: String,
      required: [true, 'Budget is required'],
    },
    deadline: {
      type: String,
      required: [true, 'Deadline is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'in-progress', 'completed', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Request', requestSchema);
