import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import { PageHeader, ScoreGauge, UploadZone, SectionCard, InsightList, TagList, ResultsWrapper, LoadingButton, ProgressBar } from '../components/common';

export default function JobMatch() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload your resume'); return; }
    if (!jd.trim() || jd.trim().length < 50) { toast.error('Please paste a job description (min 50 characters)'); return; }
    setLoading(true);
    try {
      const res = await resumeAPI.jobMatch(file, jd);
      setResults(res.data.data);
      toast.success('Job match analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFile(null); setJd(''); setResults(null); };

  const levelColor = (level) => {
    if (!level) return '#f59e0b';
    const l = level.toLowerCase();
    if (l === 'excellent') return '#22c55e';
    if (l === 'strong') return '#14b8a6';
    if (l === 'good') return '#a78bfa';
    if (l === 'fair') return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div>
      <PageHeader title="Job Match Analyzer" gradientWord="Job Match" subtitle="See exactly how well your resume matches a job posting" />
      <div style={{ padding: '0 2rem 2rem', maxWidth: 900 }}>
        {!results ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionCard title="📄 Upload Resume">
              <UploadZone onFile={setFile} fileName={file?.name} icon="💼" label="Upload your resume" />
            </SectionCard>
            <SectionCard title="📋 Job Description">
              <textarea
                className="form-input"
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the job description you want to match against...&#10;&#10;e.g. We're looking for a talented Full Stack Engineer with 4+ years of React and Node.js experience, TypeScript proficiency, AWS or GCP, PostgreSQL..."
                style={{ minHeight: 180, resize: 'vertical' }}
              />
            </SectionCard>
            <LoadingButton loading={loading} onClick={handleAnalyze}>🔍 Analyze Job Match</LoadingButton>
          </motion.div>
        ) : (
          <ResultsWrapper show={!!results}>
            {/* Match Score */}
            <SectionCard title="🎯 Match Score">
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <ScoreGauge
                  score={results.matchScore}
                  gradient={['#f59e0b', '#22c55e']}
                />
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <span className="tag" style={{ background: `${levelColor(results.matchLevel)}20`, color: levelColor(results.matchLevel), fontSize: '0.82rem', marginLeft: 0 }}>
                      {results.matchLevel || 'Good'} Match
                    </span>
                  </div>
                  {results.summary && <p style={{ color: '#9090a8', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem' }}>{results.summary}</p>}
                  {results.matchingSections && (
                    <div>
                      <ProgressBar label="Skills" value={results.matchingSections.skills} gradient="linear-gradient(90deg,#7c6bff,#a78bfa)" />
                      <ProgressBar label="Experience" value={results.matchingSections.experience} gradient="linear-gradient(90deg,#14b8a6,#22c55e)" />
                      <ProgressBar label="Education" value={results.matchingSections.education} gradient="linear-gradient(90deg,#f59e0b,#ec4899)" />
                      <ProgressBar label="Keywords" value={results.matchingSections.keywords} gradient="linear-gradient(90deg,#22c55e,#14b8a6)" />
                    </div>
                  )}
                </div>
              </div>
            </SectionCard>

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr', marginBottom: 0 }}>
              <SectionCard title="✅ Matching Skills">
                <TagList items={results.matchingSkills || []} variant="green" />
              </SectionCard>
              <SectionCard title="❌ Missing Skills">
                <TagList items={results.missingSkills || []} variant="red" />
              </SectionCard>
            </div>

            {results.matchingExperience?.length > 0 && (
              <SectionCard title="💼 Matching Experience">
                <InsightList items={results.matchingExperience} color="#14b8a6" />
              </SectionCard>
            )}

            <SectionCard title="💡 How to Improve Your Match">
              <InsightList items={results.suggestions || []} color="#a78bfa" />
            </SectionCard>

            <button className="btn-ghost" onClick={reset}>← Analyze Another Job</button>
          </ResultsWrapper>
        )}
      </div>
    </div>
  );
}
