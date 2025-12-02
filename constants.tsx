import React from 'react';

// SVGs for Molecular Geometries
export const GEOMETRY_ICONS: Record<string, React.ReactNode> = {
  linear: (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-indigo-400" fill="none" strokeWidth="4">
      <circle cx="50" cy="50" r="10" fill="currentColor" className="text-indigo-600" />
      <line x1="20" y1="50" x2="80" y2="50" />
      <circle cx="20" cy="50" r="8" fill="currentColor" className="text-indigo-300" />
      <circle cx="80" cy="50" r="8" fill="currentColor" className="text-indigo-300" />
    </svg>
  ),
  trigonalPlanar: (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-purple-400" fill="none" strokeWidth="4">
      <circle cx="50" cy="55" r="10" fill="currentColor" className="text-purple-600" />
      <line x1="50" y1="55" x2="50" y2="20" />
      <line x1="50" y1="55" x2="20" y2="75" />
      <line x1="50" y1="55" x2="80" y2="75" />
      <circle cx="50" cy="20" r="8" fill="currentColor" className="text-purple-300" />
      <circle cx="20" cy="75" r="8" fill="currentColor" className="text-purple-300" />
      <circle cx="80" cy="75" r="8" fill="currentColor" className="text-purple-300" />
    </svg>
  ),
  tetrahedral: (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-emerald-400" fill="none" strokeWidth="4">
      <circle cx="50" cy="50" r="10" fill="currentColor" className="text-emerald-600" />
      <line x1="50" y1="50" x2="50" y2="15" />
      <line x1="50" y1="50" x2="20" y2="70" />
      <line x1="50" y1="50" x2="80" y2="70" />
      <line x1="50" y1="50" x2="35" y2="40" strokeDasharray="2 2" />
      <circle cx="50" cy="15" r="8" fill="currentColor" className="text-emerald-300" />
      <circle cx="20" cy="70" r="8" fill="currentColor" className="text-emerald-300" />
      <circle cx="80" cy="70" r="8" fill="currentColor" className="text-emerald-300" />
      <circle cx="35" cy="40" r="6" fill="currentColor" className="text-emerald-300 opacity-50" />
    </svg>
  ),
  trigonalBipyramidal: (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-orange-400" fill="none" strokeWidth="4">
      <circle cx="50" cy="50" r="9" fill="currentColor" className="text-orange-600" />
      <line x1="50" y1="50" x2="50" y2="10" />
      <line x1="50" y1="50" x2="50" y2="90" />
      <line x1="50" y1="50" x2="15" y2="50" />
      <line x1="50" y1="50" x2="85" y2="40" />
       <line x1="50" y1="50" x2="70" y2="70" />
      <circle cx="50" cy="10" r="7" fill="currentColor" className="text-orange-300" />
      <circle cx="50" cy="90" r="7" fill="currentColor" className="text-orange-300" />
      <circle cx="15" cy="50" r="7" fill="currentColor" className="text-orange-300" />
      <circle cx="85" cy="40" r="7" fill="currentColor" className="text-orange-300" />
      <circle cx="70" cy="70" r="7" fill="currentColor" className="text-orange-300" />
    </svg>
  ),
  octahedral: (
    <svg viewBox="0 0 100 100" className="w-full h-full stroke-current text-pink-400" fill="none" strokeWidth="4">
      <circle cx="50" cy="50" r="9" fill="currentColor" className="text-pink-600" />
      <line x1="50" y1="50" x2="50" y2="10" />
      <line x1="50" y1="50" x2="50" y2="90" />
      <line x1="50" y1="50" x2="20" y2="35" />
      <line x1="50" y1="50" x2="80" y2="35" />
      <line x1="50" y1="50" x2="20" y2="65" />
      <line x1="50" y1="50" x2="80" y2="65" />
      <circle cx="50" cy="10" r="6" fill="currentColor" className="text-pink-300" />
      <circle cx="50" cy="90" r="6" fill="currentColor" className="text-pink-300" />
      <circle cx="20" cy="35" r="6" fill="currentColor" className="text-pink-300" />
      <circle cx="80" cy="35" r="6" fill="currentColor" className="text-pink-300" />
      <circle cx="20" cy="65" r="6" fill="currentColor" className="text-pink-300" />
      <circle cx="80" cy="65" r="6" fill="currentColor" className="text-pink-300" />
    </svg>
  )
};

