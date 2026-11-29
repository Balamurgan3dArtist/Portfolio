// gallery.js — Organized gallery catalog grouped by Category & Series, search, and lightbox navigation

document.addEventListener('DOMContentLoaded', () => {
  const CHARACTER_SERIES = [
    { series: 'Miles Morales', prefix: 'miles', count: 5, ext: 'webp' },
    { series: 'Batman', prefix: 'batman', count: 3, ext: 'webp' },
    { series: 'Omni-Man', prefix: 'Omniman', count: 4, ext: 'webp' },
    { series: 'Wolverine', files: ['Wolverine-2.webp', 'Wolverine-3.webp'] },
    { series: 'Bheema', prefix: 'Bheema', count: 3, ext: 'webp' },
    { series: 'Warrior', prefix: 'warrior', count: 4, ext: 'jpg' },
    { series: 'Ben 10', prefix: 'ben', count: 5, ext: 'webp' },
    { series: 'Groot', prefix: 'groot', count: 3, ext: 'webp' },
    { series: 'Lightyear', prefix: 'lightyear', count: 3, ext: 'webp' },
    { series: 'Dobby', prefix: 'Dobby', count: 2, ext: 'webp' },
    { series: 'Doraemon', prefix: 'doremon', count: 2, ext: 'webp' },
    { series: 'Vivi', prefix: 'vivi', count: 4, ext: 'webp' },
    { series: 'Girl', prefix: 'girl', count: 3, ext: 'webp' },
    { series: 'Goor', prefix: 'goor', count: 3, ext: 'webp' },
    { series: 'Creature', prefix: 'creature', count: 3, ext: 'webp' },
    { series: 'Rabbit Bot', prefix: 'rabbitbot', count: 3, ext: 'webp' },
    { series: 'Bee', prefix: 'bee', count: 4, ext: 'webp' },
    { series: 'Nest', prefix: 'nest', count: 5, ext: 'webp' },
    { series: 'Tea', prefix: 'tea', count: 4, ext: 'webp' },
    { series: 'Building', prefix: 'building', count: 2, ext: 'webp' },
    { series: 'Floorplan', prefix: 'floorplan', count: 4, ext: 'webp' },
    { series: 'Low-Poly Building', prefix: 'lowpolybuilding', count: 2, ext: 'webp' },
    { series: 'Car', prefix: 'car', count: 2, ext: 'webp' },
    { series: 'Low-Poly Car', prefix: 'lowpolycar', count: 4, ext: 'jpg' },
    { series: 'Bike', prefix: 'bike', count: 2, ext: 'jpg' }
  ];

  const GALLERY_ITEMS = [];

  // 1. Oh Butterfly Movie Stills (4 items)
  const MOVIE_FILES = [
    'They say your first film is one you never forget. 🦋Working on OH BUTTERFLY was a masterclass.webp',
    'They say your first film is one you never forget. 🦋Working on OH BUTTERFLY was a masterclass 1.webp',
    'They say your first film is one you never forget. 🦋Working on OH BUTTERFLY was a masterclass 2.webp',
    'They say your first film is one you never forget. 🦋Working on OH BUTTERFLY was a masterclass 3.webp'
  ];

  MOVIE_FILES.forEach((file, idx) => {
    GALLERY_ITEMS.push({
      id: `movie-${idx + 1}`,
      category: 'movie',
      series: 'Oh Butterfly',
      title: `Oh Butterfly Film Still — 0${idx + 1}`,
      type: 'image',
      src: `gallery/Movie/${encodeURIComponent(file)}`
    });
  });

  // 2. Characters & 3D Assets (81 items, in exact series order)
  CHARACTER_SERIES.forEach((group) => {
    const files = group.files
      ? group.files
      : Array.from({ length: group.count }, (_, idx) => `${group.prefix}-${idx + 1}.${group.ext}`);

    files.forEach((file, idx) => {
      GALLERY_ITEMS.push({
        id: `char-${group.series.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx + 1}`,
        category: 'characters',
        series: group.series,
        title: `${group.series} — 0${idx + 1}`,
        type: 'image',
        src: `gallery/Characters/${encodeURIComponent(file)}`
      });
    });
  });

  // 3. Motion Reels (9 items)
  for (let i = 1; i <= 9; i++) {
    GALLERY_ITEMS.push({
      id: `reel-${i}`,
      category: 'reels',
      series: 'Animation Clips',
      title: `Animation Clip 0${i} (Reel)`,
      type: 'video',
      src: `gallery/Reels/Reels-${i}.mp4`
    });
  }

  // DOM Elements
  const archiveContainer = document.getElementById('gallery-grid');
  const emptyState = document.getElementById('gallery-empty');
  const countLabel = document.getElementById('gallery-count');
  const categoryButtons = document.querySelectorAll('#category-filters .filter-btn');
  const seriesContainer = document.getElementById('series-filters');
  const searchForm = document.getElementById('gallery-search-form');
  const searchInput = document.getElementById('gallery-search-input');
  const searchClear = document.getElementById('gallery-search-clear');
  const resetBtn = document.getElementById('reset-gallery-btn');

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMedia = document.getElementById('lightbox-media');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  // State
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  if (!['all', 'characters', 'movie', 'reels'].includes(activeCategory)) {
    activeCategory = 'all';
  }
  let activeSeries = 'all';
  let searchQuery = (params.get('q') || '').trim();
  let filteredItems = [];
  let currentLightboxIndex = -1;

  if (searchQuery) {
    searchInput.value = searchQuery;
    searchClear.hidden = false;
  }

  categoryButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.category === activeCategory);
  });

  function renderSeriesChips() {
    if (activeCategory === 'movie' || activeCategory === 'reels') {
      seriesContainer.innerHTML = '';
      return;
    }

    const chipNames = ['all', ...CHARACTER_SERIES.map((s) => s.series)];
    seriesContainer.innerHTML = '';

    chipNames.forEach((name) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${activeSeries === name ? ' active' : ''}`;
      btn.textContent = name === 'all' ? 'All Series (25)' : name;
      btn.addEventListener('click', () => {
        activeSeries = name;
        renderSeriesChips();
        renderGrid();
      });
      seriesContainer.appendChild(btn);
    });
  }

  function getFilteredItems() {
    const q = searchQuery.toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSeries =
        activeSeries === 'all' ||
        (item.category === 'characters' && item.series === activeSeries);
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.series.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCat && matchesSeries && matchesQuery;
    });
  }

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let cardObserver = null;
  let masonryResizeObserver = null;

  function updateCardSpan(card) {
    const height = card.getBoundingClientRect().height;
    if (height > 0) {
      card.style.gridRowEnd = `span ${Math.ceil((height + 20) / 8)}`;
    }
  }

  function observeGalleryCards() {
    if (cardObserver) cardObserver.disconnect();
    if (masonryResizeObserver) masonryResizeObserver.disconnect();

    const cards = archiveContainer.querySelectorAll('.gallery-card.card-reveal');

    if ('ResizeObserver' in window) {
      masonryResizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => updateCardSpan(entry.target));
      });
      cards.forEach((c) => masonryResizeObserver.observe(c));
    } else {
      cards.forEach((c) => updateCardSpan(c));
    }

    if (typeof window.__createCardRevealObserver === 'function') {
      cardObserver = window.__createCardRevealObserver(cards, () => window.innerWidth <= 390);
    } else {
      cards.forEach((c) => c.classList.add('is-visible'));
    }
  }

  function createGalleryCard(item, globalIndex) {
    const card = document.createElement('article');
    card.className = 'gallery-card card-reveal';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open ${item.title}`);

    const thumb = document.createElement('div');
    thumb.className = `gallery-card-thumb${item.type === 'video' ? ' reel-thumb' : ''}`;

    const hoverPill = document.createElement('span');
    hoverPill.className = 'gallery-card-hover-pill';
    hoverPill.textContent = item.type === 'video' ? 'Play Reel ▶' : 'View ↗';
    thumb.appendChild(hoverPill);

    if (item.type === 'video') {
      const video = document.createElement('video');
      video.src = item.src;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';

      card.addEventListener('mouseenter', () => {
        video.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        video.pause();
      });
      thumb.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'lazy';
      thumb.appendChild(img);
    }

    const meta = document.createElement('div');
    meta.className = 'gallery-card-meta';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'eyebrow';
    titleSpan.textContent = item.title;

    const dot = document.createElement('span');
    dot.className = `gallery-card-badge${item.type === 'video' ? ' green' : ''}`;
    dot.title = item.type === 'video' ? 'Motion Reel' : item.series;

    meta.appendChild(titleSpan);
    meta.appendChild(dot);

    card.appendChild(thumb);
    card.appendChild(meta);

    const openThis = () => openGalleryLightbox(globalIndex);
    card.addEventListener('click', openThis);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openThis();
      }
    });

    return card;
  }

  function renderCategorySection(eyebrowText, headingText, items, groupBySeries) {
    const section = document.createElement('section');
    section.className = 'gallery-category-section';

    const header = document.createElement('div');
    header.className = 'gallery-section-header';

    const left = document.createElement('div');
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = eyebrowText;
    const h2 = document.createElement('h2');
    h2.className = 'section-heading';
    h2.textContent = headingText;
    left.appendChild(eyebrow);
    left.appendChild(h2);

    const countSpan = document.createElement('span');
    countSpan.className = 'eyebrow';
    countSpan.textContent = `${items.length} ${items.length === 1 ? 'Work' : 'Works'}`;

    header.appendChild(left);
    header.appendChild(countSpan);
    section.appendChild(header);

    if (groupBySeries) {
      // Group characters cleanly by their named series in exact order
      const seriesMap = new Map();
      items.forEach((item) => {
        if (!seriesMap.has(item.series)) {
          seriesMap.set(item.series, []);
        }
        seriesMap.get(item.series).push(item);
      });

      seriesMap.forEach((seriesItems, seriesName) => {
        const groupEl = document.createElement('div');
        groupEl.className = 'gallery-series-group';

        const seriesHeader = document.createElement('div');
        seriesHeader.className = 'series-header';

        const title = document.createElement('h3');
        title.className = 'series-title';
        title.textContent = seriesName;

        const rule = document.createElement('span');
        rule.className = 'series-rule';

        const sCount = document.createElement('span');
        sCount.className = 'series-count';
        sCount.textContent = `${seriesItems.length} ${seriesItems.length === 1 ? 'Render' : 'Renders'}`;

        seriesHeader.appendChild(title);
        seriesHeader.appendChild(rule);
        seriesHeader.appendChild(sCount);

        const grid = document.createElement('div');
        grid.className = 'gallery-structured-grid';
        seriesItems.forEach((item) => {
          const globalIndex = filteredItems.indexOf(item);
          grid.appendChild(createGalleryCard(item, globalIndex));
        });

        groupEl.appendChild(seriesHeader);
        groupEl.appendChild(grid);
        section.appendChild(groupEl);
      });
    } else {
      const grid = document.createElement('div');
      grid.className = 'gallery-structured-grid';
      items.forEach((item) => {
        const globalIndex = filteredItems.indexOf(item);
        grid.appendChild(createGalleryCard(item, globalIndex));
      });
      section.appendChild(grid);
    }

    return section;
  }

  function renderGrid() {
    filteredItems = getFilteredItems();
    archiveContainer.innerHTML = '';

    countLabel.textContent = `Showing ${filteredItems.length} of ${GALLERY_ITEMS.length} works`;

    if (filteredItems.length === 0) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    // When "All" filter is active (without a specific series filter), show a randomized uniform grid
    if (activeCategory === 'all' && activeSeries === 'all') {
      filteredItems = shuffleArray(filteredItems);
      const grid = document.createElement('div');
      grid.className = 'gallery-structured-grid';
      filteredItems.forEach((item, index) => {
        grid.appendChild(createGalleryCard(item, index));
      });
      archiveContainer.appendChild(grid);
      observeGalleryCards();
      return;
    }

    const movieItems = filteredItems.filter((i) => i.category === 'movie');
    const charItems = filteredItems.filter((i) => i.category === 'characters');
    const reelItems = filteredItems.filter((i) => i.category === 'reels');

    if (movieItems.length > 0) {
      archiveContainer.appendChild(
        renderCategorySection('Film Commission', 'Oh Butterfly! — Film Stills', movieItems, false)
      );
    }

    if (charItems.length > 0) {
      archiveContainer.appendChild(
        renderCategorySection('25 Study Series', '3D Character & Asset Studies', charItems, true)
      );
    }

    if (reelItems.length > 0) {
      archiveContainer.appendChild(
        renderCategorySection('Animation & VFX', 'Animation Clips (Reels)', reelItems, false)
      );
    }

    observeGalleryCards();
  }

  function openGalleryLightbox(index, moveFocus = true) {
    if (index < 0 || index >= filteredItems.length) return;
    if (moveFocus && typeof window.__setLightboxTrigger === 'function') {
      window.__setLightboxTrigger(document.activeElement);
    }
    currentLightboxIndex = index;
    const item = filteredItems[index];

    lightboxTitle.textContent = `${item.title} (${index + 1} / ${filteredItems.length})`;
    lightboxMedia.innerHTML = '';

    if (item.type === 'video') {
      const video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      lightboxMedia.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      lightboxMedia.appendChild(img);
    }

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (moveFocus) {
      const closeBtn = document.getElementById('lightbox-close');
      if (closeBtn) closeBtn.focus();
    }
  }

  // Category button events
  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      activeSeries = 'all';
      categoryButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderSeriesChips();
      renderGrid();
    });
  });

  // Search events
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value.trim();
    searchClear.hidden = searchQuery.length === 0;
    renderGrid();
  });

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    searchQuery = searchInput.value.trim();
    renderGrid();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClear.hidden = true;
    renderGrid();
    searchInput.focus();
  });

  resetBtn.addEventListener('click', () => {
    activeCategory = 'all';
    activeSeries = 'all';
    searchQuery = '';
    searchInput.value = '';
    searchClear.hidden = true;
    categoryButtons.forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
    renderSeriesChips();
    renderGrid();
  });

  // Lightbox Prev / Next
  lightboxPrev.addEventListener('click', () => {
    if (filteredItems.length === 0) return;
    const prevIdx = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    openGalleryLightbox(prevIdx, false);
  });

  lightboxNext.addEventListener('click', () => {
    if (filteredItems.length === 0) return;
    const nextIdx = (currentLightboxIndex + 1) % filteredItems.length;
    openGalleryLightbox(nextIdx, false);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') {
      lightboxPrev.click();
    } else if (e.key === 'ArrowRight') {
      lightboxNext.click();
    }
  });

  // Initial render
  renderSeriesChips();
  renderGrid();
});
