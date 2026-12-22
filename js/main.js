/* ==========================================================================
   Shruti Raj — Bharatanatyam Dancer & Choreographer
   Vanilla ES6+ Interactions (no dependencies)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  let headerScrolled = false;
  const updateHeaderState = () => {
    if (!header) return;
    const scrolled = window.scrollY > 60;
    if (scrolled !== headerScrolled) {
      headerScrolled = scrolled;
      header.classList.toggle('is-scrolled', scrolled);
    }
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Mobile Full-Screen Overlay Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? [...mobileMenu.querySelectorAll('.mobile-menu__link')] : [];

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (isOpen) {
      mobileMenu.hidden = false;
      requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
      if (mobileLinks[0]) mobileLinks[0].focus();
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
      menuToggle.focus();
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Navigation Highlight via IntersectionObserver
     ------------------------------------------------------------------------ */
  const navLinks = [...document.querySelectorAll('.site-nav__link, .mobile-menu__link')];
  const observedSections = [...document.querySelectorAll('main section[id]')];

  if ('IntersectionObserver' in window && observedSections.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const match = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', match);
            if (match) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => activeObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = [...document.querySelectorAll('.reveal')];
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Scroll-Linked Timeline Line Draw & Gentle About Parallax (rAF throttled)
     ------------------------------------------------------------------------ */
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');
  const aboutParallax = document.getElementById('about-parallax');
  let rafPending = false;

  const updateScrollEffects = () => {
    rafPending = false;
    if (prefersReducedMotion) return;

    const vh = window.innerHeight;

    // Vertical gold timeline draw
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const start = vh * 0.78;
      const total = rect.height;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      timelineProgress.style.transform = `scaleY(${progress.toFixed(4)})`;
    }

    // Subtle parallax on About photo (desktop only)
    if (aboutParallax && window.innerWidth >= 900) {
      const rect = aboutParallax.parentElement.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-24, Math.min(24, centerOffset * 36));
        aboutParallax.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      }
    } else if (aboutParallax) {
      aboutParallax.style.transform = '';
    }
  };

  const requestScrollTick = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateScrollEffects);
    }
  };

  if (!prefersReducedMotion) {
    window.addEventListener('scroll', requestScrollTick, { passive: true });
    window.addEventListener('resize', requestScrollTick, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Gallery Filter Controls
     ------------------------------------------------------------------------ */
  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  const galleryItems = [...document.querySelectorAll('.gallery__item')];

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Native Modal Lightbox Dialog (Swipe, Keyboard, Light-Dismiss Fallback)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');

  let activeList = [];
  let currentIndex = 0;

  const getVisibleItems = () => galleryItems.filter((item) => !item.classList.contains('is-hidden'));

  const renderSlide = (index) => {
    if (!activeList.length || !lightboxImg) return;
    currentIndex = (index + activeList.length) % activeList.length;
    const item = activeList[currentIndex];
    const sourceImg = item.querySelector('img');
    const sourceWebp = item.querySelector('source[type="image/webp"]');
    const fullSrc = sourceWebp?.getAttribute('srcset') || sourceImg?.getAttribute('src') || '';

    lightboxImg.src = fullSrc;
    lightboxImg.alt = sourceImg?.getAttribute('alt') || '';
    lightboxImg.classList.toggle('photo-bw', sourceImg?.classList.contains('photo-bw') || false);
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || '';
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${activeList.length}`;
  };

  const openLightbox = (items, index) => {
    if (!lightbox || !items.length) return;
    activeList = items;
    renderSlide(index);
    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  };

  galleryItems.forEach((item) => {
    const trigger = item.querySelector('.gallery__trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      openLightbox(visible, idx >= 0 ? idx : 0);
    });
  });

  // Hero thumbnail buttons open matching photo in the lightbox
  document.querySelectorAll('[data-gallery-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.galleryOpen;
      const idx = galleryItems.findIndex((item) => item.dataset.id === targetId);
      openLightbox(galleryItems, idx >= 0 ? idx : 0);
    });
  });

  if (btnClose && lightbox) btnClose.addEventListener('click', () => lightbox.close());
  if (btnPrev) btnPrev.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (btnNext) btnNext.addEventListener('click', () => renderSlide(currentIndex + 1));

  // Keyboard navigation inside lightbox
  if (lightbox) {
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
      else if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
    });

    // Click outside figure/controls fallback for browsers without closedby="any" (e.g. Safari)
    let pointerDownOnBackdrop = false;
    lightbox.addEventListener('pointerdown', (e) => {
      pointerDownOnBackdrop = e.target === lightbox || e.target.classList.contains('lightbox__stage');
    });
    lightbox.addEventListener('pointerup', (e) => {
      const isBackdrop = e.target === lightbox || e.target.classList.contains('lightbox__stage');
      if (pointerDownOnBackdrop && isBackdrop) lightbox.close();
      pointerDownOnBackdrop = false;
    });

    // Touch swipe navigation
    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener('touchstart', (e) => {
      if (e.changedTouches.length === 1) {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  }
})();
