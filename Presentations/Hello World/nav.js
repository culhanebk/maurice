/**
 * Hello World Presentation — Navigation
 * Builds the 7-button bottom nav: [Prev] [1] [2] [3] [4] [5] [Next]
 * Context-aware: shows current page and surrounding pages.
 */

(function() {
  const TOTAL_SLIDES = 4;
  const CONTEXT_COUNT = 5; // number of middle buttons

  // Determine current slide from the filename
  const path = window.location.pathname;
  const match = path.match(/slide-(\d+)\.html/);
  const currentSlide = match ? parseInt(match[1], 10) : 1;

  // Dark slides (1-indexed): title slide (1) and closing slide (4)
  const darkSlides = new Set([1, 4]);

  const nav = document.getElementById('slideNav');
  if (!nav) return;

  // Apply dark mode if current slide is dark
  if (darkSlides.has(currentSlide)) {
    nav.classList.add('dark-mode');
  }

  // Build context window (which page numbers to show)
  let start = Math.max(1, currentSlide - Math.floor(CONTEXT_COUNT / 2));
  let end = start + CONTEXT_COUNT - 1;
  if (end > TOTAL_SLIDES) {
    end = TOTAL_SLIDES;
    start = Math.max(1, end - CONTEXT_COUNT + 1);
  }

  // Prev button
  const prevBtn = document.createElement('button');
  prevBtn.textContent = 'Prev';
  if (currentSlide <= 1) {
    prevBtn.disabled = true;
  } else {
    prevBtn.addEventListener('click', function() {
      window.location.href = 'slide-' + (currentSlide - 1) + '.html';
    });
  }
  nav.appendChild(prevBtn);

  // Context page buttons
  for (let i = start; i <= end; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    if (i === currentSlide) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', function() {
      window.location.href = 'slide-' + i + '.html';
    });
    nav.appendChild(btn);
  }

  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.textContent = 'Next';
  if (currentSlide >= TOTAL_SLIDES) {
    nextBtn.disabled = true;
  } else {
    nextBtn.addEventListener('click', function() {
      window.location.href = 'slide-' + (currentSlide + 1) + '.html';
    });
  }
  nav.appendChild(nextBtn);

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' && currentSlide < TOTAL_SLIDES) {
      e.preventDefault();
      window.location.href = 'slide-' + (currentSlide + 1) + '.html';
    } else if (e.key === 'ArrowLeft' && currentSlide > 1) {
      e.preventDefault();
      window.location.href = 'slide-' + (currentSlide - 1) + '.html';
    }
  });
})();
