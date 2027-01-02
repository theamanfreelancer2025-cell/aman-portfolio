    const PROJECT_DATA = {
      web: {
        type: 'Web Platform',
        title: 'EmployeeManagment & Company Hub',
        overview: 'Enterprise internal HR and operations platform unifying employee records, RBAC permissions, department structures, and Postman-verified REST APIs.',
        problem: 'Teams were managing employee data and role permissions across disconnected spreadsheets with no centralized audit trail.',
        objectives: 'Provide a single secure hub for employee onboarding, department reporting, file uploads, and role-based access control.',
        role: 'Full Stack Developer â€” Designed PostgreSQL schema, built Node.js/Express APIs with JWT authentication, and created the React admin dashboard.',
        arch: 'React + Redux Toolkit frontend communicating with a layered Node.js/Express REST API and PostgreSQL database via Sequelize ORM.',
        challenges: 'Optimized multi-table employee filter queries using composite indexes and structured pagination to maintain fast response times.',
        gallery: [
          { span: 'span-7', title: 'Admin Dashboard Overview', sub: 'Employee stats, quick actions & live role indicators' },
          { span: 'span-5', title: 'RBAC Permission Matrix', sub: 'Granular module-level access control' },
          { span: 'span-4', title: 'Directory & Filters', sub: 'Searchable employee table with pagination' },
          { span: 'span-8', title: 'Postman API Test Suite', sub: 'Automated endpoint regression collection' },
          { span: 'span-12', title: 'PostgreSQL Relational Schema', sub: 'Normalized tables for departments, roles, and audit logs' }
        ]
      },
      mobile: {
        type: 'Mobile Application',
        title: 'Mobile Companion App',
        overview: 'Responsive mobile workspace designed for quick employee updates, check-ins, notifications, and live REST API sync.',
        problem: 'Deskless and remote team members needed fast mobile access to daily tasks and notifications without opening a desktop portal.',
        objectives: 'Deliver a clean, thumb-friendly mobile experience with reliable JWT session handling and fast state updates.',
        role: 'Full Stack Developer â€” Built mobile-first UI screens, integrated REST endpoints, and implemented Redux Toolkit state synchronization.',
        arch: 'Component-driven mobile UI consuming authenticated Node.js REST APIs with token refresh middleware and cached state slices.',
        challenges: 'Handled intermittent mobile connectivity gracefully by queueing local state feedback and preventing duplicate form submissions.',
        gallery: [
          { span: 'span-5', title: 'Home Workspace', sub: 'Daily summary cards & live status badge' },
          { span: 'span-7', title: 'Activity & Notifications', sub: 'Real-time updates synced from backend API' },
          { span: 'span-12', title: 'Auth & Session Flow', sub: 'Clean JWT login and secure profile settings' }
        ]
      }
    };

    // Scroll Progress Bar
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });

    // Scroll Reveal
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // Active Section Tracking for Side Nav
    const navItems = document.querySelectorAll('#side-nav .nav-item');
    const sections = Array.from(navItems).map((item) => document.getElementById(item.dataset.section)).filter(Boolean);

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navItems.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach((sec) => navObserver.observe(sec));

    // Toast Helper
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    // Copy Email
    document.getElementById('copy-email-btn').addEventListener('click', (e) => {
      const email = e.currentTarget.dataset.email;
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Email copied: ' + email);
      } catch {
        showToast('Please copy: ' + email);
      }
      document.body.removeChild(ta);
    });

    // Contact Form Validation
    document.getElementById('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const msg = document.getElementById('contact-message').value.trim();
      if (!name || !email || !msg) {
        showToast('Please fill in Name, Email, and Message.');
        return;
      }
      e.target.reset();
      showToast('Message sent! Thank you for reaching out.');
    });

    // Back to Top
    document.getElementById('back-to-top').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Case Study Modal & Lightbox
    const modal = document.getElementById('project-modal');
    const lightbox = document.getElementById('lightbox');

    function openModal(key) {
      const p = PROJECT_DATA[key];
      if (!p) return;
      document.getElementById('modal-type').textContent = p.type;
      document.getElementById('modal-title').textContent = p.title;
      document.getElementById('modal-overview').textContent = p.overview;

      const isMobile = key === 'mobile';
      const liveBtn = document.getElementById('modal-live');
      const gitBtn = document.getElementById('modal-github');
      if (liveBtn) {
        liveBtn.href = isMobile
          ? 'https://expo.dev/accounts/ovanaone/projects/MyMobileApp/builds/a1a6bc08-b1b0-4b1c-82df-1d51b79ce6c8'
          : 'https://orvanaone.vercel.app/';
        liveBtn.textContent = isMobile ? 'Download Mobile App ↗' : 'Open Live App ↗';
      }
      if (gitBtn) {
        gitBtn.href = isMobile
          ? 'https://github.com/theamanfreelancer2025-cell/companyhub-mobile'
          : 'https://github.com/theamanfreelancer2025-cell/company-hub-frontend';
      }

      const shots = isMobile
        ? [
            { src: 'images/WhatsApp Image 2026-12-26 at 10.59.04 PM.jpeg', title: 'Mobile Home' },
            { src: 'images/WhatsApp Image 2026-12-26 at 10.59.05 PM (1).jpeg', title: 'Audio / Video Call' },
            { src: 'images/WhatsApp Image 2026-12-26 at 10.59.05 PM.jpeg', title: 'Real-Time Chat' },
            { src: 'images/WhatsApp Image 2027-01-01 at 8.53.54 PM.jpeg', title: 'Mobile Screen 4' },
            { src: 'images/WhatsApp Image 2027-01-01 at 8.53.54 PM (1).jpeg', title: 'Mobile Screen 5' },
            { src: 'images/WhatsApp Image 2027-01-01 at 8.53.54 PM (2).jpeg', title: 'Mobile Screen 6' },
            { src: 'images/WhatsApp Image 2027-01-01 at 8.53.55 PM.jpeg', title: 'Mobile Screen 7' },
            { src: 'images/WhatsApp Image 2027-01-01 at 8.53.55 PM (1).jpeg', title: 'Mobile Screen 8' }
          ]
        : [
            { src: 'images/Screenshot 2026-12-26 223528.png', title: 'Dashboard Overview' },
            { src: 'images/Screenshot 2026-12-26 223548.png', title: 'Projects Directory' },
            { src: 'images/Screenshot 2026-12-26 223606.png', title: 'Live Messenger' },
            { src: 'images/Screenshot 2026-12-26 223629.png', title: 'Audio & Video Calling' },
            { src: 'images/Screenshot (1373).png', title: 'Workspace View 1' },
            { src: 'images/Screenshot (1374).png', title: 'Workspace View 2' },
            { src: 'images/Screenshot (1375).png', title: 'Workspace View 3' },
            { src: 'images/Screenshot (1376).png', title: 'Workspace View 4' },
            { src: 'images/Screenshot (1377).png', title: 'Workspace View 5' },
            { src: 'images/Screenshot (1378).png', title: 'Workspace View 6' },
            { src: 'images/Screenshot (1379).png', title: 'Workspace View 7' },
            { src: 'images/Screenshot (1380).png', title: 'Workspace View 8' },
            { src: 'images/Screenshot (1381).png', title: 'Workspace View 9' },
            { src: 'images/Screenshot (1382).png', title: 'Workspace View 10' },
            { src: 'images/Screenshot (1388).png', title: 'Workspace View 11' },
            { src: 'images/Screenshot (1389).png', title: 'Workspace View 12' }
          ];

      const galleryEl = document.getElementById('modal-gallery');
      galleryEl.classList.toggle('is-mobile-gallery', isMobile);
      galleryEl.innerHTML = '';
      shots.forEach((item, idx) => {
        const tile = document.createElement('div');
        tile.className = 'gallery-tile';
        if (isMobile) {
          tile.innerHTML = `
            <div class="device-phone">
              <img src="${item.src}" alt="${item.title}">
            </div>
          `;
        } else {
          tile.innerHTML = `
            <div class="device-browser">
              <div class="device-chrome" aria-hidden="true"><i></i><i></i><i></i><span>orvanaone.vercel.app</span></div>
              <img src="${item.src}" alt="${item.title}">
            </div>
          `;
        }
        tile.addEventListener('click', () => openLightbox(shots, idx));
        galleryEl.appendChild(tile);
      });

      const bullets = isMobile
        ? [
            'Built with React Native, Expo, and TypeScript for Android & iOS.',
            'Connected to the shared Node.js / Express REST APIs and Socket.IO.',
            'Real-time chat with typing indicators, read receipts, and FCM notifications.',
            'Configured Android builds and deployment workflows with Expo EAS.'
          ]
        : [
            '<strong>Multi-Step Company &amp; Employee Onboarding:</strong> Built a 5-step workspace registration flow, OTP email verification with countdown timer, and token-based employee invite acceptance.',
            '<strong>Multi-Tenant Architecture &amp; RBAC/ABAC:</strong> Scalable multi-tenant backend with company-level data isolation, custom roles, and fine-grained route &amp; permission protection.',
            '<strong>Project, Task &amp; Issue Tracking:</strong> Full CRUD workflows for projects, tasks, and bug/issue tracking with filtering, debounced search, audit logs, and PDF report exports (<code>html2pdf.js</code>).',
            '<strong>Real-Time Team Chat &amp; Video Meetings:</strong> Integrated <code>Socket.IO</code> with <strong>Redis Adapter</strong> for live 1:1 &amp; group messaging, plus <strong>WebRTC</strong> video conferencing with screen sharing and <code>/meet/:roomCode</code> guest access.',
            '<strong>Authentication &amp; Security:</strong> JWT access/refresh token rotation, rate limiting, Helmet security headers, and strict CORS policies.',
            '<strong>Background Jobs &amp; Cloud Storage:</strong> Integrated <strong>BullMQ + Redis</strong> queues for async OTPs &amp; invites via Brevo API, <strong>Cloudinary</strong> media uploads, and automated cron cleanup.'
          ];

      const bulletsEl = document.getElementById('modal-bullets');
      if (bulletsEl) {
        bulletsEl.innerHTML = bullets.map(b => `<li>${b}</li>`).join('');
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('open');
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-project]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.project));
    });

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('open')) lightbox.classList.remove('open');
        else if (modal.classList.contains('open')) closeModal();
      }
    });

