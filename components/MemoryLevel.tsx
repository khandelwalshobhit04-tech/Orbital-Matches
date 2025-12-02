import React, { useState, useEffect, useCallback } from 'react';
import { LEVEL_DATA } from '../constants';
import { GameCardData, CardType } from '../types';
import Card from './Card';
import Modal from './Modal';
import { soundService } from '../services/soundService';

interface MemoryLevelProps {
  onBack: () => void;
}

const MemoryLevel: React.FC<MemoryLevelProps> = ({ onBack }) => {
  const [cards, setCards] = useState<GameCardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<GameCardData[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [score, setScore] = useState(0);

  // Initialize Game
  const initializeGame = useCallback(() => {
    // Flatten pairs into a single array
    const deck: GameCardData[] = [];
    
    LEVEL_DATA.forEach((item) => {
      // Geometry Card
      deck.push({
        id: `${item.id}-geo`,
        pairId: item.id,
        type: CardType.GEOMETRY,
        content: item.icon as any,
        description: item.geometry,
        isFlipped: false,
        isMatched: false,
      });

      // Hybridization Card
      deck.push({
        id: `${item.id}-hyb`,
        pairId: item.id,
        type: CardType.HYBRIDIZATION,
        content: item.hybridization,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle
    const shuffledDeck = deck.sort(() => Math.random() - 0.5);
    
    setCards(shuffledDeck);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setScore(0);
    setGameWon(false);
    setIsLocked(false);
  }, []);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // Card Click Handler
  const handleCardClick = (clickedCard: GameCardData) => {
    if (isLocked) return;
    
    soundService.playFlip();

    const newCards = cards.map(c => 
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlippedCards = [...flippedCards, clickedCard];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setIsLocked(true);
      checkForMatch(newFlippedCards, newCards);
    }
  };

  const checkForMatch = (currentFlipped: GameCardData[], currentCards: GameCardData[]) => {
    const [card1, card2] = currentFlipped;
    const isMatch = card1.pairId === card2.pairId;

    if (isMatch) {
      setTimeout(() => {
        soundService.playMatch();
        const matchedCards = currentCards.map(c => 
          c.pairId === card1.pairId ? { ...c, isMatched: true, isFlipped: true } : c
        );
        setCards(matchedCards);
        setFlippedCards([]);
        setIsLocked(false);
        setMatches(prev => {
          const newMatches = prev + 1;
          if (newMatches === LEVEL_DATA.length) {
            handleGameWin();
          }
          return newMatches;
        });
        setScore(prev => prev + 100);
      }, 500);
    } else {
      setTimeout(() => {
        soundService.playMismatch();
        const resetCards = currentCards.map(c => 
          c.id === card1.id || c.id === card2.id ? { ...c, isFlipped: false } : c
        );
        setCards(resetCards);
        setFlippedCards([]);
        setIsLocked(false);
        setScore(prev => Math.max(0, prev - 10));
      }, 1000);
    }
    
    setMoves(prev => prev + 1);
  };

  const handleGameWin = () => {
    setTimeout(() => {
      soundService.playWin();
      setGameWon(true);
    }, 500);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <button onClick={onBack} className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 transition-colors border border-slate-700">
            <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white tracking-tight leading-none">
              Level 1
            </h1>
            <span className="text-xs text-indigo-400 font-mono">Memory Match</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700/50 backdrop-blur-sm">
          <div className="flex flex-col items-center sm:flex-row sm:space-x-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Moves</span>
            <span className="text-lg font-mono font-bold text-white">{moves}</span>
          </div>
          <div className="w-px h-8 bg-slate-700"></div>
          <div className="flex flex-col items-center sm:flex-row sm:space-x-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Score</span>
            <span className="text-lg font-mono font-bold text-indigo-400">{score}</span>
          </div>
          <div className="w-px h-8 bg-slate-700"></div>
          <button 
            onClick={initializeGame}
            className="p-1.5 hover:bg-slate-700 rounded-full transition-colors group"
            title="Restart Game"
          >
             <svg className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
             </svg>
          </button>
        </div>
      </header>

      {/* Game Grid */}
      <main className="w-full max-w-4xl relative">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4 md:gap-6 w-full mx-auto">
          {cards.map((card) => (
            <Card 
              key={card.id}
              card={card}
              onClick={handleCardClick}
              disabled={isLocked || card.isMatched || card.isFlipped}
            />
          ))}
        </div>
      </main>

      {/* Instructions / Footer */}
      <footer className="mt-12 text-center text-slate-500 text-sm max-w-md mx-auto">
        <p>Match the <span className="text-indigo-400 font-medium">Molecular Geometry</span> with its corresponding <span className="text-indigo-400 font-medium">Hybridization</span>.</p>
      </footer>

      <Modal 
        isOpen={gameWon}
        score={score}
        moves={moves}
        onRestart={initializeGame}
        onExit={onBack}
        title="Level Complete!"
        message="Your memory of molecular structures is impressive."
      />
    </div>
  );
};

export default MemoryLevel;