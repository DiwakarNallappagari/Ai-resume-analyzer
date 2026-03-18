import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

// ─── PAGE HEADER ──────────────────────────────────────────────
export function PageHeader({ title, subtitle, gradientWord }) {
  const parts = title.split(gradientWord || '___NONE___');
  return (
    <div style={{ padding: '1.75rem 2rem 0', marginBottom: '1.75rem' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.25rem' }}>
        {gradientWord ? (
          <>
            {parts[0]}
            <span className="grad-text">{gradientWord}</span>
            {parts[1]}
          </>
        ) : title}
      </h1>
      {subtitle && <p style={{ color: '#9090a8', fontSize: '0.875rem' }}>{subtitle}</p>}
    </div>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────
export function StatCard({ label, value, change, color = '#f0f0f8', borderColor }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      style={{
        background: '#1e1e28',
        border: `1px solid ${borderColor || 'rgba(255,255,255,0.07)'}`,
        borderRadius: 14,
        padding: '1.25rem',
      }}
    >
      <div style={{ fontSize: '0.75rem', color: '#5a5a6e', fontWeight: 500, marginBottom: '0.5rem' }}>{label}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 700, color }}>{value}</div>
      {change && <div style={{ fontSize: '0.75rem', color: '#22c55e', marginTop: '0.25rem' }}>{change}</div>}
    </motion.div>
  );
}

// ─── SCORE GAUGE ─────────────────────────────────────────────
export function ScoreGauge({ score, size = 160, gradient = ['#7c6bff', '#14b8a6'], label = '/ 100' }) {
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : '#ef4444';
  const gradId = `grad-${Math.random().toString(36).slice(2)}`;

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
        <circle
          cx="80" cy="80" r={radius} fill="none"
          stroke={`url(#${gradId})`} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradient[0]} />
            <stop offset="100%" stopColor={gradient[1]} />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', fontWeight: 800, color, lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: '0.75rem', color: '#9090a8' }}>{label}</div>
      </div>
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────
export function ProgressBar({ label, value, gradient = 'linear-gradient(90deg,#7c6bff,#a78bfa)' }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.35rem' }}>
        <span style={{ color: '#9090a8' }}>{label}</span>
        <span style={{ fontWeight: 600 }}>{value}%</span>
      </div>
      <div className="prog-bar">
        <div className="prog-fill" style={{ width: `${value}%`, background: gradient }} />
      </div>
    </div>
  );
}

// ─── FILE UPLOAD ZONE ──────────────────────────────────────────
export function UploadZone({ onFile, accept = '.pdf,.docx', label, fileName, icon = '📄' }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFile(file);
  };

  return (
    <div
      className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => e.target.files[0] && onFile(e.target.files[0])} />
      <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{fileName ? '✅' : icon}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 600, marginBottom: '0.4rem' }}>
        {fileName || label || 'Drag & drop your resume here'}
      </div>
      {!fileName && <div style={{ color: '#9090a8', fontSize: '0.82rem', marginBottom: '1rem' }}>Supports PDF, DOCX · Max 5MB</div>}
      {!fileName && (
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          padding: '0.55rem 1.25rem',
          background: 'rgba(124,107,255,0.12)',
          color: '#a78bfa',
          border: '1px solid rgba(124,107,255,0.25)',
          borderRadius: 8, fontSize: '0.85rem', fontWeight: 500,
        }}>
          Browse Files
        </span>
      )}
    </div>
  );
}

// ─── LOADING BUTTON ───────────────────────────────────────────
export function LoadingButton({ loading, onClick, children, className = '', style = {}, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={`btn-primary ${className}`}
      style={style}
    >
      {loading ? <><div className="spinner" /><span>Analyzing...</span></> : children}
    </button>
  );
}

// ─── SECTION CARD ─────────────────────────────────────────────
export function SectionCard({ title, children, style = {} }) {
  return (
    <div className="section-card" style={style}>
      {title && <div className="section-title">{title}</div>}
      {children}
    </div>
  );
}

// ─── INSIGHT LIST ─────────────────────────────────────────────
export function InsightList({ items, color = '#a78bfa' }) {
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className="insight-item">
          <div className="insight-dot" style={{ background: color }} />
          <div>{item}</div>
        </div>
      ))}
    </div>
  );
}

// ─── TAG LIST ─────────────────────────────────────────────────
export function TagList({ items, variant = 'green' }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
      {items.map((item, i) => (
        <span key={i} className={`tag tag-${variant}`}>{item}</span>
      ))}
    </div>
  );
}

// ─── RESULTS WRAPPER ──────────────────────────────────────────
export function ResultsWrapper({ show, children }) {
  if (!show) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}