// Experience Read More toggle
document.querySelectorAll('.exp-more-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const extra = btn.previousElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    if (extra) extra.hidden = expanded;
    btn.textContent = expanded ? 'Read more' : 'Read less';
    if (!expanded) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});

// Modal Gallery / About tab switching
document.querySelectorAll('.modal-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.mtab;
    document.querySelectorAll('.modal-tab').forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    document.getElementById('mtab-gallery').hidden = target !== 'gallery';
    document.getElementById('mtab-about').hidden = target !== 'about';
  });
});

// Full-screen Lightbox with Previous / Next navigation
let lbShots = [], lbIndex = 0;
function renderLightbox() {
  const item = lbShots[lbIndex];
  if (!item || !lightbox) return;
  let img = lightbox.querySelector('.lb-img');
  if (!img) {
    img = document.createElement('img');
    img.className = 'lb-img';
    img.style.cssText = 'max-width:90vw;max-height:76vh;border-radius:12px;object-fit:contain;margin-bottom:14px;background:#fff;';
    const box = lightbox.querySelector('.lightbox-content') || lightbox;
    box.prepend(img);
  }
  img.src = item.src;
  img.alt = item.title;
  const t = document.getElementById('lightbox-title');
  const d = document.getElementById('lightbox-desc');
  if (t) t.textContent = item.title;
  if (d) d.textContent = `${lbIndex + 1} / ${lbShots.length}`;
}

