/* ═══════════════════════════════════════════════════════════════
   MONOPOLY TOURING — Interactive Scripts
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const navItems = document.querySelectorAll('.nav-item');
  const sections = ['services', 'artists', 'dates', 'process', 'apply'];

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(n => n.classList.remove('active'));
        const matched = document.querySelector(`.nav-item[href="#${entry.target.id}"]`);
        if (matched) matched.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close-btn');
  const overlay = document.getElementById('mobile-overlay');

  function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('visible');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.mobile-nav-item').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  const fadeEls = document.querySelectorAll(
    '.service-card, .partner-card, .pillar, .why-card, .contact-feature, ' +
    '.section-headline, .process-step, .date-row, .touring-artist-card'
  );

  const fadeStyle = document.createElement('style');
  fadeStyle.textContent = `
    .will-fade { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
    .will-fade.visible { opacity: 1; transform: translateY(0); }
    .will-fade.delay-1 { transition-delay: 0.1s; }
    .will-fade.delay-2 { transition-delay: 0.2s; }
    .will-fade.delay-3 { transition-delay: 0.3s; }
    .will-fade.delay-4 { transition-delay: 0.4s; }
    .will-fade.delay-5 { transition-delay: 0.5s; }
  `;
  document.head.appendChild(fadeStyle);

  fadeEls.forEach((el, i) => {
    el.classList.add('will-fade');
    el.classList.add(`delay-${(i % 5) + 1}`);
  });

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));

  const heroHeadline = document.querySelector('.hero-headline');
  if (heroHeadline) {
    heroHeadline.style.opacity = '0';
    heroHeadline.style.transition = 'opacity 0.8s ease 0.3s';
    requestAnimationFrame(() => {
      setTimeout(() => { heroHeadline.style.opacity = '1'; }, 100);
    });
  }

  function animateCounter(el, target, suffix, duration = 1800) {
    const isDecimal = target % 1 !== 0;
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isDecimal
        ? (eased * target).toFixed(1)
        : Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statEls = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.statStatic === 'true') {
          statsObserver.unobserve(el);
          return;
        }
        const text = el.textContent;
        const match = text.match(/^([\d.]+)(.*)$/);
        if (match) {
          animateCounter(el, parseFloat(match[1]), match[2]);
        }
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.8 });

  statEls.forEach(el => statsObserver.observe(el));

  document.querySelectorAll('.ticker-track, .partners-track').forEach(track => {
    track.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });
  });

  document.querySelectorAll('.touring-artist-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const wrap = card.querySelector('.partner-img-wrap');
      if (!wrap) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
      wrap.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      const wrap = card.querySelector('.partner-img-wrap');
      if (wrap) wrap.style.transform = '';
    });
  });

  const badge = document.querySelector('.hero-badge');
  if (badge) {
    const ring = document.createElement('div');
    ring.style.cssText = `
      position:absolute; inset:-4px; border-radius:100px;
      border:1px solid rgba(79,163,86,0.3);
      animation:ring-pulse 3s ease-in-out infinite;
      pointer-events:none;
    `;
    badge.style.position = 'relative';
    badge.appendChild(ring);

    const ringStyle = document.createElement('style');
    ringStyle.textContent = `
      @keyframes ring-pulse {
        0%,100% { opacity:0.3; transform:scale(1); }
        50% { opacity:0.7; transform:scale(1.05); }
      }
    `;
    document.head.appendChild(ringStyle);
  }

  /* ─── TOURING FORM ─── */
  const touringForm = document.getElementById('touring-form');
  const submitBtn = document.getElementById('touring-submit-btn');

  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/info@themixtapemonopoly.com';
  const CC_RECIPIENTS = 'Genius@geniuselliston.com,Justin@themixtapemonopoly.com';

  if (touringForm && submitBtn) {
    touringForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const required = touringForm.querySelectorAll('[required]');
      let valid = true;
      required.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#e05252';
          valid = false;
        }
      });

      if (!valid) {
        shakeForm(touringForm);
        return;
      }

      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>
        <span>Sending...</span>
      `;
      submitBtn.disabled = true;

      const spinStyle = document.createElement('style');
      spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
      document.head.appendChild(spinStyle);

      const formData = new FormData(touringForm);
      const payload = Object.fromEntries(formData.entries());

      payload._subject = 'New MONOPOLY Touring Application: ' + (payload.artist_name || 'Unknown Artist');
      payload._cc = CC_RECIPIENTS;
      payload._captcha = 'false';
      payload._template = 'table';

      fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(res => res.json().catch(() => ({})).then(data => ({ res, data })))
        .then(({ res, data }) => {
          if (!res.ok || data.success === false || data.success === 'false') {
            throw new Error(data.message || 'Form submission failed.');
          }

          submitBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span>Application Submitted!</span>
          `;
          submitBtn.style.background = '#3d8044';
          showToast(true);

          setTimeout(() => {
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            touringForm.reset();
          }, 4000);
        })
        .catch(() => {
          submitBtn.innerHTML = originalHTML;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          showToast(false);
        });
    });
  }

  function shakeForm(form) {
    form.style.animation = 'shake 0.4s ease';
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20% { transform: translateX(-8px); }
        40% { transform: translateX(8px); }
        60% { transform: translateX(-5px); }
        80% { transform: translateX(5px); }
      }
    `;
    document.head.appendChild(shakeStyle);
    setTimeout(() => { form.style.animation = ''; }, 500);
  }

  function showToast(success) {
    const msg = document.createElement('div');
    msg.style.cssText = `
      position:fixed; bottom:2rem; right:2rem; z-index:9999;
      background:${success ? '#0a1a0b' : '#1a0a0a'};
      border:1px solid ${success ? 'rgba(79,163,86,0.5)' : 'rgba(224,82,82,0.55)'};
      border-radius:12px; padding:1.2rem 1.5rem;
      display:flex; align-items:center; gap:12px;
      font-family:'Outfit',sans-serif; font-size:0.9rem; color:#fff;
      box-shadow:0 20px 60px rgba(0,0,0,0.8);
      transform:translateX(120%); transition:transform 0.4s cubic-bezier(0.4,0,0.2,1);
    `;

    if (success) {
      msg.innerHTML = `
        <span style="width:36px;height:36px;background:rgba(79,163,86,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4fa356" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </span>
        <div>
          <div style="font-weight:700;margin-bottom:2px;">Tour Application Received!</div>
          <div style="font-size:0.78rem;color:rgba(255,255,255,0.5);">Our booking team will reach out within 5 business days.</div>
        </div>
      `;
    } else {
      msg.innerHTML = `
        <span style="width:36px;height:36px;background:rgba(224,82,82,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e05252" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </span>
        <div>
          <div style="font-weight:700;margin-bottom:2px;">Submission Not Sent</div>
          <div style="font-size:0.78rem;color:rgba(255,255,255,0.65);">Please try again or email info@themixtapemonopoly.com.</div>
        </div>
      `;
    }

    document.body.appendChild(msg);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        msg.style.transform = 'translateX(0)';
      });
    });
    setTimeout(() => {
      msg.style.transform = 'translateX(120%)';
      setTimeout(() => msg.remove(), 400);
    }, 5000);
  }

  console.log('%cMONOPOLY TOURING — Site Loaded ✓', 'color:#4fa356;font-family:sans-serif;font-weight:bold;font-size:14px;');
})();
