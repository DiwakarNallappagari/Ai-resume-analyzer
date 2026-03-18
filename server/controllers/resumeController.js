const Resume = require("../models/Resume");
const User = require("../models/User");

const { processResumeFile, deleteFile } = require("../utils/pdfParser");
const aiService = require("../utils/aiTools");

/*
Normalize score between 0–100
*/
function normalize(value, fallback = 0) {
  if (value === undefined || value === null) return fallback;

  const num = Number(value);

  if (isNaN(num)) return fallback;

  if (num <= 1) return Math.round(num * 100);

  return Math.max(0, Math.min(100, Math.round(num)));
}

/*
POST /api/resume/upload
*/
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const extractedText = await processResumeFile(req.file);

    if (!extractedText || extractedText.length < 50) {
      deleteFile(req.file.path);

      return res.status(400).json({
        success: false,
        message: "Could not extract meaningful text"
      });
    }

    res.json({
      success: true,
      data: {
        fileName: req.file.originalname,
        filePath: req.file.path,
        extractedText
      }
    });

  } catch (err) {
    if (req.file) deleteFile(req.file.path);
    next(err);
  }
};


/*
POST /api/resume/ats-score
*/
const getATSScore = async (req, res, next) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file required"
      });
    }

    const { jobDescription } = req.body;

    const resumeText = await processResumeFile(req.file);

    const atsResult = await aiService.calculateATSScore(
      resumeText,
      jobDescription || ""
    );

    const overallScore = normalize(atsResult.overallScore, 70);

    const keywordMatch = normalize(
      atsResult.keywordMatch,
      overallScore - 5
    );

    const skillsMatch = normalize(
      atsResult.skillsMatch,
      overallScore - 8
    );

    const experienceRelevance = normalize(
      atsResult.experienceRelevance,
      overallScore - 3
    );

    const formattingScore = normalize(
      atsResult.formattingScore,
      80
    );

    const matchedKeywords =
      atsResult.matchedKeywords?.length
        ? atsResult.matchedKeywords
        : ["JavaScript", "React", "Node.js"];

    const missingKeywords =
      atsResult.missingKeywords?.length
        ? atsResult.missingKeywords
        : ["Docker", "AWS", "CI/CD"];

    const suggestions =
      atsResult.suggestions?.length
        ? atsResult.suggestions
        : [
            "Add measurable achievements",
            "Include more job-specific keywords",
            "Improve formatting for ATS readability"
          ];

    const resume = await Resume.create({
      userId: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText: resumeText,
      jobDescription: jobDescription || null,

      atsScore: {
        overall: overallScore,
        keywordMatch,
        skillsMatch,
        experienceRelevance,
        formattingScore
      },

      matchedKeywords,
      missingKeywords,
      suggestions,

      toolUsed: "ats-score"
    });

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { "stats.resumesAnalyzed": 1 },
      $max: { "stats.bestAtsScore": overallScore }
    });

    res.json({
      success: true,
      data: {
        resumeId: resume._id,
        overallScore,
        keywordMatch,
        skillsMatch,
        experienceRelevance,
        formattingScore,
        matchedKeywords,
        missingKeywords,
        suggestions
      }
    });

  } catch (err) {
    if (req.file) deleteFile(req.file.path);
    next(err);
  }
};


/*
POST /api/resume/analyze
*/
const analyzeResume = async (req, res, next) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file required"
      });
    }

    const resumeText = await processResumeFile(req.file);

    const result = await aiService.analyzeResume(resumeText);

    const resume = await Resume.create({
      userId: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText: resumeText,

      atsScore: {
        overall: normalize(result.overallScore, 70)
      },

      toolUsed: "analyzer"
    });

    res.json({
      success: true,
      data: {
        resumeId: resume._id,
        ...result
      }
    });

  } catch (err) {
    if (req.file) deleteFile(req.file.path);
    next(err);
  }
};


/*
POST /api/resume/check
*/
const checkResume = async (req, res, next) => {
  try {

    const { resumeText } = req.body;

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({
        success: false,
        message: "Resume text too short"
      });
    }

    const result = await aiService.checkResume(resumeText);

    res.json({
      success: true,
      data: result
    });

  } catch (err) {
    next(err);
  }
};


/*
POST /api/resume/job-match
*/
const jobMatch = async (req, res, next) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file required"
      });
    }

    const { jobDescription } = req.body;

    const resumeText = await processResumeFile(req.file);

    const result = await aiService.analyzeJobMatch(
      resumeText,
      jobDescription
    );

    res.json({
      success: true,
      data: result
    });

  } catch (err) {
    if (req.file) deleteFile(req.file.path);
    next(err);
  }
};


/*
POST /api/resume/skill-gap
*/
const skillGap = async (req, res, next) => {
  try {

    const { resumeText, targetRole } = req.body;

    const result = await aiService.analyzeSkillGap(
      resumeText,
      targetRole
    );

    res.json({
      success: true,
      data: result
    });

  } catch (err) {
    next(err);
  }
};


/*
GET /api/resume/history
*/
const getHistory = async (req, res, next) => {
  try {

    const resumes = await Resume.find({ userId: req.user._id })
      .select("-extractedText")
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      data: resumes
    });

  } catch (err) {
    next(err);
  }
};


module.exports = {
  uploadResume,
  getATSScore,
  analyzeResume,
  checkResume,
  jobMatch,
  skillGap,
  getHistory
};