import React from 'react';
import { HIGHLIGHTS } from '../data/profile';

const About = () => (
  <section id="about" className="section about">
    <div className="container about-grid">
      <div className="card about-card" data-aos="fade-up">
        <p className="eyebrow">WHO AM I?</p>
        <h2 className="about-title">Tech enthusiast &amp;<br />problem solver.</h2>
        <p>I studied Information Technology at <strong>SIES Graduate School of Technology</strong>, Navi Mumbai (2022–2026).</p>
        <p>
          I enjoy taking complex problems and turning them into simple, clean interfaces. My passion is
          full-stack development, but I have a serious soft spot for <strong>financial markets</strong> and{' '}
          <strong>data analytics</strong>.
        </p>
        <p>When I'm not coding, I'm reading market trends, exploring fintech, or explaining to my family that "QA" is a real job.</p>
        <div className="stats">
          <div><p className="stat-big">3+</p><p className="mono-label">Years of study</p></div>
          <div><p className="stat-big">10+</p><p className="mono-label">Projects</p></div>
          <div><p className="stat-big">∞</p><p className="mono-label">Cups of coffee</p></div>
        </div>
      </div>

      <div className="about-link" aria-hidden="true"><span className="about-line"></span><span className="about-dot"></span></div>

      <div className="card highlights-card" data-aos="fade-up" data-aos-delay="100">
        <p className="eyebrow">HIGHLIGHTS</p>
        <ul className="highlights">
          {HIGHLIGHTS.map((h) => (
            <li key={h}>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
