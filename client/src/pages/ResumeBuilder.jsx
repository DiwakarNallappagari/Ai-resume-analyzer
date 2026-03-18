import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { PageHeader, SectionCard } from '../components/common';

const INPUT = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label className="form-label">{label}</label>
    <input
      className="form-input"
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  </div>
);

const TEXTAREA = ({ label, value, onChange, placeholder, rows = 4 }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label className="form-label">{label}</label>
    <textarea
      className="form-input"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{ minHeight: rows * 26 }}
    />
  </div>
);

const DEFAULTS = {
  name: "Alex Johnson",
  email: "alex@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  linkedin: "linkedin.com/in/alexjohnson",
  github: "github.com/alexjohnson",
  summary:
    "Passionate software engineer with 4+ years of experience building scalable web applications.",
  jobTitle: "Senior Software Engineer",
  company: "TechCorp Inc.",
  duration: "Jan 2022 – Present",
  achievements:
    "Led migration of monolithic app to microservices\nBuilt analytics dashboard",
  degree: "B.S. Computer Science",
  university: "UC Berkeley",
  year: "2020",
  gpa: "3.8",
  skills: "React, Node.js, Python, AWS",
  certifications:
    "AWS Solutions Architect Associate (2023)\nGoogle Cloud Developer (2023)"
};

