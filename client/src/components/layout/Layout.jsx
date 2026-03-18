import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { path: '/dashboard', icon: '⊞', label: 'Dashboard' },
  { path: '/ats-score', icon: '🎯', label: 'ATS Score' },
  { path: '/resume-analyzer', icon: '🔍', label: 'Resume Analyzer' },
  { path: '/resume-builder', icon: '🏗️', label: 'Resume Builder' },
  { path: '/resume-checker', icon: '✅', label: 'Resume Checker' },
  { path: '/mock-interview', icon: '🎤', label: 'Mock Interview' },
  { path: '/quiz', icon: '📝', label: 'Tech Quiz' },
  { path: '/skill-gap', icon: '📈', label: 'Skill Gap' },
  { path: '/job-match', icon: '💼', label: 'Job Match' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0a0a0f' }}>
      {/* Sidebar */}
      <motion.nav
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col flex-shrink-0 overflow-y-auto"
        style={{
          width: 240,
          background: '#111118',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          padding: '1.25rem 0',
        }}
      >
        {/* Brand */}
        <div style={{ padding: '0 1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '0.5rem' }}>
          <span className="grad-text" style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.3rem', fontWeight: 800 }}>
            ✦ ResumeAI
          </span>
        </div>

        {/* Nav links */}
        <div style={{ flex: 1, padding: '0 0.5rem' }}>
          <p style={{ fontSize: '0.65rem', fontWeight: 600, color: '#5a5a6e', textTransform: 'uppercase', letterSpacing: '1px', padding: '0.75rem 0.75rem 0.4rem' }}>
            Navigation
          </p>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.6rem 0.875rem',
                borderRadius: '8px',
                marginBottom: '2px',
                fontSize: '0.875rem',
                fontWeight: isActive ? 500 : 400,
                color: isActive ? '#a78bfa' : '#9090a8',
                background: isActive ? 'rgba(124,107,255,0.1)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.15s',
              })}
              onMouseEnter={(e) => { if (!e.currentTarget.classList.contains('active')) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#f0f0f8'; } }}
              onMouseLeave={(e) => { if (!e.currentTarget.getAttribute('aria-current')) { e.currentTarget.style.background = ''; e.currentTarget.style.color = ''; } }}
            >
              <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', borderRadius: 10, marginBottom: '0.5rem' }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c6bff, #14b8a6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 600, color: 'white', flexShrink: 0,
            }}>
              {initials}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#5a5a6e', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              width: '100%', padding: '0.6rem 0.875rem', borderRadius: 8,
              background: 'transparent', border: 'none', cursor: 'pointer',
              fontSize: '0.875rem', color: '#ef4444', transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>↩</span>
            Logout
          </button>
        </div>
      </motion.nav>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto" style={{ background: '#0a0a0f' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
