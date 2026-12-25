import React, { useState } from 'react';
import { PAPER } from '../data/profile';

const TABS = [['overview', 'Overview'], ['method', 'Method'], ['results', 'Results'], ['uses', 'Applications']];

const Research = ({ notify }) => {
  const [tab, setTab] = useState('overview');

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(PAPER.citation);
      notify('Citation copied. Academic points earned.');
    } catch {
      notify('Could not copy. Your clipboard is shy.');
    }
  };

  return (
    <section id="research" className="section">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <div>
            <p className="eyebrow">RESEARCH</p>
            <h2 className="section-title">Research<br /><span className="accent-text">paper.</span></h2>
            <p className="mono-label section-note">{'// tl;dr: we gave CCTV a brain and a 10-minute head start.'}</p>
          </div>
        </div>

        <article className="card paper" data-aos="fade-up">
          <div className="paper-side">
            <div className="paper-page" aria-hidden="true">
              <p className="pp-title">{PAPER.title}</p>
              <p className="pp-authors">
                {PAPER.authors.map((a, i) => (
                  <React.Fragment key={a}>
                    {a === 'Mehul More' ? <strong>{a}</strong> : a}
                    {i < PAPER.authors.length - 1 ? ' · ' : ''}
                  </React.Fragment>
                ))}
              </p>
              <p className="pp-aff">{PAPER.affiliation}</p>
              <span className="pp-rule"></span>
              <p className="pp-abstract"><strong>Abstract</strong>, This paper presents a proactive crowd prediction and anomaly detection system aimed at enhancing public safety in densely populated environments…</p>
              <span className="pp-line" style={{ width: '92%' }}></span>
              <span className="pp-line" style={{ width: '86%' }}></span>
              <span className="pp-line" style={{ width: '90%' }}></span>
              <span className="pp-line" style={{ width: '70%' }}></span>
            </div>
            <div className="btn-row">
              <a href={PAPER.pdf} target="_blank" rel="noreferrer" className="btn btn-accent grow">Read paper (PDF) ↗</a>
              <button type="button" className="btn btn-outline" onClick={copyCitation}>Cite</button>
            </div>
          </div>

          <div className="paper-main">
            <p className="mono-label">Co-author · {PAPER.venue.short} · {PAPER.venue.note}</p>
            <h3 className="paper-title">{PAPER.title}</h3>
            <p className="paper-authors muted">{PAPER.authors.join(', ')}</p>

            <div className="seg-tabs" role="tablist" aria-label="Paper details">
              {TABS.map(([key, label]) => (
                <button key={key} type="button" role="tab" id={`ptab-${key}`} aria-controls="paper-panel" aria-selected={tab === key} className={tab === key ? 'is-active' : ''} onClick={() => setTab(key)}>
                  {label}
                </button>
              ))}
            </div>

            <div className="paper-panel" id="paper-panel" role="tabpanel" aria-labelledby={`ptab-${tab}`}>
              {tab === 'overview' && (
                <p>
                  Overcrowding at stations, events and markets can turn dangerous fast, and manual CCTV watching rarely
                  catches it in time. Our system counts people in surveillance video with <strong>YOLOv8</strong>, turns
                  those counts into a time series, flags unusual surges, and forecasts the crowd <strong>10 minutes
                  ahead</strong>, so staff can act before things go wrong.
                </p>
              )}
              {tab === 'method' && (
                <>
                  <div className="pipeline">
                    {PAPER.pipeline.map((s, i) => (
                      <React.Fragment key={s}>
                        <span className="pipe-step">{s}</span>
                        {i < PAPER.pipeline.length - 1 && <span className="accent-text" aria-hidden="true">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <p><strong>Anomaly detection:</strong> threshold rules, Z-score, rolling Z-score, Isolation Forest and velocity-based detection, combined by ensemble voting so a point is only flagged when several methods agree.</p>
                  <p><strong>Forecasting:</strong> Ridge Regression, Random Forest, Gradient Boosting and ARIMA, trained on lag features, rolling statistics and momentum.</p>
                </>
              )}
              {tab === 'results' && (
                <>
                  <p><strong>Random Forest</strong> performed best of the four models, with the lowest MAE and RMSE and a high R² score. Ensemble voting cut down false positives, and every reading is sorted into one of four alert levels:</p>
                  <div className="chips">
                    {PAPER.alerts.map((a) => (
                      <span className="chip chip-outline alert-chip" key={a.label}>
                        <span className="alert-dot" style={{ background: a.color }}></span>{a.label}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {tab === 'uses' && (
                <ul className="uses">
                  {PAPER.uses.map((u) => <li key={u}><span className="accent-text" aria-hidden="true">✦</span>{u}</li>)}
                </ul>
              )}
            </div>

            <div className="paper-facts">
              {PAPER.facts.map((f) => (
                <div key={f.small}><p className="stat-mid">{f.big}</p><p className="mono-label">{f.small}</p></div>
              ))}
            </div>
            <div className="chips">
              {PAPER.keywords.map((k) => <span className="chip mono" key={k}>{k}</span>)}
            </div>
          </div>
        </article>

        <article className="card cert" data-aos="fade-up">
          <a href={PAPER.certificate.pdf} target="_blank" rel="noreferrer" className="cert-thumb" aria-label="Open the conference certificate (PDF)">
            <img src={PAPER.certificate.image} alt={`${PAPER.venue.short} certificate for the paper`} loading="lazy" />
          </a>
          <div className="cert-body">
            <p className="eyebrow">CERTIFICATE</p>
            <h3 className="cert-title">Accepted at {PAPER.venue.short}</h3>
            <p className="muted">{PAPER.venue.name}</p>
            <div className="cert-meta">
              <span><i className="bi bi-calendar-event" aria-hidden="true"></i> {PAPER.venue.dates}</span>
              <span><i className="bi bi-geo-alt" aria-hidden="true"></i> {PAPER.venue.place}</span>
              <span><i className="bi bi-journal-check" aria-hidden="true"></i> {PAPER.venue.note}</span>
            </div>
            <div className="btn-row">
              <a href={PAPER.certificate.pdf} target="_blank" rel="noreferrer" className="btn btn-solid">View certificate ↗</a>
            </div>
            <p className="mono-label">{'// proof it was more than a very long college assignment.'}</p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Research;
