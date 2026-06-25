document.addEventListener("DOMContentLoaded", () => {
  // 1. Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Optional: only animate once
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll('.animate-up');
  animateElements.forEach(el => observer.observe(el));

  // 2. 3D Tilt Effect for Cards
  const cards = document.querySelectorAll('.card, .portfolio-item, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', handleTilt);
    card.addEventListener('mouseleave', resetTilt);
  });

  function handleTilt(e) {
    const card = this;
    const cardRect = card.getBoundingClientRect();
    const cardWidth = cardRect.width;
    const cardHeight = cardRect.height;

    // Calculate mouse position relative to the center of the card
    const mouseX = e.clientX - cardRect.left;
    const mouseY = e.clientY - cardRect.top;

    // Calculate rotation (-10 to 10 degrees max)
    const rotateY = ((mouseX / cardWidth) - 0.5) * 15;
    const rotateX = ((mouseY / cardHeight) - 0.5) * -15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = 'transform 0.1s ease'; // Fast transition for following mouse
  }

  function resetTilt(e) {
    const card = this;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    card.style.transition = 'transform 0.5s ease'; // Slower transition for returning to rest
  }

  // 3. Mobile Menu Toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // 4. Back to Top Button
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 5. Coverflow Carousel Logic
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const items = document.querySelectorAll('.coverflow-item');

  if (prevBtn && nextBtn && items.length > 0) {
    let currIndex = 0;

    function updateCoverflow() {
      items.forEach((item, i) => {
        item.className = 'coverflow-item'; // Reset classes

        if (i === currIndex) {
          item.classList.add('active');
        } else if (i === (currIndex - 1 + items.length) % items.length) {
          item.classList.add('prev');
        } else if (i === (currIndex + 1) % items.length) {
          item.classList.add('next');
        } else {
          item.classList.add('hidden');
        }
      });
    }

    nextBtn.addEventListener('click', () => {
      currIndex = (currIndex + 1) % items.length;
      updateCoverflow();
    });

    prevBtn.addEventListener('click', () => {
      currIndex = (currIndex - 1 + items.length) % items.length;
      updateCoverflow();
    });

    // Initialize
    updateCoverflow();
  }
});
