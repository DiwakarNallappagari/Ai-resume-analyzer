const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    extractedText: {
      type: String,
      default: '',
    },
    atsScore: {
      overall: { type: Number, default: 0 },
      keywordMatch: { type: Number, default: 0 },
      skillsMatch: { type: Number, default: 0 },
      experienceRelevance: { type: Number, default: 0 },
      formattingScore: { type: Number, default: 0 },
    },
    analysis: {
      strengths: [String],
      weaknesses: [String],
      skillSuggestions: [String],
      careerSuggestions: [String],
      improvementTips: [String],
    },
    matchedKeywords: [String],
    missingKeywords: [String],
    suggestions: [String],
    jobDescription: {
      type: String,
      default: '',
    },
    toolUsed: {
      type: String,
      enum: ['ats-score', 'analyzer', 'checker', 'job-match', 'skill-gap'],
      default: 'analyzer',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Resume', resumeSchema);
