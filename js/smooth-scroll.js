// Inicializa scroll suave (con inercia) usando Lenis.
// Si GSAP + ScrollTrigger están cargados en la página, se sincroniza con ellos
// para que efectos como ScrollReveal sigan funcionando correctamente.

(function () {
  if (typeof Lenis === 'undefined') {
    console.warn('Smooth scroll: falta cargar lenis.min.js antes de smooth-scroll.js');
    return;
  }

  const lenis = new Lenis({
    duration: 5,          // más alto = scroll más "lento y suave"
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5
  });

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    // Sincroniza Lenis con el motor de animación de GSAP para que
    // ScrollReveal y cualquier otra animación por scroll no se desfasen.
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  window.lenis = lenis;
})();