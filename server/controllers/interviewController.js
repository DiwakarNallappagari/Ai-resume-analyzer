const InterviewSession = require('../models/InterviewSession');
const User = require('../models/User');
const aiService = require('../utils/aiTools');


/*
POST /api/interview/start
*/
const startInterview = async (req, res, next) => {
  try {

    const { role, experience, type, questions } = req.body;

    const finalRole = role || "Software Engineer";
    const finalExperience = experience || "mid";
    const finalType = type || "technical";
    const finalCount = Math.min(parseInt(questions) || 5, 10);

    if (!finalRole) {
      return res.status(400).json({
        success: false,
        message: "Role is required"
      });
    }

    // Generate questions using AI
    const result = await aiService.generateInterview(
      finalRole,
      finalType
    );

    const generatedQuestions = (result?.questions || []).slice(0, finalCount);

    if (!generatedQuestions.length) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate interview questions"
      });
    }

    // Create interview session
    const session = await InterviewSession.create({
      userId: req.user._id,
      role: finalRole,
      experienceLevel: finalExperience,
      interviewType: finalType,
      questions: generatedQuestions.map(q => ({
        question: q.question
      }))
    });

    res.json({
      success: true,
      data: {
        sessionId: session._id,
        role: finalRole,
        experienceLevel: finalExperience,
        interviewType: finalType,
        questions: generatedQuestions.map((q, i) => ({
          index: i,
          question: q.question,
          difficulty: q.difficulty || "medium"
        }))
      }
    });

  } catch (err) {
    console.error("Interview Start Error:", err);
    next(err);
  }
};


/*
POST /api/interview/answer
*/
const submitAnswer = async (req, res, next) => {
  try {

    const { sessionId, questionIndex, answer } = req.body;

    if (!sessionId || questionIndex === undefined || !answer) {
      return res.status(400).json({
        success: false,
        message: "sessionId, questionIndex and answer are required"
      });
    }

    const session = await InterviewSession.findOne({
      _id: sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Interview session not found"
      });
    }

    const question = session.questions[questionIndex];

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Invalid question index"
      });
    }

    const evaluation = await aiService.evaluateInterviewAnswer(
      question.question,
      answer,
      session.role
    );

    session.questions[questionIndex].userAnswer = answer;
    session.questions[questionIndex].aiFeedback = evaluation.feedback || "";
    session.questions[questionIndex].score = evaluation.score || 0;

    await session.save();

    res.json({
      success: true,
      data: {
        questionIndex,
        score: evaluation.score || 0,
        feedback: evaluation.feedback || "",
        strengths: evaluation.strengths || [],
        improvements: evaluation.improvements || [],
        modelAnswer: evaluation.modelAnswer || ""
      }
    });

  } catch (err) {
    next(err);
  }
};


/*
POST /api/interview/complete
*/
const completeSession = async (req, res, next) => {
  try {

    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: "sessionId is required"
      });
    }

    const session = await InterviewSession.findOne({
      _id: sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found"
      });
    }

    const answered = session.questions.filter(q => q.score != null);

    const overallScore =
      answered.length > 0
        ? Math.round(
            answered.reduce((sum, q) => sum + q.score, 0) /
            answered.length
          )
        : 0;

    session.overallScore = overallScore;

    await session.save();

    await User.findByIdAndUpdate(req.user._id, {
      $inc: { "stats.mockInterviews": 1 }
    });

    res.json({
      success: true,
      data: {
        sessionId,
        overallScore,
        questionsAnswered: answered.length,
        totalQuestions: session.questions.length
      }
    });

  } catch (err) {
    next(err);
  }
};


/*
GET /api/interview/history
*/
const getHistory = async (req, res, next) => {
  try {

    const sessions = await InterviewSession.find({
      userId: req.user._id
    })
      .select("-questions")
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: sessions
    });

  } catch (err) {
    next(err);
  }
};


module.exports = {
  startInterview,
  submitAnswer,
  completeSession,
  getHistory
};