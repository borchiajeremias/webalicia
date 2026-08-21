// Efecto de texto formado por partículas que convergen desde posiciones aleatorias.
// Vanilla JS, canvas 2D puro, sin dependencias externas.

export function initParticleText(container, options = {}) {
  const config = {
    text: options.text ?? 'Hello',
    fontFamily: options.fontFamily ?? "'Agbalumo', sans-serif",
    color: options.color ?? '#f0f8ff', // aliceblue
    particleSize: options.particleSize ?? 1.6,
    density: options.density ?? 3,       // cada cuántos px se toma una muestra (menor = más partículas)
    ease: options.ease ?? 0.08,          // velocidad de acercamiento al destino
    mouseRadius: options.mouseRadius ?? 60,
    mouseForce: options.mouseForce ?? 25
  };

  const canvas = document.createElement('canvas');
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let particles = [];
  let width, height, dpr;
  let mouse = { x: -9999, y: -9999 };
  let animationId = null;

  function buildParticles() {
    dpr = window.devicePixelRatio || 1;
    width = container.clientWidth;
    height = container.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Canvas auxiliar para medir dónde caen los píxeles del texto
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const offCtx = off.getContext('2d');

    // Ajusta el tamaño de fuente para que el texto entre en el ancho disponible
    let fontSize = height * 0.6;
    offCtx.font = `900 ${fontSize}px ${config.fontFamily}`;
    let textWidth = offCtx.measureText(config.text).width;
    const maxWidth = width * 0.92;
    if (textWidth > maxWidth) {
      fontSize *= maxWidth / textWidth;
    }

    offCtx.clearRect(0, 0, width, height);
    offCtx.fillStyle = '#fff';
    offCtx.font = `900 ${fontSize}px ${config.fontFamily}`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(config.text, width / 2, height / 2);

    const imgData = offCtx.getImageData(0, 0, width, height).data;

    particles = [];
    for (let y = 0; y < height; y += config.density) {
      for (let x = 0; x < width; x += config.density) {
        const alpha = imgData[(y * width + x) * 4 + 3];
        if (alpha > 128) {
          particles.push({
            tx: x,
            ty: y,
            x: Math.random() * width,
            y: Math.random() * height,
            seed: Math.random() * Math.PI * 2
          });
        }
      }
    }
  }

  function onMouseMove(e) {
    const rect = container.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }
  function onMouseLeave() {
    mouse.x = -9999;
    mouse.y = -9999;
  }

  container.addEventListener('mousemove', onMouseMove);
  container.addEventListener('mouseleave', onMouseLeave);

  let t = 0;
  function animate() {
    t += 0.02;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = config.color;

    for (const p of particles) {
      // Movimiento orgánico sutil una vez que llega a destino
      const floatX = Math.sin(t + p.seed) * 0.6;
      const floatY = Math.cos(t + p.seed) * 0.6;

      let targetX = p.tx + floatX;
      let targetY = p.ty + floatY;

      // Repulsión del mouse
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < config.mouseRadius) {
        const force = (config.mouseRadius - dist) / config.mouseRadius;
        targetX += (dx / (dist || 1)) * force * config.mouseForce;
        targetY += (dy / (dist || 1)) * force * config.mouseForce;
      }

      p.x += (targetX - p.x) * config.ease;
      p.y += (targetY - p.y) * config.ease;

      ctx.beginPath();
      ctx.arc(p.x, p.y, config.particleSize, 0, Math.PI * 2);
      ctx.fill();
    }

    animationId = requestAnimationFrame(animate);
  }

  async function start() {
    try {
      await document.fonts.ready;
    } catch (e) {
      // sigue igual si falla, usa la fuente de respaldo disponible
    }
    buildParticles();
    animate();
  }
  start();

  let resizeTimeout;
  const ro = new ResizeObserver(() => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(buildParticles, 150);
  });
  ro.observe(container);

  return function dispose() {
    cancelAnimationFrame(animationId);
    ro.disconnect();
    container.removeEventListener('mousemove', onMouseMove);
    container.removeEventListener('mouseleave', onMouseLeave);
    canvas.remove();
  };
}