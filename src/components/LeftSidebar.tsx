import React from 'react';
import { RefreshCw, Layers, Compass } from 'lucide-react';

interface LeftSidebarProps {
  seed: string | number;
  setSeed: (s: string | number) => void;
  initialPop: number;
  setInitialPop: (p: number) => void;
  onRegenerateWorld: () => void;
  selectedTile: any | null;
  selectedAgent: any | null;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  seed,
  setSeed,
  initialPop,
  setInitialPop,
  onRegenerateWorld,
  selectedTile,
  selectedAgent,
}) => {
  return (
    <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-y-auto p-4 text-slate-100 select-none">
      <div className="flex items-center gap-2 mb-6">
        <Layers className="w-5 h-5 text-indigo-400" />
        <h2 className="font-bold tracking-wide text-sm uppercase text-slate-200">Contrôle du Monde</h2>
      </div>

      {/* World Generator Settings */}
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 mb-6 shadow-inner space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            Graine du Monde (Seed)
          </label>
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            Population Initiale : <span className="text-indigo-400 font-bold">{initialPop}</span>
          </label>
          <input
            type="range"
            min="20"
            max="200"
            step="10"
            value={initialPop}
            onChange={(e) => setInitialPop(parseInt(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <button
          onClick={onRegenerateWorld}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-md transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Régénérer le Monde</span>
        </button>
      </div>

      {/* Biome / Tile Legend */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Légende des Biomes</h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-slate-800 border border-slate-700" /> Océan</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-sky-400" /> Rivière</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-green-700" /> Forêt</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-lime-600" /> Plaines</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-stone-500" /> Montagne</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-amber-600" /> Désert</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-green-500" /> Fertile</div>
        </div>
      </div>

      {/* Selected Tile Inspector */}
      {selectedTile && (
        <div className="mt-auto bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
          <div className="flex items-center justify-between font-bold text-indigo-300 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5"><Compass className="w-4 h-4" /> Case ({selectedTile.x}, {selectedTile.y})</span>
            <span className="uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400">{selectedTile.biome}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-slate-300">
            <div>Température : <span className="font-mono text-slate-100">{selectedTile.temperature}°C</span></div>
            <div>Fertilité : <span className="font-mono text-slate-100">{Math.round(selectedTile.fertility * 100)}%</span></div>
            <div>Humidité : <span className="font-mono text-slate-100">{Math.round(selectedTile.moisture * 100)}%</span></div>
            <div>Altitude : <span className="font-mono text-slate-100">{selectedTile.elevation.toFixed(2)}</span></div>
          </div>
          {selectedTile.resources.length > 0 && (
            <div className="pt-2 border-t border-slate-800">
              <span className="text-slate-400 font-semibold block mb-1">Ressources :</span>
              <div className="flex flex-wrap gap-1">
                {selectedTile.resources.map((r: any, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">
                    {r.type === 'food' ? 'Nourriture' : r.type === 'wood' ? 'Bois' : r.type === 'stone' ? 'Pierre' : r.type === 'iron' ? 'Fer' : 'Magie'} : {Math.round(r.amount)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
