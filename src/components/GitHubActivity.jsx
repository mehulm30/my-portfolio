import React, { useEffect, useState } from 'react';
import { GITHUB_USER, LINKS } from '../data/profile';

const API = 'https://api.github.com';
const CACHE_KEY = `gh-activity-v2-${GITHUB_USER}`;
const CACHE_MS = 60 * 60 * 1000; // GitHub allows 60 unauthenticated requests an hour, so cache for one

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219', HTML: '#e34c26',
  CSS: '#563d7c', PHP: '#4F5D95', 'C++': '#f34b7d', C: '#555555', 'Jupyter Notebook': '#DA5B0B', Shell: '#89e051',
};

const timeAgo = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? 's' : ''} ago`;
};

async function loadActivity() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.data;
  } catch { /* ignore bad cache */ }

  const [userRes, repoRes] = await Promise.all([
    fetch(`${API}/users/${GITHUB_USER}`),
    fetch(`${API}/users/${GITHUB_USER}/repos?sort=pushed&per_page=30&type=owner`),
  ]);
  if (!userRes.ok || !repoRes.ok) throw new Error('GitHub unavailable');
  const user = await userRes.json();
  const repos = (await repoRes.json()).filter((r) => !r.fork);

  const langCount = {};
  repos.forEach((r) => { if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1; });

  const data = {
    publicRepos: user.public_repos,
    followers: user.followers,
    lastPush: repos[0]?.pushed_at,
    languages: Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([l]) => l),
  };
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* storage full */ }
  return data;
}

const GitHubActivity = () => {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [graphOk, setGraphOk] = useState(true);

  useEffect(() => {
    let alive = true;
    loadActivity().then((d) => alive && setData(d)).catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, []);

  return (
    <div className="gh" data-aos="fade-up">
      <div className="gh-head">
        <div>
          <p className="eyebrow">GITHUB ACTIVITY</p>
          <h3 className="gh-title">Fresh from <span className="accent-text">the commits.</span></h3>
        </div>
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
          <i className="bi bi-github" aria-hidden="true"></i> @{GITHUB_USER} ↗
        </a>
      </div>

      {graphOk && (
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="gh-graph" aria-label="GitHub contribution graph">
          <img
            src={`https://ghchart.rshah.org/E0A800/${GITHUB_USER}`}
            alt={`${GITHUB_USER}'s GitHub contributions over the last year`}
            loading="lazy"
            onError={() => setGraphOk(false)}
          />
        </a>
      )}

      {data && (
        <div className="gh-stats">
          <div><p className="stat-mid">{data.publicRepos}</p><p className="mono-label">Public repos</p></div>
          <div><p className="stat-mid">{data.followers}</p><p className="mono-label">Followers</p></div>
          <div><p className="stat-mid">{data.lastPush ? timeAgo(data.lastPush) : '—'}</p><p className="mono-label">Last push</p></div>
          <div className="gh-langs">
            <div className="chips">
              {data.languages.map((l) => (
                <span className="chip chip-outline gh-lang" key={l}><span className="gh-dot" style={{ background: LANG_COLORS[l] || '#999' }}></span>{l}</span>
              ))}
            </div>
            <p className="mono-label">Top languages</p>
          </div>
        </div>
      )}

      {!data && !failed && <p className="mono-label gh-loading">{'// fetching repos… (git pull in progress)'}</p>}
      {failed && (
        <p className="mono-label gh-loading">
          {'// GitHub is taking a nap. '}<a href={LINKS.githubRepos} target="_blank" rel="noreferrer" className="accent-text">See all repos on GitHub ↗</a>
        </p>
      )}
    </div>
  );
};

export default GitHubActivity;
