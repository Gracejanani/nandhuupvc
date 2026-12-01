/* ============================================================
   NANDHU PVC WORKS - Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Initialize AOS (Animate on Scroll) ----
  AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true,
    offset: 80,
  });

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ---- Hamburger menu toggle ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  function setActiveNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);

  // ---- Counter animation ----
  const counters = document.querySelectorAll('.stat-number');
  let counterObserved = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000; // ms
      const step = target / (duration / 16);
      let current = 0;

      const update = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      };

      update();
    });
  }

  // Use Intersection Observer for counter animation
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterObserved) {
          counterObserved = true;
          animateCounters();
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }

  // ---- Gallery filter ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hide');
          item.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // ---- Contact form submission ----
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;

      // Loading state
      submitBtn.innerHTML = '<i class="fas fa-spinner"></i> Sending...';
      submitBtn.classList.add('loading');

      const formData = {
        name: contactForm.name.value.trim(),
        phone: contactForm.phone.value.trim(),
        email: contactForm.email.value.trim(),
        service: contactForm.service.value,
        message: contactForm.message.value.trim(),
      };

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (result.success) {
          formMessage.className = 'form-message success';
          formMessage.textContent = result.message;
          contactForm.reset();
        } else {
          formMessage.className = 'form-message error';
          formMessage.textContent = result.message;
        }
      } catch (error) {
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Network error. Please call us directly at 9159131523.';
      }

      // Reset button
      submitBtn.innerHTML = originalHTML;
      submitBtn.classList.remove('loading');

      // Auto-hide message after 8 seconds
      setTimeout(() => {
        formMessage.style.display = 'none';
        formMessage.className = 'form-message';
      }, 8000);
    });
  }

  // ---- Footer year ----
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// ---- Fade-in animation keyframe (injected via JS) ----
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to   { opacity: 1; transform: scale(1); }
  }
`;
document.head.appendChild(style);
