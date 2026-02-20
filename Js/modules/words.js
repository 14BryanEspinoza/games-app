/**
 * Módulo de Palabras
 * Contiene el diccionario y la lógica de selección aleatoria.
 */

const WORDS = [
  'JAVASCRIPT',
  'BOOTSTRAP',
  'JQUERY',
  'FRONTEND',
  'PROGRAMACION',
  'DESARROLLO',
  'INTERFAZ',
  'ESTRUCTURA',
  'COMPONENTE',
  'MODULAR',
];

/**
 * Retorna una palabra aleatoria del diccionario.
 * @returns {string}
 */
export const getRandomWord = () => {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex];
};
