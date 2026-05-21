// assets/js/global/animations.js
export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Animations
  const heroTl = gsap.timeline();
  heroTl.fromTo(".hero__title", 
    { y: 60, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
  )
  .fromTo(".hero__text", 
    { y: 30, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 
    "-=0.8"
  )
  .fromTo(".hero .btn", 
    { y: 20, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 
    "-=0.6"
  )
  .fromTo(".hero__scroll",
    { opacity: 0 },
    { opacity: 0.7, duration: 1, ease: "power2.out" },
    "-=0.4"
  );

  // Hero Parallax
  gsap.to(".hero", {
    backgroundPosition: "50% 30%",
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // Story Animations
  gsap.fromTo(".story__content > *", 
    { y: 40, opacity: 0 },
    {
      y: 0, 
      opacity: 1, 
      duration: 1, 
      stagger: 0.15, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".story",
        start: "top 75%",
      }
    }
  );

  // Removed parallax for .story__bg-image as requested
  /*
  gsap.to(".story__bg-image", {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
      trigger: ".story",
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  });
  */

  gsap.fromTo(".story__image", 
    { scale: 0.85, opacity: 0, rotation: -2 },
    {
      scale: 1, 
      opacity: 1, 
      rotation: 0,
      duration: 1.5, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".story",
        start: "top 75%",
      }
    }
  );

  // Specials Animations
  gsap.fromTo(".specials__header > *", 
    { y: 30, opacity: 0 },
    {
      y: 0, 
      opacity: 1, 
      duration: 1, 
      stagger: 0.15, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".specials",
        start: "top 80%",
      }
    }
  );

  gsap.fromTo(".product-card", 
    { y: 60, opacity: 0 },
    {
      y: 0, 
      opacity: 1, 
      duration: 1, 
      stagger: 0.15, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".specials__grid",
        start: "top 80%",
      }
    }
  );

  // Promo Animations
  gsap.fromTo(".promo__content > *", 
    { x: -40, opacity: 0 },
    {
      x: 0, 
      opacity: 1, 
      duration: 1, 
      stagger: 0.15, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".promo",
        start: "top 75%",
      }
    }
  );

  gsap.fromTo(".promo__image", 
    { y: 60, opacity: 0 },
    {
      y: 0, 
      opacity: 1, 
      duration: 1.2, 
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".promo",
        start: "top 75%",
      }
    }
  );

  // Features Animations
  gsap.fromTo(".feature-item", 
    { y: 40, opacity: 0 },
    {
      y: 0, 
      opacity: 1, 
      duration: 0.8, 
      stagger: 0.1, 
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".features",
        start: "top 85%",
      }
    }
  );
}