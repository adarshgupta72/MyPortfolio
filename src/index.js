import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';

// Get root element
const rootElement = document.getElementById('root');

// Create root
const root = ReactDOM.createRoot(rootElement);

// Render app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Performance monitoring (optional)
if (process.env.NODE_ENV === 'development') {
  // Log render times in development
  const reportWebVitals = (metric) => {
    console.log(metric);
  };

  // Use direct named imports from `web-vitals` for compatibility
  try {
    onCLS(reportWebVitals);
    onINP(reportWebVitals);
    onFCP(reportWebVitals);
    onLCP(reportWebVitals);
    onTTFB(reportWebVitals);
  } catch (e) {
    // In case of unexpected API changes, fail gracefully
    // and avoid breaking the app runtime.
    // eslint-disable-next-line no-console
    console.warn('web-vitals reporting failed:', e);
  }
}
