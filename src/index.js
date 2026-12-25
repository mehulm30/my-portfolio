import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'aos/dist/aos.css';
import './style.css';
import consoleGreeting from './consoleGreeting';

consoleGreeting();

const root = createRoot(document.getElementById('root'));
root.render(<App />);
