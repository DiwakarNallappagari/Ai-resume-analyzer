import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ATSScore from './pages/ATSScore';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import ResumeBuilder from './pages/ResumeBuilder';
import ResumeChecker from './pages/ResumeChecker';
import MockInterview from './pages/MockInterview';
import TechQuiz from './pages/TechQuiz';
import SkillGap from './pages/SkillGap';
import JobMatch from './pages/JobMatch';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0f' }}>
      <div className="text-center">
        <div className="spinner mx-auto mb-4" style={{ width: 32, height: 32, borderWidth: 3 }} />
        <p style={{ color: '#9090a8', fontSize: '0.9rem' }}>Loading...</p>
      </div>
    </div>
  );
  return user ? children : <Navigate to="/login" replace />;
};

// Public route wrapper (redirect if logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return !user ? children : <Navigate to="/dashboard" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="ats-score" element={<ATSScore />} />
        <Route path="resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="resume-checker" element={<ResumeChecker />} />
        <Route path="mock-interview" element={<MockInterview />} />
        <Route path="quiz" element={<TechQuiz />} />
        <Route path="skill-gap" element={<SkillGap />} />
        <Route path="job-match" element={<JobMatch />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
