import React from 'react';

interface ModalProps {
  isOpen: boolean;
  score: number;
  moves: number;
  onRestart: () => void;
  title?: string;
  message?: string;
  onExit?: () => void;
}

const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  score, 
  moves, 
  onRestart,
  title = "Orbital Match Complete!",
  message = "Excellent work, scientist.",
  onExit
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-md scale-100 transform rounded-2xl bg-slate-800 p-8 text-center shadow-2xl border border-indigo-500/30 animate-in zoom-in-95 duration-300">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-500/20 ring-4 ring-indigo-500/30">
          <svg className="h-10 w-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        </div>
        
        <h2 className="mb-2 text-3xl font-bold text-white tracking-tight">{title}</h2>
        <p className="mb-8 text-slate-400">{message}</p>

        <div className="mb-8 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-700/50 p-4">
            <div className="text-sm text-slate-400 mb-1">Moves/Attempts</div>
            <div className="text-2xl font-bold text-white font-mono">{moves}</div>
          </div>
          <div className="rounded-xl bg-slate-700/50 p-4">
            <div className="text-sm text-slate-400 mb-1">Final Score</div>
            <div className="text-2xl font-bold text-indigo-400 font-mono">{score}</div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-indigo-500/25 active:scale-95"
          >
            Play Again
          </button>
          {onExit && (
            <button
              onClick={onExit}
              className="w-full rounded-xl bg-slate-700 py-4 font-bold text-slate-200 shadow-lg transition-all hover:bg-slate-600 active:scale-95"
            >
              Back to Menu
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;