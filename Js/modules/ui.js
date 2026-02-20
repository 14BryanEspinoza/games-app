/**
 * Módulo de UI
 * Maneja la interacción directa con el DOM.
 */

// Constantes
const $keyboard = $('#keyboard');
const $wordContainer = $('#wordContainer');

/**
 * Genera el teclado virtual dinámicamente.
 * @param {string[]} alphabet - Array de letras.
 * @param {Function} onKeyClick - Callback al presionar una tecla.
 */

export const createKeyboard = (alphabet, onKeyClick) => {
  // Limpia el teclado
  $keyboard.empty();

  // Crea el teclado
  alphabet.forEach((letter) => {
    // Crea el botón
    const $button = $('<button>')
      .addClass('btn btn-outline-primary keyboard-key')
      .text(letter)
      .attr('aria-label', `Letra ${letter}`)
      .on('click', function () {
        onKeyClick($(this), letter);
      });

    // Agrega los botones al contenedor
    $keyboard.append($button);
  });
};

/**
 * Muestra los guiones iniciales de la palabra secreta.
 * @param {number} length - Longitud de la palabra.
 */

export const displayWordPlaceholder = (length) => {
  // Limpia el contenedor
  $wordContainer.empty();

  // Crea los guiones
  for (let i = 0; i < length; i++) {
    const $span = $('<span>')
      .addClass('word-letter')
      .text('_');

    // Agrega los guiones al contenedor
    $wordContainer.append($span);
  }
};

/**
 * Actualiza la visualización de la palabra con las letras acertadas.
 * @param {string} word - La palabra secreta.
 * @param {string[]} guessedLetters - Array de letras adivinadas.
 */

export const updateWordDisplay = (word, guessedLetters) => {
  // Limpia el contenedor
  $wordContainer.empty();

  // Actualiza la visualización de la palabra
  word.split('').forEach((letter) => {
    // Verifica si la letra ha sido adivinada
    const isGuessed = guessedLetters.includes(letter);

    // Crea el span con la letra o guion
    const $span = $('<span>')
      .addClass('word-letter')
      .toggleClass('word-letter--guessed', isGuessed)
      .text(isGuessed ? letter : '_');

    // Agrega el span al contenedor
    $wordContainer.append($span);
  });
};

/**
 * Muestra una parte del ahorcado según el número de errores.
 * @param {number} mistakes - Número actual de errores.
 */

export const showHangmanPart = (mistakes) => {
  // Array de partes del ahorcado
  const parts = ['head', 'body', 'arm-l', 'arm-r', 'leg-l', 'leg-r'];

  // Muestra la parte correspondiente según el número de errores
  if (mistakes > 0 && mistakes <= parts.length) {
    const partClass = parts[mistakes - 1];

    // Remueve la clase d-none para mostrar la parte
    $(`.svg-part.${partClass}`).removeClass('d-none');
  }
};

/**
 * Actualiza el marcador en la interfaz.
 * @param {number} score - Puntuación actual.
 */

export const updateScoreDisplay = (score) => {
  // Actualiza el marcador
  $('#score').text(score);
};

/**
 * Resetea el dibujo del ahorcado (oculta todas las partes).
 */

export const resetHangmanVisual = () => {
  // Ocultamos las partes dinámicas del cuerpo
  $(
    '.svg-part.head, .svg-part.body, .svg-part.arm-l, .svg-part.arm-r, .svg-part.leg-l, .svg-part.leg-r'
  ).addClass('d-none');
};

/**
 * Muestra el modal de fin de juego con contenido dinámico.
 * @param {Object} config - Configuración del modal (title, message, icon, type).
 */

export const showGameModal = ({ title, message, icon, type }) => {
  // Selecciona el modal
  const $modalEl = $('#gameModal');
  const $modalContent = $modalEl.find('.modal-content');

  // Actualiza el contenido
  $('#modalTitle').html(title);
  $('#modalMessage').html(message);
  $('#modalIcon').html(icon);

  // Limpia clases anteriores y añade la nueva
  $modalContent.removeClass('modal-win modal-loss').addClass(`modal-${type}`);

  // Muestra el modal usando la API de Bootstrap
  const modalInstance = window.bootstrap.Modal.getOrCreateInstance($modalEl[0]);
  modalInstance.show();
};
