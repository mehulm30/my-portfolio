import React from 'react';

// Icon-only toggle: a coffee cup ("Coffee mode", light) spins out and a sleepy moon ("Sleep mode", dark) spins in.
const ThemeToggle = ({ theme, onToggle }) => {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      className={`theme-toggle${dark ? ' is-dark' : ''}`}
      onClick={onToggle}
      aria-label={dark
        ? 'Sleep mode (dark theme) is on. Switch to coffee mode (light theme)'
        : 'Coffee mode (light theme) is on. Switch to sleep mode (dark theme)'}
      title={dark ? 'Need caffeine? Switch to coffee mode' : 'Tired eyes? Switch to sleep mode'}
    >
      <span className="theme-icon" aria-hidden="true">
        <span className="ti-face ti-moon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
          </svg>
          <span className="zz">z</span>
          <span className="zz zz2">z</span>
        </span>
        <span className="ti-face ti-cup">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path className="steam" d="M8 2.5c0 1.5 1 1.5 1 3" />
            <path className="steam steam2" d="M12 2.5c0 1.5 1 1.5 1 3" />
            <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
            <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
          </svg>
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