export const ORBITAL_ICONS = {
  s: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="40" className="fill-yellow-400/20 stroke-yellow-400 stroke-2" />
      <text x="50" y="55" textAnchor="middle" className="fill-yellow-200 text-3xl font-mono font-bold">s</text>
    </svg>
  ),
  p: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M50 50 C 50 20, 20 20, 50 50 C 80 20, 50 20, 50 50 Z" className="fill-blue-400/20 stroke-blue-400 stroke-2 transform -translate-y-6" />
      <path d="M50 50 C 50 80, 20 80, 50 50 C 80 80, 50 80, 50 50 Z" className="fill-blue-400/20 stroke-blue-400 stroke-2 transform translate-y-6" />
      <text x="50" y="55" textAnchor="middle" className="fill-blue-200 text-3xl font-mono font-bold">p</text>
    </svg>
  ),
  d: (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M50 50 Q 20 20 50 10 Q 80 20 50 50" className="fill-red-400/20 stroke-red-400 stroke-2" />
      <path d="M50 50 Q 80 20 90 50 Q 80 80 50 50" className="fill-red-400/20 stroke-red-400 stroke-2" />
      <path d="M50 50 Q 80 80 50 90 Q 20 80 50 50" className="fill-red-400/20 stroke-red-400 stroke-2" />
      <path d="M50 50 Q 20 80 10 50 Q 20 20 50 50" className="fill-red-400/20 stroke-red-400 stroke-2" />
      <text x="50" y="55" textAnchor="middle" className="fill-red-200 text-3xl font-mono font-bold">d</text>
    </svg>
  )
};

export const LEVEL_DATA = [
  {
    id: 'linear',
    geometry: 'Linear',
    hybridization: 'sp',
    description: '180°',
    icon: GEOMETRY_ICONS.linear
  },
  {
    id: 'trigonalPlanar',
    geometry: 'Trigonal Planar',
    hybridization: 'sp²',
    description: '120°',
    icon: GEOMETRY_ICONS.trigonalPlanar
  },
  {
    id: 'tetrahedral',
    geometry: 'Tetrahedral',
    hybridization: 'sp³',
    description: '109.5°',
    icon: GEOMETRY_ICONS.tetrahedral
  },
  {
    id: 'trigonalBipyramidal',
    geometry: 'Trigonal Bipyramidal',
    hybridization: 'sp³d',
    description: '90°, 120°',
    icon: GEOMETRY_ICONS.trigonalBipyramidal
  },
  {
    id: 'octahedral',
    geometry: 'Octahedral',
    hybridization: 'sp³d²',
    description: '90°',
    icon: GEOMETRY_ICONS.octahedral
  }
];

