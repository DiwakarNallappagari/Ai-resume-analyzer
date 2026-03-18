import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { quizAPI } from '../services/api';
import { PageHeader, SectionCard, StatCard } from '../components/common';

const TOPICS = [
  'JavaScript',
  'React',
  'Python',
  'Node.js',
  'TypeScript',
  'Data Structures',
  'System Design',
  'SQL',
  'Machine Learning',
  'DevOps & Docker'
];

const DIFFICULTIES = [
  { v: 'beginner', l: 'Beginner' },
  { v: 'intermediate', l: 'Intermediate' },
  { v: 'advanced', l: 'Advanced' },
  { v: 'expert', l: 'Expert' }
];

const LETTERS = ['A', 'B', 'C', 'D'];

export default function TechQuiz() {

  const [config, setConfig] = useState({
    topic: 'JavaScript',
    difficulty: 'intermediate',
    count: '5'
  });

  const [phase, setPhase] = useState('setup');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [results, setResults] = useState(null);

  const generateQuiz = async () => {

    setPhase('loading');

    try {

      const res = await quizAPI.generate(
        config.topic,
        config.difficulty,
        parseInt(config.count)
      );

      const data = res.data.data;

      const normalizedAnswers = data._answers.map(ans => {
        let ca = ans.correctAnswer;
        if (typeof ca === 'number' && ca >= 0 && ca < LETTERS.length) ca = LETTERS[ca];
        else if (typeof ca === 'string' && /^[0-3]$/.test(ca)) ca = LETTERS[parseInt(ca, 10)];
        return { ...ans, correctAnswer: ca };
      });

      setQuestions(data.questions);
      setAnswers({ serverAnswers: normalizedAnswers });

      setCurrentQ(0);
      setSelected(null);
      setRevealed(false);
      setUserAnswers([]);
      setScore(0);

      setPhase('quiz');

    } catch (err) {

      toast.error(err.response?.data?.message || 'Failed to generate quiz.');
      setPhase('setup');

    }

  };

  const selectOption = (idx) => {

    if (revealed) return;

    setSelected(idx);
    setRevealed(true);

    const correct = answers.serverAnswers[currentQ].correctAnswer;
    const selectedLetter = LETTERS[idx];

    if (selectedLetter === correct) {
      setScore((s) => s + 1);
    }

    setUserAnswers((ua) => [...ua, selectedLetter]);

  };

  const nextQuestion = () => {

    if (currentQ + 1 >= questions.length) {

      submitQuiz();

    } else {

      setCurrentQ((q) => q + 1);
      setSelected(null);
      setRevealed(false);

    }

  };

  const submitQuiz = async () => {

    try {

      const fullQ = questions.map((q, i) => ({
        ...q,
        ...answers.serverAnswers[i]
      }));

      const res = await quizAPI.submit({

        topic: config.topic,
        difficulty: config.difficulty,
        answers: [...userAnswers],
        questions: fullQ,
        timeTaken: 0

      });

      setResults(res.data.data);
      setPhase('results');

    } catch {

      const pct = Math.round((score / questions.length) * 100);

      setResults({
        score,
        totalQuestions: questions.length,
        percentage: pct
      });

      setPhase('results');

    }

  };

  const restart = () => {

    setPhase('setup');
    setResults(null);
    setQuestions([]);
    setUserAnswers([]);

  };

  const q = questions[currentQ];
  const sa = answers.serverAnswers?.[currentQ];

  const progress = questions.length
    ? ((currentQ) / questions.length) * 100
    : 0;

  return (

    <div>

      <PageHeader
        title="Technical Quiz"
        gradientWord="Quiz"
        subtitle="Test your knowledge with AI-generated technical questions"
      />

      <div style={{ padding: '0 2rem 2rem', maxWidth: 760 }}>

        {/* SETUP */}

        {phase === 'setup' && (

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

            <SectionCard title="⚙️ Quiz Configuration">

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}>

                <div>
                  <label className="form-label">Topic</label>

                  <select
                    className="form-input"
                    value={config.topic}
                    onChange={(e) =>
                      setConfig({ ...config, topic: e.target.value })
                    }
                  >
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Difficulty</label>

                  <select
                    className="form-input"
                    value={config.difficulty}
                    onChange={(e) =>
                      setConfig({ ...config, difficulty: e.target.value })
                    }
                  >
                    {DIFFICULTIES.map((d) => (
                      <option key={d.v} value={d.v}>
                        {d.l}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Number of Questions</label>

                  <select
                    className="form-input"
                    value={config.count}
                    onChange={(e) =>
                      setConfig({ ...config, count: e.target.value })
                    }
                  >
                    {['3','5','7','10'].map((n) => (
                      <option key={n} value={n}>
                        {n} Questions
                      </option>
                    ))}
                  </select>
                </div>

              </div>

            </SectionCard>

            <button className="btn-primary" onClick={generateQuiz}>
              🚀 Generate Quiz
            </button>

          </motion.div>

        )}

        {/* LOADING */}

        {phase === 'loading' && (

          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>

            <div
              className="spinner"
              style={{ width: 40, height: 40, margin: '0 auto 1rem' }}
            />

            <p style={{ color: '#9090a8' }}>
              Generating quiz questions...
            </p>

          </div>

        )}

        {/* QUIZ */}

        {phase === 'quiz' && q && (

          <AnimatePresence mode="wait">

            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >

              <div className="section-card">

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>
                    Question {currentQ + 1} / {questions.length}
                  </span>

                  <span>
                    Score: {score}/{currentQ}
                  </span>
                </div>

              </div>

              <SectionCard>

                <p style={{ marginBottom: '1.5rem' }}>
                  {q.question}
                </p>

                {q.options.map((opt, i) => {

                  const isCorrect =
                    sa && LETTERS[i] === sa.correctAnswer;

                  const isWrong =
                    revealed && i === selected && !isCorrect;

                  let bg = 'rgba(255,255,255,0.03)';
                  let border = 'rgba(255,255,255,0.08)';

                  if (revealed && isCorrect) {
                    bg = 'rgba(34,197,94,0.1)';
                    border = '#22c55e';
                  }

                  if (isWrong) {
                    bg = 'rgba(239,68,68,0.1)';
                    border = '#ef4444';
                  }

                  return (

                    <div
                      key={i}
                      onClick={() => selectOption(i)}
                      style={{
                        padding: '0.9rem',
                        marginBottom: '0.6rem',
                        background: bg,
                        border: `1px solid ${border}`,
                        borderRadius: 10,
                        cursor: revealed ? 'default' : 'pointer'
                      }}
                    >

                      <b>{LETTERS[i]}</b> — {opt}

                    </div>

                  );

                })}

                {revealed && sa?.explanation && (

                  <div style={{
                    marginTop: '1rem',
                    padding: '0.8rem',
                    background: 'rgba(20,184,166,0.07)',
                    borderRadius: 10
                  }}>

                    💡 {sa.explanation}

                  </div>

                )}

                {revealed && (

                  <button
                    className="btn-primary"
                    style={{ marginTop: '1rem' }}
                    onClick={nextQuestion}
                  >
                    {currentQ + 1 >= questions.length
                      ? '📊 See Results'
                      : 'Next Question'}
                  </button>

                )}

              </SectionCard>

            </motion.div>

          </AnimatePresence>

        )}

        {/* RESULTS */}

        {phase === 'results' && results && (

          <SectionCard>

            <div style={{ textAlign: 'center' }}>

              <h2>Quiz Complete</h2>

              <div style={{ margin: '1rem 0' }}>

                <StatCard
                  label="Correct"
                  value={results.score}
                  color="#22c55e"
                />

                <StatCard
                  label="Wrong"
                  value={results.totalQuestions - results.score}
                  color="#ef4444"
                />

                <StatCard
                  label="Accuracy"
                  value={`${results.percentage}%`}
                  color="#a78bfa"
                />

              </div>

              <button className="btn-primary" onClick={generateQuiz}>
                🔄 Retake Quiz
              </button>

              <button
                className="btn-ghost"
                onClick={restart}
                style={{ marginLeft: '1rem' }}
              >
                New Quiz
              </button>

            </div>

          </SectionCard>

        )}

      </div>

    </div>

  );

}