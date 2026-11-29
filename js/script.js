// script.js — Choreography, Curated Search Board, Slot Reuse, Focus-Trapped Lightbox & Showcase

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 0. Masthead Reel Video: Poster-only on Reduced Motion
  // =========================================================================
  const mastheadReelVideo = document.getElementById('masthead-reel-video');
  if (mastheadReelVideo && prefersReducedMotion) {
    mastheadReelVideo.removeAttribute('autoplay');
    mastheadReelVideo.pause();
  }

  // =========================================================================
  // 1. Navigation, Mobile Menu & Work Disclosure
  // =========================================================================
  const hamburger = document.getElementById('nav-hamburger');
  const navSlots = document.getElementById('nav-slots');
  const workBtn = document.getElementById('work-disclosure-btn');
  const workMenu = document.getElementById('work-disclosure-menu');

  if (hamburger && navSlots) {
    hamburger.addEventListener('click', () => {
      const open = navSlots.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });

    navSlots.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navSlots.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function closeWorkMenu(returnFocus = false) {
    if (!workBtn || !workMenu) return;
    workMenu.classList.remove('open');
    workBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) workBtn.focus();
  }

  if (workBtn && workMenu) {
    workBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = workMenu.classList.toggle('open');
      workBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!workMenu.contains(e.target) && e.target !== workBtn) {
        closeWorkMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && workMenu.classList.contains('open')) {
        closeWorkMenu(true);
      }
    });
  }

  // Active nav indicator on scroll (index.html)
  const navSectionLinks = document.querySelectorAll('.nav-link[data-nav]');
  if (navSectionLinks.length > 0) {
    const sections = ['top', 'chapter-animation', 'chapter-interactive', 'editorial-intro']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const updateNavActive = () => {
      const scrollY = window.scrollY + 140;
      let activeId = 'top';
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop) {
          activeId = sec.id;
        }
      });
      navSectionLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-nav') === activeId);
      });
    };

    window.addEventListener('scroll', updateNavActive, { passive: true });
    updateNavActive();
  }

  // Topbar Reel button triggers masthead reel with consistent focus return
  const navReelBtn = document.getElementById('nav-reel-btn');
  const mastheadReelBtn = document.getElementById('masthead-reel-btn');
  if (navReelBtn && mastheadReelBtn) {
    navReelBtn.addEventListener('click', () => {
      const vidSrc = mastheadReelBtn.getAttribute('data-lightbox-video');
      const title = mastheadReelBtn.getAttribute('data-lightbox-title') || 'Animation Clip 01 (Reel)';
      openLightboxVideo(vidSrc, title, navReelBtn);
    });
  }

  // =========================================================================
  // 2. Masthead Role Cycle (Hold 2.2s, transition 350ms)
  // =========================================================================
  const roleWords = document.querySelectorAll('.role-word');
  if (roleWords.length > 1 && !prefersReducedMotion) {
    let roleIdx = 0;
    setInterval(() => {
      const current = roleWords[roleIdx];
      const nextIdx = (roleIdx + 1) % roleWords.length;
      const next = roleWords[nextIdx];

      current.classList.remove('is-active');
      current.classList.add('is-leaving');

      next.classList.remove('is-leaving');
      next.classList.add('is-entering');
      void next.offsetWidth;
      next.classList.remove('is-entering');
      next.classList.add('is-active');

      setTimeout(() => {
        current.classList.remove('is-leaving');
        current.classList.add('is-entering');
      }, 360);

      roleIdx = nextIdx;
    }, 2200);
  }

  // =========================================================================
  // 3. Curated Search Board (10 Reused Slot Buttons x 4 Curated Sets)
  // =========================================================================
  const BOARD_SLOTS = [
    { x: 115, y: 171, w: 186, h: 115, mobileHide: false },
    { x: 675, y: 680, w: 243, h: 146, mobileHide: false },
    { x: 1260, y: 241, w: 266, h: 266, mobileHide: false },
    { x: 498, y: 191, w: 89, h: 55, mobileHide: true },
    { x: 1219, y: 681, w: 82, h: 103, mobileHide: true },
    { x: 1015, y: 173, w: 91, h: 54, mobileHide: true },
    { x: 224, y: 571, w: 266, h: 164, mobileHide: false },
    { x: 1029, y: 521, w: 164, h: 164, mobileHide: true },
    { x: 344, y: 40, w: 129, h: 129, mobileHide: false },
    { x: 756, y: 80, w: 252, h: 252, mobileHide: false }
  ];

  const BOARD_GROUPS = [
    {
      query: 'CHARACTER ANIMATION',
      stills: [
        { src: 'gallery/Characters/miles-1.webp', title: 'Miles Morales — 01' },
        { src: 'gallery/Characters/batman-1.webp', title: 'Batman — 01' },
        { src: 'gallery/Characters/Omniman-1.webp', title: 'Omni-Man — 01' },
        { src: 'gallery/Characters/Wolverine-2.webp', title: 'Wolverine — 02' },
        { src: 'gallery/Characters/Bheema-1.webp', title: 'Bheema — 01' },
        { src: 'gallery/Characters/warrior-1.jpg', title: 'Warrior — 01' },
        { src: 'gallery/Characters/ben-1.webp', title: 'Ben 10 — 01' },
        { src: 'gallery/Characters/groot-1.webp', title: 'Groot — 01' },
        { src: 'gallery/Characters/lightyear-1.webp', title: 'Lightyear — 01' },
        { src: 'gallery/Characters/Dobby-1.webp', title: 'Dobby — 01' }
      ]
    },
    {
      query: 'ARCHITECTURE STUDIES',
      stills: [
        { src: 'gallery/Characters/building-1.webp', title: 'Building — 01' },
        { src: 'gallery/Characters/floorplan-1.webp', title: 'Floorplan — 01' },
        { src: 'gallery/Characters/lowpolybuilding-1.webp', title: 'Low-Poly Building — 01' },
        { src: 'gallery/Characters/floorplan-2.webp', title: 'Floorplan — 02' },
        { src: 'gallery/Characters/building-2.webp', title: 'Building — 02' },
        { src: 'gallery/Characters/floorplan-3.webp', title: 'Floorplan — 03' },
        { src: 'gallery/Characters/lowpolybuilding-2.webp', title: 'Low-Poly Building — 02' },
        { src: 'gallery/Characters/floorplan-4.webp', title: 'Floorplan — 04' },
        { src: 'gallery/Characters/nest-1.webp', title: 'Nest — 01' },
        { src: 'gallery/Characters/nest-2.webp', title: 'Nest — 02' }
      ]
    },
    {
      query: 'GAME ASSETS',
      stills: [
        { src: 'gallery/Characters/lowpolycar-1.jpg', title: 'Low-Poly Car — 01' },
        { src: 'gallery/Characters/bike-1.jpg', title: 'Bike — 01' },
        { src: 'gallery/Characters/car-1.webp', title: 'Car — 01' },
        { src: 'gallery/Characters/creature-1.webp', title: 'Creature — 01' },
        { src: 'gallery/Characters/lowpolycar-2.jpg', title: 'Low-Poly Car — 02' },
        { src: 'gallery/Characters/bike-2.jpg', title: 'Bike — 02' },
        { src: 'gallery/Characters/car-2.webp', title: 'Car — 02' },
        { src: 'gallery/Characters/creature-2.webp', title: 'Creature — 02' },
        { src: 'gallery/Characters/lowpolycar-3.jpg', title: 'Low-Poly Car — 03' },
        { src: 'gallery/Characters/lowpolycar-4.jpg', title: 'Low-Poly Car — 04' }
      ]
    },
    {
      query: 'BLENDER PROCESS',
      stills: [
        { src: 'gallery/Characters/rabbitbot-1.webp', title: 'Rabbit Bot — 01' },
        { src: 'gallery/Characters/bee-1.webp', title: 'Bee — 01' },
        { src: 'gallery/Characters/tea-1.webp', title: 'Tea — 01' },
        { src: 'gallery/Characters/goor-1.webp', title: 'Goor — 01' },
        { src: 'gallery/Characters/rabbitbot-2.webp', title: 'Rabbit Bot — 02' },
        { src: 'gallery/Characters/bee-2.webp', title: 'Bee — 02' },
        { src: 'gallery/Characters/tea-2.webp', title: 'Tea — 02' },
        { src: 'gallery/Characters/goor-2.webp', title: 'Goor — 02' },
        { src: 'gallery/Characters/rabbitbot-3.webp', title: 'Rabbit Bot — 03' },
        { src: 'gallery/Characters/bee-3.webp', title: 'Bee — 03' }
      ]
    }
  ];

  const searchBoard = document.getElementById('search-board');
  const stillsLayer = document.getElementById('board-stills-layer');
  const boardInput = document.getElementById('board-search-input');
  const boardClear = document.getElementById('board-search-clear');
  const boardForm = document.getElementById('board-search-form');

  let currentGroupIdx = 0;
  let boardInView = true;
  let boardSlotButtons = [];

  function initBoardSlots() {
    if (!stillsLayer) return;
    stillsLayer.innerHTML = '';
    boardSlotButtons = BOARD_SLOTS.map((slot) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'board-still';
      if (slot.mobileHide) btn.setAttribute('data-mobile-hide', 'true');
      btn.style.left = `${(slot.x / 1348) * 100}%`;
      btn.style.top = `${(slot.y / 700) * 100}%`;
      btn.style.width = `${(slot.w / 1348) * 100}%`;
      btn.style.aspectRatio = `${slot.w} / ${slot.h}`;

      const img = document.createElement('img');
      img.decoding = 'async';
      btn.appendChild(img);

      btn.addEventListener('click', () => {
        const src = btn.dataset.stillSrc;
        const title = btn.dataset.stillTitle;
        if (src) openLightboxImage(src, title, btn);
      });

      stillsLayer.appendChild(btn);
      return btn;
    });
  }

  function decodeGroupImages(group) {
    return Promise.allSettled(
      group.stills.map((s) => {
        const pre = new Image();
        pre.src = s.src;
        return pre.decode ? pre.decode().catch(() => {}) : Promise.resolve();
      })
    );
  }

  async function renderBoardGroup(groupIdx, immediate = false) {
    if (!stillsLayer || boardSlotButtons.length === 0) return;
    const group = BOARD_GROUPS[groupIdx];

    if (!immediate && !prefersReducedMotion) {
      boardSlotButtons.forEach((btn) => {
        btn.classList.remove('is-shown');
        btn.classList.add('is-exiting');
      });
      await Promise.all([
        new Promise((r) => setTimeout(r, 220)),
        decodeGroupImages(group)
      ]);
    } else {
      await decodeGroupImages(group);
    }

    group.stills.forEach((still, idx) => {
      const btn = boardSlotButtons[idx];
      const img = btn.querySelector('img');
      btn.dataset.stillSrc = still.src;
      btn.dataset.stillTitle = still.title;
      btn.setAttribute('aria-label', `Open ${still.title}`);
      img.src = still.src;
      img.alt = still.title;

      btn.classList.remove('is-exiting');
      if (immediate || prefersReducedMotion) {
        btn.classList.add('is-shown');
      } else {
        setTimeout(() => btn.classList.add('is-shown'), idx * 25);
      }
    });

    if (boardInput && document.activeElement !== boardInput && !boardInput.value) {
      boardInput.setAttribute('placeholder', group.query);
    }
  }

  if (stillsLayer && searchBoard) {
    initBoardSlots();

    if ('IntersectionObserver' in window) {
      const boardObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          boardInView = entry.isIntersecting;
        });
      });
      boardObs.observe(searchBoard);
    }

    if (prefersReducedMotion) {
      renderBoardGroup(0, true);
    } else {
      setTimeout(() => renderBoardGroup(0, false), 200);
      setInterval(() => {
        const stillFocused = stillsLayer.contains(document.activeElement);
        const searchActive =
          boardInput && (document.activeElement === boardInput || boardInput.value.trim() !== '');
        if (!boardInView || document.visibilityState === 'hidden' || stillFocused || searchActive) {
          return;
        }
        currentGroupIdx = (currentGroupIdx + 1) % BOARD_GROUPS.length;
        renderBoardGroup(currentGroupIdx, false);
      }, 3200);
    }
  }

  // =========================================================================
  // 4. Shared Query, Floating Search (inert), & Archive Deep Link
  // =========================================================================
  const allProjectCards = document.querySelectorAll('#works-grid .work-card, #interactive-projects-grid .work-card');
  const workEmpty = document.getElementById('work-empty-state');
  const workEmptyMsg = document.getElementById('work-empty-msg');
  const workArchiveLink = document.getElementById('work-archive-link');
  const workResetBtn = document.getElementById('work-reset-btn');

  function buildGalleryUrl(query) {
    const q = query.trim();
    if (!q) return 'gallery.html';
    return `gallery.html?${new URLSearchParams({ q }).toString()}`;
  }

  function updateClearVisibility(val) {
    if (boardClear) boardClear.hidden = val.trim().length === 0;
  }

  function filterPortfolioWorks(query) {
    const raw = query.trim();
    const q = raw.toLowerCase();
    let matches = 0;
    allProjectCards.forEach((card) => {
      const text = (card.textContent + ' ' + (card.dataset.search || '')).toLowerCase();
      const ok = !q || text.includes(q);
      card.style.display = ok ? '' : 'none';
      if (ok) matches++;
    });

    if (workEmpty) {
      workEmpty.hidden = matches > 0;
      if (matches === 0 && raw) {
        if (workEmptyMsg) {
          workEmptyMsg.textContent = `No featured project matches "${raw}". Search the 94-item archive instead.`;
        }
        if (workArchiveLink) {
          workArchiveLink.href = buildGalleryUrl(raw);
          workArchiveLink.textContent = `Search archive for "${raw}" →`;
        }
      } else if (workArchiveLink) {
        workArchiveLink.href = 'gallery.html';
        workArchiveLink.textContent = 'Search archive →';
      }
    }
    return matches;
  }

  if (boardInput) {
    boardInput.addEventListener('input', () => {
      updateClearVisibility(boardInput.value);
      filterPortfolioWorks(boardInput.value);
    });
  }

  if (boardClear) {
    boardClear.addEventListener('click', () => {
      if (boardInput) boardInput.value = '';
      updateClearVisibility('');
      filterPortfolioWorks('');
      if (boardInput) boardInput.focus();
    });
  }

  if (workResetBtn) {
    workResetBtn.addEventListener('click', () => {
      if (boardInput) boardInput.value = '';
      updateClearVisibility('');
      filterPortfolioWorks('');
      if (boardInput) boardInput.focus();
    });
  }

  if (boardForm) {
    boardForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (boardInput ? boardInput.value : '').trim();
      const matches = filterPortfolioWorks(val);
      if (val && matches === 0) {
        window.location.href = buildGalleryUrl(val);
        return;
      }
      const firstVisible = Array.from(allProjectCards).find((c) => c.style.display !== 'none');
      if (firstVisible) {
        firstVisible.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
    });
  }

  // Cmd+/ or Ctrl+/ focuses visible search input
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === '/') {
      e.preventDefault();
      const galleryInput = document.getElementById('gallery-search-input');
      if (galleryInput) {
        galleryInput.focus();
        return;
      }
      if (boardInput) {
        boardInput.focus();
      }
    }
  });

  // =========================================================================
  // 5. Credits Strip: Pause Out of View
  // =========================================================================
  const creditsSection = document.getElementById('credits-section');
  const creditsTrack = document.getElementById('credits-track');
  if (creditsSection && creditsTrack && 'IntersectionObserver' in window) {
    const creditsObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        creditsTrack.classList.toggle('is-paused', !entry.isIntersecting);
      });
    });
    creditsObs.observe(creditsSection);
  }

  // =========================================================================
  // 6. Two-Panel Horizontal Scroll Showcase
  // =========================================================================
  const showcaseOuter = document.getElementById('showcase');
  const showcaseTrack = document.getElementById('showcase-track');
  const geoShapes = document.querySelectorAll('.geo-shape[data-speed]');

  if (showcaseOuter && showcaseTrack && !prefersReducedMotion) {
    const updateShowcase = () => {
      if (window.innerWidth < 768) {
        showcaseTrack.style.transform = '';
        return;
      }
      const rect = showcaseOuter.getBoundingClientRect();
      const scrollable = showcaseOuter.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      showcaseTrack.style.transform = `translate3d(${-progress * 100}vw, 0, 0)`;

      geoShapes.forEach((shape) => {
        const speed = parseFloat(shape.getAttribute('data-speed')) || 0;
        shape.style.transform = `translate3d(${progress * speed * 320}px, ${progress * speed * -140}px, 0)`;
      });
    };

    window.addEventListener('scroll', updateShowcase, { passive: true });
    window.addEventListener('resize', updateShowcase, { passive: true });
    updateShowcase();
  }

  // =========================================================================
  // 6b. Row-Aware Scroll-Reveal for Project Cards & Gallery Thumbnails
  // =========================================================================
  function createCardRevealObserver(cards, isSingleColumnFn) {
    if (!cards || cards.length === 0) return null;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-immediate', 'is-visible'));
      return null;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length === 0) return;

        const isSingleCol = typeof isSingleColumnFn === 'function' && isSingleColumnFn();

        // Group intersecting cards by visual row, then sort left-to-right
        const rows = new Map();
        visibleEntries.forEach((entry) => {
          const rect = entry.boundingClientRect;
          const rowKey = Math.round(rect.top / 24);
          if (!rows.has(rowKey)) rows.set(rowKey, []);
          rows.get(rowKey).push({ el: entry.target, left: rect.left });
        });

        rows.forEach((rowItems) => {
          rowItems.sort((a, b) => a.left - b.left);
          rowItems.forEach((item, colIdx) => {
            if (item.el.classList.contains('is-visible')) return;
            const delay = isSingleCol ? 0 : Math.min(colIdx * 60, 180);
            item.el.style.transitionDelay = `${delay}ms`;
            item.el.classList.add('is-visible');
            observer.unobserve(item.el);
          });
        });
      },
      // Trigger when the top of a card reaches 90% of the viewport height
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );

    cards.forEach((card) => {
      card.addEventListener('focusin', () => {
        if (!card.classList.contains('is-visible')) {
          card.style.transitionDelay = '0ms';
          card.classList.add('is-immediate', 'is-visible');
          observer.unobserve(card);
        }
      });
      observer.observe(card);
    });

    return observer;
  }

  window.__createCardRevealObserver = createCardRevealObserver;

  const scrollCards = document.querySelectorAll(
    '.process-frame, .work-card, .moment-card, .surface-card, .skill-group'
  );
  if (scrollCards.length > 0) {
    scrollCards.forEach((card) => card.classList.add('card-animate'));
    createCardRevealObserver(scrollCards, () => window.innerWidth < 768);
  }

  // =========================================================================
  // 7. Focus-Trapped Lightbox Modal (Index & Gallery)
  // =========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMedia = document.getElementById('lightbox-media');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedTrigger = null;

  function getLightboxFocusable() {
    if (!lightbox) return [];
    return Array.from(
      lightbox.querySelectorAll('button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])')
    );
  }

  function openLightboxImage(src, title, triggerEl = null) {
    if (!lightbox || !lightboxMedia || !lightboxTitle) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    lightboxTitle.textContent = title || 'Preview';
    lightboxMedia.innerHTML = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = title || 'Preview';
    lightboxMedia.appendChild(img);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function openLightboxVideo(src, title, triggerEl = null) {
    if (!lightbox || !lightboxMedia || !lightboxTitle) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    lightboxTitle.textContent = title || 'Video Preview';
    lightboxMedia.innerHTML = '';
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    lightboxMedia.appendChild(video);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    const activeVideo = lightboxMedia ? lightboxMedia.querySelector('video') : null;
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('src');
    }
    lightbox.classList.remove('open');
    if (lightboxMedia) lightboxMedia.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = getLightboxFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.querySelectorAll('[data-lightbox-src], [data-lightbox-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const imgSrc = trigger.getAttribute('data-lightbox-src');
      const vidSrc = trigger.getAttribute('data-lightbox-video');
      const title = trigger.getAttribute('data-lightbox-title') || 'Preview';
      if (vidSrc) openLightboxVideo(vidSrc, title, trigger);
      else if (imgSrc) openLightboxImage(imgSrc, title, trigger);
    });
  });

  // Expose helper for gallery.js to record opener focus
  window.__setLightboxTrigger = (el) => {
    lastFocusedTrigger = el;
  };
});
