const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ['junior', 'mid', 'senior', 'staff'],
      default: 'mid',
    },
    interviewType: {
      type: String,
      enum: ['behavioral', 'technical', 'mixed', 'system-design'],
      default: 'technical',
    },
    questions: [
      {
        question: String,
        userAnswer: String,
        aiFeedback: String,
        score: Number,
      },
    ],
    overallScore: {
      type: Number,
      default: 0,
    },
    summary: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
