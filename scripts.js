// scripts.js - loads featured projects and GitHub stats
// Replace repoOwner/repo as needed or provide a serverless proxy for tokens.

const GITHUB_USER = 'joshuajk7';
const FEATURED = [
  { name: 'Realtime Dashboard', repo: 'realtime-dashboard', live: '#', description: 'Telemetry dashboard — reduced MTTD by 60%', tech: ['React','Node','Socket.IO'] },
  { name: 'Developer CLI', repo: 'dev-cli', live: '#', description: 'CLI for scaffolding — used by teams', tech: ['TypeScript','Node'] },
  { name: 'Analytics ETL', repo: 'analytics-etl', live: '#', description: 'ETL pipeline + visualizations', tech: ['Python','Postgres'] }
];

function renderFeatured(){
  const container = document.getElementById('featured-projects');
  container.innerHTML = '';
  FEATURED.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p class="muted">${p.description}</p>
      <p class="tech">${p.tech.map(t=>`<span>${t}</span>`).join(' • ')}</p>
      <p><a href="${p.live}" target="_blank">Live</a> · <a href="https://github.com/${GITHUB_USER}/${p.repo}" target="_blank">Source</a></p>
    `;
    container.appendChild(card);
  });
}

async function fetchGitHubStats(){
  // Lightweight unauthenticated fetch — limited to 60/hr per IP. For production, use serverless proxy with token.
  try{
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`);
    if(!res.ok) throw new Error('GitHub API rate limit or network error');
    const data = await res.json();
    const el = document.getElementById('github-stats');
    el.textContent = `GitHub: ${data.public_repos} repos • ${data.followers} followers`;
  }catch(e){
    console.warn('GitHub stats failed', e);
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderFeatured();
  fetchGitHubStats();
});