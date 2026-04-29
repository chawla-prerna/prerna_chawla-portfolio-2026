// ============================================================
// PRERNA CHAWLA - AR/VR PORTFOLIO JAVASCRIPT
// Enhanced: Sparkle cursor, Aurora bg, Magnetic btns,
//           3D card tilt, Scroll progress bar, Shimmer
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------------------------
  // 1. SCROLL PROGRESS BAR
  // ----------------------------------------------------------
  const progressBar = document.querySelector('.scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  });

  // ----------------------------------------------------------
  // 2. AURORA CANVAS BACKGROUND
  // ----------------------------------------------------------
  const canvas = document.getElementById('aurora-canvas');
  const ctx    = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const auroraBlobs = [
    { x: 0.2, y: 0.3, r: 350, hue: 280, speed: 0.0004 },
    { x: 0.8, y: 0.6, r: 300, hue: 320, speed: 0.0003 },
    { x: 0.5, y: 0.9, r: 400, hue: 260, speed: 0.0005 },
    { x: 0.1, y: 0.8, r: 250, hue: 300, speed: 0.0006 },
  ];

  let t = 0;
  function drawAurora() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    t += 1;

    auroraBlobs.forEach(b => {
      const x   = (b.x + Math.sin(t * b.speed * 1.3) * 0.12) * canvas.width;
      const y   = (b.y + Math.cos(t * b.speed)        * 0.10) * canvas.height;
      const hue = b.hue + Math.sin(t * 0.001) * 20;

      const grad = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      grad.addColorStop(0,   `hsla(${hue}, 80%, 65%, 0.12)`);
      grad.addColorStop(0.5, `hsla(${hue + 20}, 70%, 55%, 0.06)`);
      grad.addColorStop(1,   `hsla(${hue + 40}, 60%, 45%, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(drawAurora);
  }
  drawAurora();

  // ----------------------------------------------------------
  // 3. SPARKLE TRAIL CURSOR
  // ----------------------------------------------------------
  const cursor     = document.querySelector('.cursor');
  const cursorRing = document.querySelector('.cursor-ring');

  const sparkleChars = ['✦', '✧', '⋆', '✺', '✼', '✻', '·'];
  let   lastSparkle  = 0;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left     = e.clientX + 'px';
    cursor.style.top      = e.clientY + 'px';
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';

    // Sparkle trail — throttled to every 60ms
    const now = Date.now();
    if (now - lastSparkle > 60) {
      lastSparkle = now;
      const sp = document.createElement('span');
      sp.className   = 'sparkle';
      sp.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
      sp.style.left  = e.clientX + 'px';
      sp.style.top   = e.clientY + 'px';
      sp.style.color = Math.random() > 0.5 ? '#f472b6' : '#a78bfa';
      sp.style.fontSize = (8 + Math.random() * 8) + 'px';
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 800);
    }
  });

  // Cursor scale on hover
  document.querySelectorAll('a, button, .btn, .cert-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform  = 'translate(-50%, -50%) scale(1.8)';
      cursorRing.style.width  = '55px';
      cursorRing.style.height = '55px';
      cursorRing.style.borderColor = 'rgba(244, 114, 182, 0.7)';
      cursorRing.style.background  = 'rgba(244, 114, 182, 0.04)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform  = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.width  = '40px';
      cursorRing.style.height = '40px';
      cursorRing.style.borderColor = 'rgba(196, 181, 253, 0.4)';
      cursorRing.style.background  = 'rgba(167, 139, 250, 0.04)';
    });
  });

  // ----------------------------------------------------------
  // 4. TYPEWRITER TAGLINE
  // ✏️ Edit phrases here
  // ----------------------------------------------------------
  const phrases = [
    'AR / VR Developer',
    'Unity3D Engineer',
    'XR Experience Builder',
    'Immersive World Creator',
    'Interactive Sim Developer',
  ];

  const typedEl = document.querySelector('.typed-text');
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function typeLoop() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      typedEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) { deleting = true; setTimeout(typeLoop, 2000); return; }
    } else {
      typedEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
    }
    setTimeout(typeLoop, deleting ? 45 : 85);
  }
  typeLoop();

  // ----------------------------------------------------------
  // 5. MOBILE NAV TOGGLE
  // ----------------------------------------------------------
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ----------------------------------------------------------
  // 6. SCROLL REVEAL
  // ----------------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // ----------------------------------------------------------
  // 7. ACTIVE NAV LINK
  // ----------------------------------------------------------
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - 100 && scrollY < sec.offsetTop + sec.offsetHeight - 100) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  });

  // ----------------------------------------------------------
  // 8. MAGNETIC BUTTONS
  // ----------------------------------------------------------
  document.querySelectorAll('.btn-primary, .btn-outline, .btn-rose').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx   = (e.clientX - (rect.left + rect.width  / 2)) * 0.35;
      const dy   = (e.clientY - (rect.top  + rect.height / 2)) * 0.35;
      btn.style.transform  = `translate(${dx}px, ${dy}px)`;
      btn.style.transition = 'transform 0.1s ease';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform  = '';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  });

  // ----------------------------------------------------------
  // 9. 3D CARD TILT on project cards
  // ----------------------------------------------------------
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const rotX = (((e.clientY - rect.top)  / rect.height) - 0.5) * -16;
      const rotY = (((e.clientX - rect.left) / rect.width)  - 0.5) *  16;
      card.style.transform  = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.03,1.03,1.03)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  });

  // ----------------------------------------------------------
  // 10. CERT CARD SPARKLE BURST on hover
  // ----------------------------------------------------------
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const rect = card.getBoundingClientRect();
      for (let i = 0; i < 5; i++) {
        const sp       = document.createElement('span');
        sp.className   = 'sparkle';
        sp.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        sp.style.left  = (rect.left + Math.random() * rect.width)  + 'px';
        sp.style.top   = (rect.top  + Math.random() * rect.height) + 'px';
        sp.style.color = Math.random() > 0.5 ? '#f472b6' : '#fbbf24';
        sp.style.fontSize = (10 + Math.random() * 8) + 'px';
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 800);
      }
    });
  });

  // ----------------------------------------------------------
  // 11. FOOTER YEAR
  // ----------------------------------------------------------
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

}); // ← DOMContentLoaded ends

// ============================================================
// LIGHTBOX — Global (bahar rakha hai intentionally)
// ============================================================
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
