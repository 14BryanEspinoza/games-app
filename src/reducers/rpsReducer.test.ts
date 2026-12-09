import { describe, expect, it } from 'vitest';
import type { Outcome } from '@models/game';
import type { RpsChoice, RpsState } from '@models/rps';
import {
  createRpsState,
  isRpsOver,
  resolveRps,
  rpsReducer,
  type RpsAction,
} from '@reducers/rpsReducer';

const BEATS: Record<RpsChoice, readonly RpsChoice[]> = {
  rock: ['scissors', 'lizard'],
  paper: ['rock', 'spock'],
  scissors: ['paper', 'lizard'],
  lizard: ['paper', 'spock'],
  spock: ['rock', 'scissors'],
};

const ALL_CHOICES: readonly RpsChoice[] = [
  'rock',
  'paper',
  'scissors',
  'lizard',
  'spock',
];

const makeState = (overrides: Partial<RpsState> = {}): RpsState => ({
  ...createRpsState('classic'),
  ...overrides,
});

describe('resolveRps', () => {
  it('resolves draws for identical choices', () => {
    for (const choice of ALL_CHOICES) {
      expect(resolveRps(choice, choice)).toBe('draw');
    }
  });

  it('covers the full win table', () => {
    for (const player of ALL_CHOICES) {
      for (const computer of ALL_CHOICES) {
        const expected: Outcome =
          player === computer
            ? 'draw'
            : BEATS[player].includes(computer)
              ? 'win'
              : 'loss';

        expect(resolveRps(player, computer)).toBe(expected);
      }
    }
  });
});

describe('createRpsState', () => {
  it('starts with zeroed counters and no rounds', () => {
    expect(createRpsState('advanced')).toEqual({
      mode: 'advanced',
      format: 'endless',
      playerScore: 0,
      computerScore: 0,
      currentStreak: 0,
      bestStreak: 0,
      rounds: [],
    });
  });

  it('keeps the requested format', () => {
    expect(createRpsState('classic', 'best-of-5').format).toBe('best-of-5');
  });
});

