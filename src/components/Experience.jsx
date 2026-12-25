import React from 'react';
import { EDUCATION, EXPERIENCE } from '../data/profile';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container">
      <div className="section-head" data-aos="fade-up">
        <div>
          <p className="eyebrow">EXPERIENCE</p>
          <h2 className="section-title">Where I've<br /><span className="accent-text">been useful.</span></h2>
        </div>
      </div>

      <ol className="timeline">
        {EXPERIENCE.map((j) => (
          <li className="tl-item" key={j.role + j.org} data-aos="fade-up">
            <div className="tl-meta">
              <p className="tl-date">{j.date}</p>
              <p className="tl-place">{j.place}</p>
            </div>
            <div className="tl-rail" aria-hidden="true">
              <span className={`tl-dot${j.current ? ' is-current' : ''}`}></span>
            </div>
            <div className="tl-body">
              <h3>{j.role} <span className="muted">@ {j.org}</span></h3>
              <ul>
                {j.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="mono-label tl-fun"><span className="accent-text">fun fact:</span> {j.fun}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="edu-head" id="education" data-aos="fade-up">
        <p className="eyebrow">EDUCATION</p>
        <h3 className="edu-title">Where I learned <span className="accent-text">the basics.</span></h3>
      </div>
      <ol className="timeline">
        {EDUCATION.map((e) => (
          <li className="tl-item" key={e.degree} data-aos="fade-up">
            <div className="tl-meta">
              <p className="tl-date">{e.date}</p>
              <p className="tl-place">{e.place}</p>
            </div>
            <div className="tl-rail" aria-hidden="true">
              <span className="tl-dot is-edu"><i className="bi bi-mortarboard-fill"></i></span>
            </div>
            <div className="tl-body">
              <h3>{e.degree} <span className="muted">@ {e.school}</span></h3>
              <ul>
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="mono-label tl-fun"><span className="accent-text">fun fact:</span> {e.fun}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
