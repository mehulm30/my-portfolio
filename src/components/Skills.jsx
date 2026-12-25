import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/profile';

const TABS = [['all', 'All'], ...SKILL_GROUPS.map((g) => [g.key, g.name.split(' ')[0]])];

const Skills = () => {
  const [tab, setTab] = useState('all');
  const groups = SKILL_GROUPS.filter((g) => tab === 'all' || g.key === tab);

  return (
    <section id="stack" className="section section-alt">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <div>
            <p className="eyebrow">TECH STACK</p>
            <h2 className="section-title">My tech<br /><span className="accent-text">stats.</span></h2>
            <p className="section-note">Stack Overflow isn't listed, but it is deeply appreciated.</p>
          </div>
        </div>

        <div className="pill-tabs skill-tabs" role="tablist" aria-label="Skill category" data-aos="fade-up">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={tab === key ? 'is-active' : ''}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
        </div>

        <div className="skill-grid">
          {groups.map((g) => (
            <div className="skill-card" key={g.key}>
              <div className="skill-card-head">
                <h3>{g.name}</h3>
                <span className="mono-label">{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <div className="chips">
                {g.items.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
              <p className="mono-label skill-note">{`// ${g.note}`}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
