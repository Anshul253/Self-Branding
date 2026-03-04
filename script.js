// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
  htmlElement.setAttribute('data-theme', 'light');
}

themeToggle.addEventListener('click', () => {
  // Add transition class for smooth color switch
  htmlElement.style.transition = 'background-color 0.4s ease, color 0.4s ease';

  const currentTheme = htmlElement.getAttribute('data-theme');
  if (currentTheme === 'light') {
    htmlElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
  } else {
    htmlElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }

  // Remove transition after it completes to avoid interfering with other animations
  setTimeout(() => {
    htmlElement.style.transition = '';
  }, 500);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;
    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');

const highlightNav = () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.style.color = 'var(--accent-teal)';
      } else {
        navLink.style.color = '';
      }
    }
  });
};

window.addEventListener('scroll', highlightNav);

// ===== TYPEWRITER EFFECT for hero tagline =====
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const text = tagline.textContent;
  tagline.textContent = '';
  tagline.style.borderRight = '2px solid var(--accent-teal)';
  let i = 0;

  const typeWriter = () => {
    if (i < text.length) {
      tagline.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 40);
    } else {
      // Remove cursor after typing
      setTimeout(() => {
        tagline.style.borderRight = 'none';
      }, 1000);
    }
  };

  // Start after a short delay
  setTimeout(typeWriter, 800);
}

// ===== COUNTER ANIMATION for hero stats =====
const animateNumber = (element, target, suffix = '') => {
  const isFloat = target % 1 !== 0;
  const duration = 2000;
  const startTime = performance.now();

  const updateCounter = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = easeOut * target;

    if (isFloat) {
      element.textContent = current.toFixed(2) + suffix;
    } else {
      element.textContent = Math.floor(current) + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      if (isFloat) {
        element.textContent = target.toFixed(2) + suffix;
      } else {
        element.textContent = target + suffix;
      }
    }
  };

  requestAnimationFrame(updateCounter);
};

// Observe hero stats for animation
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.hero-stat-number');
      statNumbers.forEach(stat => {
        const text = stat.textContent.trim();
        if (text === '4+') {
          animateNumber(stat, 4, '+');
        } else if (text === '2') {
          animateNumber(stat, 2, '');
        } else if (text === '1') {
          animateNumber(stat, 1, '');
        } else if (text === '3.69') {
          animateNumber(stat, 3.69, '');
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

// ===== PARALLAX for hero floating badges =====
document.addEventListener('mousemove', (e) => {
  const badges = document.querySelectorAll('.floating-badge');
  const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

  badges.forEach((badge, index) => {
    const speed = (index + 1) * 5;
    const x = mouseX * speed;
    const y = mouseY * speed;
    badge.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ===== SKILL TAGS HOVER GLOW =====
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'scale(1.08)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = 'scale(1)';
  });
});

// ===== FALLBACK IMAGE =====
const heroImage = document.getElementById('heroImage');
if (heroImage) {
  heroImage.addEventListener('error', function () {
    // Create an SVG placeholder if the image fails to load
    const wrapper = this.parentElement;
    this.style.display = 'none';
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
      position: relative; z-index: 2; width: 100%; height: 100%;
      border-radius: 50%; border: 4px solid var(--bg-primary);
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      display: flex; align-items: center; justify-content: center;
      font-size: 5rem; font-weight: 900;
      background-clip: text; -webkit-background-clip: text;
    `;
    placeholder.innerHTML = `<span style="background: linear-gradient(135deg, #00d4aa, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">AR</span>`;
    wrapper.appendChild(placeholder);
  });
}

console.log('🚀 Anshul Singh Rajput — Portfolio loaded successfully!');
