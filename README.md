<div align="center">
  <img src="https://img.icons8.com/external-flat-icons-inmotus-design/64/000000/external-artificial-intelligence-artificial-intelligence-flat-icons-inmotus-design-15.png" alt="AI Resume Analyzer Logo" width="80" />
  
# AI Resume Analyzer

💡 **AI-powered platform for resume optimization, ATS scoring, and mock interviews using MERN + Gemini AI**

---

  [![React](https://img.shields.io/badge/React-18.x-blue.svg?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-latest-646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-18.x-339933.svg?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-Backend-000000.svg?style=for-the-badge&logo=express)](https://expressjs.com/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248.svg?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
  [![Gemini](https://img.shields.io/badge/Gemini-AI-orange.svg?style=for-the-badge&logo=google)](https://deepmind.google/technologies/gemini/)

</div>

---

## 🧠 Overview

The **AI Resume Analyzer** is an intelligent, production-ready platform designed to help job seekers stand out. It analyzes resumes against job descriptions, identifies skill gaps, tests technical knowledge, and conducts rigorous AI-driven mock interviews. Built with a modern **React + Node.js** stack and powered by **Gemini AI**, it delivers a deeply interactive, seamless, and premium user experience.

---

## ⚡ Key Highlights

* 🤖 AI-driven resume analysis & job matching
* 📊 ATS score with keyword optimization
* 🎯 Skill gap detection & learning roadmap
* 🧠 AI mock interviews with feedback
* 📄 Live resume builder with PDF export

---

## 🚀 Features

### 📊 ATS Score Matcher
Analyze resume vs job description with compatibility score, missing keywords, and formatting feedback to beat Applicant Tracking Systems.

### 🧾 Deep Resume Analyzer
AI-driven insights on strengths, weaknesses, and a refined learning/improvement roadmap.

### 🛠 Live Resume Builder
Craft optimal, ATS-friendly resumes with real-time previews and 1-click PDF download.

### ✍️ Resume Grammar Checker
Detect passive language, weak words, hidden typos, and structural issues.

### 🎤 AI Mock Interviews
Dynamic, role-based technical mock interviews. Speak or type your answers and receive immediate, actionable AI feedback.

### 🧠 Technical Proficiency Quiz
Smart, adaptive MCQ engine covering various tech stacks and difficulties to assess technical depth.

### 📈 Skill Gap Navigator
Compare your current skills against your dream role and get a curated learning path.

---

## 📸 Screenshots

| Home Page | Dashboard | Mock Interview |
| --- | --- | --- |
| ![Home](images/home.png) | ![Analysis](images/analysis.png) | ![Interview](images/interview.png) |

---

## 🛠 Tech Stack

| Category | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, React Router |
| **Backend** | Node.js, Express.js, JWT, bcryptjs |
| **Database** | MongoDB Atlas, Mongoose |
| **AI** | Google Gemini 1.5 Flash AI |
| **File Handling** | Multer, pdf-parse |

---

## 🏗 Architecture

Frontend (React) → Backend (Node.js API) → AI Engine (Gemini API) → MongoDB

---

## ⚡ Quick Start

```bash
git clone https://github.com/DiwakarNallappagari/Ai-resume-analyzer.git
cd ai-resume-analyzer
npm install
npm run dev
```

---

## ⚙️ Setup Instructions

### Prerequisites
* Node.js (v18+)
* MongoDB Atlas Cluster
* Gemini API Key

### Install Dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### Run Project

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

👉 App runs on: `http://localhost:5173`

---

## 🔗 API Overview

| Module | Endpoint | Method | Description |
| --- | --- | --- | --- |
| Auth | `/api/auth/signup` | POST | Register user |
| Auth | `/api/auth/login` | POST | Login user |
| Resume | `/api/resume/upload` | POST | Upload & parse resume |
| Resume | `/api/resume/ats-score` | POST | ATS scoring |
| Interview | `/api/interview/start` | POST | Start interview |
| Interview | `/api/interview/answer` | POST | Submit answer |
| Quiz | `/api/quiz/generate` | GET | Generate questions |

---

## 🔐 Security
* 🔒 Password hashing using `bcryptjs`
* 🔑 JWT-based authentication
* 🛡 `Helmet` for secure HTTP headers
* 🚫 Rate limiting (100 req / 15 min)
* 📄 File validation (PDF/DOCX, max 5MB)

---

## 🤝 Contributing
Contributions are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License
Distributed under the MIT License.

---

## 👨‍💻 Author

Made with ❤️ by **Diwakar Nallappagari**
🚀 Full Stack Developer | MERN + AI

📧 [nallappagaridiwakar@gmail.com](mailto:nallappagaridiwakar@gmail.com)
🔗 [LinkedIn](https://www.linkedin.com/in/diwakar-nallappagari-085ab5320)