describe('rpsReducer', () => {
  describe('round/play', () => {
    it('records a winning round and grows the streak', () => {
      const state = makeState();

      const next = rpsReducer(state, {
        type: 'round/play',
        player: 'rock',
        computer: 'scissors',
      });

      expect(next).not.toBe(state);
      expect(next.playerScore).toBe(1);
      expect(next.computerScore).toBe(0);
      expect(next.currentStreak).toBe(1);
      expect(next.bestStreak).toBe(1);
      expect(next.rounds).toHaveLength(1);
      expect(next.rounds[0]).toEqual({
        player: 'rock',
        computer: 'scissors',
        outcome: 'win',
      });
      expect(state.rounds).toHaveLength(0);
    });

    it('records a losing round and resets the streak', () => {
      const state = makeState({ currentStreak: 3, bestStreak: 3 });

      const next = rpsReducer(state, {
        type: 'round/play',
        player: 'rock',
        computer: 'paper',
      });

      expect(next.playerScore).toBe(0);
      expect(next.computerScore).toBe(1);
      expect(next.currentStreak).toBe(0);
      expect(next.bestStreak).toBe(3);
      expect(next.rounds[0].outcome).toBe('loss');
    });

    it('records a draw without scoring and resets the streak', () => {
      const state = makeState({ currentStreak: 2, bestStreak: 2 });

      const next = rpsReducer(state, {
        type: 'round/play',
        player: 'scissors',
        computer: 'scissors',
      });

      expect(next.playerScore).toBe(0);
      expect(next.computerScore).toBe(0);
      expect(next.currentStreak).toBe(0);
      expect(next.bestStreak).toBe(2);
      expect(next.rounds[0].outcome).toBe('draw');
    });

    it('keeps the best streak across consecutive wins and a loss', () => {
      let state = createRpsState('advanced');

      state = rpsReducer(state, {
        type: 'round/play',
        player: 'rock',
        computer: 'lizard',
      });
      state = rpsReducer(state, {
        type: 'round/play',
        player: 'spock',
        computer: 'scissors',
      });

      expect(state.currentStreak).toBe(2);
      expect(state.bestStreak).toBe(2);

      state = rpsReducer(state, {
        type: 'round/play',
        player: 'rock',
        computer: 'spock',
      });

      expect(state.currentStreak).toBe(0);
      expect(state.bestStreak).toBe(2);
      expect(state.playerScore).toBe(2);
      expect(state.computerScore).toBe(1);
    });

    it('keeps previous rounds untouched when appending', () => {
      const first = rpsReducer(createRpsState('classic'), {
        type: 'round/play',
        player: 'paper',
        computer: 'rock',
      });
      const previousRound = first.rounds[0];

      const second = rpsReducer(first, {
        type: 'round/play',
        player: 'rock',
        computer: 'paper',
      });

      expect(second.rounds).toHaveLength(2);
      expect(second.rounds[0]).toBe(previousRound);
      expect(second.rounds[1]).toEqual({
        player: 'rock',
        computer: 'paper',
        outcome: 'loss',
      });
    });

    it('ignores advanced choices in classic mode', () => {
      const state = makeState();

      expect(
        rpsReducer(state, {
          type: 'round/play',
          player: 'lizard',
          computer: 'rock',
        }),
      ).toBe(state);
      expect(
        rpsReducer(state, {
          type: 'round/play',
          player: 'rock',
          computer: 'spock',
        }),
      ).toBe(state);
    });

    it('accepts advanced choices in advanced mode', () => {
      const state = createRpsState('advanced');

      const next = rpsReducer(state, {
        type: 'round/play',
        player: 'lizard',
        computer: 'spock',
      });

      expect(next).not.toBe(state);
      expect(next.rounds[0].outcome).toBe('win');
    });
  });

  describe('rps/reset', () => {
    it('resets counters and rounds but keeps the mode', () => {
      const state = rpsReducer(createRpsState('advanced'), {
        type: 'round/play',
        player: 'lizard',
        computer: 'paper',
      });

      const next = rpsReducer(state, { type: 'rps/reset' });

      expect(next).toEqual({
        mode: 'advanced',
        format: 'endless',
        playerScore: 0,
        computerScore: 0,
        currentStreak: 0,
        bestStreak: 0,
        rounds: [],
      });
    });

    it('keeps the current format when resetting', () => {
      const state = rpsReducer(createRpsState('classic', 'best-of-5'), {
        type: 'round/play',
        player: 'paper',
        computer: 'rock',
      });

      const next = rpsReducer(state, { type: 'rps/reset' });

      expect(next.format).toBe('best-of-5');
      expect(next.playerScore).toBe(0);
    });

    it('returns the same object when the state is already empty', () => {
      const state = makeState({ mode: 'advanced' });

      expect(rpsReducer(state, { type: 'rps/reset' })).toBe(state);
    });
  });

  it('falls through to the exhaustiveness guard for unknown actions', () => {
    const state = makeState();
    const unknown = { type: 'rps/unknown' } as unknown as RpsAction;

    expect(rpsReducer(state, unknown)).toBe(unknown);
  });
});

describe('best of 5', () => {
  const winRound = (state: RpsState): RpsState =>
    rpsReducer(state, {
      type: 'round/play',
      player: 'paper',
      computer: 'rock',
    });

  it('ends once a player reaches three wins', () => {
    let state = createRpsState('classic', 'best-of-5');

    for (let index = 0; index < 3; index += 1) {
      expect(isRpsOver(state)).toBe(false);
      state = winRound(state);
    }

    expect(state.playerScore).toBe(3);
    expect(isRpsOver(state)).toBe(true);
  });

  it('ignores rounds after the match is over', () => {
    let state = createRpsState('classic', 'best-of-5');

    for (let index = 0; index < 3; index += 1) {
      state = winRound(state);
    }

    expect(
      rpsReducer(state, {
        type: 'round/play',
        player: 'paper',
        computer: 'rock',
      }),
    ).toBe(state);
  });

  it('never ends the endless format', () => {
    let state = createRpsState('classic');

    for (let index = 0; index < 5; index += 1) {
      state = winRound(state);
    }

    expect(state.playerScore).toBe(5);
    expect(isRpsOver(state)).toBe(false);
  });

  it('switches format and clears the counters', () => {
    const played = winRound(createRpsState('classic'));

    const next = rpsReducer(played, {
      type: 'rps/format',
      format: 'best-of-5',
    });

    expect(next.format).toBe('best-of-5');
    expect(next.playerScore).toBe(0);
    expect(next.rounds).toEqual([]);
  });
});