export const MOLECULE_DATA = [
  {
    id: 'co2',
    formula: 'CO₂',
    name: 'Carbon Dioxide',
    hybridization: 'sp',
    bondAngle: '180°',
    icon: (
      <svg viewBox="0 0 100 60" className="w-full h-full drop-shadow-lg">
         {/* O-C-O */}
         <line x1="20" y1="30" x2="80" y2="30" stroke="white" strokeWidth="4" />
         {/* Carbon */}
         <circle cx="50" cy="30" r="12" className="fill-slate-800 stroke-2 stroke-slate-500" />
         <text x="50" y="34" textAnchor="middle" className="fill-white text-[10px] font-bold">C</text>
         {/* Oxygen */}
         <circle cx="15" cy="30" r="10" className="fill-red-600 stroke-2 stroke-red-400" />
         <circle cx="85" cy="30" r="10" className="fill-red-600 stroke-2 stroke-red-400" />
      </svg>
    )
  },
  {
    id: 'bf3',
    formula: 'BF₃',
    name: 'Boron Trifluoride',
    hybridization: 'sp²',
    bondAngle: '120°',
    icon: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
         {/* B-F bonds */}
         <line x1="50" y1="50" x2="50" y2="15" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="20" y2="75" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="80" y2="75" stroke="white" strokeWidth="4" />
         {/* Boron */}
         <circle cx="50" cy="50" r="12" className="fill-pink-700 stroke-2 stroke-pink-500" />
         <text x="50" y="54" textAnchor="middle" className="fill-white text-[10px] font-bold">B</text>
         {/* Fluorines */}
         <circle cx="50" cy="15" r="9" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="20" cy="75" r="9" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="80" cy="75" r="9" className="fill-green-500 stroke-2 stroke-green-300" />
      </svg>
    )
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    name: 'Ammonia',
    hybridization: 'sp³',
    bondAngle: '107°',
    icon: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
         {/* N-H bonds (pyramidal look) */}
         <line x1="50" y1="40" x2="25" y2="75" stroke="white" strokeWidth="4" />
         <line x1="50" y1="40" x2="75" y2="75" stroke="white" strokeWidth="4" />
         <line x1="50" y1="40" x2="50" y2="80" stroke="white" strokeWidth="4" />
         {/* Lone pair lobe */}
         <ellipse cx="50" cy="20" rx="10" ry="15" className="fill-yellow-400/30 stroke-2 stroke-yellow-400 border-dashed" />
         {/* Nitrogen */}
         <circle cx="50" cy="40" r="14" className="fill-blue-700 stroke-2 stroke-blue-500" />
         <text x="50" y="44" textAnchor="middle" className="fill-white text-[10px] font-bold">N</text>
         {/* Hydrogens */}
         <circle cx="25" cy="75" r="7" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="75" cy="75" r="7" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="50" cy="80" r="7" className="fill-white stroke-2 stroke-slate-300" />
      </svg>
    )
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    name: 'Water',
    hybridization: 'sp³',
    bondAngle: '104.5°',
    icon: (
      <svg viewBox="0 0 100 80" className="w-full h-full drop-shadow-lg">
         {/* O-H bonds (Bent) */}
         <line x1="50" y1="30" x2="20" y2="60" stroke="white" strokeWidth="4" />
         <line x1="50" y1="30" x2="80" y2="60" stroke="white" strokeWidth="4" />
         {/* Lone pairs (suggested) */}
         <path d="M40 20 Q 50 5 60 20" fill="none" stroke="gold" strokeWidth="2" strokeDasharray="4 2"/>
         {/* Oxygen */}
         <circle cx="50" cy="30" r="14" className="fill-red-600 stroke-2 stroke-red-400" />
         <text x="50" y="34" textAnchor="middle" className="fill-white text-[10px] font-bold">O</text>
         {/* Hydrogens */}
         <circle cx="20" cy="60" r="8" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="80" cy="60" r="8" className="fill-white stroke-2 stroke-slate-300" />
      </svg>
    )
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    name: 'Methane',
    hybridization: 'sp³',
    bondAngle: '109.5°',
    icon: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
         {/* C-H bonds */}
         <line x1="50" y1="50" x2="50" y2="15" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="20" y2="70" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="80" y2="70" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="35" y2="40" stroke="white" strokeWidth="2" strokeDasharray="2 2" />
         {/* Carbon */}
         <circle cx="50" cy="50" r="12" className="fill-slate-800 stroke-2 stroke-slate-500" />
         <text x="50" y="54" textAnchor="middle" className="fill-white text-[10px] font-bold">C</text>
         {/* Hydrogens */}
         <circle cx="50" cy="15" r="7" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="20" cy="70" r="7" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="80" cy="70" r="7" className="fill-white stroke-2 stroke-slate-300" />
         <circle cx="35" cy="40" r="6" className="fill-white/50 stroke-2 stroke-slate-300" />
      </svg>
    )
  },
  {
    id: 'pcl5',
    formula: 'PCl₅',
    name: 'Phosphorus Pentachloride',
    hybridization: 'sp³d',
    bondAngle: '90°, 120°',
    icon: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
         <line x1="50" y1="50" x2="50" y2="10" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="50" y2="90" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="15" y2="50" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="85" y2="40" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="70" y2="70" stroke="white" strokeWidth="4" />
         {/* Phosphorus */}
         <circle cx="50" cy="50" r="12" className="fill-orange-600 stroke-2 stroke-orange-400" />
         <text x="50" y="54" textAnchor="middle" className="fill-white text-[10px] font-bold">P</text>
         {/* Chlorines */}
         <circle cx="50" cy="10" r="7" className="fill-green-600 stroke-2 stroke-green-400" />
         <circle cx="50" cy="90" r="7" className="fill-green-600 stroke-2 stroke-green-400" />
         <circle cx="15" cy="50" r="7" className="fill-green-600 stroke-2 stroke-green-400" />
         <circle cx="85" cy="40" r="7" className="fill-green-600 stroke-2 stroke-green-400" />
         <circle cx="70" cy="70" r="7" className="fill-green-600 stroke-2 stroke-green-400" />
      </svg>
    )
  },
  {
    id: 'sf6',
    formula: 'SF₆',
    name: 'Sulfur Hexafluoride',
    hybridization: 'sp³d²',
    bondAngle: '90°',
    icon: (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
         {/* S-F bonds */}
         <line x1="50" y1="50" x2="50" y2="10" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="50" y2="90" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="20" y2="35" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="80" y2="35" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="20" y2="65" stroke="white" strokeWidth="4" />
         <line x1="50" y1="50" x2="80" y2="65" stroke="white" strokeWidth="4" />
         {/* Sulfur */}
         <circle cx="50" cy="50" r="12" className="fill-yellow-600 stroke-2 stroke-yellow-400" />
         <text x="50" y="54" textAnchor="middle" className="fill-white text-[10px] font-bold">S</text>
         {/* Fluorines */}
         <circle cx="50" cy="10" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="50" cy="90" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="20" cy="35" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="80" cy="35" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="20" cy="65" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
         <circle cx="80" cy="65" r="6" className="fill-green-500 stroke-2 stroke-green-300" />
      </svg>
    )
  }
];
