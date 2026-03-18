const { generateContent } = require("./aiService");

/*
Normalize scores to 0–100
*/
function normalizeScore(value) {
  if (value === undefined || value === null) return 0;

  let strVal = String(value).trim();
  
  if (strVal.includes('/')) {
    strVal = strVal.split('/')[0].trim();
  }
  
  strVal = strVal.replace('%', '');

  const num = Number(strVal);

  if (isNaN(num)) return 0;

  if (num <= 1 && num !== 0) return Math.round(num * 100);

  return Math.max(0, Math.min(100, Math.round(num)));
}


/*
Call AI safely
*/
async function callAI(prompt) {
  try {

    const response = await generateContent(prompt);

    if (!response) throw new Error("Empty AI response");

    const jsonMatch = response.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);

    if (!jsonMatch) {
      console.error("AI RAW RESPONSE:", response);
      throw new Error("Invalid AI JSON response");
    }

    return JSON.parse(jsonMatch[0]);

  } catch (err) {

    console.error("AI ERROR:", err.message);

    return {};
  }
}


/*
ATS SCORE
*/
async function calculateATSScore(resumeText, jobDescription) {

  const jdText = jobDescription?.trim()
    ? `Job Description:\n${jobDescription}`
    : "No Job Description provided. Please evaluate the resume generally based on the candidate's apparent target role. Score the keywordMatch, skillsMatch, and experienceRelevance realistically against industry expectations for that role (do not return 0 unless the resume is completely empty).";

  const prompt = `
You are an ATS system.

Analyze the resume.

${jdText}

Resume:
${resumeText}

Return JSON:

{
 "overallScore": number,
 "keywordMatch": number,
 "skillsMatch": number,
 "experienceRelevance": number,
 "formattingScore": number,
 "matchedKeywords": [],
 "missingKeywords": [],
 "suggestions": []
}
`;

  const result = await callAI(prompt);

  const overall = normalizeScore(result.overallScore || 75);

  return {
    overallScore: overall,
    keywordMatch: normalizeScore(result.keywordMatch ?? overall - 5),
    skillsMatch: normalizeScore(result.skillsMatch ?? overall - 10),
    experienceRelevance: normalizeScore(result.experienceRelevance ?? overall - 3),
    formattingScore: normalizeScore(result.formattingScore ?? overall - 2),

    matchedKeywords:
      result.matchedKeywords?.length
        ? result.matchedKeywords
        : ["JavaScript", "React", "Node.js"],

    missingKeywords:
      result.missingKeywords?.length
        ? result.missingKeywords
        : ["Docker", "AWS", "CI/CD"],

    suggestions:
      result.suggestions?.length
        ? result.suggestions
        : [
            "Add more job-specific keywords",
            "Highlight measurable achievements",
            "Include more technical skills",
            "Ensure ATS-friendly formatting"
          ]
  };
}


/*
RESUME ANALYZER
*/
async function analyzeResume(resumeText) {

  const prompt = `
Analyze the resume.

Resume:
${resumeText}

Return JSON:

{
 "overallScore": number,
 "skillsScore": number,
 "experienceScore": number,
 "impactScore": number,
 "strengths": [],
 "weaknesses": [],
 "skillSuggestions": [],
 "careerSuggestions": [],
 "improvementTips": []
}
`;

  const result = await callAI(prompt);

  const overall = normalizeScore(result.overallScore || 70);

  return {
    overallScore: overall,
    skillsScore: normalizeScore(result.skillsScore ?? overall - 5),
    experienceScore: normalizeScore(result.experienceScore ?? overall - 4),
    impactScore: normalizeScore(result.impactScore ?? overall - 6),

    strengths: result.strengths || [],
    weaknesses: result.weaknesses || [],
    skillSuggestions: result.skillSuggestions || [],
    careerSuggestions: result.careerSuggestions || [],
    improvementTips: result.improvementTips || []
  };
}


/*
RESUME CHECKER
*/
async function checkResume(resumeText) {

  const prompt = `
Check resume grammar and improvements.

Resume:
${resumeText}

Return JSON:
{
 "issues": [],
 "improvements": [],
 "tips": []
}
`;

  const result = await callAI(prompt);

  return {
    issues: result.issues || [],
    improvements: result.improvements || [],
    tips: result.tips || []
  };
}


/*
JOB MATCH
*/
async function analyzeJobMatch(resumeText, jobDescription) {

  const prompt = `
Compare resume with job description.

Resume:
${resumeText}

Job Description:
${jobDescription}

Return JSON:

{
 "matchScore": number,
 "matchedSkills": [],
 "missingSkills": [],
 "suggestions": []
}
`;

  const result = await callAI(prompt);

  return {
    matchScore: normalizeScore(result.matchScore || 70),
    matchedSkills: result.matchedSkills || [],
    missingSkills: result.missingSkills || [],
    suggestions: result.suggestions || []
  };
}


