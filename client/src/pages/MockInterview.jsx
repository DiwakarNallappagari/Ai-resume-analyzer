import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { interviewAPI } from '../services/api';
import { PageHeader, SectionCard } from '../components/common';

const ROLES = ['Frontend Developer', 'Backend Developer', 'Full Stack Engineer', 'Data Scientist', 'Product Manager', 'DevOps Engineer', 'Machine Learning Engineer'];
const LEVELS = [{ v: 'junior', l: 'Junior (0–2 yrs)' }, { v: 'mid', l: 'Mid (2–5 yrs)' }, { v: 'senior', l: 'Senior (5+ yrs)' }, { v: 'staff', l: 'Staff / Principal' }];
const TYPES = [{ v: 'behavioral', l: 'Behavioral' }, { v: 'technical', l: 'Technical' }, { v: 'mixed', l: 'Mixed' }, { v: 'system-design', l: 'System Design' }];
const COUNTS = ['3', '5', '10'];

export default function MockInterview() {
  const [setup, setSetup] = useState({ role: 'Full Stack Engineer', level: 'mid', type: 'technical', count: '5' });
  const [phase, setPhase] = useState('setup'); // setup | session | complete
  const [session, setSession] = useState(null);
  const [chat, setChat] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [starting, setStarting] = useState(false);
  const [overallScore, setOverallScore] = useState(null);
  const chatRef = useRef(null);

  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [chat]);

  const startInterview = async () => {
    setStarting(true);
    try {
      const res = await interviewAPI.start({ role: setup.role, experienceLevel: setup.level, interviewType: setup.type, questionCount: parseInt(setup.count) });
      const data = res.data.data;
      setSession(data);
      setCurrentQ(0);
      setChat([{ type: 'ai', text: data.questions[0].question, qNum: 1, total: data.questions.length }]);
      setPhase('session');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to start interview.');
    } finally {
      setStarting(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) { toast.error('Please type your answer'); return; }
    setSubmitting(true);
    const userMsg = { type: 'user', text: answer };
    setChat((c) => [...c, userMsg]);
    setAnswer('');

    try {
      const res = await interviewAPI.answer({ sessionId: session.sessionId, questionIndex: currentQ, answer });
      const fb = res.data.data;
      setChat((c) => [...c, { type: 'feedback', score: fb.score, text: fb.feedback, strengths: fb.strengths, improvements: fb.improvements }]);

      const nextQ = currentQ + 1;
      if (nextQ < session.questions.length) {
        setTimeout(() => {
          setCurrentQ(nextQ);
          setChat((c) => [...c, { type: 'ai', text: session.questions[nextQ].question, qNum: nextQ + 1, total: session.questions.length }]);
        }, 800);
      } else {
        // Complete session
        const completeRes = await interviewAPI.complete(session.sessionId);
        setOverallScore(completeRes.data.data.overallScore);
        setPhase('complete');
      }
    } catch (err) {
      toast.error('Failed to evaluate answer.');
    } finally {
      setSubmitting(false);
    }
  };

  const restart = () => { setPhase('setup'); setSession(null); setChat([]); setCurrentQ(0); setAnswer(''); setOverallScore(null); };

  const progress = session ? ((currentQ) / session.questions.length) * 100 : 0;
  const scoreColor = overallScore >= 8 ? '#22c55e' : overallScore >= 6 ? '#f59e0b' : '#ef4444';

  return (
    <div>
      <PageHeader title="AI Mock Interview" gradientWord="Mock Interview" subtitle="Practice interviews with AI and get instant detailed feedback" />
      <div style={{ padding: '0 2rem 2rem', maxWidth: 800 }}>

        {/* SETUP */}
        {phase === 'setup' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionCard title="⚙️ Interview Settings">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label">Target Role</label>
                  <select className="form-input" value={setup.role} onChange={(e) => setSetup({ ...setup, role: e.target.value })} style={{ cursor: 'pointer' }}>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Experience Level</label>
                  <select className="form-input" value={setup.level} onChange={(e) => setSetup({ ...setup, level: e.target.value })} style={{ cursor: 'pointer' }}>
                    {LEVELS.map((l) => <option key={l.v} value={l.v}>{l.l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Interview Type</label>
                  <select className="form-input" value={setup.type} onChange={(e) => setSetup({ ...setup, type: e.target.value })} style={{ cursor: 'pointer' }}>
                    {TYPES.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Number of Questions</label>
                  <select className="form-input" value={setup.count} onChange={(e) => setSetup({ ...setup, count: e.target.value })} style={{ cursor: 'pointer' }}>
                    {COUNTS.map((c) => <option key={c}>{c} Questions</option>)}
                  </select>
                </div>
              </div>
            </SectionCard>
            <button className="btn-primary" onClick={startInterview} disabled={starting}>
              {starting ? <><div className="spinner" /><span>Generating questions...</span></> : '🎤 Start Interview'}
            </button>
          </motion.div>
        )}

        {/* SESSION */}
        {phase === 'session' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Progress */}
            <div className="section-card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.82rem', color: '#9090a8' }}>Question {currentQ + 1} of {session?.questions.length}</span>
                <span className="tag tag-purple">{setup.type}</span>
              </div>
              <div className="prog-bar">
                <div className="prog-fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#7c6bff,#14b8a6)' }} />
              </div>
            </div>

            {/* Chat */}
            <div ref={chatRef} style={{ maxHeight: 420, overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {chat.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  {msg.type === 'ai' && (
                    <div style={{ maxWidth: '85%', padding: '0.875rem 1.125rem', borderRadius: '12px 12px 12px 4px', background: '#252532', border: '1px solid rgba(255,255,255,0.07)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      <div style={{ fontSize: '0.72rem', color: '#5a5a6e', marginBottom: '0.3rem', fontWeight: 500 }}>AI Interviewer · Q{msg.qNum}</div>
                      {msg.text}
                    </div>
                  )}
                  {msg.type === 'user' && (
                    <div style={{ maxWidth: '85%', marginLeft: 'auto', padding: '0.875rem 1.125rem', borderRadius: '12px 12px 4px 12px', background: 'rgba(124,107,255,0.15)', border: '1px solid rgba(124,107,255,0.2)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      <div style={{ fontSize: '0.72rem', color: '#9090a8', marginBottom: '0.3rem', fontWeight: 500 }}>You</div>
                      {msg.text}
                    </div>
                  )}
                  {msg.type === 'feedback' && (
                    <div style={{ padding: '0.875rem 1.125rem', borderRadius: 12, background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontSize: '0.72rem', color: '#14b8a6', fontWeight: 600 }}>💡 AI Feedback</span>
                        <span style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, color: msg.score >= 8 ? '#22c55e' : msg.score >= 6 ? '#f59e0b' : '#ef4444' }}>{msg.score}/10</span>
                      </div>
                      <p style={{ color: '#c0c0d0', marginBottom: msg.strengths?.length ? '0.5rem' : 0 }}>{msg.text}</p>
                      {msg.strengths?.length > 0 && (
                        <div style={{ marginTop: '0.4rem' }}>
                          {msg.strengths.map((s, j) => <div key={j} style={{ fontSize: '0.8rem', color: '#4ade80' }}>✓ {s}</div>)}
                        </div>
                      )}
                      {msg.improvements?.length > 0 && (
                        <div style={{ marginTop: '0.4rem' }}>
                          {msg.improvements.map((s, j) => <div key={j} style={{ fontSize: '0.8rem', color: '#fbbf24' }}>→ {s}</div>)}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
              {submitting && (
                <div style={{ display: 'flex', gap: '0.4rem', padding: '0.875rem 1.125rem', background: '#252532', borderRadius: 12, border: '1px solid rgba(255,255,255,0.07)', maxWidth: '40%', alignItems: 'center' }}>
                  <div className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
                  <span style={{ fontSize: '0.82rem', color: '#9090a8' }}>Evaluating your answer...</span>
                </div>
              )}
            </div>

            {/* Answer input */}
            <SectionCard title="✍️ Your Answer">
              <textarea
                className="form-input"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here. Be thorough and use the STAR method for behavioral questions..."
                style={{ minHeight: 130, resize: 'vertical' }}
                onKeyDown={(e) => { if (e.key === 'Enter' && e.ctrlKey) submitAnswer(); }}
              />
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', alignItems: 'center' }}>
                <button className="btn-primary" onClick={submitAnswer} disabled={submitting || !answer.trim()}>
                  {submitting ? <><div className="spinner" /><span>Evaluating...</span></> : 'Submit Answer →'}
                </button>
                <span style={{ fontSize: '0.75rem', color: '#5a5a6e' }}>Ctrl+Enter to submit</span>
              </div>
            </SectionCard>
          </motion.div>
        )}

        {/* COMPLETE */}
        {phase === 'complete' && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="section-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{overallScore >= 8 ? '🏆' : overallScore >= 6 ? '🎯' : '📚'}</div>
              <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Interview Complete!</h2>
              <p style={{ color: '#9090a8', marginBottom: '1.5rem' }}>Great practice session! Review your feedback above.</p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '0.875rem 1.5rem', marginBottom: '2rem' }}>
                <span style={{ color: '#9090a8', fontSize: '0.9rem' }}>Overall Score:</span>
                <span style={{ fontFamily: 'Syne,sans-serif', fontSize: '1.75rem', fontWeight: 800, color: scoreColor }}>{overallScore}/10</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={restart}>Start New Session</button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
