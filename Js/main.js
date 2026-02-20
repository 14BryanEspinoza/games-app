// Import módulos
import { getRandomWord } from './modules/words.js';
import {
  createKeyboard,
  displayWordPlaceholder,
  updateWordDisplay,
  showHangmanPart,
  updateScoreDisplay,
  resetHangmanVisual,
  showGameModal,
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
      // Incrementar puntuación
      gameState.score += 100;
      updateScoreDisplay(gameState.score);

      showGameModal({
        title: '¡Victoria!',
        message: `¡Increíble! Has adivinado la palabra: <strong>${gameState.secretWord}</strong>`,
        icon: '🏆',
        type: 'win',
      });
    }
  };

  /**
   * Verifica si el jugador ha perdido.
   */
  const checkLoss = () => {
    if (gameState.mistakes >= gameState.maxMistakes) {
      showGameModal({
        title: 'Fin de la Partida',
        message: `Te has quedado sin intentos. La palabra era: <strong>${gameState.secretWord}</strong>`,
        icon: '💀',
        type: 'loss',
      });
    }
  };

  /**
   * Maneja el reinicio del juego.
   */
  const handleReset = () => {
    initGame();
  };

  /**
   * Inicializa una nueva instancia del juego.
   */
  const initGame = () => {
    // 1. Datos iniciales
    gameState.secretWord = getRandomWord();
    gameState.guessedLetters = [];
    gameState.mistakes = 0;

    // 2. Configura la interfaz de usuario
    displayWordPlaceholder(gameState.secretWord.length);
    createKeyboard(ALPHABET, handleKeyClick);
    resetHangmanVisual();
    updateScoreDisplay(gameState.score);
  };

  // --- Eventos ---
  $('#btnReset').on('click', handleReset);
  $('#btnModalReset').on('click', handleReset);

  // Inicia el juego
  initGame();
});
