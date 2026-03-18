import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import { PageHeader, SectionCard, TagList, InsightList, ResultsWrapper, LoadingButton } from '../components/common';

export default function SkillGap() {
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim() || resumeText.trim().length < 50) { toast.error('Please paste your resume text (min 50 characters)'); return; }
    if (!targetRole.trim()) { toast.error('Please enter a target role'); return; }
    setLoading(true);
    try {
      const res = await resumeAPI.skillGap(resumeText, targetRole);
      setResults(res.data.data);
      toast.success('Skill gap analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setResumeText(''); setTargetRole(''); setResults(null); };

  return (
    <div>
      <PageHeader title="Skill Gap Analyzer" gradientWord="Skill Gap" subtitle="Find what skills you need for your target role and get a personalized learning roadmap" />
      <div style={{ padding: '0 2rem 2rem', maxWidth: 900 }}>
        {!results ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionCard title="🎯 Target Role">
              <input
                className="form-input"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior Machine Learning Engineer at Google, DevOps Lead, Staff Frontend Engineer..."
              />
            </SectionCard>
            <SectionCard title="📋 Your Current Skills / Resume">
              <textarea
                className="form-input"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text or list your current skills and experience...&#10;&#10;e.g.&#10;Skills: React, JavaScript, HTML/CSS, Node.js basics, Git, MySQL&#10;Experience: 2 years frontend development at startup..."
                style={{ minHeight: 180, resize: 'vertical' }}
              />
            </SectionCard>
            <LoadingButton loading={loading} onClick={handleAnalyze}>📈 Analyze Skill Gap</LoadingButton>
          </motion.div>
        ) : (
          <ResultsWrapper show={!!results}>
            {/* Match percentage */}
            {results.matchPercentage != null && (
              <div className="section-card" style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne,sans-serif', fontSize: '3rem', fontWeight: 800, color: results.matchPercentage >= 70 ? '#22c55e' : results.matchPercentage >= 50 ? '#f59e0b' : '#ef4444', lineHeight: 1 }}>
                    {results.matchPercentage}%
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#9090a8', marginTop: '0.25rem' }}>Current Match</div>
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontFamily: 'Syne,sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: '0.4rem' }}>
                    {targetRole}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#9090a8', lineHeight: 1.5 }}>
                    You match {results.matchPercentage}% of the requirements. Follow the roadmap below to bridge the gap.
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr', marginBottom: '1.25rem' }}>
              <SectionCard title="✅ Skills You Have">
                <TagList items={results.skillsYouHave || []} variant="green" />
              </SectionCard>
              <SectionCard title="❌ Skills You Need">
                <TagList items={results.skillsYouNeed || []} variant="red" />
              </SectionCard>
            </div>

            {results.prioritySkills?.length > 0 && (
              <SectionCard title="⚡ Priority Skills (Learn These First)">
                <TagList items={results.prioritySkills} variant="amber" />
              </SectionCard>
            )}

            {/* Roadmap */}
            {results.roadmap?.length > 0 && (
              <SectionCard title="🗺️ Learning Roadmap">
                {results.roadmap.map((step, i) => {
                  const colors = ['#7c6bff', '#14b8a6', '#f59e0b', '#ec4899', '#22c55e'];
                  const c = colors[i % colors.length];
                  return (
                    <div key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${c}20`, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>
                          {step.step}
                        </div>
                        {i < results.roadmap.length - 1 && <div style={{ width: 2, flex: 1, background: 'rgba(255,255,255,0.06)', marginTop: 4 }} />}
                      </div>
                      <div style={{ flex: 1, paddingBottom: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{step.skill}</span>
                          {step.timeEstimate && <span className="tag tag-purple" style={{ fontSize: '0.7rem' }}>{step.timeEstimate}</span>}
                        </div>
                        <p style={{ fontSize: '0.82rem', color: '#9090a8', lineHeight: 1.5, marginBottom: step.resources?.length ? '0.4rem' : 0 }}>{step.description}</p>
                        {step.resources?.length > 0 && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                            {step.resources.map((r, j) => <span key={j} className="tag tag-teal" style={{ fontSize: '0.7rem' }}>{r}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </SectionCard>
            )}

            {results.certifications?.length > 0 && (
              <SectionCard title="🎓 Recommended Certifications">
                <InsightList items={results.certifications} color="#a78bfa" />
              </SectionCard>
            )}

            <button className="btn-ghost" onClick={reset}>← Analyze Again</button>
          </ResultsWrapper>
        )}
      </div>
    </div>
  );
}
