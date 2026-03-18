const axios = require("axios");

const GROQ_API_KEY = process.env.GROQ_API_KEY;

async function generateContent(prompt) {

  try {

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",   // ✅ supported model
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.4
      },
      {
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {

    console.error("Groq AI Error:", error.response?.data || error.message);

    throw new Error("AI service unavailable");

  }

}

module.exports = { generateContent };