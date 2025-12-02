import React, { useState, useEffect, useRef } from 'react';
import { MOLECULE_DATA } from '../constants';
import { MoleculeData } from '../types';
import Modal from './Modal';
import { soundService } from '../services/soundService';

interface MatchLevelProps {
  onBack: () => void;
}

interface DragState {
  type: 'HYB' | 'ANGLE';
  value: string;
  index: number;
  isTouch: boolean;
  x: number;
  y: number;
}

const ROUND_TIME = 45;

const MatchLevel: React.FC<MatchLevelProps> = ({ onBack }) => {
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [gameActive, setGameActive] = useState(true);
  
  // Current Round Data
  const [activeMolecules, setActiveMolecules] = useState<MoleculeData[]>([]);
  const [hybridizationTiles, setHybridizationTiles] = useState<string[]>([]);
  const [angleTiles, setAngleTiles] = useState<string[]>([]);
  
  // Player Slots: { moleculeId: { hybridization: string | null, angle: string | null } }
  const [slots, setSlots] = useState<Record<string, { hybridization: string | null; angle: string | null }>>({});
  
  // UI State
  const [feedback, setFeedback] = useState<Record<string, 'idle' | 'success' | 'error'>>({});
  const [showWinModal, setShowWinModal] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  // Drag State for Mobile
  const [dragState, setDragState] = useState<DragState | null>(null);

  // Timer Ref
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- Game Loop ---

  // Start a new round
  const startRound = () => {
    // 1. Pick 3 random molecules
    const shuffled = [...MOLECULE_DATA].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 3);
    setActiveMolecules(selected);

    // 2. Prepare tiles
    const hybs = selected.map(m => m.hybridization).sort(() => Math.random() - 0.5);
    const angles = selected.map(m => m.bondAngle).sort(() => Math.random() - 0.5);
    setHybridizationTiles(hybs);
    setAngleTiles(angles);

    // 3. Reset slots
    const initialSlots: any = {};
    const initialFeedback: any = {};
    selected.forEach(m => {
      initialSlots[m.id] = { hybridization: null, angle: null };
      initialFeedback[m.id] = 'idle';
    });
    setSlots(initialSlots);
    setFeedback(initialFeedback);

    // 4. Reset Round State
    setTimeLeft(ROUND_TIME);
    setAttempts(0);
    setHint(null);
    setGameActive(true);
  };

  useEffect(() => {
    startRound();
    return () => stopTimer();
  }, []);

  // Timer Logic
  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameActive) {
      handleTimeOut();
    }
    return () => stopTimer();
  }, [timeLeft, gameActive]);

  const stopTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleTimeOut = () => {
    setGameActive(false);
    soundService.playMismatch();
    setShowWinModal(true); // End game
  };

  // --- Drag and Drop Logic ---

  const handleDropCommon = (moleculeId: string, slotType: 'hybridization' | 'angle', dragType: 'HYB' | 'ANGLE', value: string) => {
    // Validation: Only drop correct type into correct slot
    if ((dragType === 'HYB' && slotType === 'hybridization') || (dragType === 'ANGLE' && slotType === 'angle')) {
      // Update Slot
      setSlots(prev => ({
        ...prev,
        [moleculeId]: {
          ...prev[moleculeId],
          [slotType]: value
        }
      }));
      
      soundService.playFlip();
    }
  };

  // HTML5 Drag Handlers
  const handleDragStart = (e: React.DragEvent, type: 'HYB' | 'ANGLE', value: string, index: number) => {
    e.dataTransfer.setData('type', type);
    e.dataTransfer.setData('value', value);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDrop = (e: React.DragEvent, moleculeId: string, slotType: 'hybridization' | 'angle') => {
    e.preventDefault();
    const type = e.dataTransfer.getData('type') as 'HYB' | 'ANGLE';
    const value = e.dataTransfer.getData('value');
    handleDropCommon(moleculeId, slotType, type, value);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  // Touch Drag Handlers (Mobile)
  const handleTouchStart = (e: React.TouchEvent, type: 'HYB' | 'ANGLE', value: string, index: number) => {
    // e.preventDefault(); // Do not prevent default here to allow click events if needed, but for drag we handle move
    const touch = e.touches[0];
    setDragState({
      type,
      value,
      index,
      isTouch: true,
      x: touch.clientX,
      y: touch.clientY
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragState) return;
    // Prevent scrolling while dragging
    // Note: touch-action: none in CSS is the preferred way to handle this
    const touch = e.touches[0];
    setDragState(prev => prev ? ({ ...prev, x: touch.clientX, y: touch.clientY }) : null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!dragState) return;
    
    const touch = e.changedTouches[0];
    // We need to find if we dropped onto a valid slot
    // Since the ghost element might be under the finger, we must ensure it has pointer-events-none
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    const dropZone = target?.closest('[data-drop-zone="true"]');
    
    if (dropZone) {
      const molId = dropZone.getAttribute('data-mol-id');
      const slotType = dropZone.getAttribute('data-slot-type') as 'hybridization' | 'angle';
      
      if (molId && slotType) {
         handleDropCommon(molId, slotType, dragState.type, dragState.value);
      }
    }
    
    setDragState(null);
  };


  // --- Check Answers ---

  const checkAnswers = () => {
    let correctCount = 0;
    const newFeedback = { ...feedback };
    let hasError = false;

    activeMolecules.forEach(mol => {
      const slot = slots[mol.id];
      if (slot && slot.hybridization === mol.hybridization && slot.angle === mol.bondAngle) {
        newFeedback[mol.id] = 'success';
        correctCount++;
      } else {
        newFeedback[mol.id] = 'error';
        hasError = true;
      }
    });

    setFeedback(newFeedback);

    if (correctCount === 3) {
      // Round Win
      soundService.playWin();
      const timeBonus = Math.floor(timeLeft / 5) * 2;
      const roundScore = 100 + (streak * 10) + timeBonus;
      setScore(prev => prev + roundScore);
      setStreak(prev => prev + 1);
      
      setTimeout(() => {
        if (round < 5) { // 5 Rounds total
           setRound(prev => prev + 1);
           startRound();
        } else {
           setGameActive(false);
           setShowWinModal(true);
        }
      }, 1500);

    } else {
      // Error
      soundService.playMismatch();
      setStreak(0);
      setAttempts(prev => prev + 1);
      
      setTimeout(() => {
        const resetFeedback: any = {};
        activeMolecules.forEach(m => {
           const slot = slots[m.id];
           const isCorrect = slot && slot.hybridization === m.hybridization && slot.angle === m.bondAngle;
           resetFeedback[m.id] = isCorrect ? 'success' : 'idle';
           
           if (!isCorrect) {
              setSlots(prev => ({
                  ...prev,
                  [m.id]: { hybridization: null, angle: null }
              }));
           }
        });
        setFeedback(resetFeedback);
      }, 1000);

      // Hints
      if (attempts >= 2) {
         setHint("Hint: Check the number of effective electron pairs around the central atom.");
      }
    }
  };

  // --- Render Helpers ---

  const getTimerColor = () => {
    if (timeLeft > 15) return 'stroke-emerald-500';
    if (timeLeft > 5) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  const getHybStyle = (val: string) => {
    if (val.includes('sp³d²')) return 'bg-teal-500 shadow-teal-500/50 text-white border-teal-400';
    if (val.includes('sp³d')) return 'bg-purple-500 shadow-purple-500/50 text-white border-purple-400';
    if (val.includes('sp³')) return 'bg-blue-500 shadow-blue-500/50 text-white border-blue-400';
    if (val.includes('sp²')) return 'bg-orange-500 shadow-orange-500/50 text-white border-orange-400';
    return 'bg-yellow-500 shadow-yellow-500/50 text-white border-yellow-400'; // sp
  };
  
  // Logic to track used tiles to dim them in the tray
  const usedHybs = Object.values(slots).map(s => s.hybridization).filter(Boolean);
  const usedAngles = Object.values(slots).map(s => s.angle).filter(Boolean);
  
  const isTileUsed = (val: string, type: 'HYB' | 'ANGLE', index: number) => {
      const usedList = type === 'HYB' ? usedHybs : usedAngles;
      const countInUsed = usedList.filter(v => v === val).length;
      const instanceIndex = (type === 'HYB' ? hybridizationTiles : angleTiles).slice(0, index).filter(v => v === val).length;
      return instanceIndex < countInUsed;
  };

  return (
    <div className="w-full flex flex-col items-center min-h-[calc(100vh-80px)] max-w-7xl mx-auto px-4 relative">
      
      {/* HUD Bar */}
      <div className="w-full sticky top-4 z-40 mb-8">
        <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-2xl p-4 flex items-center justify-between">
           <div className="flex items-center space-x-4">
               <button onClick={onBack} className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors group">
                  <svg className="w-6 h-6 text-slate-400 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
               </button>
               <div>
                  <h1 className="text-white font-bold text-lg leading-tight hidden sm:block">Molecule Match-Up</h1>
                  <span className="text-xs text-indigo-400 font-mono tracking-wider">Level 3 • Round {round}/5</span>
               </div>
           </div>
           
           <div className="flex items-center space-x-6 sm:space-x-12">
               {/* Timer */}
               <div className="flex flex-col items-center">
                  <div className="relative w-12 h-12">
                     <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]">
                        <circle cx="24" cy="24" r="20" className="stroke-slate-700" strokeWidth="4" fill="none" />
                        <circle 
                          cx="24" cy="24" r="20" 
                          className={`transition-all duration-1000 ${getTimerColor()}`} 
                          strokeWidth="4" 
                          fill="none" 
                          strokeDasharray={126} 
                          strokeDashoffset={126 - (126 * timeLeft) / ROUND_TIME} 
                          strokeLinecap="round"
                        />
                     </svg>
                     <span className="absolute inset-0 flex items-center justify-center font-mono font-bold text-sm text-white">{timeLeft}</span>
                  </div>
               </div>

               {/* Stats */}
               <div className="flex space-x-6 sm:space-x-8">
                   <div className="flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Score</span>
                      <span className="text-xl font-mono font-bold text-indigo-400">{score}</span>
                   </div>
                   <div className="flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Streak</span>
                      <div className="flex space-x-0.5 mt-1">
                        {[...Array(5)].map((_, i) => (
                           <div key={i} className={`w-1.5 h-4 rounded-full ${i < streak ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-slate-700'}`}></div>
                        ))}
                      </div>
                   </div>
               </div>
           </div>
        </div>
      </div>

      {/* Main Game Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full mb-8 perspective-1000">
         {activeMolecules.map((mol, idx) => {
            const slot = slots[mol.id] || { hybridization: null, angle: null };
            const status = feedback[mol.id];
            
            return (
              <div 
                key={mol.id}
                className={`
                  relative bg-slate-800/60 backdrop-blur-sm rounded-3xl border p-6 flex flex-col items-center transition-all duration-500 group
                  ${status === 'error' ? 'border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.2)] shake' : status === 'success' ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]' : 'border-slate-700 hover:border-indigo-500/30'}
                `}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                 {/* Status Overlay */}
                 {status !== 'idle' && (
                    <div className={`absolute top-4 right-4 z-20 rounded-full p-1 ${status === 'success' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'} animate-in zoom-in`}>
                        {status === 'success' ? (
                           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        ) : (
                           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                        )}
                    </div>
                 )}

                 {/* Molecule Display */}
                 <div className="relative w-full aspect-square max-h-48 mb-6 flex items-center justify-center bg-gradient-to-b from-slate-900/50 to-slate-800/50 rounded-2xl border border-slate-700/30 shadow-inner group-hover:shadow-[inset_0_0_20px_rgba(99,102,241,0.1)] transition-shadow">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl"></div>
                    <div className="relative z-10 w-32 h-32 drop-shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                       {mol.icon}
                    </div>
                    <div className="absolute top-3 left-4 text-xs font-mono text-slate-500">{mol.formula}</div>
                    <div className="absolute bottom-3 w-full text-center font-bold text-white tracking-wide">{mol.name}</div>
                 </div>

                 {/* Drop Slots Container */}
                 <div className="w-full space-y-4">
                    {/* Hybridization Slot */}
                    <div className="relative">
                       <div 
                         data-drop-zone="true"
                         data-mol-id={mol.id}
                         data-slot-type="hybridization"
                         onDragOver={handleDragOver}
                         onDrop={(e) => handleDrop(e, mol.id, 'hybridization')}
                         className={`
                           h-14 w-full rounded-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden
                           ${slot.hybridization 
                             ? getHybStyle(slot.hybridization) + ' shadow-lg transform scale-[1.02]' 
                             : 'bg-slate-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] border border-slate-700/50 hover:border-indigo-500/50'
                           }
                         `}
                       >
                          {!slot.hybridization && (
                             <div className="flex items-center text-slate-600 space-x-2 pointer-events-none">
                                <span className="text-[10px] uppercase font-bold tracking-widest">Hybridization</span>
                                <div className="w-2 h-2 rounded-full border border-slate-600"></div>
                             </div>
                          )}
                          {slot.hybridization && <span className="text-lg font-mono font-bold">{slot.hybridization}</span>}
                       </div>
                    </div>

                    {/* Angle Slot */}
                    <div className="relative">
                       <div 
                         data-drop-zone="true"
                         data-mol-id={mol.id}
                         data-slot-type="angle"
                         onDragOver={handleDragOver}
                         onDrop={(e) => handleDrop(e, mol.id, 'angle')}
                         className={`
                           h-14 w-full rounded-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden
                           ${slot.angle 
                             ? 'bg-slate-200 text-slate-900 shadow-[0_4px_0_#94a3b8] transform -translate-y-[2px]' 
                             : 'bg-slate-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] border border-slate-700/50 hover:border-indigo-500/50'
                           }
                         `}
                       >
                          {!slot.angle && (
                             <div className="flex items-center text-slate-600 space-x-2 pointer-events-none">
                                <span className="text-[10px] uppercase font-bold tracking-widest">Bond Angle</span>
                                <div className="w-4 h-4 border border-slate-600 rounded-full border-dashed"></div>
                             </div>
                          )}
                          {slot.angle && <span className="text-lg font-mono font-bold">{slot.angle}</span>}
                       </div>
                    </div>
                 </div>
              </div>
            );
         })}
      </div>

      {/* Control Panel / Tray */}
      <div className="w-full bg-slate-800/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-700/50 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-700">
         <div className="flex flex-col md:flex-row gap-8">
            
            {/* Hybridization Bank */}
            <div className="flex-1">
               <div className="flex items-center mb-4 space-x-2">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Orbital Bank</span>
               </div>
               <div className="flex flex-wrap gap-3">
                  {hybridizationTiles.map((hyb, idx) => {
                     const isUsed = isTileUsed(hyb, 'HYB', idx);
                     return (
                        <div 
                          key={`hyb-${idx}`}
                          draggable={!isUsed}
                          onDragStart={(e) => handleDragStart(e, 'HYB', hyb, idx)}
                          onTouchStart={(e) => handleTouchStart(e, 'HYB', hyb, idx)}
                          onTouchMove={handleTouchMove}
                          onTouchEnd={handleTouchEnd}
                          className={`
                            px-5 py-3 rounded-lg font-mono font-bold text-sm shadow-md transition-all duration-200 relative touch-none
                            ${getHybStyle(hyb)}
                            ${isUsed 
                               ? 'opacity-20 cursor-not-allowed scale-95 saturate-0' 
                               : 'cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:shadow-lg border-b-4'
                            }
                          `}
                        >
                          {hyb}
                        </div>
                     );
                  })}
               </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden md:block w-px bg-slate-700/50"></div>

            {/* Angle Bank */}
            <div className="flex-1">
               <div className="flex items-center mb-4 space-x-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Angle Bank</span>
               </div>
               <div className="flex flex-wrap gap-3">
                  {angleTiles.map((angle, idx) => {
                     const isUsed = isTileUsed(angle, 'ANGLE', idx);
                     return (
                       <div 
                         key={`angle-${idx}`}
                         draggable={!isUsed}
                         onDragStart={(e) => handleDragStart(e, 'ANGLE', angle, idx)}
                         onTouchStart={(e) => handleTouchStart(e, 'ANGLE', angle, idx)}
                         onTouchMove={handleTouchMove}
                         onTouchEnd={handleTouchEnd}
                         className={`
                           px-5 py-3 bg-slate-200 text-slate-900 rounded-lg font-mono font-bold text-sm shadow-md transition-all duration-200 border-slate-400 touch-none
                           ${isUsed 
                              ? 'opacity-20 cursor-not-allowed scale-95' 
                              : 'cursor-grab active:cursor-grabbing hover:-translate-y-1 hover:shadow-lg border-b-4'
                           }
                         `}
                       >
                         {angle}
                       </div>
                     );
                  })}
               </div>
            </div>
         </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 w-full p-4 pointer-events-none flex justify-center z-50">
         <div className="pointer-events-auto w-full max-w-md flex flex-col items-center gap-2">
            {hint && (
                <div className="px-4 py-2 bg-indigo-900/90 backdrop-blur text-indigo-200 rounded-full text-xs font-bold border border-indigo-500/30 shadow-lg animate-in slide-in-from-bottom-4">
                   💡 {hint}
                </div>
            )}
            <button
               onClick={checkAnswers}
               className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-2xl shadow-[0_10px_40px_-10px_rgba(99,102,241,0.5)] active:scale-95 transition-all border border-white/10"
            >
              Verify Matches
            </button>
         </div>
      </div>

      {/* Touch Drag Preview (Ghost) */}
      {dragState && dragState.isTouch && (
        <div 
            className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: dragState.x, top: dragState.y }}
        >
            <div className={`
                px-5 py-3 rounded-lg font-mono font-bold text-sm shadow-xl border-2 border-white
                ${dragState.type === 'HYB' ? getHybStyle(dragState.value) : 'bg-slate-200 text-slate-900 border-slate-400'}
            `}>
                {dragState.value}
            </div>
        </div>
      )}

      <Modal 
        isOpen={showWinModal}
        score={score}
        moves={0} 
        onRestart={() => window.location.reload()}
        onExit={onBack}
        title={timeLeft === 0 ? "Time's Up!" : "Challenge Complete!"}
        message={`You scored ${score} points! Master Chemist status: ${score > 1500 ? 'ACHIEVED' : 'PENDING'}`}
      />

    </div>
  );
};

export default MatchLevel;