// Import módulos
import { getRandomWord } from './modules/words.js';
import {
  createKeyboard,
  displayWordPlaceholder,
  updateWordDisplay,
  showHangmanPart,
} from './modules/ui.js';

$(() => {
  // Strict mode
  'use strict';

  // --- Const ---
  const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  // --- Estado del juego ---
  let gameState = {
    secretWord: '',
    guessedLetters: [],
    mistakes: 0,
    maxMistakes: 6,
    score: 0,
  };

  /**
   * Maneja la selección de una letra.
   * @param {jQuery} $btn - El botón presionado.
   * @param {string} letter - La letra seleccionada.
   */

  const handleKeyClick = ($btn, letter) => {
    // Deshabilita el botón
    $btn.prop('disabled', true);
    $btn.addClass('btn-secondary').removeClass('btn-outline-primary');

    // Agrega la letra al array de letras adivinadas
    gameState.guessedLetters.push(letter);

    // Verificación de acierto
    if (gameState.secretWord.includes(letter)) {
      // Acierto
      updateWordDisplay(gameState.secretWord, gameState.guessedLetters);
      checkWin();
    } else {
      // Error
      gameState.mistakes++;
      showHangmanPart(gameState.mistakes);
      checkLoss();
    }
  };

  /**
   * Verifica si el jugador ha ganado.
   */
  const checkWin = () => {
    const isWin = gameState.secretWord
      .split('')
      .every((letter) => gameState.guessedLetters.includes(letter));

    if (isWin) {
      setTimeout(() => alert('¡Felicidades! Has ganado.'), 200);
    }
  };

  /**
   * Verifica si el jugador ha perdido.
   */
  const checkLoss = () => {
    if (gameState.mistakes >= gameState.maxMistakes) {
      setTimeout(() => alert(`Has perdido. La palabra era: ${gameState.secretWord}`), 200);
    }
  };

  /**
   * Inicializa una nueva instancia del juego.
   */
  const initGame = () => {
    // 1. Selecciona una palabra aleatoria
    gameState.secretWord = getRandomWord();
    gameState.guessedLetters = [];
    gameState.mistakes = 0;

    console.log('Palabra seleccionada (Debug):', gameState.secretWord);

    // 2. Configura la interfaz de usuario
    displayWordPlaceholder(gameState.secretWord.length);
    createKeyboard(ALPHABET, handleKeyClick);

    console.log('Juego inicializado correctamente.');
  };

  // Inicia el juego
  initGame();
});
