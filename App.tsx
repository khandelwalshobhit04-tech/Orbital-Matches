import React, { useState } from 'react';
import MemoryLevel from './components/MemoryLevel';
import LabLevel from './components/LabLevel';
import MatchLevel from './components/MatchLevel';

type GameMode = 'MENU' | 'MEMORY' | 'LAB' | 'MATCH';

const App: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode>('MENU');

  const renderContent = () => {
    switch (gameMode) {
      case 'MEMORY':
        return <MemoryLevel onBack={() => setGameMode('MENU')} />;
      case 'LAB':
        return <LabLevel onBack={() => setGameMode('MENU')} />;
      case 'MATCH':
        return <MatchLevel onBack={() => setGameMode('MENU')} />;
      case 'MENU':
      default:
        return (
          <div className="flex flex-col items-center justify-center w-full max-w-6xl animate-in fade-in duration-500 mb-12">
             {/* Logo / Title Area */}
             <div className="mb-12 text-center">
                <div className="inline-flex items-center justify-center p-4 bg-indigo-500/10 rounded-2xl mb-6 ring-1 ring-indigo-500/30">
                  <svg className="w-16 h-16 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h1 className="text-5xl font-bold text-white tracking-tight mb-2">
                  Orbital<span className="text-indigo-400">Match</span>
                </h1>
                <p className="text-slate-400 text-lg">Master Molecular Geometry & Hybridization</p>
             </div>

             {/* Level Selection Cards */}
             <div className="grid md:grid-cols-3 gap-6 w-full px-4">
                {/* Level 1 Card */}
                <button 
                  onClick={() => setGameMode('MEMORY')}
                  className="group relative overflow-hidden rounded-3xl bg-slate-800 border border-slate-700 p-8 text-left transition-all hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.2)] hover:-translate-y-1"
                >
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">Level 1</span>
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">Memory Match</h2>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 h-12">
                      Find matching pairs of geometries and hybridizations.
                    </p>
                    <div className="flex items-center text-indigo-400 text-sm font-bold">
                      Start Game 
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Level 2 Card */}
                <button 
                  onClick={() => setGameMode('LAB')}
                  className="group relative overflow-hidden rounded-3xl bg-slate-800 border border-slate-700 p-8 text-left transition-all hover:border-emerald-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] hover:-translate-y-1"
                >
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">Level 2</span>
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">Hybridization Lab</h2>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 h-12">
                      Construct orbital combinations to synthesize specific geometries.
                    </p>
                    <div className="flex items-center text-emerald-400 text-sm font-bold">
                      Enter Lab 
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Level 3 Card */}
                <button 
                  onClick={() => setGameMode('MATCH')}
                  className="group relative overflow-hidden rounded-3xl bg-slate-800 border border-slate-700 p-8 text-left transition-all hover:border-pink-500 hover:shadow-[0_0_40px_rgba(236,72,153,0.2)] hover:-translate-y-1"
                >
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-all"></div>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-wider mb-4">Level 3</span>
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-pink-300 transition-colors">Molecule Match-Up</h2>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 h-12">
                      Link real molecules to their properties under time pressure.
                    </p>
                    <div className="flex items-center text-pink-400 text-sm font-bold">
                      Start Challenge 
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-900 to-slate-900 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {renderContent()}
    </div>
  );
};

export default App;
