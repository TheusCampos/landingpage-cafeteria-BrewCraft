// assets/js/global/navigation.js
export function initNavigation() {
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const headerNav = document.getElementById('header-nav');
  const navLinks = document.querySelectorAll('.header__link');
  
  // Mobile Menu Toggle
  if (mobileMenuBtn && headerNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isActive = headerNav.classList.toggle('active');
      mobileMenuBtn.setAttribute('aria-expanded', isActive);
      
      // Toggle icon between menu and x
      const icon = mobileMenuBtn.querySelector('i');
      if (isActive) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        headerNav.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.querySelector('i').setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
      header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
      header.style.padding = '1rem 0';
    } else {
      header.style.backgroundColor = 'transparent';
      header.style.borderBottom = '1px solid transparent';
      header.style.padding = '1.5rem 0';
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}