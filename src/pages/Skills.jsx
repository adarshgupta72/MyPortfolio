import React from 'react';
import { Helmet } from 'react-helmet-async';
import { technicalSkills } from '../config/portfolioData';
import { SITE_CONFIG } from '../config/constants';

const Skills = () => {
  return (
    <>
      <Helmet>
        <title>Skills | {SITE_CONFIG.title}</title>
        <meta name="description" content="Technical skills and expertise" />
      </Helmet>
      
      <div className="container">
        <section className="section">
          <h1 className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>My Skills</h1>
          
          <div style={{ display: 'grid', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            {Object.entries(technicalSkills).map(([category, skills]) => (
              <div key={category} className="card">
                <h2 style={{ textTransform: 'capitalize', marginBottom: '0.5rem', paddingBottom: '1rem', borderBottom: '2px solid var(--color-primary)' }}>{category}</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '2rem', marginTop: '1.5rem' }}>
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '500' }}>{skill.name}</span>
                        <span style={{ color: 'var(--color-primary)', fontWeight: '600', fontSize: '0.9rem' }}>{skill.level}%</span>
                      </div>
                      <div style={{ height: '8px', background: 'var(--color-bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${skill.level}%`, height: '100%', background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))', transition: 'width 1s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Skills;