import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import {
  PageHeader, StatCard, UploadZone, SectionCard,
  InsightList, TagList, ResultsWrapper, LoadingButton,
} from '../components/common';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload your resume'); return; }
    setLoading(true);
    try {
      const res = await resumeAPI.analyze(file, targetRole);
      setResults(res.data.data);
      toast.success('Resume analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFile(null); setTargetRole(''); setResults(null); };

  return (
    <div>
      <PageHeader
        title="Resume Analyzer"
        gradientWord="Analyzer"
        subtitle="Get deep AI insights on your resume — strengths, weaknesses, and career suggestions"
      />
      <div style={{ padding: '0 2rem 2rem', maxWidth: 900 }}>
        {!results ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionCard title="📄 Upload Your Resume">
              <UploadZone onFile={setFile} fileName={file?.name} icon="🔍" label="Drop your resume for AI analysis" />
            </SectionCard>
            <SectionCard title="🎯 Target Role (Optional)">
              <input
                className="form-input"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Frontend Developer, Product Manager, Data Scientist..."
              />
            </SectionCard>
            <LoadingButton loading={loading} onClick={handleAnalyze}>
              🔍 Analyze Resume with AI
            </LoadingButton>
          </motion.div>
        ) : (
          <ResultsWrapper show={!!results}>
            {/* Score cards */}
            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', marginBottom: '1.25rem' }}>
              <StatCard label="Overall Score" value={results.overallScore} change="AI evaluated" color="#22c55e" borderColor="rgba(34,197,94,0.2)" />
              <StatCard label="Skills Score" value={results.skillsScore} change="↑ Strong" color="#a78bfa" borderColor="rgba(124,107,255,0.2)" />
              <StatCard label="Experience Score" value={results.experienceScore} change="Needs detail" color="#f59e0b" borderColor="rgba(245,158,11,0.2)" />
              <StatCard label="Impact Score" value={results.impactScore} change="Add metrics" color="#14b8a6" borderColor="rgba(20,184,166,0.2)" />
            </div>

            <SectionCard title="💪 Strengths">
              <InsightList items={results.strengths || []} color="#22c55e" />
            </SectionCard>

            <SectionCard title="⚠️ Areas to Improve">
              <InsightList items={results.weaknesses || []} color="#ef4444" />
            </SectionCard>

            <SectionCard title="🚀 Career Suggestions">
              <InsightList items={results.careerSuggestions || []} color="#a78bfa" />
            </SectionCard>

            <SectionCard title="💡 Improvement Tips">
              <InsightList items={results.improvementTips || []} color="#f59e0b" />
            </SectionCard>

            <SectionCard title="🛠️ Recommended Skills to Add">
              <TagList items={results.skillSuggestions || []} variant="purple" />
            </SectionCard>

            <button className="btn-ghost" onClick={reset}>← Analyze Another</button>
          </ResultsWrapper>
        )}
      </div>
    </div>
  );
}
