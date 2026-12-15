(() => {
  'use strict';

  /* ---------- Theme Toggle (Light / Dark) ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('blog-theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('blog-theme', next);
    });
  }

  /* ---------- Reading Progress Bar ---------- */
  const progressBar = document.getElementById('progress-bar');
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Chapter Scroll-Spy ---------- */
  const sections = Array.from(document.querySelectorAll('.day-section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.chapter-nav a'));

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Share / Copy Link Button ---------- */
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        const orig = shareBtn.innerHTML;
        shareBtn.textContent = 'Link copied!';
        setTimeout(() => { shareBtn.innerHTML = orig; }, 2000);
      } catch {
        prompt('Copy link to share:', url);
      }
    });
  }

  /* ---------- Full-Screen Lightbox Viewer ---------- */
  const galleryImgs = Array.from(document.querySelectorAll('.photo-frame img'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let currentIndex = 0;
  let touchStartX = 0;

  const getCaptionFor = (imgEl) => {
    const parentFig = imgEl.closest('figure, .pair-item');
    const cap = parentFig ? parentFig.querySelector('figcaption') : null;
    return (cap && cap.textContent.trim()) || imgEl.getAttribute('data-caption') || imgEl.alt || '';
  };

  const renderLightbox = (index) => {
    currentIndex = (index + galleryImgs.length) % galleryImgs.length;
    const imgEl = galleryImgs[currentIndex];
    lbImg.style.opacity = '0.25';
    lbImg.src = imgEl.src;
    lbImg.alt = imgEl.alt;
    lbCaption.textContent = getCaptionFor(imgEl);
    lbCounter.textContent = `${currentIndex + 1} / ${galleryImgs.length}`;
    lbImg.onload = () => { lbImg.style.opacity = '1'; };
  };

  const openLightbox = (index) => {
    renderLightbox(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryImgs.forEach((img, idx) => {
    img.closest('.photo-frame').addEventListener('click', () => openLightbox(idx));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', (e) => { e.stopPropagation(); renderLightbox(currentIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', (e) => { e.stopPropagation(); renderLightbox(currentIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) {
        renderLightbox(dx > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });
})();
