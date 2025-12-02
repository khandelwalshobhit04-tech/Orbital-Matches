import React from 'react';
import { GameCardData, CardType } from '../types';

interface CardProps {
  card: GameCardData;
  onClick: (card: GameCardData) => void;
  disabled: boolean;
}

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card);
    }
  };

  return (
    <div
      className={`relative h-32 w-full cursor-pointer perspective-1000 group ${
        card.isMatched ? 'opacity-50 cursor-default' : ''
      }`}
      onClick={handleClick}
    >
      <div
        className={`relative h-full w-full shadow-xl transition-all duration-500 transform-style-3d ${
          card.isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Back of Card (Face Down) */}
        <div className="absolute h-full w-full rounded-xl bg-gradient-to-br from-indigo-600 to-slate-800 p-2 shadow-inner backface-hidden border-2 border-indigo-500/30">
          <div className="h-full w-full rounded-lg border-2 border-dashed border-indigo-400/30 flex items-center justify-center opacity-70">
            <svg 
              className="w-8 h-8 text-indigo-200 animate-pulse" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
        </div>

        {/* Front of Card (Face Up) */}
        <div className="absolute h-full w-full rounded-xl bg-slate-100 p-2 shadow-sm rotate-y-180 backface-hidden border-2 border-slate-300 overflow-hidden flex flex-col items-center justify-center">
          
          {card.type === CardType.GEOMETRY ? (
            <div className="flex flex-col items-center justify-center space-y-2 h-full w-full">
              {/* The Icon is rendered here, passed as a string/node in content but we stored a node in the consts.
                  However, standard JSON data usually keeps strings. 
                  In this app, we will pass the react node directly in creation or look it up.
                  For simplicity, let's assume 'content' holds the node if it's geometry, or we render based on id.
               */}
               <div className="scale-75 transform transition-transform">
                 {/* Render icon based on content if it's a component, otherwise text */}
                 {card.content}
               </div>
               {card.description && (
                 <span className="text-xs text-slate-500 font-mono text-center absolute bottom-1">
                   {card.description}
                 </span>
               )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full w-full bg-slate-50">
               <span className="text-3xl font-bold text-indigo-700 font-mono tracking-tighter">
                {formatHybridization(card.content as string)}
               </span>
               <span className="text-[10px] uppercase tracking-widest text-slate-400 mt-2 font-semibold">
                Hybridization
               </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper to format sp3d2 nicely with superscript
const formatHybridization = (text: string) => {
  // Simple replacement for basic superscripts provided in the source text
  // The source text in constants.tsx uses unicode superscripts (² ³), so we can just render the string.
  return text;
};

export default Card;
