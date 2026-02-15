import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { personalInfo } from '../config/portfolioData';
import { SITE_CONFIG } from '../config/constants';
import { validateContactForm } from '../utils/validation';
import { mockAPI } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    try {
      const result = await mockAPI.sendContactMessage(formData);
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact | {SITE_CONFIG.title}</title>
        <meta name="description" content="Get in touch" />
      </Helmet>
      
      <div className="container">
        <section className="section">
          <h1 className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>Get In Touch</h1>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="card">
              <h2 style={{ marginBottom: '1.5rem' }}>Contact Information</h2>
              <p style={{ marginBottom: '1rem' }}><strong>Email:</strong> {personalInfo.email}</p>
              <p style={{ marginBottom: '1rem' }}><strong>Location:</strong> {personalInfo.location}</p>
            </div>
            
            <div className="card">
              <h2 style={{ marginBottom: '1.5rem' }}>Send Message</h2>
              {status === 'success' && <p style={{ padding: '1rem', background: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '1rem' }}>Message sent successfully!</p>}
              {status === 'error' && <p style={{ padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '1rem' }}>Something went wrong. Please try again.</p>}
              
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" style={{ width: '100%', padding: '0.75rem', border: errors.name ? '2px solid #ef4444' : '2px solid var(--color-border)', borderRadius: '8px', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} />
                  {errors.name && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.name}</span>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" style={{ width: '100%', padding: '0.75rem', border: errors.email ? '2px solid #ef4444' : '2px solid var(--color-border)', borderRadius: '8px', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} />
                  {errors.email && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.email}</span>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" style={{ width: '100%', padding: '0.75rem', border: errors.subject ? '2px solid #ef4444' : '2px solid var(--color-border)', borderRadius: '8px', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} />
                  {errors.subject && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.subject}</span>}
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="5" style={{ width: '100%', padding: '0.75rem', border: errors.message ? '2px solid #ef4444' : '2px solid var(--color-border)', borderRadius: '8px', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)', resize: 'vertical' }} />
                  {errors.message && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errors.message}</span>}
                </div>
                
                <button type="submit" disabled={loading} style={{ width: '100%', padding: '1rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;