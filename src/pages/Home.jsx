import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { personalInfo, projects } from '../config/portfolioData';
import { SITE_CONFIG } from '../config/constants';
import styles from './Home.module.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaFolder, FaGraduationCap } from 'react-icons/fa';

const Home = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Helmet>
        <title>{SITE_CONFIG.title}</title>
        <meta name="description" content={SITE_CONFIG.description} />
      </Helmet>

      <main className={`${styles.hero} ${mounted ? styles.mounted : ''}`}>
        <div className={styles.container}>
          <section className={styles.left}>
            <p className={styles.overline}>Hello, I'm</p>
            <h1 className={styles.title}>{personalInfo.name}</h1>
            <p className={styles.subtitle}>{personalInfo.title}</p>

            <p className={styles.description}>{personalInfo.subtitle}</p>

            <div className={styles.ctas}>
              <a href="/projects" className={styles.primary}>See my work</a>
              <a href="/contact" className={styles.ghost}>Contact me</a>
            </div>

            <div className={styles.socials} aria-hidden>
              <a href={SITE_CONFIG.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={`mailto:${SITE_CONFIG.social.email}`} aria-label="Email"><FaEnvelope /></a>
            </div>
          </section>

          <aside className={styles.right} aria-hidden>
            <div className={styles.stats}>
              <div className={styles.statCard}>
                <div className={styles.statIcon}><FaCode /></div>
                <h3>{projects.length}+</h3>
                <p>Projects Built</p>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}><FaFolder /></div>
                <h3>10+</h3>
                <p>Technologies</p>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statIcon}><FaGraduationCap /></div>
                <h3>2</h3>
                <p>Degrees</p>
              </div>
            </div>

            <div className={styles.highlights}>
              <h4>What I Do</h4>
              <ul>
                <li>Full-stack web application development</li>
                <li>Responsive UI/UX design</li>
                <li>Modern JavaScript frameworks</li>
                <li>Backend API design & optimization</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
};

export default Home;