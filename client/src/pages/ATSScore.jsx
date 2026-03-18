import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import {
  PageHeader,
  ScoreGauge,
  ProgressBar,
  UploadZone,
  SectionCard,
  InsightList,
  TagList,
  ResultsWrapper,
  LoadingButton
} from '../components/common';

export default function ATSScore() {

  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);


  const handleAnalyze = async () => {

    if (!file) {
      toast.error('Please upload your resume');
      return;
    }

    if (jd.trim() && jd.trim().length < 50) {
      toast.error('Job description must be at least 50 characters');
      return;
    }

    setLoading(true);

    try {

      const res = await resumeAPI.atsScore(
        file,
        jd.trim() ? jd : null
      );

      // Ensure numbers
      const data = res.data.data;

      setResults({
        overallScore: Number(data.overallScore || 0),
        keywordMatch: Number(data.keywordMatch || 0),
        skillsMatch: Number(data.skillsMatch || 0),
        experienceRelevance: Number(data.experienceRelevance || 0),
        formattingScore: Number(data.formattingScore || 0),
        matchedKeywords: data.matchedKeywords || [],
        missingKeywords: data.missingKeywords || [],
        suggestions: data.suggestions || []
      });

      toast.success('ATS analysis complete!');

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        'Analysis failed. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };


  const reset = () => {
    setFile(null);
    setJd('');
    setResults(null);
  };


  return (
    <div>

      <PageHeader
        title="ATS Resume Score"
        gradientWord="Resume Score"
        subtitle="Calculate how well your resume passes Applicant Tracking Systems"
      />

      <div style={{ padding: '0 2rem 2rem', maxWidth: 900 }}>

        {!results ? (

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

            <SectionCard title="📄 Upload Resume">
              <UploadZone onFile={setFile} fileName={file?.name} />
            </SectionCard>

            <SectionCard title="💼 Job Description (Optional)">
              <textarea
                className="form-input"
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the job description here (optional)..."
                style={{
                  minHeight: 160,
                  resize: 'vertical'
                }}
              />
            </SectionCard>

            <LoadingButton loading={loading} onClick={handleAnalyze}>
              🎯 Analyze with AI
            </LoadingButton>

          </motion.div>

        ) : (

          <ResultsWrapper show={!!results}>

            <SectionCard title="📊 Your ATS Score">

              <div style={{
                display: 'flex',
                gap: '2rem',
                alignItems: 'center',
                flexWrap: 'wrap'
              }}>

                <ScoreGauge score={results.overallScore} />

                <div style={{ flex: 1, minWidth: 200 }}>

                  <ProgressBar
                    label="Keyword Match"
                    value={Number(results.keywordMatch)}
                    gradient="linear-gradient(90deg,#7c6bff,#a78bfa)"
                  />

                  <ProgressBar
                    label="Skills Match"
                    value={Number(results.skillsMatch)}
                    gradient="linear-gradient(90deg,#14b8a6,#22c55e)"
                  />

                  <ProgressBar
                    label="Experience Relevance"
                    value={Number(results.experienceRelevance)}
                    gradient="linear-gradient(90deg,#f59e0b,#ec4899)"
                  />

                  <ProgressBar
                    label="Formatting Score"
                    value={Number(results.formattingScore)}
                    gradient="linear-gradient(90deg,#22c55e,#14b8a6)"
                  />

                </div>

              </div>

            </SectionCard>


            <div style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: '1fr 1fr'
            }}>

              <SectionCard title="✅ Matched Keywords">
                <TagList
                  items={results.matchedKeywords}
                  variant="green"
                />
              </SectionCard>

              <SectionCard title="❌ Missing Keywords">
                <TagList
                  items={results.missingKeywords}
                  variant="red"
                />
              </SectionCard>

            </div>


            <SectionCard title="💡 Improvement Suggestions">
              <InsightList
                items={results.suggestions}
                color="#a78bfa"
              />
            </SectionCard>


            <button className="btn-ghost" onClick={reset}>
              ← Analyze Another Resume
            </button>

          </ResultsWrapper>

        )}

      </div>
    </div>
  );
}