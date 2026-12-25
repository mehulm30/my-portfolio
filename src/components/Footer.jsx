import React from 'react';

const Footer = () => (
  <footer className="footer container">
    <span>© {Math.max(new Date().getFullYear(), 2027)} MEHUL MORE</span>
    <span>Built with React and a concerning amount of coffee.</span>
    <a href="#top">Back to top ↑</a>
  </footer>
);

export default Footer;
