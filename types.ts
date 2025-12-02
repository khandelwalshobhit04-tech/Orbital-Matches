import React from 'react';

export enum CardType {
  GEOMETRY = 'GEOMETRY',
  HYBRIDIZATION = 'HYBRIDIZATION'
}

export interface GameCardData {
  id: string; // Unique ID for React keys
  pairId: string; // ID to check for matches (e.g., 'linear')
  type: CardType;
  content: string | React.ReactNode; // Text content or label
  description?: string; // Extra info like bond angles
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: GameCardData[];
  flippedCards: GameCardData[];
  matchedPairs: number;
  moves: number;
  score: number;
  isLocked: boolean;
  gameStatus: 'idle' | 'playing' | 'won';
}

export interface MoleculeData {
  id: string;
  formula: string;
  name: string;
  hybridization: string;
  bondAngle: string;
  icon: React.ReactNode;
}
