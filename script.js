// script.js — Choreography, Search Board, Role Cycle, Scroll Showcase & Lightbox

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // Topbar Reel button triggers masthead reel
  const navReelBtn = document.getElementById('nav-reel-btn');
  const mastheadReelBtn = document.getElementById('masthead-reel-btn');
  if (navReelBtn && mastheadReelBtn) {
    navReelBtn.addEventListener('click', () => mastheadReelBtn.click());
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
      // Force reflow so entering starts from translateY(100%)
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
  // 3. Search Board (10 Exact Anchor Slots x 4 Sets of 10 Stills)
  // =========================================================================
  const BOARD_SLOTS = [
    { x: 115, y: 171, w: 186, h: 115, mobileHide: false },  // Left middle
    { x: 675, y: 680, w: 243, h: 146, mobileHide: false },  // Bottom center
    { x: 1260, y: 241, w: 266, h: 266, mobileHide: false }, // Right edge
    { x: 498, y: 191, w: 89, h: 55, mobileHide: true },     // Small inner left
    { x: 1219, y: 681, w: 82, h: 103, mobileHide: true },   // Bottom right
    { x: 1015, y: 173, w: 91, h: 54, mobileHide: true },    // Small inner right
    { x: 224, y: 571, w: 266, h: 164, mobileHide: false },  // Lower left
    { x: 1029, y: 521, w: 164, h: 164, mobileHide: true },  // Lower right
    { x: 344, y: 40, w: 129, h: 129, mobileHide: false },   // Upper left
    { x: 756, y: 80, w: 252, h: 252, mobileHide: false }    // Upper center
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
      query: 'AR LANDMARKS',
      stills: [
        { src: 'gallery/Characters/building-1.webp', title: 'Building — 01' },
        { src: 'gallery/Characters/floorplan-1.webp', title: 'Floorplan — 01' },
        { src: 'gallery/Characters/lowpolybuilding-1.webp', title: 'Low-Poly Building — 01' },
        { src: 'gallery/Characters/floorplan-2.webp', title: 'Floorplan — 02' },
        { src: 'gallery/Characters/building-2.webp', title: 'Building — 02' },
        { src: 'gallery/Characters/floorplan-3.webp', title: 'Floorplan — 03' },
        { src: 'gallery/Characters/lowpolybuilding-2.webp', title: 'Low-Poly Building — 02' },
        { src: 'gallery/Characters/floorplan-4.webp', title: 'Floorplan — 04' },
        { src: 'gallery/Characters/car-1.webp', title: 'Car — 01' },
        { src: 'gallery/Characters/nest-1.webp', title: 'Nest — 01' }
      ]
    },
    {
      query: 'GAME ENVIRONMENTS',
      stills: [
        { src: 'gallery/Characters/lowpolycar-1.jpg', title: 'Low-Poly Car — 01' },
        { src: 'gallery/Characters/bike-1.jpg', title: 'Bike — 01' },
        { src: 'gallery/Characters/warrior-2.jpg', title: 'Warrior — 02' },
        { src: 'gallery/Characters/creature-1.webp', title: 'Creature — 01' },
        { src: 'gallery/Characters/lowpolycar-2.jpg', title: 'Low-Poly Car — 02' },
        { src: 'gallery/Characters/bike-2.jpg', title: 'Bike — 02' },
        { src: 'gallery/Characters/warrior-3.jpg', title: 'Warrior — 03' },
        { src: 'gallery/Characters/creature-2.webp', title: 'Creature — 02' },
        { src: 'gallery/Characters/lowpolycar-3.jpg', title: 'Low-Poly Car — 03' },
        { src: 'gallery/Characters/car-2.webp', title: 'Car — 02' }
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
        { src: 'gallery/Characters/vivi-1.webp', title: 'Vivi — 01' },
        { src: 'gallery/Characters/girl-1.webp', title: 'Girl — 01' }
      ]
    }
  ];

  const stillsLayer = document.getElementById('board-stills-layer');
  const boardSearchWrap = document.getElementById('board-search-wrap');
  const boardInput = document.getElementById('board-search-input');
  const boardClear = document.getElementById('board-search-clear');
  const boardForm = document.getElementById('board-search-form');
  const floatingSearch = document.getElementById('floating-search');
  const floatingInput = document.getElementById('floating-search-input');
  const floatingClear = document.getElementById('floating-search-clear');
  const floatingForm = document.getElementById('floating-search-form');

  let currentGroupIdx = 0;

  function renderBoardGroup(groupIdx, immediate = false) {
    if (!stillsLayer) return;
    const group = BOARD_GROUPS[groupIdx];
    const existing = stillsLayer.querySelectorAll('.board-still');

    const mountNew = () => {
      stillsLayer.innerHTML = '';
      group.stills.forEach((still, idx) => {
        const slot = BOARD_SLOTS[idx];
        const el = document.createElement('div');
        el.className = 'board-still';
        if (slot.mobileHide) el.setAttribute('data-mobile-hide', 'true');
        el.style.left = `${(slot.x / 1348) * 100}%`;
        el.style.top = `${(slot.y / 700) * 100}%`;
        el.style.width = `${(slot.w / 1348) * 100}%`;
        el.style.aspectRatio = `${slot.w} / ${slot.h}`;
        el.setAttribute('title', still.title);

        const img = document.createElement('img');
        img.src = still.src;
        img.alt = still.title;
        img.loading = 'eager';
        el.appendChild(img);

        el.addEventListener('click', () => openLightboxImage(still.src, still.title));
        stillsLayer.appendChild(el);

        if (immediate || prefersReducedMotion) {
          el.classList.add('is-shown');
        } else {
          setTimeout(() => el.classList.add('is-shown'), idx * 25);
        }
      });
    };

    if (existing.length > 0 && !immediate && !prefersReducedMotion) {
      existing.forEach((el) => {
        el.classList.remove('is-shown');
        el.classList.add('is-exiting');
      });
      setTimeout(mountNew, 220);
    } else {
      mountNew();
    }

    if (boardInput && document.activeElement !== boardInput && !boardInput.value) {
      boardInput.setAttribute('placeholder', group.query);
    }
  }

  if (stillsLayer) {
    if (prefersReducedMotion) {
      renderBoardGroup(0, true);
    } else {
      setTimeout(() => renderBoardGroup(0, false), 200);
      setInterval(() => {
        const isSuspended =
          (boardInput && (document.activeElement === boardInput || boardInput.value.trim() !== '')) ||
          (floatingInput && (document.activeElement === floatingInput || floatingInput.value.trim() !== ''));
        if (isSuspended) return;

        currentGroupIdx = (currentGroupIdx + 1) % BOARD_GROUPS.length;
        renderBoardGroup(currentGroupIdx, false);
      }, 3200);
    }
  }

  // =========================================================================
  // 4. Shared Query, Floating Search Visibility & Cmd+/ Shortcut
  // =========================================================================
  const workCards = document.querySelectorAll('#works-grid .work-card');
  const workEmpty = document.getElementById('work-empty-state');
  const workResetBtn = document.getElementById('work-reset-btn');

  function syncSearchInputs(val, source) {
    if (boardInput && source !== boardInput) boardInput.value = val;
    if (floatingInput && source !== floatingInput) floatingInput.value = val;
    const hasVal = val.trim().length > 0;
    if (boardClear) boardClear.hidden = !hasVal;
    if (floatingClear) floatingClear.hidden = !hasVal;
  }

  function filterPortfolioWorks(query) {
    const q = query.trim().toLowerCase();
    let matches = 0;
    workCards.forEach((card) => {
      const text = (card.textContent + ' ' + (card.dataset.search || '')).toLowerCase();
      const ok = !q || text.includes(q);
      card.style.display = ok ? '' : 'none';
      if (ok) matches++;
    });
    if (workEmpty) {
      workEmpty.hidden = matches > 0;
    }
  }

  [boardInput, floatingInput].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      syncSearchInputs(input.value, input);
      filterPortfolioWorks(input.value);
    });
  });

  [boardClear, floatingClear].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      syncSearchInputs('', null);
      filterPortfolioWorks('');
    });
  });

  if (workResetBtn) {
    workResetBtn.addEventListener('click', () => {
      syncSearchInputs('', null);
      filterPortfolioWorks('');
    });
  }

  [boardForm, floatingForm].forEach((form) => {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (boardInput ? boardInput.value : '').trim();
      filterPortfolioWorks(val);
      const workSec = document.getElementById('work');
      if (workSec) {
        workSec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // Show floating search when board search scrolls out of view
  if (boardSearchWrap && floatingSearch && 'IntersectionObserver' in window) {
    const floatObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const showFloating = !entry.isIntersecting && window.scrollY > 400;
          floatingSearch.classList.toggle('is-visible', showFloating);
          floatingSearch.setAttribute('aria-hidden', String(!showFloating));
        });
      },
      { threshold: 0 }
    );
    floatObserver.observe(boardSearchWrap);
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
      if (floatingSearch && floatingSearch.classList.contains('is-visible') && floatingInput) {
        floatingInput.focus();
      } else if (boardInput) {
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
  // 7. Lightbox Modal
  // =========================================================================
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMedia = document.getElementById('lightbox-media');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightboxImage(src, title) {
    if (!lightbox || !lightboxMedia || !lightboxTitle) return;
    lightboxTitle.textContent = title || 'Preview';
    lightboxMedia.innerHTML = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = title || 'Preview';
    lightboxMedia.appendChild(img);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openLightboxVideo(src, title) {
    if (!lightbox || !lightboxMedia || !lightboxTitle) return;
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
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    if (lightboxMedia) lightboxMedia.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  document.querySelectorAll('[data-lightbox-src], [data-lightbox-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const imgSrc = trigger.getAttribute('data-lightbox-src');
      const vidSrc = trigger.getAttribute('data-lightbox-video');
      const title = trigger.getAttribute('data-lightbox-title') || 'Preview';
      if (vidSrc) openLightboxVideo(vidSrc, title);
      else if (imgSrc) openLightboxImage(imgSrc, title);
    });
  });
});
