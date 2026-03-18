import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import { PageHeader, StatCard, SectionCard, InsightList, ResultsWrapper, LoadingButton } from '../components/common';

const SAMPLE_TEXT = `Responsible for managing team and overseeing various tasks. Helped with developing web applications using JavaScript and React. Participated in meetings and collaborated with stakeholders. Did testing of applications. Managed databases and stuff. Worked on improving performance of app.`;

export default function ResumeChecker() {

  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleCheck = async () => {

    if (!text.trim() || text.trim().length < 50) {
      toast.error('Please paste your resume text (min 50 characters)');
      return;
    }

    setLoading(true);

    try {

      const res = await resumeAPI.check(text);

      const ai = res.data.data;

      const formattedResults = {

        overallGrade: ai.grade || "C",

        issuesCount: ai.issues?.length || 0,

        weakWordsCount: ai.weakWords?.length || 0,

        issues: ai.issues || [],

        weakWords: ai.weakWords || [],

        improvements: ai.improvements || [],

        tips: ai.tips || [],

        missingSections: [],

        formattingIssues: []

      };

      setResults(formattedResults);

      toast.success('Resume check complete!');

    } catch (err) {

      toast.error(err.response?.data?.message || 'Check failed. Please try again.');

    } finally {

      setLoading(false);

    }

  };

  const reset = () => {

    setText('');

    setResults(null);

  };

  const gradeColor = (g) => {

    if (!g) return '#9090a8';

    const l = g.toUpperCase();

    if (l.startsWith('A')) return '#22c55e';

    if (l.startsWith('B')) return '#14b8a6';

    if (l.startsWith('C')) return '#f59e0b';

    return '#ef4444';

  };

  return (

    <div>

      <PageHeader
        title="Resume Checker"
        gradientWord="Checker"
        subtitle="Catch errors, weak language, and formatting issues before submitting"
      />

      <div style={{ padding: '0 2rem 2rem', maxWidth: 900 }}>

        {!results ? (

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

            <SectionCard title="📝 Paste Your Resume Text">

              <div style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>

                <button
                  className="btn-ghost"
                  style={{ fontSize: '0.8rem', padding: '0.35rem 0.875rem' }}
                  onClick={() => setText(SAMPLE_TEXT)}
                >
                  Load Sample
                </button>

                {text && (
                  <button
                    className="btn-ghost"
                    style={{ fontSize: '0.8rem', padding: '0.35rem 0.875rem' }}
                    onClick={() => setText('')}
                  >
                    Clear
                  </button>
                )}

              </div>

              <textarea
                className="form-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your resume text here..."
                style={{ minHeight: 220, resize: 'vertical' }}
              />

              <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: '#5a5a6e' }}>
                {text.length} characters · {text.trim().split(/\s+/).filter(Boolean).length} words
              </div>

            </SectionCard>

            <LoadingButton loading={loading} onClick={handleCheck}>
              ✅ Check Resume
            </LoadingButton>

          </motion.div>

        ) : (

          <ResultsWrapper show={!!results}>

            {/* Stats */}

            <div
              style={{
                display: 'grid',
                gap: '1rem',
                gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))',
                marginBottom: '1.25rem'
              }}
            >

              <StatCard
                label="Overall Grade"
                value={results.overallGrade}
                color={gradeColor(results.overallGrade)}
              />

              <StatCard
                label="Issues Found"
                value={results.issuesCount}
                color="#ef4444"
              />

              <StatCard
                label="Weak Words"
                value={results.weakWordsCount}
                color="#f59e0b"
              />

            </div>

            {/* Weak Words */}

            {results.weakWords?.length > 0 && (

              <SectionCard title="⚠️ Weak Words Detected">

                {results.weakWords.map((w, i) => (

                  <div key={i} className="insight-item">

                    <div className="insight-dot" style={{ background: '#f59e0b' }} />

                    <div>

                      <span className="tag tag-amber">
                        "{typeof w === "string" ? w : w.word}"
                      </span>

                      {w.suggestion && (
                        <>
                          {' → Replace with: '}
                          <strong style={{ color: '#22c55e' }}>
                            {w.suggestion}
                          </strong>
                        </>
                      )}

                    </div>

                  </div>

                ))}

              </SectionCard>

            )}

            {/* Issues */}

            {results.issues?.length > 0 && (

              <SectionCard title="🔧 Issues & Fixes">

                {results.issues.map((issue, i) => (

                  <div key={i} className="insight-item">

                    <div className="insight-dot" style={{ background: '#ef4444' }} />

                    <div>
                      {typeof issue === "string" ? issue : issue.description}
                    </div>

                  </div>

                ))}

              </SectionCard>

            )}

            {/* Improvements */}

            {results.improvements?.length > 0 && (

              <SectionCard title="💡 Improvements">

                <InsightList items={results.improvements} color="#22c55e" />

              </SectionCard>

            )}

            {/* Tips */}

            {results.tips?.length > 0 && (

              <SectionCard title="📈 Tips">

                <InsightList items={results.tips} color="#14b8a6" />

              </SectionCard>

            )}

            <button className="btn-ghost" onClick={reset}>
              ← Check Another
            </button>

          </ResultsWrapper>

        )}

      </div>

    </div>

  );

}