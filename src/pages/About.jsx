import React from 'react';
import { Helmet } from 'react-helmet-async';
import { personalInfo, professionalSummary, education, workExperience, certifications } from '../config/portfolioData';
import { SITE_CONFIG } from '../config/constants';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About | {SITE_CONFIG.title}</title>
        <meta name="description" content={`Learn more about ${personalInfo.name}`} />
      </Helmet>
      
      <div className="container">
        <section className="section">
          <h1 className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>About Me</h1>
          
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '1rem' }}>Professional Summary</h2>
              <p style={{ lineHeight: '1.8' }}>{professionalSummary.overview}</p>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '1rem' }}>Key Highlights</h2>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {professionalSummary.highlights.map((highlight, idx) => (
                  <li key={idx} style={{ marginBottom: '0.75rem', paddingLeft: '1.5rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--color-primary)', fontWeight: 'bold' }}>→</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Education</h2>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: '2rem' }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>{edu.degree}</h3>
                  <p style={{ color: 'var(--color-primary)', fontWeight: '600', margin: '0' }}>{edu.institution}</p>
                  <p style={{ color: 'var(--color-text-secondary)', margin: '0.25rem 0' }}>{edu.location} | {edu.duration}</p>
                  {edu.grade && <p style={{ color: 'var(--color-text-tertiary)', margin: '0.5rem 0 0' }}>Grade: {edu.grade}</p>}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <ul style={{ listStyle: 'none', padding: '0.75rem 0 0', margin: 0 }}>
                      {edu.achievements.map((ach, idx) => (
                        <li key={idx} style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginLeft: '1rem' }}>• {ach}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {workExperience.length > 0 && (
              <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1.5rem' }}>Work Experience</h2>
                {workExperience.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '0.25rem' }}>{exp.position}</h3>
                    <p style={{ color: 'var(--color-primary)', fontWeight: '600', margin: '0' }}>{exp.company}</p>
                    <p style={{ color: 'var(--color-text-secondary)', margin: '0.25rem 0 1rem' }}>{exp.location} | {exp.duration} ({exp.type})</p>
                    <p style={{ marginBottom: '0.75rem' }}>{exp.description}</p>
                    {exp.responsibilities && (
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem', paddingLeft: '1.5rem', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: 'var(--color-primary)' }}>•</span>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {certifications.length > 0 && (
              <div className="card">
                <h2 style={{ marginBottom: '1.5rem' }}>Certifications</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                  {certifications.map((cert) => (
                    <div key={cert.id} style={{ padding: '1rem', background: 'var(--color-bg-tertiary)', borderRadius: '8px' }}>
                      <h4 style={{ margin: '0 0 0.5rem' }}>{cert.name}</h4>
                      <p style={{ color: 'var(--color-primary)', margin: '0 0 0.25rem', fontSize: '0.9rem' }}>{cert.issuer}</p>
                      <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.85rem' }}>{cert.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default About;