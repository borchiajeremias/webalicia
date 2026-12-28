// La historia, en orden. Cada bloque es un paso y puede tener uno o varios puntos.
// Coordenadas: en Google Maps, clic derecho sobre el punto y se copian.
// Fotos: guardalas en img/mapa/ y escribí el nombre exacto en "foto".
const PASOS = [
  {
    titulo: 'A la distancia',
    texto: 'Nos conocimos por internet, nos distanciaban 42km y 8 años. Fueron 3 años por chat llenos de recuerdos y conversaciones que voy a recordar siempre',
    foto: 'distancia.jfif',
    puntos: [
      { nombre: 'Yo, en Garín.', coords: [-34.42806300587921, -58.75611069080919] },
      { nombre: 'Vos, en Ciudadela.', coords: [-34.644041879723474, -58.53097940277634] }
    ]
  },
  {
    titulo: 'Donde nos conocimos',
    texto: 'Nuestro lugar especial, te vi con el rabillo del ojo y cuando me abrazaste senti sensaciones que jamas habia sentido, el 8 de enero fue el mejor día de mi vida.',
    foto: 'persona.jfif', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Estación Belgrano C, Buenos Aires', coords: [-34.55800535525548, -58.44995831825016] }
    ]
  }
];
