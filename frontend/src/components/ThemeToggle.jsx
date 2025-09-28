import React, { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'system');

  useEffect(() => {
    apply(mode);
  }, [mode]);

  function apply(m) {
    if (m === 'system') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', m);
    }
    localStorage.setItem('theme', m);
  }

  return (
    <div className="theme-toggle">
      <label className={`tt-btn ${mode === 'light' ? 'active' : ''}`} onClick={() => setMode('light')}>Light</label>
      <label className={`tt-btn ${mode === 'system' ? 'active' : ''}`} onClick={() => setMode('system')}>System</label>
      <label className={`tt-btn ${mode === 'dark' ? 'active' : ''}`} onClick={() => setMode('dark')}>Dark</label>
    </div>
  );
};

export default ThemeToggle;
