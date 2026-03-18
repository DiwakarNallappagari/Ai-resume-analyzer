const QuizResult = require('../models/QuizResult');
const User = require('../models/User');

// FIX: import aiTools instead of aiService
const aiTools = require('../utils/aiTools');


/**
 * GET /api/quiz/generate
 * Generate quiz questions using AI
 */
const generateQuiz = async (req, res, next) => {
  try {

    const {
      topic = "JavaScript",
      difficulty = "intermediate",
      count = 5
    } = req.query;

    const questionCount = Math.min(parseInt(count) || 5, 10);

    // FIX: call aiTools.generateQuiz
    const questions = await aiTools.generateQuiz(
      topic,
      difficulty,
      questionCount
    );

    if (!questions || !Array.isArray(questions)) {
      return res.status(500).json({
        success: false,
        message: "AI failed to generate quiz questions"
      });
    }

    res.json({
      success: true,
      data: {
        topic,
        difficulty,
        total: questions.length,

        questions: questions.map((q, i) => ({
          index: i,
          question: q.question,
          options: q.options
        })),

        // Hidden answers
        _answers: questions.map((q) => ({
          correctAnswer: q.correctAnswer,
          explanation: q.explanation
        }))
      }
    });

  } catch (err) {
    next(err);
  }
};


/**
 * POST /api/quiz/submit
 */
const submitQuiz = async (req, res, next) => {
  try {

    const {
      topic,
      difficulty,
      answers,
      questions,
      timeTaken
    } = req.body;

    if (!answers || !questions || !Array.isArray(answers) || !Array.isArray(questions)) {
      return res.status(400).json({
        success: false,
        message: "answers and questions are required"
      });
    }

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No questions provided"
      });
    }

    let score = 0;

    const detailedResults = answers.map((userAnswer, i) => {

      const question = questions[i];

      if (!question) {
        return {
          questionIndex: i,
          selectedAnswer: userAnswer,
          correctAnswer: null,
          isCorrect: false,
          explanation: ""
        };
      }

      const isCorrect = userAnswer === question.correctAnswer;

      if (isCorrect) score++;

      return {
        questionIndex: i,
        selectedAnswer: userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation || ""
      };

    });

    const percentage = Math.round((score / questions.length) * 100);

    // Save result
    const result = await QuizResult.create({
      userId: req.user._id,
      topic,
      difficulty,
      score,
      totalQuestions: questions.length,
      percentage,

      answers: detailedResults.map(r => ({
        questionIndex: r.questionIndex,
        selectedAnswer: r.selectedAnswer,
        isCorrect: r.isCorrect
      })),

      timeTaken: timeTaken || 0
    });

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { "stats.quizzesTaken": 1 }
    });

    // Grade calculation
    let grade = "F";

    if (percentage >= 90) grade = "A";
    else if (percentage >= 80) grade = "B";
    else if (percentage >= 70) grade = "C";
    else if (percentage >= 60) grade = "D";

    res.json({
      success: true,
      data: {
        resultId: result._id,
        score,
        totalQuestions: questions.length,
        percentage,
        grade,
        detailedResults
      }
    });

  } catch (err) {
    next(err);
  }
};


/**
 * GET /api/quiz/history
 */
const getHistory = async (req, res, next) => {
  try {

    const results = await QuizResult.find({
      userId: req.user._id
    })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: results
    });

  } catch (err) {
    next(err);
  }
};


module.exports = {
  generateQuiz,
  submitQuiz,
  getHistory
};