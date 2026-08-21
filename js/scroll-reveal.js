// Adaptación vanilla JS del componente ScrollReveal de React Bits.
// Requiere que gsap.min.js y ScrollTrigger.min.js ya estén cargados antes que este script.
 
(function () {
  if (typeof gsap === 'undefined') {
    console.warn('ScrollReveal: falta cargar gsap.min.js antes de scroll-reveal.js');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
 
  // Envuelve cada palabra de los nodos de texto en un <span class="word">,
  // recorriendo también dentro de elementos hijos (como <strong> o <span>)
  // para no romper el formato existente.
  function wrapWords(node) {
    const children = Array.from(node.childNodes);
    children.forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (part.trim() === '') {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'word';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
        wrapWords(child);
      }
    });
  }
 
  window.initScrollReveal = function (el, options = {}) {
    if (!el) return;
 
    const config = {
      scrollContainer: options.scrollContainer ?? window,
      enableBlur: options.enableBlur ?? true,
      baseOpacity: options.baseOpacity ?? 0.1,
      baseRotation: options.baseRotation ?? 3,
      blurStrength: options.blurStrength ?? 4,
      rotationEnd: options.rotationEnd ?? 'bottom bottom',
      wordAnimationEnd: options.wordAnimationEnd ?? 'bottom bottom'
    };
 
    wrapWords(el);
    const scroller = config.scrollContainer;
 
    gsap.fromTo(
      el,
      { transformOrigin: '0% 50%', rotate: config.baseRotation },
      {
        ease: 'none',
        rotate: 0,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: 'top bottom',
          end: config.rotationEnd,
          scrub: true
        }
      }
    );
 
    const wordElements = el.querySelectorAll('.word');
 
    gsap.fromTo(
      wordElements,
      { opacity: config.baseOpacity, willChange: 'opacity' },
      {
        ease: 'none',
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: 'top bottom-=20%',
          end: config.wordAnimationEnd,
          scrub: true
        }
      }
    );
 
    if (config.enableBlur) {
      gsap.fromTo(
        wordElements,
        { filter: `blur(${config.blurStrength}px)` },
        {
          ease: 'none',
          filter: 'blur(0px)',
          stagger: 0.05,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: 'top bottom-=20%',
            end: config.wordAnimationEnd,
            scrub: true
          }
        }
      );
    }
  };
})();