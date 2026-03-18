const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateContent(prompt) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash"
    });

    const result = await model.generateContent(prompt);

    return result.response.text();

  } catch (error) {

    // Handle Gemini rate limit
    if (error.status === 429) {
      console.log("⚠️ Gemini rate limit reached. Waiting 60 seconds...");
      await new Promise(resolve => setTimeout(resolve, 60000));

      return generateContent(prompt);
    }

    console.error("Gemini Error:", error.message);

    throw new Error("AI service temporarily unavailable.");
  }
}

module.exports = { generateContent };