export default function ResumeBuilder() {

  const [form, setForm] = useState({
    ...DEFAULTS,
    projects: [
      {
        name: "ResumeAI Platform",
        description:
          "AI-powered resume analysis platform built with React and Node.js"
      }
    ]
  });

  const [template, setTemplate] = useState('standard');
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef(null);

  const set = field => e =>
    setForm(f => ({ ...f, [field]: e.target.value }));


  /* ---------------------- PROJECT FUNCTIONS ---------------------- */

  const addProject = () => {
    setForm(f => ({
      ...f,
      projects: [...f.projects, { name: "", description: "" }]
    }));
  };

  const removeProject = index => {
    const updated = [...form.projects];
    updated.splice(index, 1);
    setForm(f => ({ ...f, projects: updated }));
  };

  const updateProject = (index, field, value) => {
    const updated = [...form.projects];
    updated[index][field] = value;

    setForm(f => ({
      ...f,
      projects: updated
    }));
  };


  const handlePrint = () => {
    if (!showPreview) {
      setShowPreview(true);
      setTimeout(() => window.print(), 300);
    } else {
      window.print();
    }
  };

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print-container, .print-container * { visibility: visible; }
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            background: white !important;
            color: black !important;
          }
        }
        
        .ats-format {
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.4;
          color: black;
        }
        .ats-format h1 {
          font-size: 24px;
          text-transform: uppercase;
          margin-bottom: 0.2rem;
          text-align: center;
        }
        .ats-format h3 {
          font-size: 14px;
          text-transform: uppercase;
          border-bottom: 1px solid #000;
          margin-top: 1.2rem;
          margin-bottom: 0.5rem;
          padding-bottom: 2px;
        }
        .ats-format p {
          margin-bottom: 0.3rem;
          font-size: 12px;
        }
        .ats-format strong {
          font-size: 13px;
        }
      `}</style>
    <div>

      <PageHeader
        title="Resume Builder"
        gradientWord="Builder"
        subtitle="Build professional resume"
      />

      <div style={{ padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem' }}>

          {/* FORM */}

          <div style={{ maxWidth: 650 }}>

            {/* Personal */}

            <SectionCard title="👤 Personal Information">
              <INPUT label="Full Name" value={form.name} onChange={set("name")} />
              <INPUT label="Email" value={form.email} onChange={set("email")} />
              <INPUT label="Phone" value={form.phone} onChange={set("phone")} />
              <INPUT label="Location" value={form.location} onChange={set("location")} />
              <INPUT label="LinkedIn" value={form.linkedin} onChange={set("linkedin")} />
              <INPUT label="GitHub" value={form.github} onChange={set("github")} />

              <TEXTAREA
                label="Summary"
                value={form.summary}
                onChange={set("summary")}
              />
            </SectionCard>


            {/* Experience */}

            <SectionCard title="💼 Work Experience">

              <INPUT label="Job Title" value={form.jobTitle} onChange={set("jobTitle")} />

              <INPUT label="Company" value={form.company} onChange={set("company")} />

              <INPUT label="Duration" value={form.duration} onChange={set("duration")} />

              <TEXTAREA
                label="Achievements"
                value={form.achievements}
                onChange={set("achievements")}
              />

            </SectionCard>


            {/* Education */}

            <SectionCard title="🎓 Education">

              <INPUT label="Degree" value={form.degree} onChange={set("degree")} />

              <INPUT label="University" value={form.university} onChange={set("university")} />

              <INPUT label="Year" value={form.year} onChange={set("year")} />

              <INPUT label="GPA" value={form.gpa} onChange={set("gpa")} />

            </SectionCard>


            {/* Skills */}

            <SectionCard title="🛠 Skills">

              <INPUT label="Skills" value={form.skills} onChange={set("skills")} />

            </SectionCard>


            {/* PROJECTS */}

            <SectionCard title="🚀 Projects">

              {form.projects.map((p, index) => (

                <div key={index} style={{ marginBottom: "1rem" }}>

                  <INPUT
                    label="Project Name"
                    value={p.name}
                    onChange={e => updateProject(index, "name", e.target.value)}
                  />

                  <TEXTAREA
                    label="Description"
                    value={p.description}
                    onChange={e => updateProject(index, "description", e.target.value)}
                  />

                  {form.projects.length > 1 && (
                    <button
                      className="btn-ghost"
                      onClick={() => removeProject(index)}
                    >
                      Remove Project
                    </button>
                  )}

                </div>

              ))}

              <button className="btn-primary" onClick={addProject}>
                + Add Project
              </button>

            </SectionCard>


            {/* Certifications */}

            <SectionCard title="🏆 Certifications">

              <TEXTAREA
                label="Certifications"
                value={form.certifications}
                onChange={set("certifications")}
              />

            </SectionCard>

            <SectionCard title="📄 Template Options">
               <div style={{ marginBottom: '1rem' }}>
                  <label className="form-label">Resume Format</label>
                  <select
                     className="form-input"
                     value={template}
                     onChange={(e) => setTemplate(e.target.value)}
                  >
                     <option value="standard">Standard Format</option>
                     <option value="ats">ATS Friendly (Simple)</option>
                  </select>
               </div>
            </SectionCard>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                className="btn-primary"
                onClick={() => setShowPreview(true)}
              >
                Preview Resume
              </button>

              <button
                className="btn-ghost"
                onClick={handlePrint}
              >
                📥 Download PDF
              </button>
            </div>

          </div>


          {/* PREVIEW */}

          {showPreview && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ width: 450 }}
            >

              <div ref={previewRef} className={`print-container ${template === 'ats' ? 'ats-format' : ''}`} style={{
                background: "white",
                padding: "2rem",
                color: "#111",
                borderRadius: 10
              }}>

                <div style={{ textAlign: template === 'ats' ? 'center' : 'left' }}>
                  <h1>{form.name}</h1>
                  <p>{form.email} • {form.phone} • {form.location} • {form.linkedin}</p>
                </div>

                <h3>Summary</h3>
                <p>{form.summary}</p>

                <h3>Experience</h3>
                <strong>{form.jobTitle}</strong>
                <p>{form.company} — {form.duration}</p>

                <h3>Education</h3>
                <p>{form.degree} — {form.university}</p>

                <h3>Skills</h3>
                <p>{form.skills}</p>

                {/* PROJECT PREVIEW */}

                <h3>Projects</h3>

                {form.projects.map((p, i) => (

                  <div key={i} style={{ marginBottom: "8px" }}>

                    <strong>{p.name}</strong>

                    <p>{p.description}</p>

                  </div>

                ))}

                <h3>Certifications</h3>

                {form.certifications.split("\n").map((c, i) => (
                  <p key={i}>• {c}</p>
                ))}

              </div>

            </motion.div>

          )}

        </div>
      </div>
    </div>
    </>
  );
}