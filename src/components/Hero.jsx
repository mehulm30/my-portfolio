import React from 'react';
import SmartImage from './SmartImage';
import LocalTime from './LocalTime';
import { LINKS, PHOTO } from '../data/profile';

const Silhouette = () => (
  <svg viewBox="0 0 100 100" className="silhouette" fill="currentColor" aria-hidden="true">
    <circle cx="50" cy="38" r="19" />
    <path d="M10 100c2-26 19-40 40-40s38 14 40 40z" />
  </svg>
);

const Hero = () => (
  <section id="top" className="hero">
    <div className="hero-text">
      <p className="eyebrow hero-eyebrow">HELLO, I'M MEHUL MORE</p>
      <h1 className="hero-title">
        I find the bugs<br /><span className="accent-text">before your<br />users do.</span>
      </h1>
      <p className="hero-sub">
        Software engineer at Bug0. I automate testing with Playwright and build full-stack web apps.
      </p>
      <div className="btn-row">
        <a href="#work" className="btn btn-accent">Explore my work <span aria-hidden="true">→</span></a>
        <a href={LINKS.resume} target="_blank" rel="noreferrer" className="btn btn-outline">View resume ↗</a>
      </div>
      <div className="hero-social">
        <a href={LINKS.github} target="_blank" rel="noreferrer"><i className="bi bi-github" aria-hidden="true"></i> GitHub</a>
        <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><i className="bi bi-linkedin" aria-hidden="true"></i> LinkedIn</a>
      </div>
    </div>

    <div className="hero-panel">
      <div className="hero-panel-top" aria-hidden="true">
        <span>TESTS: 142 PASSED</span><span>0 FAILED</span>
      </div>
      <div className="hero-ring" aria-hidden="true"></div>
      <div className="hero-photo">
        <SmartImage src={PHOTO} alt="Mehul More" placeholder="Add public/images/profile.jpg">
          <Silhouette />
        </SmartImage>
      </div>
      <LocalTime />
    </div>
  </section>
);

export default Hero;
