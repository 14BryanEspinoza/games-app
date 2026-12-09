export interface HangmanWord {
  word: string;
  category: string;
  hint: string;
}

export const HANGMAN_WORDS: readonly HangmanWord[] = [
  {
    word: 'JAVASCRIPT',
    category: 'Programación',
    hint: 'Lenguaje que corre en el navegador',
  },
  {
    word: 'TYPESCRIPT',
    category: 'Programación',
    hint: 'JavaScript con tipos estáticos',
  },
  {
    word: 'COMPONENTE',
    category: 'Programación',
    hint: 'Pieza reutilizable de una interfaz',
  },
  {
    word: 'FUNCION',
    category: 'Programación',
    hint: 'Bloque que recibe datos y devuelve un resultado',
  },
  {
    word: 'VARIABLE',
    category: 'Programación',
    hint: 'Nombre que guarda un valor',
  },
  {
    word: 'BUCLE',
    category: 'Programación',
    hint: 'Estructura que repite instrucciones',
  },
  {
    word: 'ARRAY',
    category: 'Programación',
    hint: 'Lista ordenada de elementos',
  },
  {
    word: 'PROGRAMA',
    category: 'Programación',
    hint: 'Conjunto de instrucciones para una máquina',
  },
  {
    word: 'ALGORITMO',
    category: 'Programación',
    hint: 'Pasos finitos para resolver un problema',
  },
  {
    word: 'INTERFAZ',
    category: 'Programación',
    hint: 'Punto de contacto entre el usuario y el sistema',
  },
  {
    word: 'INTERNET',
    category: 'Tecnología',
    hint: 'Red global de computadoras',
  },
  {
    word: 'NAVEGADOR',
    category: 'Tecnología',
    hint: 'Programa para ver páginas web',
  },
  {
    word: 'SERVIDOR',
    category: 'Tecnología',
    hint: 'Equipo que entrega respuestas',
  },
  { word: 'TECLADO', category: 'Tecnología', hint: 'Periférico para escribir' },
  {
    word: 'PANTALLA',
    category: 'Tecnología',
    hint: 'Superficie donde se ve la imagen',
  },
  {
    word: 'ARCHIVO',
    category: 'Tecnología',
    hint: 'Datos guardados con un nombre',
  },
  {
    word: 'CODIGO',
    category: 'Tecnología',
    hint: 'Instrucciones escritas para una máquina',
  },
  {
    word: 'RED',
    category: 'Tecnología',
    hint: 'Conjunto de equipos conectados',
  },
  {
    word: 'DATO',
    category: 'Tecnología',
    hint: 'Información aislada y sin contexto',
  },
  { word: 'NUBE', category: 'Tecnología', hint: 'Cómputo remoto por internet' },
  {
    word: 'ELEFANTE',
    category: 'Animales',
    hint: 'Mamífero enorme de trompa larga',
  },
  {
    word: 'TORTUGA',
    category: 'Animales',
    hint: 'Reptil lento de caparazón',
  },
  {
    word: 'DELFIN',
    category: 'Animales',
    hint: 'Mamífero marino muy inteligente',
  },
  { word: 'JIRAFA', category: 'Animales', hint: 'Animal alto de cuello largo' },
  {
    word: 'TIBURON',
    category: 'Animales',
    hint: 'Pez depredador de aletas grandes',
  },
  { word: 'AGUILA', category: 'Animales', hint: 'Ave rapaz de gran vista' },
  { word: 'LOBO', category: 'Animales', hint: 'Cánido salvaje que aúlla' },
  { word: 'CABALLO', category: 'Animales', hint: 'Equino que se monta' },
  { word: 'GATO', category: 'Animales', hint: 'Felino doméstico' },
  { word: 'PERRO', category: 'Animales', hint: 'Mejor amigo del humano' },
  { word: 'MEXICO', category: 'Países', hint: 'País de mariachi y tacos' },
  { word: 'ARGENTINA', category: 'Países', hint: 'País del tango y el mate' },
  { word: 'CANADA', category: 'Países', hint: 'País de la hoja de arce' },
  { word: 'BRASIL', category: 'Países', hint: 'País del carnaval y el fútbol' },
  { word: 'CHILE', category: 'Países', hint: 'País largo y angosto del sur' },
  { word: 'PERU', category: 'Países', hint: 'País de Machu Picchu' },
  { word: 'ESPAÑA', category: 'Países', hint: 'País de la península ibérica' },
  { word: 'JAPON', category: 'Países', hint: 'País del sol naciente' },
  { word: 'FRANCIA', category: 'Países', hint: 'País de la torre Eiffel' },
  { word: 'ITALIA', category: 'Países', hint: 'País de la pizza y el coliseo' },
  {
    word: 'PELICULA',
    category: 'Cine',
    hint: 'Obra audiovisual de larga duración',
  },
  { word: 'DIRECTOR', category: 'Cine', hint: 'Quien dirige una filmación' },
  { word: 'GUION', category: 'Cine', hint: 'Texto con diálogos y escenas' },
  { word: 'ACTOR', category: 'Cine', hint: 'Quien interpreta un personaje' },
  {
    word: 'CAMARA',
    category: 'Cine',
    hint: 'Dispositivo que captura imágenes',
  },
  { word: 'MUSICA', category: 'Arte', hint: 'Arte de combinar sonidos' },
  { word: 'ESCENA', category: 'Cine', hint: 'Unidad de una obra dramática' },
  {
    word: 'TEATRO',
    category: 'Arte',
    hint: 'Lugar donde se representa un drama',
  },
  { word: 'NOVELA', category: 'Arte', hint: 'Relato largo de ficción' },
  { word: 'POEMA', category: 'Arte', hint: 'Composición en verso' },
  {
    word: 'MONTAÑA',
    category: 'Naturaleza',
    hint: 'Gran elevación del terreno',
  },
  { word: 'RIO', category: 'Naturaleza', hint: 'Corriente de agua dulce' },
  {
    word: 'BOSQUE',
    category: 'Naturaleza',
    hint: 'Terreno con muchos árboles',
  },
  { word: 'DESIERTO', category: 'Naturaleza', hint: 'Región árida y seca' },
  { word: 'VOLCAN', category: 'Naturaleza', hint: 'Montaña que expulsa lava' },
  { word: 'ISLA', category: 'Naturaleza', hint: 'Tierra rodeada de agua' },
  {
    word: 'CIELO',
    category: 'Naturaleza',
    hint: 'Espacio que vemos sobre nosotros',
  },
  { word: 'MAR', category: 'Naturaleza', hint: 'Gran masa de agua salada' },
  {
    word: 'LLUVIA',
    category: 'Naturaleza',
    hint: 'Agua que cae de las nubes',
  },
  {
    word: 'NIEVE',
    category: 'Naturaleza',
    hint: 'Agua congelada que cae en copos',
  },
];
