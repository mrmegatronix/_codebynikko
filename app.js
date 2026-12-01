(() => {
  'use strict';

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloader-fill');
  window.addEventListener('DOMContentLoaded', () => {
    if (preloaderFill) preloaderFill.style.width = '100%';
    setTimeout(() => {
      if (preloader) preloader.classList.add('done');
      triggerScramble();
    }, 550);
  });

  /* ---------- Live NZ Clock (with blinking colons in CSS) ---------- */
  const hhEl = document.getElementById('clock-hh');
  const mmEl = document.getElementById('clock-mm');
  const ssEl = document.getElementById('clock-ss');
  function updateClock() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-NZ', {
      timeZone: 'Pacific/Auckland',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const get = (type) => parts.find((p) => p.type === type)?.value || '00';
    if (hhEl) hhEl.textContent = get('hour');
    if (mmEl) mmEl.textContent = get('minute');
    if (ssEl) ssEl.textContent = get('second');
  }
  updateClock();
  setInterval(updateClock, 1000);

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Cursor Glow & 3D Tilt ---------- */
  const cursorGlow = document.getElementById('cursor-glow');
  const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
  });

  function bindTiltCards() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 14;
        const ry = (x - 0.5) * 14;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
  bindTiltCards();

  /* ---------- Text Scramble ---------- */
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/#$%';
  function scrambleElement(el) {
    const target = el.dataset.text || el.textContent;
    let frame = 0;
    const totalFrames = 24;
    const timer = setInterval(() => {
      el.textContent = target
        .split('')
        .map((ch, idx) => {
          if (frame / totalFrames > idx / target.length) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');
      frame++;
      if (frame > totalFrames) {
        el.textContent = target;
        clearInterval(timer);
      }
    }, 32);
  }
  function triggerScramble() {
    document.querySelectorAll('.scramble-text').forEach((el) => {
      scrambleElement(el);
      el.addEventListener('mouseenter', () => scrambleElement(el));
    });
  }

  /* ---------- Intersection Observer (Reveals & Counters) ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.counter').forEach((counter) => {
          if (counter.dataset.animated) return;
          counter.dataset.animated = '1';
          const target = Number(counter.dataset.target || 0);
          const start = performance.now();
          const duration = 1100;
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            counter.textContent = Math.round(eased * target);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---------- Curated Projects + Live GitHub Hydration ---------- */
  const curatedProjects = [
    {
      name: 'Rim-Reaper-NZ',
      language: 'JavaScript',
      badge: 'TELEMETRY // NZTA',
      description: 'New Zealand Offline Pothole Radar Detector, Left-Lane Vector Tracker & 67 Council / Waka Kotahi Export Suite.',
      tags: ['Offline-First', 'GPS Vector', 'GeoJSON'],
      url: 'https://github.com/mrmegatronix/Rim-Reaper-NZ',
    },
    {
      name: '_vetoid',
      language: 'TypeScript',
      badge: 'SOFTWARE // MOBILE',
      description: 'Modern Aotearoa NZ mobile-first TypeScript application engineered for speed and clean UX.',
      tags: ['TypeScript', 'Mobile UI', 'PWA'],
      url: 'https://github.com/mrmegatronix/_vetoid',
    },
    {
      name: '_CATCHA-NZ',
      language: 'TypeScript',
      badge: 'INTERACTIVE // WEB',
      description: 'Interactive New Zealand web platform built with strict TypeScript architecture and reactive state.',
      tags: ['TypeScript', 'Interactive', 'Aotearoa'],
      url: 'https://github.com/mrmegatronix/_CATCHA-NZ',
    },
    {
      name: '_ct-MATRIX',
      language: 'HTML / JS',
      badge: 'SIGNAGE // 1080P',
      description: 'High-impact 1080p digital signage matrix engine with real-time remote control and multi-module slideshows.',
      tags: ['Digital Signage', '60fps', 'Kiosk'],
      url: 'https://github.com/mrmegatronix/_ct-MATRIX',
    },
    {
      name: '_NIBBLES',
      language: 'TypeScript',
      badge: 'ARCADE // CANVAS',
      description: 'Precision-engineered retro arcade experience rendered with crisp hardware-accelerated motion.',
      tags: ['Canvas', 'TypeScript', 'Game Loop'],
      url: 'https://github.com/mrmegatronix/_NIBBLES',
    },
    {
      name: 'WIN-DISK-CLEANER',
      language: 'PowerShell',
      badge: 'SYSTEMS // CLI',
      description: 'Windows 11 Safe System Disk Cleanup, Driver Backup, Quarantine, Repair & Reporting Utility.',
      tags: ['PowerShell', 'Win11', 'Automation'],
      url: 'https://github.com/mrmegatronix/WIN-DISK-CLEANER',
    },
  ];

  const projectsGrid = document.getElementById('projects-grid');
  function renderProjects(list) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="project-card tilt-card">
        <div>
          <div class="project-top">
            <span class="project-lang">${p.language}</span>
            <span class="project-badge">${p.badge}</span>
          </div>
          <h3 class="project-title">${p.name}</h3>
          <p class="project-desc">${p.description}</p>
        </div>
        <div class="project-footer">
          <div class="project-tags">
            ${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link">
            <span>Repo</span>
            <span>↗</span>
          </a>
        </div>
      </article>`
      )
      .join('');
    bindTiltCards();
  }
  renderProjects(curatedProjects);

  fetch('https://api.github.com/users/mrmegatronix')
    .then((r) => (r.ok ? r.json() : null))
    .then((user) => {
      if (user && typeof user.public_repos === 'number') {
        const repoEl = document.getElementById('repo-count');
        if (repoEl) {
          repoEl.dataset.target = user.public_repos;
          repoEl.textContent = user.public_repos;
        }
      }
    })
    .catch(() => {});

  /* ---------- Neural Circuit Canvas ---------- */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let matrixMode = false;
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const palette = ['#00d2ff', '#00f59b', '#00d2ff', '#ff5a52'];
  const nodes = Array.from({ length: 65 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: Math.random() * 2 + 1.2,
    color: palette[i % palette.length],
  }));

  function animateCanvas() {
    ctx.fillStyle = matrixMode ? 'rgba(7, 10, 15, 0.22)' : 'rgba(7, 10, 15, 0.35)';
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx * (matrixMode ? 2.4 : 1);
      a.y += a.vy * (matrixMode ? 2.4 : 1);
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      const dxM = a.x - mouse.x;
      const dyM = a.y - mouse.y;
      const distM = Math.hypot(dxM, dyM);
      if (distM < 160) {
        ctx.strokeStyle = 'rgba(0, 245, 155, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          ctx.strokeStyle = `rgba(0, 210, 255, ${(1 - dist / 135) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  /* ---------- Interactive Developer Terminal ---------- */
  const termOut = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  function appendTerm(html) {
    if (!termOut) return;
    const div = document.createElement('div');
    div.className = 'term-line';
    div.innerHTML = html;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  const commands = {
    help: () =>
      appendTerm(
        `<span class="accent-cyan">Available commands:</span> whoami, projects, stack, matrix, clear`
      ),
    whoami: () =>
      appendTerm(
        `<span class="accent-emerald">codebynikko</span> (GitHub: <span class="accent-cyan">@mrmegatronix</span>) — Software, Mobile &amp; Digital Signage Engineer in Aotearoa NZ.`
      ),
    projects: () =>
      appendTerm(
        `<span class="accent-cyan">Featured:</span> Rim-Reaper-NZ, _vetoid, _CATCHA-NZ, _ct-MATRIX, _NIBBLES, WIN-DISK-CLEANER.`
      ),
    stack: () =>
      appendTerm(
        `<span class="accent-emerald">Stack:</span> TypeScript, JavaScript, HTML5 Canvas, Node.js, PowerShell, PWA Telemetry, 1080p Signage.`
      ),
    matrix: () => {
      matrixMode = !matrixMode;
      appendTerm(
        `<span class="accent-coral">Matrix overdrive:</span> ${matrixMode ? 'ENGAGED ⚡' : 'NORMALIZED'}`
      );
    },
    clear: () => {
      if (termOut) termOut.innerHTML = '';
    },
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendTerm(`<span class="accent-emerald">nikko@nz:~$</span> ${cmd}`);
    if (commands[cmd]) {
      commands[cmd]();
    } else {
      appendTerm(`<span class="accent-coral">command not found:</span> ${cmd} (try <span class="accent-cyan">help</span>)`);
    }
  }

  if (termForm) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = '';
    });
  }

  document.querySelectorAll('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => runCommand(chip.dataset.cmd || ''));
  });
})();
