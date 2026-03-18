const { generateContent } = require("../utils/geminiService");

/**
 * POST /api/mocktest/generate
 * Generate AI mock technical test
 */
const generateMockTest = async (req, res, next) => {
  try {

    const { role = "Software Developer" } = req.body;

    const prompt = `
Generate a mock technical test for a ${role}.

Include:
- 5 MCQ questions
- 2 coding questions
- 1 system design question

Return JSON format like:

{
 "mcq":[
   {
    "question":"",
    "options":["A","B","C","D"],
    "correctAnswer":""
   }
 ],
 "coding":[
   {
    "question":"",
    "difficulty":""
   }
 ],
 "systemDesign":[
   {
    "question":""
   }
 ]
}
`;

    const aiResponse = await generateContent(prompt);

    res.json({
      success: true,
      data: JSON.parse(aiResponse)
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { generateMockTest };