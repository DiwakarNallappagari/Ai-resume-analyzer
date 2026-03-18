require("dotenv").config();

const { generateContent } = require("./utils/geminiService");

async function test() {
  try {

    const result = await generateContent("Explain Artificial Intelligence in one sentence");

    console.log("Gemini Response:");
    console.log(result);

  } catch (error) {

    console.error("Error:", error.message);

  }
}

test();