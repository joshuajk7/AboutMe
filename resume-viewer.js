// Simple resume viewer that loads resume.json and renders a timeline.
// For production: add filtering UI, PDF export, accessibility, and printing styles.

async function loadResume(){
  try{
    const res = await fetch('resume.json');
    const resume = await res.json();
    renderResume(resume);
  } catch(e){
    document.getElementById('resume-viewer').textContent = 'Unable to load résumé';
    console.error(e);
  }
}

function renderResume(data){
  const root = document.getElementById('resume-viewer');
  root.innerHTML = '';
  const header = document.createElement('div');
  header.innerHTML = `<h3>${data.basics.name} — ${data.basics.label}</h3><p>${data.basics.summary}</p>`;
  root.appendChild(header);

  const timeline = document.createElement('div');
  timeline.className = 'timeline';
  data.work.forEach(job=>{
    const item = document.createElement('div');
    item.className = 'card';
    item.innerHTML = `<strong>${job.position}</strong> — ${job.organization} <div class="muted">${job.startDate} — ${job.endDate || 'Present'}</div>
    <ul>${job.highlights.map(h=>`<li>${h}</li>`).join('')}</ul>`;
    timeline.appendChild(item);
  });
  root.appendChild(timeline);
}

document.addEventListener('DOMContentLoaded', loadResume);