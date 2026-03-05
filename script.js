/* ============================================================
   EXPLORE LADAKH — MAIN JAVASCRIPT
   Handles: Loading screen, Sticky nav, Smooth scroll,
   Scroll animations, Parallax, Lightbox gallery,
   Mobile nav, Contact form, Micro-interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────── DOM REFERENCES ─────────── */
  const loader       = document.getElementById('loader');
  const navbar       = document.getElementById('navbar');
  const navToggle    = document.getElementById('navToggle');
  const navLinks     = document.getElementById('navLinks');
  const heroParallax = document.getElementById('heroParallax');
  const scrollIndicator = document.getElementById('scrollIndicator');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const contactForm  = document.getElementById('contactForm');
  const allNavLinks  = document.querySelectorAll('.nav-link');

  let currentGalleryIndex = 0;
  let galleryImages = [];

  /* ─────────── LOADING SCREEN ─────────── */
  window.addEventListener('load', () => {
    // Small delay for smooth feel
    setTimeout(() => {
      loader.classList.add('hidden');
      // Start entrance animations for hero
      animateHeroEntrance();
    }, 800);
  });

  /* ─────────── HERO ENTRANCE ANIMATION ─────────── */
  function animateHeroEntrance() {
    const heroElements = document.querySelectorAll('.hero-content [data-animate]');
    heroElements.forEach((el, i) => {
      const delay = parseInt(el.dataset.delay || 0) + i * 100;
      setTimeout(() => el.classList.add('visible'), delay + 200);
    });
  }

  /* ─────────── STICKY NAVIGATION ─────────── */
  let lastScrollY = 0;

  function handleNavScroll() {
    const scrollY = window.scrollY;

    // Add/remove scrolled class
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hide scroll indicator after scrolling
    if (scrollIndicator && scrollY > 200) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.pointerEvents = 'none';
    } else if (scrollIndicator) {
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = 'auto';
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ─────────── ACTIVE NAV LINK HIGHLIGHTING ─────────── */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ─────────── SMOOTH SCROLL ─────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      // Close mobile nav if open
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      document.body.style.overflow = '';

      const offsetTop = target.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    });
  });

  /* ─────────── MOBILE NAVIGATION ─────────── */
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');

    // Prevent background scroll when menu is open
    if (navLinks.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ─────────── PARALLAX EFFECT ─────────── */
  function handleParallax() {
    if (!heroParallax) return;
    const scrollY = window.scrollY;
    const speed = 0.4;
    heroParallax.style.transform = `translateY(${scrollY * speed}px)`;
  }

  window.addEventListener('scroll', handleParallax, { passive: true });

  /* ─────────── SCROLL-TRIGGERED ANIMATIONS ─────────── */
  const animateElements = document.querySelectorAll('[data-animate]');

  // Use Intersection Observer for performant scroll detection
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay || 0);

        setTimeout(() => {
          el.classList.add('visible');
        }, delay);

        // Unobserve after animation to save resources
        animationObserver.unobserve(el);
      }
    });
  }, observerOptions);

  // Only observe elements outside the hero (hero animated separately)
  animateElements.forEach(el => {
    if (!el.closest('.hero')) {
      animationObserver.observe(el);
    }
  });

  /* ─────────── LIGHTBOX GALLERY ─────────── */
  // Collect all gallery images
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');

    galleryImages.push({
      src: img.src,
      alt: img.alt,
      caption: caption ? caption.textContent : img.alt
    });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  function openLightbox(index) {
    currentGalleryIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    const data = galleryImages[currentGalleryIndex];
    lightboxImg.src = data.src;
    lightboxImg.alt = data.alt;
    lightboxCaption.textContent = data.caption;
  }

  function nextImage() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    updateLightboxImage();
  }

  function prevImage() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', nextImage);
  lightboxPrev.addEventListener('click', prevImage);

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  /* ─────────── CONTACT FORM ─────────── */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.form-btn');
    const originalHTML = btn.innerHTML;

    // Animate button
    btn.innerHTML = '<span>Sending...</span>';
    btn.style.pointerEvents = 'none';

    // Simulate form submission
    setTimeout(() => {
      btn.innerHTML = '<span>✓ Message Sent!</span>';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

      // Show success state
      setTimeout(() => {
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success show';
        successDiv.innerHTML = `
          <div class="form-success-icon">🎉</div>
          <h3>Thank You!</h3>
          <p>We'll get back to you with an amazing Ladakh itinerary soon.</p>
        `;

        // Hide form fields and show success
        const formGroups = contactForm.querySelectorAll('.form-group');
        formGroups.forEach(g => g.style.display = 'none');
        btn.style.display = 'none';
        contactForm.appendChild(successDiv);
      }, 1000);

      // Reset after 5 seconds
      setTimeout(() => {
        contactForm.reset();
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.style.pointerEvents = '';

        const successMsg = contactForm.querySelector('.form-success');
        if (successMsg) successMsg.remove();

        const formGroups = contactForm.querySelectorAll('.form-group');
        formGroups.forEach(g => g.style.display = '');
        btn.style.display = '';
      }, 6000);
    }, 1500);
  });

  /* ─────────── MICRO-INTERACTIONS ─────────── */

  // Tilt effect on destination & activity cards
  const tiltCards = document.querySelectorAll('.dest-card, .activity-card, .about-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -4;
      const rotateY = (x - centerX) / centerX * 4;

      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Button ripple effect
  const buttons = document.querySelectorAll('.hero-btn, .form-btn, .nav-cta');

  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: rgba(255,255,255,0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
        z-index: 5;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple animation keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to {
        transform: scale(2.5);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  /* ─────────── COUNTER ANIMATION (Stats/Numbers) ─────────── */
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(eased * target).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  /* ─────────── SMOOTH PAGE TRANSITIONS ─────────── */
  // Add a subtle fade-in on page load
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  /* ─────────── INITIAL CALL ─────────── */
  handleNavScroll();

}); // End DOMContentLoaded
