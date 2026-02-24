/* ============================================
   CloudMastery Presentation Engine
   Keyboard navigation, progress bar, slide counter
   ============================================ */

(function () {
  'use strict';

  let currentSlide = 0;
  let slides = [];
  let progressBar = null;
  let slideCounter = null;

  function init() {
    slides = document.querySelectorAll('.slide');
    if (!slides.length) return;

    // Create progress bar
    progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);

    // Create slide counter
    slideCounter = document.createElement('div');
    slideCounter.className = 'slide-counter';
    document.body.appendChild(slideCounter);

    // Create navigation buttons
    const nav = document.createElement('div');
    nav.className = 'slide-nav';
    nav.innerHTML = `
      <button onclick="CloudMastery.prev()" title="Previous (←)">&#8593;</button>
      <button onclick="CloudMastery.next()" title="Next (→)">&#8595;</button>
    `;
    document.body.appendChild(nav);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeydown);

    // Scroll-based tracking
    window.addEventListener('scroll', updateOnScroll);

    // Initial state from hash
    const hash = window.location.hash;
    if (hash && hash.startsWith('#slide-')) {
      const idx = parseInt(hash.replace('#slide-', ''), 10) - 1;
      if (idx >= 0 && idx < slides.length) {
        currentSlide = idx;
        slides[currentSlide].scrollIntoView({ behavior: 'auto' });
      }
    }

    updateUI();
  }

  function handleKeydown(e) {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ':
      case 'PageDown':
        e.preventDefault();
        goToSlide(currentSlide + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        goToSlide(currentSlide - 1);
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(slides.length - 1);
        break;
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentSlide = index;
    slides[currentSlide].scrollIntoView({ behavior: 'smooth' });
    updateUI();
  }

  function updateOnScroll() {
    const scrollPos = window.scrollY + window.innerHeight / 2;
    for (let i = slides.length - 1; i >= 0; i--) {
      if (slides[i].offsetTop <= scrollPos) {
        currentSlide = i;
        break;
      }
    }
    updateUI();
  }

  function updateUI() {
    // Progress bar
    const progress = ((currentSlide + 1) / slides.length) * 100;
    if (progressBar) progressBar.style.width = progress + '%';

    // Slide counter
    if (slideCounter) {
      slideCounter.textContent = (currentSlide + 1) + ' / ' + slides.length;
    }

    // Update hash
    history.replaceState(null, null, '#slide-' + (currentSlide + 1));
  }

  // Expose API
  window.CloudMastery = {
    next: function () { goToSlide(currentSlide + 1); },
    prev: function () { goToSlide(currentSlide - 1); },
    goTo: function (n) { goToSlide(n - 1); }
  };

  // Init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
