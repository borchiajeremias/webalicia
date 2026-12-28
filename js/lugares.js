// La historia, en orden. Cada bloque es un paso y puede tener uno o varios puntos.
// Coordenadas: en Google Maps, clic derecho sobre el punto y se copian.
// Fotos: guardalas en img/mapa/ y escribí el nombre exacto en "foto".
const PASOS = [
  {
    titulo: 'A la distancia',
    texto: 'Nos conocimos por internet, nos distanciaban 42km y 8 años. Fueron 3 años por chat llenos de recuerdos y conversaciones que voy a recordar siempre',
    foto: 'distancia.jpg',
    puntos: [
      { nombre: 'Yo, en Garín.', coords: [-34.42806300587921, -58.75611069080919] },
      { nombre: 'Vos, en Ciudadela.', coords: [-34.64414696383681, -58.53108202392189] }
    ]
  },
  {
    titulo: 'Donde nos conocimos',
    texto: 'Nuestro lugar especial, te vi con el rabillo del ojo y cuando me abrazaste senti sensaciones que jamas habia sentido, el 8 de enero fue el mejor día de mi vida.',
    foto: 'persona.jpg', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Estación Belgrano C, Buenos Aires', coords: [-34.55800535525548, -58.44995831825016] }
    ]
  },
   {
    titulo: 'Empezó nuestra relación',
    texto: 'Fue un 11 de enero de 2025, desde la caida torpe con los aspersores hasta el beso que nos dimos, esos son mis 7 segundos.',
    foto: 'persona2.jpg', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Plaza Barrancas de Belgrano, Buenos Aires', coords: [-34.560330266418525, -58.4476237824224] }
    ]
  },
    {
    titulo: 'Nuestras primeras cocinadas',
    texto: 'Nuestro lugar especial, te vi con el rabillo del ojo y cuando me abrazaste senti sensaciones que jamas habia sentido, el 8 de enero fue el mejor día de mi vida.',
    foto: 'persona3.jpg', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Muñoz, Ciudadela', coords: [-34.64414696383681, -58.53108202392189] }
    ]
  },
    {
    titulo: 'Primeras fiestas juntos',
    texto: 'Nuestro lugar especial, te vi con el rabillo del ojo y cuando me abrazaste senti sensaciones que jamas habia sentido, el 8 de enero fue el mejor día de mi vida.',
    foto: 'persona4.jpg', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Muñoz', coords: [-34.64414696383681, -58.53108202392189] }
      { nombre: 'Garín.', coords: [-34.42806300587921, -58.75611069080919] },
    ]
  },
    {
    titulo: 'Aniversario y Viaje a Brasil',
    texto: 'Nuestro lugar especial, te vi con el rabillo del ojo y cuando me abrazaste senti sensaciones que jamas habia sentido, el 8 de enero fue el mejor día de mi vida.',
    foto: 'persona5.jpg', // ejemplo: 'belgrano.jpg'
    puntos: [
      { nombre: 'Florianopolis, Brasil', coords: [-27.427170648565117, -48.45852181308231] }
    ]
  },
];
