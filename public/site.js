/* ===== Navbar scroll + mobile ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});
hamburger?.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

/* ===== Reveal on scroll ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ===== Animated counters ===== */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || (target >= 1000 ? '+' : '');
    let cur = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const tick = () => {
      cur += step;
      if (cur >= target) { el.textContent = target.toLocaleString() + suffix; return; }
      el.textContent = cur.toLocaleString() + suffix;
      requestAnimationFrame(tick);
    };
    tick();
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

/* ===== Resume Builder ===== */
const resumeForm = document.getElementById('resumeForm');
const resumePreview = document.getElementById('resumePreview');
resumeForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(resumeForm);
  const skills = (d.get('skills') || '').toString().split(',').map(s => s.trim()).filter(Boolean);
  resumePreview.innerHTML = `
    <div class="resume-doc" id="printArea">
      <h1>${esc(d.get('name') || 'Your Name')}</h1>
      <div class="contact">${esc(d.get('email') || '')} &nbsp;•&nbsp; ${esc(d.get('phone') || '')}</div>
      <h3>Education</h3>
      <p>${esc(d.get('education') || '—')}</p>
      <h3>Skills</h3>
      <div class="chips">${skills.map(s => `<span>${esc(s)}</span>`).join('') || '<p>—</p>'}</div>
      <h3>Experience</h3>
      <p>${esc(d.get('experience') || '—').replace(/\n/g, '<br>')}</p>
    </div>
    <button class="btn btn-primary print-btn" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Resume</button>
  `;
});
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

/* ===== Career Roadmap ===== */
const roadmaps = {
  'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Projects', 'Portfolio', 'Internship'],
  'Backend Developer': ['JavaScript/Python', 'Node.js / Django', 'REST APIs', 'Databases (SQL/NoSQL)', 'Auth & Security', 'Docker', 'Cloud (AWS)', 'Projects'],
  'Full Stack Developer': ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Databases', 'REST/GraphQL', 'DevOps Basics', 'Capstone Project'],
  'Data Scientist': ['Python', 'Statistics', 'Pandas & NumPy', 'Data Visualization', 'Machine Learning', 'SQL', 'Kaggle Projects', 'Portfolio'],
  'AI Engineer': ['Python', 'Math & Linear Algebra', 'ML Foundations', 'Deep Learning', 'PyTorch / TensorFlow', 'MLOps', 'LLMs & RAG', 'Research Projects'],
  'Cyber Security Analyst': ['Networking Basics', 'Operating Systems', 'Linux', 'Security Fundamentals', 'Ethical Hacking', 'SIEM Tools', 'CTF Challenges', 'Certifications']
};
const roadmapSelect = document.getElementById('roadmapSelect');
const roadmapOutput = document.getElementById('roadmapOutput');
roadmapSelect?.addEventListener('change', () => {
  const v = roadmapSelect.value;
  roadmapOutput.innerHTML = '';
  if (!v) return;
  roadmaps[v].forEach((step, i) => {
    const node = document.createElement('div');
    node.className = 'road-step';
    node.style.animationDelay = (i * 60) + 'ms';
    node.innerHTML = `<span class="num">${i + 1}</span> ${step}`;
    roadmapOutput.appendChild(node);
    if (i < roadmaps[v].length - 1) {
      const arr = document.createElement('span');
      arr.className = 'road-arrow';
      arr.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
      roadmapOutput.appendChild(arr);
    }
  });
});

/* ===== Skill Gap ===== */
const careerSkills = {
  'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Projects'],
  'Backend Developer': ['Node.js', 'Databases', 'REST APIs', 'Auth', 'Docker', 'Git'],
  'Full Stack Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Databases', 'Git'],
  'Data Scientist': ['Python', 'Statistics', 'Pandas', 'Machine Learning', 'SQL', 'Visualization'],
  'AI Engineer': ['Python', 'Deep Learning', 'PyTorch', 'Math', 'MLOps', 'LLMs'],
  'Cyber Security Analyst': ['Networking', 'Linux', 'Security Fundamentals', 'Ethical Hacking', 'SIEM', 'Python']
};
document.getElementById('analyzeBtn')?.addEventListener('click', () => {
  const have = (document.getElementById('currentSkills').value || '')
    .split(',').map(s => s.trim()).filter(Boolean);
  const career = document.getElementById('desiredCareer').value;
  const out = document.getElementById('gapResult');
  if (!career) { out.innerHTML = '<p style="color:#f472b6">Please select a desired career.</p>'; return; }
  const target = careerSkills[career];
  const lower = have.map(s => s.toLowerCase());
  const got = target.filter(s => lower.includes(s.toLowerCase()));
  const missing = target.filter(s => !lower.includes(s.toLowerCase()));
  out.innerHTML = `
    <div class="gap-card have">
      <h4><i class="fa-solid fa-circle-check"></i> Skills You Have</h4>
      <div class="gap-chips">${got.length ? got.map(s => `<span>${s}</span>`).join('') : '<span>None matched yet</span>'}</div>
    </div>
    <div class="gap-card miss">
      <h4><i class="fa-solid fa-triangle-exclamation"></i> Missing Skills</h4>
      <div class="gap-chips">${missing.length ? missing.map(s => `<span>${s}</span>`).join('') : '<span>You\u2019re ready!</span>'}</div>
    </div>
  `;
});

/* ===== Interview Coach ===== */
const interviewQs = {
  'HR Interview': [
    'Tell me about yourself.',
    'Why should we hire you?',
    'What are your strengths?',
    'What are your weaknesses?',
    'Where do you see yourself in 5 years?'
  ],
  'Frontend Interview': [
    'Explain the box model in CSS.',
    'What is the virtual DOM and why does React use it?',
    'Difference between let, const, and var.',
    'How does event delegation work?',
    'How would you optimize a slow webpage?'
  ],
  'Data Science Interview': [
    'Explain bias-variance tradeoff.',
    'What is overfitting and how do you prevent it?',
    'Difference between supervised and unsupervised learning.',
    'How do you handle missing data?',
    'Walk me through a project you built end-to-end.'
  ],
  'AI Engineer Interview': [
    'Explain how a transformer model works.',
    'What is the difference between RAG and fine-tuning?',
    'How do you evaluate an LLM?',
    'What is gradient descent?',
    'How would you deploy a model in production?'
  ]
};
const interviewSelect = document.getElementById('interviewSelect');
const questionsList = document.getElementById('questionsList');
interviewSelect?.addEventListener('change', () => {
  const v = interviewSelect.value;
  questionsList.innerHTML = '';
  if (!v) return;
  interviewQs[v].forEach((q, i) => {
    const li = document.createElement('li');
    li.textContent = q;
    li.style.animationDelay = (i * 70) + 'ms';
    questionsList.appendChild(li);
  });
});

/* ===== FAQ ===== */
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

/* ===== Contact form ===== */
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formStatus').textContent = '✓ Thanks! We\u2019ll get back to you soon.';
  e.target.reset();
});
