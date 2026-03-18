import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { PageHeader, StatCard } from '../components/common';

const TOOLS = [
  { path: '/ats-score', icon: '🎯', title: 'ATS Resume Score', desc: 'Score your resume against any job description using ATS algorithms.', accent: 'linear-gradient(90deg,#7c6bff,#a78bfa)', iconBg: 'rgba(124,107,255,0.15)', badge: 'Popular' },
  { path: '/resume-analyzer', icon: '🔍', title: 'Resume Analyzer', desc: 'Deep AI analysis of strengths, weaknesses, and career improvements.', accent: 'linear-gradient(90deg,#14b8a6,#22c55e)', iconBg: 'rgba(20,184,166,0.15)' },
  { path: '/resume-builder', icon: '🏗️', title: 'Resume Builder', desc: 'Build a professional ATS-optimized resume with guided form.', accent: 'linear-gradient(90deg,#f59e0b,#ec4899)', iconBg: 'rgba(245,158,11,0.15)' },
  { path: '/resume-checker', icon: '✅', title: 'Resume Checker', desc: 'Catch grammar errors, weak words, and formatting issues.', accent: 'linear-gradient(90deg,#22c55e,#14b8a6)', iconBg: 'rgba(34,197,94,0.15)' },
  { path: '/mock-interview', icon: '🎤', title: 'AI Mock Interview', desc: 'Practice interviews with AI and get real-time feedback.', accent: 'linear-gradient(90deg,#ec4899,#a78bfa)', iconBg: 'rgba(236,72,153,0.15)' },
  { path: '/quiz', icon: '📝', title: 'Technical Quiz', desc: 'Test your knowledge with AI-generated quizzes on any topic.', accent: 'linear-gradient(90deg,#3b82f6,#7c6bff)', iconBg: 'rgba(59,130,246,0.15)' },
  { path: '/skill-gap', icon: '📈', title: 'Skill Gap Analysis', desc: 'Find missing skills and get a personalized learning roadmap.', accent: 'linear-gradient(90deg,#14b8a6,#3b82f6)', iconBg: 'rgba(20,184,166,0.15)' },
  { path: '/job-match', icon: '💼', title: 'Job Match Analyzer', desc: 'See exactly how well your resume matches any job posting.', accent: 'linear-gradient(90deg,#f59e0b,#22c55e)', iconBg: 'rgba(245,158,11,0.15)' },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const stats = user?.stats || {};

  return (
    <div>
      <PageHeader
        title={`Dashboard Overview`}
        gradientWord="Overview"
        subtitle={`Welcome back, ${user?.name?.split(' ')[0] || 'there'} 👋 Here's your AI career toolkit.`}
      />
      <div style={{ padding: '0 2rem 2rem' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <StatCard label="Best ATS Score" value={stats.bestAtsScore || 0} change="↑ Keep improving" color="#22c55e" borderColor="rgba(34,197,94,0.2)" />
          <StatCard label="Resumes Analyzed" value={stats.resumesAnalyzed || 0} change="Total analyses" color="#a78bfa" borderColor="rgba(124,107,255,0.2)" />
          <StatCard label="Mock Interviews" value={stats.mockInterviews || 0} change="Sessions completed" color="#14b8a6" borderColor="rgba(20,184,166,0.2)" />
          <StatCard label="Quizzes Taken" value={stats.quizzesTaken || 0} change="Keep learning!" color="#f59e0b" borderColor="rgba(245,158,11,0.2)" />
        </div>

        {/* Tools grid */}
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#9090a8', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          AI Tools
        </h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '1rem' }}
        >
          {TOOLS.map((tool) => (
            <motion.div
              key={tool.path}
              variants={item}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              onClick={() => navigate(tool.path)}
              style={{
                background: '#1e1e28',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16,
                padding: '1.5rem',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              {/* Top accent bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: tool.accent, opacity: 0, transition: 'opacity 0.25s' }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
              />
              {tool.badge && (
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.68rem', fontWeight: 600, padding: '2px 8px', borderRadius: 20, background: 'rgba(124,107,255,0.15)', color: '#a78bfa' }}>
                  {tool.badge}
                </div>
              )}
              <div style={{ width: 44, height: 44, borderRadius: 12, background: tool.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '1rem' }}>
                {tool.icon}
              </div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.4rem' }}>{tool.title}</div>
              <div style={{ color: '#9090a8', fontSize: '0.8rem', lineHeight: 1.5 }}>{tool.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
