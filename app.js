const $ = (id) => document.getElementById(id);

async function load() {
  const res = await fetch('data.json');
  const data = await res.json();
  render(data);
}

function render(d) {
  const p = d.profile;
  $('photo').src = p.photo;
  $('photo').alt = p.name;
  $('name').textContent = p.name;
  $('tagline').textContent = p.tagline;
  $('location').textContent = p.location;
  $('bio').textContent = p.bio;
  $('resumeLink').href = p.resume;
  $('footerName').textContent = p.name;
  $('year').textContent = new Date().getFullYear();
  document.title = `${p.name} — ${p.tagline}`;

  // Projects
  $('projectGrid').innerHTML = d.projects.map(pr => `
    <article class="card">
      <h3>${pr.title}</h3>
      <p>${pr.summary}</p>
      <div class="tags">${pr.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </article>
  `).join('');

  // Skills
  $('skillGroups').innerHTML = d.skills.map(g => `
    <div class="skill-group">
      <h3>${g.group}</h3>
      <div class="chips">${g.items.map(i => `<span class="chip">${i}</span>`).join('')}</div>
    </div>
  `).join('');

  // Experience
  $('experienceList').innerHTML = d.experience.map(e => `
    <div class="item">
      <div class="item-head">
        <h3>${e.role}</h3>
        <span class="period">${e.period}</span>
      </div>
      <div class="org">${e.org}</div>
      <ul>${e.details.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
  `).join('');

  // Education
  $('educationList').innerHTML = d.education.map(e => `
    <div class="item">
      <div class="item-head">
        <h3>${e.degree}</h3>
        <span class="period">${e.period}</span>
      </div>
      <div class="org">${e.school}</div>
      <p class="muted" style="margin:.2rem 0 0">${e.score}</p>
    </div>
  `).join('');

  // Contact
  const c = d.contact;
  const rows = [
    ['Email',     `<a href="mailto:${c.email}">${c.email}</a>`,             c.email],
    ['Phone',     `<a href="tel:${c.phone.replace(/\s/g,'')}">${c.phone}</a>`, c.phone],
    ['Phone (alt)', `<a href="tel:${c.phone_alt.replace(/\s/g,'')}">${c.phone_alt}</a>`, c.phone_alt],
    ['Blog',      `<a href="${c.blog}" target="_blank" rel="noopener">${c.blog.replace(/^https?:\/\//,'')}</a>`, c.blog],
    ['GitHub',    c.github    ? `<a href="${c.github}"   target="_blank" rel="noopener">${c.github}</a>`   : '', c.github],
    ['LinkedIn',  c.linkedin  ? `<a href="${c.linkedin}" target="_blank" rel="noopener">${c.linkedin}</a>` : '', c.linkedin],
  ].filter(([,, raw]) => raw);

  $('contactList').innerHTML = rows.map(([k, v]) => `
    <li><span class="k">${k}</span><span>${v}</span></li>
  `).join('');
}

// Theme toggle
const themeBtn = $('themeToggle');
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.dataset.theme = saved;

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

load().catch(err => {
  document.body.innerHTML = `<pre style="padding:2rem;color:#f88">Failed to load data.json:\n${err}\n\nTip: open via a local server (e.g. \`python -m http.server\`), not file://</pre>`;
});
