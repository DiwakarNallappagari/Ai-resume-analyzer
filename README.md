<div align="center">
  <img src="https://img.icons8.com/external-flat-icons-inmotus-design/64/000000/external-artificial-intelligence-artificial-intelligence-flat-icons-inmotus-design-15.png" alt="AI Resume Analyzer Logo" width="80" />
# AI Resume Analyzer

![Banner](images/banner.png)

   

💡 AI-powered platform for resume optimization, ATS scoring, and mock interviews using MERN + Gemini AI  

---

## ⚡ Key Highlights

- 🤖 AI-driven resume analysis & job matching  
- 📊 ATS score with keyword optimization  
- 🎯 Skill gap detection & learning roadmap  
- 🧠 AI mock interviews with feedback  
- 📄 Live resume builder with PDF export  

---
  
  [![React](https://img.shields.io/badge/React-18.x-blue.svg?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-latest-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-18.x-339933.svg?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-Backend-000000.svg?style=for-the-badge&logo=express)](https://expressjs.com/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248.svg?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
  [![Gemini](https://img.shields.io/badge/Gemini-AI-orange.svg?style=for-the-badge&logo=google)](https://deepmind.google/technologies/gemini/)

</div>

---

##  Overview

The **AI Resume Analyzer** is an intelligent, production-ready platform designed to help job seekers stand out. It analyzes resumes against job descriptions, identifies skill gaps, tests technical knowledge, and conducts rigorous AI-driven mock interviews. Built with a modern **React + Node.js** stack, it delivers a deeply interactive, seamless, and premium user experience.

<br/>

##  Key Features

- ** ATS Score Matcher**: Upload your resume and job description to get a comprehensive compatibility score, missing keywords, and formatting feedback to beat Applicant Tracking Systems.
- ** Deep Resume Analyzer**: AI-driven analysis of your document identifying core strengths, weaknesses, and a refined learning roadmap.
- ** Live Resume Builder**: Craft an optimal, ATS-friendly resume from scratch with live previews and a 1-click PDF download.
- ** Resume Grammar Checker**: Detect passive language, weak words, hidden typos, and structural issues.
- ** AI Mock Interviews**: Dynamic, role-based technical mock interviews. Speak or type your answers and receive immediate, actionable AI feedback on your performance.
- ** Technical Proficiency Quiz**: A smart, adaptive MCQ engine covering countless tech stacks and difficulties to assess your true technical depth.
- ** Skill Gap Navigator**: Compare your current skills against your dream role and get a curated learning path.

---

##  Tech Stack & Architecture

| Category      | Technologies Used                                                                 |
|---------------|-----------------------------------------------------------------------------------|
| **Frontend**  | React 18, Vite, Tailwind CSS, Framer Motion, React Router v6                      |
| **Backend**   | Node.js, Express.js, JWT (JSON Web Tokens), bcryptjs                               |
| **Database**  | MongoDB Atlas, Mongoose ODM                                                       |
| **AI Models** | Google Gemini 1.5 Flash API (Supports fallback to OpenAI GPT-3.5)                 |
| **Storage / IO**| Multer (File Handling), `pdf-parse` (PDF Extraction)                            |

---

##  Getting Started

### Prerequisites

Ensure you have the following installed on your local machine:
- **[Node.js](https://nodejs.org/en/download/)** (v18 or higher)
- **[MongoDB Atlas](https://www.mongodb.com/cloud/atlas)** account (Free tier is perfectly fine)
- **[Google Gemini API Key](https://aistudio.google.com/)** (or OpenAI API Key)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### 2. Install Dependencies

You need to install dependencies for both the frontend (`client`) and backend (`server`) environments.

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Environment Configuration

<details>
<summary><b>Backend Configuration (.env)</b></summary>
<br>

Inside the `server/` directory, create a `.env` file and customize it:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ai-resume-analyzer
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long
JWT_EXPIRE=7d
AI_PROVIDER=gemini           # Change to "openai" if applicable
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```
</details>

<details>
<summary><b>Frontend Configuration (.env)</b></summary>
<br>

Inside the `client/` directory, create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```
</details>

### 4. Fire It Up 

We use `concurrently` (if configured in a root `package.json`), or simply run the two commands in separate terminal windows:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

> **Hooray!** The application will now be running on `http://localhost:5173`

---

##  API Documentation Overview

The backend uses structured RESTful principles. Here is a high-level overview:

| System Module | Endpoint                            | Method | Description                                 |
| ------------- | ----------------------------------- | ------ | ------------------------------------------- |
| **Auth**      | `/api/auth/signup`                  | `POST` | Register a new user account                 |
| **Auth**      | `/api/auth/login`                   | `POST` | Authenticate and retrieve JWT payload       |
| **Resume**    | `/api/resume/upload`                | `POST` | Process and parse PDF files                 |
| **Resume**    | `/api/resume/ats-score`             | `POST` | Rate resume against a target job description|
| **Interview** | `/api/interview/start`              | `POST` | Initialize a new AI interview session       |
| **Interview** | `/api/interview/answer`             | `POST` | Submit an answer for semantic evaluation    |
| **Quiz**      | `/api/quiz/generate`                | `GET`  | Retrieve dynamic topic-based questions      |

---

##  Security & Best Practices

- **Zero-Knowledge Passwords:** User credentials hashed mathematically via `bcryptjs` (salt rounds: 12).
- **Stateless Auth:** Handled securely through short-lived JWT signatures.
- **Hardened Headers:** `helmet` locks down default HTTP vulnerabilities.
- **Abuse Prevention:** Hardcoded rate limiters (e.g., 100 requests / 15 min per IP).
- **File Sanitization:** Strict payload size limits (5MB) and MIME validation (PDF/DOCX only).

---

##  Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/your-username/ai-resume-analyzer/issues) if you want to contribute.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

##  License

This project is licensed under the **MIT License**.

<div align="center">
  <p>Made with  by an AI Enthusiast</p>
</div>
