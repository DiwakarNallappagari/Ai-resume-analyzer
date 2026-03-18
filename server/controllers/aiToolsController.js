const aiService = require("../utils/aiService");

/*
Resume Rewriter
*/
exports.rewriteResume = async (req, res) => {
  try {
    const { text } = req.body;

    const prompt = `
Rewrite this resume bullet point to be stronger and professional.

Text:
${text}

Return improved sentence.
`;

    const result = await aiService.generateText(prompt);

    res.json({
      success: true,
      rewritten: result
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


/*
Career Roadmap
*/
exports.careerRoadmap = async (req, res) => {
  try {

    const { currentRole, targetRole } = req.body;

    const prompt = `
Create a learning roadmap.

Current Role: ${currentRole}
Target Role: ${targetRole}

Return JSON:

{
 "steps":[]
}
`;

    const roadmap = await aiService.generateJSON(prompt);

    res.json({ success: true, roadmap });

  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
};