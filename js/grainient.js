(function () {
  const canvas = document.getElementById('grainient');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h;
 
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();
 
  // Paleta violeta de webalicia
  const colors = [
    [192, 111, 230],  // #c06fe6 violeta base
    [180, 100, 217],  // #b464d9
    [230, 160, 250],  // lila claro
    [140, 70, 200]    // violeta oscuro
  ];
 
  let t = 0;
 
  // Textura de grano generada una sola vez y reusada como patrón
  const noiseCanvas = document.createElement('canvas');
  noiseCanvas.width = 256;
  noiseCanvas.height = 256;
  const noiseCtx = noiseCanvas.getContext('2d');
  const imgData = noiseCtx.createImageData(256, 256);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const v = Math.random() * 255;
    imgData.data[i] = v;
    imgData.data[i + 1] = v;
    imgData.data[i + 2] = v;
    imgData.data[i + 3] = 18; // opacidad baja del grano
  }
  noiseCtx.putImageData(imgData, 0, 0);
  const pattern = ctx.createPattern(noiseCanvas, 'repeat');
 
  function draw() {
    t += 0.004;
 
    const cx = w / 2 + Math.cos(t) * w * 0.3;
    const cy = h / 2 + Math.sin(t * 0.8) * h * 0.3;
 
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.8);
    grad.addColorStop(0, `rgb(${colors[2].join(',')})`);
    grad.addColorStop(0.4, `rgb(${colors[0].join(',')})`);
    grad.addColorStop(0.75, `rgb(${colors[1].join(',')})`);
    grad.addColorStop(1, `rgb(${colors[3].join(',')})`);
 
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
 
    const cx2 = w / 2 + Math.sin(t * 1.3) * w * 0.25;
    const cy2 = h / 2 + Math.cos(t * 1.1) * h * 0.25;
    const grad2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(w, h) * 0.5);
    grad2.addColorStop(0, `rgba(${colors[3].join(',')},0.35)`);
    grad2.addColorStop(1, `rgba(${colors[3].join(',')},0)`);
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, w, h);
 
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, w, h);
 
    requestAnimationFrame(draw);
  }
 
  draw();
})();