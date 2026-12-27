import React from 'react';
import { Globe, Play, Sparkles, Shield, Cpu } from 'lucide-react';

interface TitleScreenProps {
  onStart: () => void;
  seed: string | number;
  setSeed: (s: string | number) => void;
  initialPop: number;
  setInitialPop: (p: number) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, seed, setSeed, initialPop, setInitialPop }) => {
  return (
    <div className="relative w-full h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center overflow-hidden font-sans select-none">
      {/* Background ambient gradient and grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 max-w-2xl px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-medium tracking-wide uppercase mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" /> Moteur de Simulation de Civilisation Autonome
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent mb-4">
          GENESIS WORLD
        </h1>

        <p className="text-slate-400 text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Simulez l'émergence d'une civilisation dans un monde vierge. Des agents autonomes prennent de vraies décisions, forment des sociétés, découvrent des connaissances et écrivent l'histoire sans scénario prédéfini.
        </p>

        {/* Configuration Card */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-2xl mb-8 text-left grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Graine du Monde (Seed)
            </label>
            <input
              type="text"
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
              placeholder="Entrez une graine..."
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Population Initiale : <span className="text-indigo-400 font-bold">{initialPop}</span>
            </label>
            <input
              type="range"
              min="20"
              max="200"
              step="10"
              value={initialPop}
              onChange={(e) => setInitialPop(parseInt(e.target.value))}
              className="w-full accent-indigo-500 mt-2 cursor-pointer"
            />
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-lg shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:from-indigo-500 hover:to-violet-500 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
          <span>Lancer la Simulation</span>
        </button>

        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-indigo-400" /> Biomes Procéduraux</span>
          <span className="flex items-center gap-1.5"><Cpu className="w-4 h-4 text-violet-400" /> Agents à IA Utilitariste</span>
          <span className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-emerald-400" /> Communautés Émergentes</span>
        </div>
      </div>
    </div>
  );
};
