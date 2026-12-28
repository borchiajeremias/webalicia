(() => {
  // Ajustá acá: archivo (en /audio), segundo de inicio (1:25 = 85) y volumen (0 a 1).
  const PISTAS = {
    portada:  { archivo: 'portada.mp3',  titulo: 'Canción de la portada', artista: '', desde: 0, volumen: 0.15 },
    inicio:   { archivo: 'inicio.mp3',   titulo: 'Canción del inicio',    artista: '', desde: 0, volumen: 0.15 },
    historia: { archivo: 'historia.mp3', titulo: 'Nuestra canción',       artista: '', desde: 0, volumen: 0.15 }
  };
  const yo = document.currentScript;
  const p = PISTAS[yo.dataset.pista];
  const audio = new Audio(new URL('../audio/' + p.archivo, yo.src));
  audio.preload = 'auto';

  document.head.insertAdjacentHTML('beforeend', `<style>
    #repro{position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9000;width:220px;display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;border-radius:14px;background:#181818;color:#fff;font:13px Quicksand,sans-serif;text-align:left;box-shadow:0 6px 20px rgba(0,0,0,.4)}
    #repro button{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:#1db954;color:#000;font-size:15px;cursor:pointer}
    #repro div{flex:1;min-width:0}
    #repro b,#repro span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #repro span{color:#aaa;font-size:11px}
    #repro progress{width:100%;height:3px;display:block;margin-top:5px;accent-color:#1db954}
    #tocar{position:fixed;inset:0;z-index:9999;border:0;background:rgba(40,8,60,.85);color:#fff;font:600 20px Quicksand,sans-serif}
    body{padding-bottom:80px}
  </style>`);
  document.body.insertAdjacentHTML('beforeend',
    '<div id="repro"><button aria-label="Reproducir o pausar">▶</button><div><b></b><span></span><progress value="0" max="1"></progress></div></div>');
  const caja = document.getElementById('repro');
  const boton = caja.querySelector('button');
  caja.querySelector('b').textContent = p.titulo;
  caja.querySelector('span').textContent = p.artista;

  // El volumen se maneja con Web Audio porque iPhone ignora audio.volume.
  let ctx;
  function sonar() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const gain = ctx.createGain();
      gain.gain.value = p.volumen;
      ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination);
    }
    ctx.resume();
    return audio.play();
  }
  audio.addEventListener('loadedmetadata', () => audio.currentTime = p.desde, { once: true });
  audio.onplay = () => boton.textContent = '❚❚';
  audio.onpause = () => boton.textContent = '▶';
  audio.onended = () => { audio.currentTime = p.desde; audio.play(); };
  audio.ontimeupdate = () => { if (audio.duration) caja.querySelector('progress').value = audio.currentTime / audio.duration; };
  audio.onerror = () => { caja.querySelector('span').textContent = 'Falta el archivo ' + p.archivo; };
  boton.onclick = () => audio.paused ? sonar() : audio.pause();

  // Los celulares exigen un toque antes de reproducir sonido.
  const capa = document.createElement('button');
  capa.id = 'tocar';
  capa.textContent = 'Tocá para escuchar ♥';
  capa.onclick = () => { capa.remove(); sonar().catch(() => {}); };
  document.body.appendChild(capa);
})();
