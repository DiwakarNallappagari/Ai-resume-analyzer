import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill in all fields'); return; }
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      login(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user.name.split(' ')[0]}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0a0a0f', position: 'relative', overflow: 'hidden' }}>
      {/* Background glows */}
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,107,255,0.12) 0%, transparent 70%)', top: -150, left: -150, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)', bottom: -100, right: -50, pointerEvents: 'none' }} />

      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:flex flex-col justify-center items-center flex-1 p-12"
      >
        <div className="grad-text" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, marginBottom: '3rem' }}>✦ ResumeAI</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.2, textAlign: 'center', marginBottom: '1.25rem' }}>
          Land your <span className="grad-text">dream job</span><br />with AI-powered insights
        </h1>
        <p style={{ color: '#9090a8', textAlign: 'center', fontSize: '1rem', lineHeight: 1.6, maxWidth: 380, marginBottom: '3rem' }}>
          ATS scoring, resume analysis, mock interviews, and career guidance — all in one platform.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', width: '100%', maxWidth: 360 }}>
          {[
            { icon: '🎯', title: 'ATS Score Checker', desc: 'See how recruiters rank your resume' },
            { icon: '🤖', title: 'AI Analysis', desc: 'Deep insights on skills and experience' },
            { icon: '🎤', title: 'Mock Interviews', desc: 'Practice with AI interviewers' },
          ].map((f) => (
            <div key={f.title} style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', background: '#1e1e28', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '0.875rem 1.25rem' }}>
              <span style={{ fontSize: '1.25rem' }}>{f.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#f0f0f8' }}>{f.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#9090a8' }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right panel - form */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem', width: '100%', maxWidth: 480, flexShrink: 0 }}
      >
        <div style={{ background: '#1e1e28', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '2.5rem' }}>
          <div className="grad-text" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>✦ ResumeAI</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.4rem' }}>Welcome back</h2>
          <p style={{ color: '#9090a8', marginBottom: '2rem', fontSize: '0.9rem' }}>Sign in to your account to continue</p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full" style={{ width: '100%', padding: '0.9rem' }}>
              {loading ? <><div className="spinner" /><span>Signing in...</span></> : 'Sign in →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#9090a8' }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color: '#a78bfa', fontWeight: 500, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
