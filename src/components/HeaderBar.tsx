import React from 'react';
import { Play, Pause, FastForward, SkipForward, Save, FolderOpen, Download, RotateCcw } from 'lucide-react';
import { SimSpeed } from '../types';

interface HeaderBarProps {
  year: number;
  day: number;
  hour: number;
  speed: SimSpeed;
  isRunning: boolean;
  onTogglePlay: () => void;
  onSetSpeed: (speed: SimSpeed) => void;
  onStepDay: () => void;
  onStepYear: () => void;
  onStep5Years: () => void;
  onSave: () => void;
  onLoad: () => void;
  onExport: () => void;
  onReset: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  year,
  day,
  hour,
  speed,
  isRunning,
  onTogglePlay,
  onSetSpeed,
  onStepDay,
  onStepYear,
  onStep5Years,
  onSave,
  onLoad,
  onExport,
  onReset,
}) => {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between text-slate-100 select-none z-20">
      {/* Brand & Time Counter */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
          <span className="font-bold tracking-wider text-lg bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            GENESIS WORLD
          </span>
        </div>

        <div className="h-6 w-px bg-slate-800" />

        <div className="flex items-center gap-4 text-sm font-mono text-slate-300">
          <div className="bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="text-slate-500">An</span>
            <span className="text-indigo-400 font-bold">{year}</span>
          </div>
          <div className="bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="text-slate-500">Jour</span>
            <span className="text-violet-400 font-bold">{day}/365</span>
          </div>
          <div className="bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="text-slate-500">Heure</span>
            <span className="text-emerald-400 font-bold">{String(hour).padStart(2, '0')}:00</span>
          </div>
        </div>
      </div>

      {/* Play Controls & Speed */}
      <div className="flex items-center gap-2">
        <button
          onClick={onTogglePlay}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition shadow-md cursor-pointer ${
            isRunning
              ? 'bg-amber-600/20 border border-amber-500/40 text-amber-300 hover:bg-amber-600/30'
              : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/20'
          }`}
        >
          {isRunning ? <Pause className="w-4 h-4 fill-amber-300" /> : <Play className="w-4 h-4 fill-white" />}
          <span>{isRunning ? 'Pause' : 'Démarrer'}</span>
        </button>

        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
          {[1, 5, 20, 100, 1000].map((s) => (
            <button
              key={s}
              onClick={() => onSetSpeed(s as SimSpeed)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                speed === s && isRunning
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>

        <button
          onClick={onStepDay}
          title="Avancer de 1 jour"
          className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition cursor-pointer"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        <button
          onClick={onStepYear}
          title="Avancer de 1 an"
          className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition cursor-pointer"
        >
          <FastForward className="w-4 h-4" />
        </button>

        <button
          onClick={onStep5Years}
          title="Avancer de 5 ans"
          className="px-2 py-2 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600/30 transition cursor-pointer font-mono text-xs font-bold"
        >
          +5a
        </button>
      </div>

      {/* Storage & Export */}
      <div className="flex items-center gap-2">
        <button
          onClick={onSave}
          title="Sauvegarder"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white text-xs font-medium transition cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Sauvegarder</span>
        </button>

        <button
          onClick={onLoad}
          title="Charger"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white text-xs font-medium transition cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Charger</span>
        </button>

        <button
          onClick={onExport}
          title="Exporter"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white text-xs font-medium transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Exporter</span>
        </button>

        <button
          onClick={onReset}
          title="Réinitialiser le monde"
          className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition cursor-pointer ml-2"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
