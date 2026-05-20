// assets/js/global/navigation.js
export function initNavigation() {
  const header = document.getElementById('header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
      header.style.padding = '1rem 0';
    } else {
      header.style.backgroundColor = 'transparent';
      header.style.boxShadow = 'none';
      header.style.padding = '2rem 0';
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