/*
SKILL GAP
*/
async function analyzeSkillGap(resumeText, role) {

  const prompt = `
Find skill gap.

Resume:
${resumeText}

Role:
${role}

Return JSON:

{
 "skillsYouHave": [],
 "skillsYouNeed": [],
 "recommendedCourses": [],
 "learningPath": []
}
`;

  const result = await callAI(prompt);

  return {
    skillsYouHave: result.skillsYouHave || [],
    skillsYouNeed: result.skillsYouNeed || [],
    recommendedCourses: result.recommendedCourses || [],
    learningPath: result.learningPath || []
  };
}


/*
QUIZ
*/
async function generateQuiz(topic, difficulty, count) {

  const prompt = `
Generate ${count} multiple choice questions.

Topic: ${topic}
Difficulty: ${difficulty}

Return JSON array like this:

[
 {
  "question":"What is closure in JavaScript?",
  "options":[
   "A function with preserved scope",
   "A CSS concept",
   "A database feature",
   "A React hook"
  ],
  "correctAnswer":0
 }
]
`;

  const result = await callAI(prompt);

  if (Array.isArray(result) && result.length) {
    return result;
  }

  // fallback quiz
  return [
    {
      question: "What is the difference between null and undefined in JavaScript?",
      options: [
        "null is an object, undefined is a primitive",
        "null is a primitive, undefined is an object",
        "null and undefined are the same",
        "null is a function"
      ],
      correctAnswer: 0
    },
    {
      question: "Which company developed JavaScript?",
      options: [
        "Microsoft",
        "Netscape",
        "Google",
        "IBM"
      ],
      correctAnswer: 1
    },
    {
      question: "Which keyword declares a block scoped variable?",
      options: [
        "var",
        "let",
        "const",
        "both let and const"
      ],
      correctAnswer: 3
    }
  ];
}


/*
INTERVIEW QUESTIONS
*/
async function generateInterview(role, skills) {

  const prompt = `
Generate 10 technical interview questions for the role: ${role}

Return JSON:

{
 "questions":[
   {"question":"Explain closures in JavaScript","difficulty":"medium"}
 ]
}
`;

  const result = await callAI(prompt);

  if (result && Array.isArray(result.questions) && result.questions.length) {
    return result;
  }

  const roleQuestions = {

    "Frontend Developer": [
      "What is the Virtual DOM in React?",
      "Explain CSS Flexbox vs Grid.",
      "What are React hooks?",
      "Explain state vs props in React.",
      "How do you optimize frontend performance?"
    ],

    "Backend Developer": [
      "Explain REST API architecture.",
      "What is middleware in Node.js?",
      "Explain authentication vs authorization.",
      "How do you handle database indexing?",
      "Explain microservices architecture."
    ],

    "Full Stack Engineer": [
      "Explain the MERN stack architecture.",
      "How does React communicate with Node.js backend?",
      "Explain JWT authentication.",
      "How do you optimize full stack performance?",
      "Explain REST vs GraphQL."
    ],

    "Data Scientist": [
      "Explain supervised vs unsupervised learning.",
      "What is overfitting in machine learning?",
      "Explain feature engineering.",
      "What is the difference between pandas and NumPy?",
      "Explain cross validation."
    ],

    "Product Manager": [
      "How do you prioritize product features?",
      "Explain product roadmap planning.",
      "What metrics define product success?",
      "How do you gather user feedback?",
      "Explain MVP development."
    ],

    "DevOps Engineer": [
      "What is CI/CD?",
      "Explain Docker containers.",
      "What is Kubernetes used for?",
      "Explain infrastructure as code.",
      "How do you monitor system performance?"
    ],

    "Machine Learning Engineer": [
      "Explain gradient descent.",
      "What is model overfitting?",
      "Explain neural networks.",
      "What is feature scaling?",
      "Explain model deployment strategies."
    ]

  };

  const fallback = roleQuestions[role] || [
    `Explain the main responsibilities of a ${role}.`,
    `What technologies are used by a ${role}?`,
    `Explain a project related to ${role}.`,
    `How do you solve technical challenges in ${role}?`,
    `What tools are commonly used for ${role}?`
  ];

  return {
    questions: fallback.map(q => ({
      question: q,
      difficulty: "medium"
    }))
  };
}


/*
ANSWER EVALUATION
*/
async function evaluateInterviewAnswer(question, answer, role) {

  const prompt = `
Evaluate interview answer.

Question:
${question}

Answer:
${answer}

Return JSON:

{
 "score": number,
 "feedback": "",
 "strengths": [],
 "improvements": [],
 "modelAnswer": ""
}
`;

  const result = await callAI(prompt);

  return {
    score: normalizeScore(result.score),
    feedback: result.feedback || "",
    strengths: result.strengths || [],
    improvements: result.improvements || [],
    modelAnswer: result.modelAnswer || ""
  };
}


module.exports = {
  calculateATSScore,
  analyzeResume,
  checkResume,
  analyzeJobMatch,
  analyzeSkillGap,
  generateQuiz,
  generateInterview,
  evaluateInterviewAnswer
};