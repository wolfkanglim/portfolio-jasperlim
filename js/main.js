/* ============================================================
   main.js — UI, i18n, rendering and interactions
   (data.js must be loaded before this file)
   ============================================================ */

(function () {
  'use strict';

  const LANG_KEY = 'model-portfolio-lang';
  let lang = localStorage.getItem(LANG_KEY) || 'en';
  if (!I18N[lang]) lang = 'en';

  let currentFilter = 'all';
  let lightboxIndex = 0;
  let toastTimer = null;
  let revealObserver = null;
  let performances = [];
  const PERF_KEY = 'model-portfolio-performances';
  const PERF_MAX = 5;

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const t = (value) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return value[lang] || value.en || '';
    }
    return value == null ? '' : value;
  };
  const tr = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || '';
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     Local photos: images/ + the file names in LOCAL_PHOTOS.
     If a file is missing, the demo photo is used automatically.
  --------------------------------------------------------- */
  const localPath = (name) => (name ? 'images/' + name : '');

  function setPhoto(img, name, fallbackUrl) {
    const path = localPath(name);
    if (!path) { img.removeAttribute('data-fallback'); img.src = fallbackUrl; return; }
    img.dataset.fallback = fallbackUrl;
    img.src = path;
  }

  /* ---------------------------------------------------------
     Toast
  --------------------------------------------------------- */
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('block');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('block');
    }, 3200);
  }

  /* ---------------------------------------------------------
     Performances persistence + helpers
  --------------------------------------------------------- */
  const uid = () => 'perf-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

  function loadPerformances() {
    try {
      const raw = localStorage.getItem(PERF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, PERF_MAX);
      }
    } catch (_) { /* ignore */ }
    return DATA.performances.slice(0, PERF_MAX).map((item) => ({ ...item }));
  }

  function savePerformances() {
    try {
      localStorage.setItem(PERF_KEY, JSON.stringify(performances));
    } catch (err) {
      console.warn('[performances] Could not save to localStorage', err);
      showToast('Storage full — video may not persist after refresh.');
    }
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------------------------------------------------
     Global text translation
  --------------------------------------------------------- */
  function applyI18n() {
    $$('[data-i18n]').forEach((el) => { el.textContent = tr(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = tr(el.dataset.i18nHtml); });
    document.documentElement.lang = lang;
    $$('.lang-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.lang === lang));
  }

  /* ---------------------------------------------------------
     Hero / About
  --------------------------------------------------------- */
  function renderHero() {
    const heroLocal = localPath(LOCAL_PHOTOS.hero);
    // Two layers: if your photo is missing, the demo photo shows through.
    $('#hero-bg').style.backgroundImage = heroLocal
      ? `url("${heroLocal}"), url("${DATA.images.hero}")`
      : `url("${DATA.images.hero}")`;
    $('#hero-name').textContent = t(DATA.name);
    $('#hero-role').textContent = t(DATA.role);
    $('#hero-tagline').textContent = tr('hero.tagline');
  }

  function renderAbout() {
    const img = $('#about-image');
    setPhoto(img, LOCAL_PHOTOS.about, DATA.images.about);
    img.alt = `${t(DATA.name)} — ${tr('about.heading')}`;
    $('#about-bio').textContent = t(DATA.bio);
    $('#about-location').textContent = t(DATA.location);
    $('#agency-name').textContent = DATA.agency;

    $('#stats-grid').innerHTML = DATA.stats.map((s) => `
      <div class="border-l border-gold/30 pl-4">
        <p class="font-display text-3xl sm:text-4xl text-white leading-none">${s.value}</p>
        <p class="mt-2 text-[.6rem] tracking-[.2em] uppercase text-stone-500">${t(s.label)}</p>
      </div>`).join('');

    $('#about-chips').innerHTML = t(DATA.specialties).map((chip) => `
      <span class="px-4 py-2 rounded-full border border-white/10 text-[.68rem] tracking-[.14em] uppercase text-stone-300">${chip}</span>
    `).join('');

    $('#comp-card-link').href = DATA.compCardUrl || '#';
  }

  /* ---------------------------------------------------------
     Work grid + filters
  --------------------------------------------------------- */
  function renderFilters() {
    const keys = ['all', 'editorial', 'fashion', 'commercial', 'runway', 'beauty'];
    $('#work-filters').innerHTML = keys.map((key) => `
      <button type="button" class="filter-btn${key === currentFilter ? ' active' : ''}" data-filter="${key}">${tr('work.' + key)}</button>
    `).join('');
  }

  function renderWork() {
    const items = DATA.work.filter((item) => currentFilter === 'all' || item.category === currentFilter);
    $('#work-grid').innerHTML = items.map((item) => {
      const index = DATA.work.indexOf(item);
      const local = localPath(LOCAL_PHOTOS.work[index]);
      const fallbackAttr = local ? `data-fallback="${item.image}"` : '';
      return `
        <article class="work-card group reveal" data-index="${index}" tabindex="0" role="button" aria-label="${t(item.title)}">
          <img src="${local || item.image}" ${fallbackAttr} alt="${t(item.title)} — ${item.client}" class="work-img w-full object-cover" loading="lazy" />
          <div class="work-card-overlay absolute inset-0"></div>
          <div class="work-caption absolute inset-x-0 bottom-0 p-6 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
            <p class="eyebrow text-[.58rem] mb-2">${tr('work.' + item.category)}</p>
            <h3 class="font-display text-3xl text-white leading-tight">${t(item.title)}</h3>
            <p class="mt-2 text-xs text-stone-300">${item.client} · ${item.year}</p>
          </div>
          <span class="work-arrow absolute top-5 right-5 w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <i class="ph ph-arrow-up-right"></i>
          </span>
        </article>`;
    }).join('');

    observeReveals($('#work-grid'));
    initTilt();
  }

  /* ---------------------------------------------------------
     Performances
  --------------------------------------------------------- */
  function renderPerformances() {
    const grid = $('#performances-grid');
    const empty = $('#performances-empty');
    const uploadBtn = $('#performance-upload-btn');
    if (!grid) return;

    if (uploadBtn) {
      const full = performances.length >= PERF_MAX;
      uploadBtn.disabled = full;
      uploadBtn.classList.toggle('opacity-50', full);
      uploadBtn.classList.toggle('cursor-not-allowed', full);
    }

    if (!performances.length) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = performances.map((item) => {
      const title = t(item.title);
      const desc = t(item.description);
      const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : '';
      const videoSrc = item.video ? escapeHtml(item.video) : '';
      return `
        <article class="performance-card glass rounded-sm overflow-hidden reveal group">
          <div class="performance-media relative bg-black/40">
            ${videoSrc
              ? `<video class="performance-video w-full h-full object-cover" src="${videoSrc}"${posterAttr} muted loop playsinline preload="metadata"></video>
                 <button type="button" class="performance-play absolute inset-0 flex items-center justify-center text-white/90 hover:text-gold transition-colors" data-perf-play="${item.id}" aria-label="${escapeHtml(tr('performances.play'))}">
                   <span class="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/50 bg-black/25 backdrop-blur-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                     <i class="ph ph-play-fill text-xl sm:text-2xl ml-0.5"></i>
                   </span>
                 </button>`
              : `<div class="w-full h-full flex items-center justify-center text-stone-500"><i class="ph ph-film-strip text-4xl"></i></div>`}
          </div>
          <div class="p-3 sm:p-4">
            <h3 class="text-white text-xs sm:text-sm font-medium leading-snug line-clamp-2">${escapeHtml(title)}</h3>
            ${desc ? `<p class="hidden sm:block mt-1.5 sm:mt-2 text-[11px] sm:text-xs text-stone-400 leading-relaxed line-clamp-2">${escapeHtml(desc)}</p>` : ''}
          </div>
        </article>`;
    }).join('');

    observeReveals(grid);
  }

  /* ---------------------------------------------------------
     Clients / testimonials
  --------------------------------------------------------- */
  function renderClients() {
    const one = DATA.clients.map((name) => `<span class="marquee-item">${name}</span>`).join('');
    $('#clients-track').innerHTML = one + one; // duplicate for seamless loop
  }

  function renderTestimonials() {
    $('#testimonials-grid').innerHTML = DATA.testimonials.map((item) => `
      <figure class="glass rounded-sm p-8 reveal h-full flex flex-col">
        <i class="ph ph-quotes text-4xl text-gold/50 leading-none"></i>
        <blockquote class="mt-6 text-sm text-stone-300 leading-lo italic">“${t(item.quote)}”</blockquote>
        <figcaption class="mt-auto pt-7 border-t border-white/10">
          <p class="text-white text-sm tracking-wide">${item.name}</p>
          <p class="eyebrow mt-1">${t(item.role)}</p>
        </figcaption>
      </figure>`).join('');
    observeReveals($('#testimonials-grid'));
  }

  /* ---------------------------------------------------------
     Contact + floating quick menu
  --------------------------------------------------------- */
  function renderContact() {
    $('#contact-email').textContent = DATA.contact.email;
    $('#contact-phone').textContent = DATA.contact.phone;
    $('#email-link').href = DATA.contact.emailHref;
    $('#phone-link').href = DATA.contact.phoneHref;
    setPhoto($('#showreel-poster'), LOCAL_PHOTOS.showreel, DATA.images.showreel);

    $$('[data-copy="email"]').forEach((b) => (b.dataset.copyValue = DATA.contact.email));
    $$('[data-copy="phone"]').forEach((b) => (b.dataset.copyValue = DATA.contact.phone));

    $('#social-links').innerHTML = DATA.socials.map((s) => `
      <a class="social-icon" href="${s.url}" target="_blank" rel="noopener noreferrer" title="${s.label}" aria-label="${s.label}">
        <i class="ph ${s.icon}"></i>
      </a>`).join('') + DATA.socials.filter((s) => s.copy).map((s) => `
      <button type="button" class="copy-btn" data-copy-value="${s.copy}" title="Copy ${s.label}" aria-label="Copy ${s.label}">
        <i class="ph ph-copy"></i>
      </button>`).join('');

    $('#floating-menu').innerHTML = [
      { label: tr('float.email'), icon: 'ph-envelope-simple', href: DATA.contact.emailHref },
      ...DATA.socials.filter((s) => ['whatsapp', 'kakao', 'instagram'].includes(s.key)).map((s) => ({
        label: s.key === 'kakao' ? tr('float.kakao') : s.key === 'whatsapp' ? tr('float.whatsapp') : tr('float.instagram'),
        icon: s.icon, href: s.url
      })),
      { label: tr('float.full'), icon: 'ph-arrow-up-right', href: '#contact', anchor: true }
    ].map((item) => `
      <a class="floating-item" href="${item.href}" ${item.anchor ? '' : 'target="_blank" rel="noopener noreferrer"'}>
        <i class="ph ${item.icon}"></i><span>${item.label}</span>
      </a>`).join('');
  }

  /* ---------------------------------------------------------
     Lightbox
  --------------------------------------------------------- */
  function openLightbox(index) {
    lightboxIndex = index;
    const item = DATA.work[index];
    if (!item) return;

    setPhoto($('#lightbox-image'), LOCAL_PHOTOS.work[index], item.image);
    $('#lightbox-image').alt = t(item.title);
    $('#lightbox-category').textContent = tr('work.' + item.category);
    $('#lightbox-title').textContent = t(item.title);
    $('#lightbox-desc').textContent = t(item.description);
    $('#lightbox-meta').innerHTML = `
      <div class="meta-row"><span class="meta-key">${tr('lightbox.client')}</span><span class="meta-val">${item.client}</span></div>
      <div class="meta-row"><span class="meta-key">${tr('lightbox.photographer')}</span><span class="meta-val">${item.photographer}</span></div>
      <div class="meta-row"><span class="meta-key">${tr('lightbox.year')}</span><span class="meta-val">${item.year}</span></div>`;

    const box = $('#lightbox');
    box.classList.remove('hidden');
    box.classList.add('flex');
    document.body.style.overflow = 'hidden';
    $('#lightbox-close').focus();
  }

  function closeLightbox() {
    const box = $('#lightbox');
    box.classList.add('hidden');
    box.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    const n = DATA.work.length;
    openLightbox((lightboxIndex + delta + n) % n);
  }

  /* ---------------------------------------------------------
     Reveal on scroll
  --------------------------------------------------------- */
  function observeReveals(root = document) {
    const targets = $$('.reveal:not(.is-visible)', root);
    if (!revealObserver || reduceMotion()) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    targets.forEach((el) => revealObserver.observe(el));
  }

  function initReveals() {
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observeReveals();
  }

  /* ---------------------------------------------------------
     CSS 3D tilt on work cards (third 3D accent layer)
  --------------------------------------------------------- */
  function initTilt() {
    if (reduceMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    $$('.work-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------
     Navigation, language toggle, scroll progress
  --------------------------------------------------------- */
  function initNavigation() {
    const header = $('#site-header');
    const menuToggle = $('#menu-toggle');
    const mobileMenu = $('#mobile-menu');

    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      menuToggle.innerHTML = mobileMenu.classList.contains('hidden')
        ? '<i class="ph ph-list text-xl"></i>'
        : '<i class="ph ph-x text-xl"></i>';
    });

    $$('#mobile-menu a').forEach((a) => a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuToggle.innerHTML = '<i class="ph ph-list text-xl"></i>';
    }));

    $$('.lang-btn').forEach((btn) => btn.addEventListener('click', () => setLang(btn.dataset.lang)));

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle('nav-scrolled', y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      $('#scroll-progress').style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------------------------------------------------
     Longboard badge — follows the mouse scroll vertically
  --------------------------------------------------------- */
  function initScrollLongboard() {
    const board = $('#scroll-longboard');
    if (!board) return;

    let baseTop = 0;
    let ticking = false;

    function measure() {
      baseTop = parseFloat(getComputedStyle(board).top) || 0;
    }

    function update() {
      ticking = false;
      // Scroll down -> moves down, scroll up -> moves back up.
      // Stay inside the viewport even on very long scrolls.
      const height = board.offsetHeight || 250;
      const maxOffset = Math.max(0, window.innerHeight - baseTop - height - 16);
      const offset = Math.min(window.scrollY * 0.12, maxOffset);
      board.style.transform = `translate3d(0, ${offset}px, 0)`;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', () => { measure(); requestUpdate(); });
    measure();
    requestUpdate();
  }

  function setLang(next) {
    if (!I18N[next] || next === lang) return;
    lang = next;
    localStorage.setItem(LANG_KEY, lang);
    renderAll();
  }

  /* ---------------------------------------------------------
     Global delegated events
  --------------------------------------------------------- */
  function initEvents() {
    $('#work-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderWork();
    });

    $('#work-grid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-index]');
      if (card) openLightbox(Number(card.dataset.index));
    });
    $('#work-grid').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-index]');
      if (card) { e.preventDefault(); openLightbox(Number(card.dataset.index)); }
    });

    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    $('#lightbox-next').addEventListener('click', () => stepLightbox(1));
    $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      const perfModalOpen = !$('#performance-modal').classList.contains('hidden');
      if (perfModalOpen) {
        if (e.key === 'Escape') closePerformanceModal();
        return;
      }
      if ($('#lightbox').classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    $('#showreel-card').addEventListener('click', () => {
      if (DATA.showreelUrl) {
        window.open(DATA.showreelUrl, '_blank', 'noopener');
      } else {
        showToast(tr('toast.showreel'));
      }
    });

    $('#floating-toggle').addEventListener('click', () => {
      const menu = $('#floating-menu');
      menu.classList.toggle('hidden');
      menu.classList.toggle('flex');
    });
    $('#floating-menu').addEventListener('click', (a) => {
      if (a.target.closest('a')?.getAttribute('href')?.startsWith('#')) {
        $('#floating-menu').classList.add('hidden');
        $('#floating-menu').classList.remove('flex');
      }
    });

    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy-value]');
      if (!btn) return;
      const value = btn.dataset.copyValue;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${tr('toast.copied')}: ${value}`);
      } catch (err) {
        showToast(tr('toast.copyFail'));
      }
    });

    $('#contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const name = data.get('name').toString().trim();
      const email = data.get('email').toString().trim();
      const project = data.get('project').toString();
      const message = data.get('message').toString().trim();
      const subject = `[Portfolio Enquiry] ${project} — ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\nProject: ${project}\n\n${message}`;
      window.location.href = `${DATA.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    initPerformanceEvents();
  }

  /* ---------------------------------------------------------
     Performances: upload / edit / delete
  --------------------------------------------------------- */
  function openPerformanceModal() {
    if (performances.length >= PERF_MAX) {
      showToast(tr('performances.limitReached'));
      return;
    }
    $('#performance-modal-title').textContent = tr('performances.addTitle');
    $('#performance-id').value = '';
    $('#performance-title').value = '';
    $('#performance-description').value = '';
    $('#performance-video').value = '';
    $('#performance-poster').value = '';
    $('#performance-video').required = true;
    $('#performance-video-hint').textContent = '';
    const modal = $('#performance-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closePerformanceModal() {
    const modal = $('#performance-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if ($('#lightbox').classList.contains('hidden')) document.body.style.overflow = '';
  }

  async function handlePerformanceSubmit(e) {
    e.preventDefault();
    if (performances.length >= PERF_MAX) {
      showToast(tr('performances.limitReached'));
      return;
    }

    const title = $('#performance-title').value.trim();
    const description = $('#performance-description').value.trim();
    const videoFile = $('#performance-video').files[0];
    const posterFile = $('#performance-poster').files[0];

    if (!videoFile) {
      showToast(tr('performances.selectVideo'));
      return;
    }

    const saveBtn = $('#performance-save-btn');
    saveBtn.disabled = true;
    saveBtn.style.opacity = '.7';

    try {
      const video = await readFileAsDataURL(videoFile);
      const poster = posterFile ? await readFileAsDataURL(posterFile) : '';
      const payload = { id: uid(), title, description, video, poster };
      performances.push(payload);
      savePerformances();
      renderPerformances();
      closePerformanceModal();
      showToast(tr('performances.uploaded'));
    } catch (err) {
      console.error('[performances] save failed', err);
      showToast(tr('performances.saveError'));
    } finally {
      saveBtn.disabled = false;
      saveBtn.style.opacity = '';
    }
  }

  function initPerformanceEvents() {
    $('#performance-upload-btn').addEventListener('click', openPerformanceModal);
    $('#performance-modal-close').addEventListener('click', closePerformanceModal);
    $('#performance-cancel-btn').addEventListener('click', closePerformanceModal);
    $('#performance-modal').addEventListener('click', (e) => {
      if (e.target.id === 'performance-modal') closePerformanceModal();
    });
    $('#performance-form').addEventListener('submit', handlePerformanceSubmit);

    $('#performances-grid').addEventListener('click', (e) => {
      const playBtn = e.target.closest('[data-perf-play]');
      if (!playBtn) return;
      const card = playBtn.closest('.performance-card');
      const video = card ? card.querySelector('video') : null;
      if (!video) return;
      if (video.paused) {
        $$('#performances-grid video').forEach((v) => {
          if (v !== video) {
            v.pause();
            v.controls = false;
            v.closest('.performance-card')?.classList.remove('is-playing');
          }
        });
        video.controls = true;
        video.play().catch(() => {});
        card.classList.add('is-playing');
      } else {
        video.pause();
        video.controls = false;
        card.classList.remove('is-playing');
      }
    });

    $('#performances-grid').addEventListener('ended', (e) => {
      if (e.target.tagName === 'VIDEO') {
        e.target.controls = false;
        e.target.closest('.performance-card')?.classList.remove('is-playing');
      }
    }, true);
    $('#performances-grid').addEventListener('pause', (e) => {
      if (e.target.tagName === 'VIDEO') {
        e.target.controls = false;
        e.target.closest('.performance-card')?.classList.remove('is-playing');
      }
    }, true);
    $('#performances-grid').addEventListener('play', (e) => {
      if (e.target.tagName === 'VIDEO') e.target.closest('.performance-card')?.classList.add('is-playing');
    }, true);
  }

  /* ---------------------------------------------------------
     Boot
  --------------------------------------------------------- */
  function renderAll() {
    applyI18n();
    renderHero();
    renderAbout();
    renderFilters();
    renderWork();
    renderPerformances();
    renderClients();
    renderTestimonials();
    renderContact();
  }

  function syncPerformanceModal() {
    const modal = $('#performance-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    const existing = editingPerformanceId ? performances.find((p) => p.id === editingPerformanceId) : null;
    $('#performance-modal-title').textContent = tr(existing ? 'performances.editTitle' : 'performances.addTitle');
    $('#performance-video-hint').textContent = existing && existing.video ? tr('performances.keepVideo') : '';
  }

  function init() {
    performances = loadPerformances();
    renderAll();
    initReveals();
    initNavigation();
    initScrollLongboard();
    initEvents();

    // A missing file in images/ falls back to the demo photo (no broken icon).
    document.addEventListener('error', (e) => {
      const el = e.target;
      if (el && el.tagName === 'IMG' && el.dataset.fallback && el.src !== el.dataset.fallback) {
        const missing = el.getAttribute('src');
        el.src = el.dataset.fallback;
        delete el.dataset.fallback;
        console.info(`[photos] Missing "${missing}" — showing the demo photo instead. See images/README.txt`);
      }
    }, true);

    // Reveal sections that are already in viewport on first load
    window.addEventListener('load', () => observeReveals());

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('#home .eyebrow, #home h1, #home #hero-role, #home #hero-tagline', {
        y: 26, opacity: 0, duration: 1, stagger: 0.13, ease: 'power3.out', delay: 0.15
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
