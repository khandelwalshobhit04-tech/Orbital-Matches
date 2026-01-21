
import React, { useState, useEffect } from 'react';
import { LEVEL_DATA, ORBITAL_ICONS } from '../constants';
import Modal from './Modal';
import { soundService } from '../services/soundService';
import MoleculeViewer from './MoleculeViewer';

interface LabLevelProps {
  onBack: () => void;
}

const LabLevel: React.FC<LabLevelProps> = ({ onBack }) => {
  // Initialize questions in random order
  const [questions, setQuestions] = useState(() => [...LEVEL_DATA].sort(() => Math.random() - 0.5));
  
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  
  // Orbital selections
  const [sCount, setSCount] = useState(0);
  const [pCount, setPCount] = useState(0);
  const [dCount, setDCount] = useState(0);
  
  const [feedback, setFeedback] = useState<'idle' | 'success' | 'error'>('idle');

  // Reset selection when round changes
  useEffect(() => {
    setSCount(0);
    setPCount(0);
    setDCount(0);
    setFeedback('idle');
  }, [currentRound]);

  // Construct current hybridization string
  const getHybridizationString = () => {
    if (sCount === 0 && pCount === 0 && dCount === 0) return "—";
    
    // Check if it matches 's', 'p' (just for display if supported)
    if (sCount === 1 && pCount === 0 && dCount === 0) return "s";
    if (sCount === 0 && pCount >= 1 && dCount === 0) return "p";
    if (sCount === 0 && pCount === 0 && dCount >= 1) return "d";

    let str = "";
    if (sCount > 0) str += "s";
    if (pCount > 0) str += pCount > 1 ? `p${superscript(pCount)}` : "p";
    if (dCount > 0) str += dCount > 1 ? `d${superscript(dCount)}` : "d";
    
    return str;
  };

  const superscript = (num: number) => {
    return num === 2 ? '²' : num === 3 ? '³' : num;
  };

  const currentHybridString = getHybridizationString();
  
  // Use the randomized array instead of the static LEVEL_DATA
  const getCurrentTarget = () => questions[currentRound];

  const handleSynthesize = () => {
    const target = getCurrentTarget();
    
    const correctS = 1;
    let correctP = 0;
    let correctD = 0;
    
    if (target.hybridization.includes('p³')) correctP = 3;
    else if (target.hybridization.includes('p²')) correctP = 2;
    else if (target.hybridization.includes('p')) correctP = 1;
    
    if (target.hybridization.includes('d²')) correctD = 2;
    else if (target.hybridization.includes('d')) correctD = 1;
    
    if (sCount === correctS && pCount === correctP && dCount === correctD) {
      // Success
      soundService.playMatch();
      setFeedback('success');
      setScore(prev => prev + 200);
    } else {
      // Failure
      soundService.playMismatch();
      setFeedback('error');
      setAttempts(prev => prev + 1);
      setScore(prev => Math.max(0, prev - 20));
      setTimeout(() => setFeedback('idle'), 1000);
    }
  };

  const handleNextRound = () => {
    if (currentRound < questions.length - 1) {
      setCurrentRound(prev => prev + 1);
    } else {
      soundService.playWin();
      setGameWon(true);
    }
  };

  const toggleS = () => {
    if (feedback === 'success') return;
    soundService.playFlip();
    setSCount(prev => prev === 0 ? 1 : 0);
  };
  
  const toggleP = (index: number) => {
    if (feedback === 'success') return;
    soundService.playFlip();
    if (index < pCount) {
        setPCount(index);
    } else {
        setPCount(index + 1);
    }
  };
  
  const toggleD = (index: number) => {
    if (feedback === 'success') return;
    soundService.playFlip();
    if (index < dCount) {
        setDCount(index);
    } else {
        setDCount(index + 1);
    }
  };

  const restartGame = () => {
    setCurrentRound(0);
    setScore(0);
    setAttempts(0);
    setGameWon(false);
    setSCount(0);
    setPCount(0);
    setDCount(0);
    // Reshuffle questions on restart
    setQuestions([...LEVEL_DATA].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-5xl px-4 flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <button onClick={onBack} className="bg-slate-800 p-2 rounded-lg hover:bg-slate-700 transition-colors border border-slate-700">
            <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white tracking-tight leading-none">
              Part 2
            </h1>
            <span className="text-xs text-indigo-400 font-mono">Hybridization Lab</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700/50 backdrop-blur-sm">
           <div className="flex flex-col items-center sm:flex-row sm:space-x-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Round</span>
            <span className="text-lg font-mono font-bold text-white">{currentRound + 1}/{questions.length}</span>
          </div>
          <div className="w-px h-8 bg-slate-700"></div>
          <div className="flex flex-col items-center sm:flex-row sm:space-x-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Score</span>
            <span className="text-lg font-mono font-bold text-indigo-400">{score}</span>
          </div>
        </div>
      </header>

      {/* Main Lab Interface */}
      <main className="w-full max-w-5xl px-4">
        {/* Target Display */}
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <svg className="w-32 h-32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-24 h-24 bg-slate-900 rounded-full p-3 ring-4 ring-indigo-500/20 shadow-inner flex items-center justify-center shrink-0">
              <div className="w-full h-full text-white">
                {getCurrentTarget()?.icon}
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-sm uppercase tracking-widest text-indigo-400 font-bold mb-1">Target Geometry</h2>
              <div className="text-3xl font-bold text-white mb-2">{getCurrentTarget()?.geometry}</div>
              <p className="text-slate-400">Select the atomic orbitals required to form this geometry.</p>
            </div>
          </div>
        </div>

        {/* Orbital Mixer */}
        <div className={`bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl transition-all duration-300 ${feedback === 'error' ? 'ring-2 ring-red-500 shake' : feedback === 'success' ? 'ring-2 ring-emerald-500' : ''}`}>
           
           {/* Grid Layout for Controls and Visualization */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-6">
               
               {/* Column 1: Orbital Controls */}
               <div className={`flex flex-col justify-center py-4 transition-opacity duration-300 ${feedback === 'success' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                   <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-8 text-center">Atomic Orbital Bank</h3>
                   
                   {/* S Row */}
                   <div className="flex items-center justify-center mb-6 gap-4">
                     <div className="w-16 text-right font-mono text-slate-500 font-bold text-xl">s</div>
                     <button 
                        onClick={toggleS}
                        className={`w-16 h-16 rounded-full border-2 transition-all p-2 ${sCount > 0 ? 'bg-yellow-500/20 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)] scale-110' : 'bg-slate-900 border-slate-700 hover:border-slate-500 grayscale opacity-50'}`}
                     >
                       {ORBITAL_ICONS.s}
                     </button>
                     <div className="w-16 h-16 opacity-0 hidden sm:block"></div>
                     <div className="w-16 h-16 opacity-0 hidden sm:block"></div>
                   </div>

                   {/* P Row */}
                   <div className="flex items-center justify-center mb-6 gap-4">
                     <div className="w-16 text-right font-mono text-slate-500 font-bold text-xl">p</div>
                     {[0, 1, 2].map((i) => (
                       <button 
                          key={`p-${i}`}
                          onClick={() => toggleP(i)}
                          className={`w-16 h-16 rounded-full border-2 transition-all p-2 ${pCount > i ? 'bg-blue-500/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] scale-110' : 'bg-slate-900 border-slate-700 hover:border-slate-500 grayscale opacity-50'}`}
                       >
                         {ORBITAL_ICONS.p}
                       </button>
                     ))}
                   </div>

                   {/* D Row */}
                   <div className="flex items-center justify-center gap-4">
                     <div className="w-16 text-right font-mono text-slate-500 font-bold text-xl">d</div>
                     {[0, 1].map((i) => (
                       <button 
                          key={`d-${i}`}
                          onClick={() => toggleD(i)}
                          className={`w-16 h-16 rounded-full border-2 transition-all p-2 ${dCount > i ? 'bg-red-500/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)] scale-110' : 'bg-slate-900 border-slate-700 hover:border-slate-500 grayscale opacity-50'}`}
                       >
                         {ORBITAL_ICONS.d}
                       </button>
                     ))}
                     <div className="w-16 h-16 opacity-0 hidden sm:block"></div>
                   </div>
               </div>

               {/* Column 2: 3D Visualization Area */}
               <div className="relative flex flex-col items-center justify-center h-full min-h-[400px] bg-slate-900 rounded-2xl border border-slate-700 shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)] overflow-hidden group">
                 
                 {/* Decorative Background Grid */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900 pointer-events-none"></div>

                 <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-800/50 px-4 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-md">
                   <div className={`w-2 h-2 rounded-full animate-pulse ${feedback === 'success' ? 'bg-emerald-500' : 'bg-indigo-500'}`}></div>
                   <span className="text-xs font-bold text-indigo-200 uppercase tracking-widest">
                     {feedback === 'success' ? 'Stability Confirmed' : 'Interactive 3D View'}
                   </span>
                 </div>
                 
                 {/* 3D Viewer Component */}
                 <div className="relative w-full h-[300px] z-10 animate-in zoom-in duration-500">
                    {currentHybridString !== '—' ? (
                       <MoleculeViewer hybridization={currentHybridString} />
                    ) : (
                       <div className="w-full h-full flex flex-col items-center justify-center opacity-50">
                          <div className="w-48 h-48 flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-full bg-slate-800/20">
                             <span className="text-slate-600 text-sm font-mono uppercase tracking-widest text-center px-4">Awaiting<br/>Orbital Input</span>
                           </div>
                       </div>
                    )}
                 </div>

                 {/* Hybridization String */}
                 <div className="relative z-10 perspective-1000 mt-4 mb-4">
                    <div 
                       className={`
                         text-5xl font-black font-mono tracking-tighter transition-all duration-300 select-none
                         ${feedback === 'success' ? 'text-emerald-300' : feedback === 'error' ? 'text-rose-300' : 'text-white'}
                       `}
                       style={{
                         textShadow: feedback === 'success' 
                           ? '0 0 30px rgba(16, 185, 129, 0.5), 0 4px 0 #065f46'
                           : feedback === 'error'
                           ? '0 0 30px rgba(244, 63, 94, 0.5), 0 4px 0 #9f1239'
                           : '0 0 30px rgba(99, 102, 241, 0.3), 0 4px 0 #312e81',
                         transform: 'rotateX(10deg) translateY(-10px)'
                       }}
                     >
                       {currentHybridString}
                     </div>
                     <div className="text-center mt-1 text-xs font-mono text-slate-500 uppercase tracking-[0.3em]">
                        Configuration
                     </div>
                 </div>
               </div>
           </div>

           {/* Results and Action */}
           <div className="flex flex-col items-center border-t border-slate-700 mt-2 pt-6">
             {feedback === 'success' ? (
                <button
                  onClick={handleNextRound}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/30 transition-all active:scale-95 w-full max-w-sm border-t border-white/10 animate-in slide-in-from-bottom-2"
                >
                  Next Configuration
                  <svg className="w-5 h-5 ml-2 inline-block mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
             ) : (
                <button
                  onClick={handleSynthesize}
                  disabled={feedback !== 'idle' || currentHybridString === '—'}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed w-full max-w-sm border-t border-white/10"
                >
                  {feedback === 'error' ? 'Unstable Geometry!' : 'Synthesize Orbitals'}
                </button>
             )}
           </div>
        </div>
      </main>

      <Modal 
        isOpen={gameWon}
        score={score}
        moves={attempts}
        onRestart={restartGame}
        onExit={onBack}
        title="Part Certification Complete"
        message="You have successfully mastered orbital hybridization."
      />
      
      <style>{`
        .text-shadow-glow {
          text-shadow: 0 0 20px rgba(99, 102, 241, 0.5);
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .shake {
          animation: shake 0.4s ease-in-out;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
};

export default LabLevel;
