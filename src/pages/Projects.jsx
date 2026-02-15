import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { projects } from '../config/portfolioData';
import { SITE_CONFIG } from '../config/constants';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured) 
    : projects;

  return (
    <>
      <Helmet>
        <title>Projects | {SITE_CONFIG.title}</title>
        <meta name="description" content="Portfolio of web development projects" />
      </Helmet>
      
      <div className="container">
        <section className="section">
          <h1 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>My Projects</h1>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
            <button onClick={() => setFilter('all')} style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: filter === 'all' ? '2px solid var(--color-primary)' : '2px solid var(--color-border)', background: filter === 'all' ? 'var(--color-primary)' : 'transparent', color: filter === 'all' ? 'white' : 'var(--color-text-primary)', cursor: 'pointer' }}>All</button>
            <button onClick={() => setFilter('featured')} style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: filter === 'featured' ? '2px solid var(--color-primary)' : '2px solid var(--color-border)', background: filter === 'featured' ? 'var(--color-primary)' : 'transparent', color: filter === 'featured' ? 'white' : 'var(--color-text-primary)', cursor: 'pointer' }}>Featured</button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {filteredProjects.map((project) => (
              <div key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                {project.featured && (
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.4rem 0.8rem', background: 'var(--color-primary)', color: 'white', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600' }}>
                    ⭐ Featured
                  </div>
                )}
                <h3 style={{ marginBottom: '0.25rem', marginRight: project.featured ? '120px' : '0' }}>{project.title}</h3>
                {project.tagline && (
                  <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem', color: 'var(--color-primary)', fontStyle: 'italic' }}>
                    {project.tagline}
                  </p>
                )}
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem', fontSize: '0.9rem', lineHeight: '1.6' }}>{project.description}</p>
                
                {(project.role || project.duration || project.teamSize) && (
                  <div style={{ padding: '0.75rem', background: 'var(--color-bg-tertiary)', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.85rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '0.75rem' }}>
                    {project.role && (
                      <div>
                        <p style={{ margin: 0, color: 'var(--color-primary)', fontWeight: '600' }}>Role</p>
                        <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-secondary)' }}>{project.role}</p>
                      </div>
                    )}
                    {project.duration && (
                      <div>
                        <p style={{ margin: 0, color: 'var(--color-primary)', fontWeight: '600' }}>Duration</p>
                        <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-secondary)' }}>{project.duration}</p>
                      </div>
                    )}
                    {project.teamSize && (
                      <div>
                        <p style={{ margin: 0, color: 'var(--color-primary)', fontWeight: '600' }}>Team</p>
                        <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-secondary)' }}>{project.teamSize}</p>
                      </div>
                    )}
                  </div>
                )}

                {project.challenges && (
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', fontSize: '0.9rem' }}>Key Challenges</p>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{project.challenges}</p>
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {project.technologies.map((tech) => (
                    <span key={tech} style={{ padding: '0.25rem 0.75rem', background: 'var(--color-bg-tertiary)', borderRadius: '12px', fontSize: '0.875rem' }}>{tech}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>GitHub</a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>Live Demo</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Projects;