import type { IconType } from 'react-icons';
import {
  FaHandLizard,
  FaHandPaper,
  FaHandRock,
  FaHandScissors,
  FaHandSpock,
} from 'react-icons/fa';
import type { RpsChoice } from '@models/rps';

export const RPS_CHOICE_LABELS: Record<RpsChoice, string> = {
  rock: 'Piedra',
  paper: 'Papel',
  scissors: 'Tijera',
  lizard: 'Lagarto',
  spock: 'Spock',
};

export const RPS_CHOICE_ICONS: Record<RpsChoice, IconType> = {
  rock: FaHandRock,
  paper: FaHandPaper,
  scissors: FaHandScissors,
  lizard: FaHandLizard,
  spock: FaHandSpock,
};
