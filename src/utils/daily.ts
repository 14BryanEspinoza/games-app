import { getDailySeed } from '@models/daily';
import { createSeededRandom } from './randomChoice';

export const createDailyRandom = (date: Date = new Date()): (() => number) =>
  createSeededRandom(getDailySeed(date));
