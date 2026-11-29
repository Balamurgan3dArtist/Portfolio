// script.js — Shared navigation, keyboard shortcuts, home search, and lightbox

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Keyboard Shortcut (Cmd+/ or Ctrl+/) to focus search bar
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === '/') {
      const searchInput =
        document.getElementById('gallery-search-input') ||
        document.getElementById('home-search-input');
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    }
  });

  // 3. Shared Lightbox Close & Home Triggers
  const lightbox = document.getElementById('lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxMedia = document.getElementById('lightbox-media');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    if (lightboxMedia) lightboxMedia.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  // Open lightbox for home page scattered polaroids & medical videos
  document.querySelectorAll('[data-lightbox-src], [data-lightbox-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!lightbox || !lightboxMedia || !lightboxTitle) return;
      const imgSrc = trigger.getAttribute('data-lightbox-src');
      const videoSrc = trigger.getAttribute('data-lightbox-video');
      const title = trigger.getAttribute('data-lightbox-title') || 'Preview';

      lightboxTitle.textContent = title;
      lightboxMedia.innerHTML = '';

      if (videoSrc) {
        const video = document.createElement('video');
        video.src = videoSrc;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        lightboxMedia.appendChild(video);
      } else if (imgSrc) {
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = title;
        lightboxMedia.appendChild(img);
      }

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // 4. Home Page Pill Search (Filters Selected Works or routes to Gallery)
  const homeSearchForm = document.getElementById('home-search-form');
  const homeSearchInput = document.getElementById('home-search-input');
  const homeSearchClear = document.getElementById('home-search-clear');
  const workCards = document.querySelectorAll('#works-grid .work-card');

  if (homeSearchInput && homeSearchForm) {
    const filterHomeWorks = () => {
      const q = homeSearchInput.value.trim().toLowerCase();
      if (homeSearchClear) {
        homeSearchClear.hidden = q.length === 0;
      }

      let matchCount = 0;
      workCards.forEach((card) => {
        const text = (card.textContent + ' ' + (card.dataset.search || '')).toLowerCase();
        const isMatch = !q || text.includes(q);
        card.style.display = isMatch ? '' : 'none';
        if (isMatch) matchCount++;
      });
      return matchCount;
    };

    homeSearchInput.addEventListener('input', filterHomeWorks);

    if (homeSearchClear) {
      homeSearchClear.addEventListener('click', () => {
        homeSearchInput.value = '';
        filterHomeWorks();
        homeSearchInput.focus();
      });
    }

    homeSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = homeSearchInput.value.trim();
      if (!q) {
        window.location.href = 'gallery.html';
        return;
      }
      // Route directly to Gallery search if user submits a query
      window.location.href = `gallery.html?q=${encodeURIComponent(q)}`;
    });
  }
});
