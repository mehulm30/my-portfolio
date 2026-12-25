import React from 'react';
import SmartImage from './SmartImage';
import GitHubActivity from './GitHubActivity';
import { PROJECTS } from '../data/profile';

const Projects = () => (
  <section id="work" className="section section-alt">
    <div className="container">
      <div className="section-head" data-aos="fade-up">
        <div>
          <p className="eyebrow">PROJECTS</p>
          <h2 className="section-title">Things I've<br /><span className="accent-text">shipped.</span></h2>
        </div>
        <p className="section-note narrow">Tested thoroughly, naturally. It would be embarrassing otherwise.</p>
      </div>

      <div className="project-grid">
        {PROJECTS.map((p) => (
          <article className={`project${p.featured ? ' is-featured' : ''}`} key={p.key} data-aos="fade-up">
            <div className="project-banner" style={{ '--banner-src': `url(${p.image})` }}>
              <SmartImage
                src={p.image}
                alt={`${p.name} preview`}
                className="banner-img"
                placeholder={`Banner · ${p.size} · public${p.image}`}
              />
              <span className="badge">{p.badge}</span>
            </div>
            <div className="project-body">
              <h3>{p.name}</h3>
              <p className="muted">{p.desc}</p>
              <div className="chips">
                {p.stack.map((s) => <span className="chip chip-outline" key={s}>{s}</span>)}
              </div>
              <div className="project-links">
                <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-solid btn-sm">
                  <i className="bi bi-github" aria-hidden="true"></i> View code
                </a>
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">Live demo ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <GitHubActivity />
    </div>
  </section>
);

export default Projects;
