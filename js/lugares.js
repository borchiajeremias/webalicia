// La historia, en orden. Cada bloque es un paso y puede tener uno o varios puntos.
// Coordenadas: en Google Maps, clic derecho sobre el punto y se copian.
// Fotos: guardalas en img/mapa/ y escribí el nombre exacto en "foto".
const PASOS = [
  {
    titulo: 'A la distancia',
    texto: 'Nos conocimos por internet, nos distanciaban 42km y 8 años.<br> fueron 3 años por chat llenos de recuerdos y conversaciones<br> que voy a recordar siempre',
    foto: '',
    puntos: [
      { nombre: 'Yo, en Garín, Buenos Aires', coords: [-34.42806300587921, -58.75611069080919] },
      { nombre: 'Vos, en Ciudadela, Buenos Aires', coords: [-34.644041879723474, -58.53097940277634] }
    ]
  },
  {
    titulo: 'Donde nos conocimos',
    texto: 'Escribí acá lo que recordás de ese momento.',
    foto: '', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Estación Belgrano C, Buenos Aires', coords: [-34.5577, -58.4494] }
    ]
  }
];