function openLightbox(shots, idx) {
  if (!lightbox) return;
  lbShots = shots;
  lbIndex = idx;
  if (!lightbox.querySelector('.lb-prev')) {
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'lb-nav lb-prev';
    prev.setAttribute('aria-label', 'Previous image');
    prev.innerHTML = '&lsaquo;';
    prev.addEventListener('click', e => { e.stopPropagation(); lbIndex = (lbIndex - 1 + lbShots.length) % lbShots.length; renderLightbox(); });

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'lb-nav lb-next';
    next.setAttribute('aria-label', 'Next image');
    next.innerHTML = '&rsaquo;';
    next.addEventListener('click', e => { e.stopPropagation(); lbIndex = (lbIndex + 1) % lbShots.length; renderLightbox(); });

    lightbox.append(prev, next);
  }
  if (!lightbox.querySelector('.lb-close')) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lb-close';
    closeBtn.setAttribute('aria-label', 'Close image');
    closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    closeBtn.addEventListener('click', e => { e.stopPropagation(); lightbox.classList.remove('open'); });
    lightbox.appendChild(closeBtn);
  }
  if (!lightbox.querySelector('.lb-hint')) {
    const hint = document.createElement('span');
    hint.className = 'lb-hint';
    hint.textContent = 'Scroll ↑ ↓ to switch';
    lightbox.appendChild(hint);
  }
  renderLightbox();
  lightbox.classList.add('open');
}

document.addEventListener('keydown', e => {
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + lbShots.length) % lbShots.length; renderLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % lbShots.length; renderLightbox(); }
});

// Mouse wheel / trackpad scroll to switch images in lightbox
let lbWheelLock = 0;
if (lightbox) {
  lightbox.addEventListener('wheel', e => {
    if (!lightbox.classList.contains('open') || !lbShots.length) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lbWheelLock < 650) return;
    lbWheelLock = now;
    const dir = e.deltaY > 0 || e.deltaX > 0 ? 1 : -1;
    lbIndex = (lbIndex + dir + lbShots.length) % lbShots.length;
    if (!lightbox.querySelector('.lb-close')) {
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lb-close';
    closeBtn.setAttribute('aria-label', 'Close image');
    closeBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    closeBtn.addEventListener('click', e => { e.stopPropagation(); lightbox.classList.remove('open'); });
    lightbox.appendChild(closeBtn);
  }
  if (!lightbox.querySelector('.lb-hint')) {
    const hint = document.createElement('span');
    hint.className = 'lb-hint';
    hint.textContent = 'Scroll ↑ ↓ to switch';
    lightbox.appendChild(hint);
  }
  renderLightbox();
  }, { passive: false });
}

// Ensure clicking Home (#hero) always scrolls smoothly to top
document.querySelectorAll('a[href="#hero"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Mobile hamburger menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sideNav = document.getElementById('side-nav');
if (mobileMenuBtn && sideNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const open = sideNav.classList.toggle('menu-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  sideNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      sideNav.classList.remove('menu-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}
