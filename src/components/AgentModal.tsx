import React from 'react';
import { X, Brain, Backpack, BookOpen } from 'lucide-react';
import { Agent } from '../types';

interface AgentModalProps {
  agent: Agent;
  onClose: () => void;
}

export const AgentModal: React.FC<AgentModalProps> = ({ agent, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${agent.gender === 'male' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40' : 'bg-pink-600/20 text-pink-400 border border-pink-500/40'}`}>
              {agent.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-lg text-white">{agent.name}</h2>
                {agent.profession && (
                  <span className="text-xs px-2 py-0.5 rounded-md bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 font-semibold">
                    {agent.profession.title} (Niv {agent.profession.level})
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-400">
                Origine : <span className="text-indigo-300">{agent.origin}</span> • Âge : <span className="text-slate-200">{Math.floor(agent.age)} ans</span> • Sexe : <span className="capitalize">{agent.gender === 'male' ? 'Homme' : 'Femme'}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Current Goal */}
          <div className="bg-indigo-600/10 border border-indigo-500/30 rounded-xl p-3.5 flex items-center gap-3">
            <Brain className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <div className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Objectif / Action en cours</div>
              <div className="text-sm font-medium text-slate-200">{agent.goals.current}</div>
            </div>
          </div>

          {/* Biology Bars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Santé</span>
                <span className="font-mono text-emerald-400">{Math.round(agent.biology.health)}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${agent.biology.health}%` }} />
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Énergie</span>
                <span className="font-mono text-amber-400">{Math.round(agent.biology.energy)}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full transition-all" style={{ width: `${agent.biology.energy}%` }} />
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Faim</span>
                <span className="font-mono text-indigo-400">{Math.round(agent.biology.hunger)}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full transition-all" style={{ width: `${agent.biology.hunger}%` }} />
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Soif</span>
                <span className="font-mono text-sky-400">{Math.round(agent.biology.thirst)}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full transition-all" style={{ width: `${agent.biology.thirst}%` }} />
              </div>
            </div>
          </div>

          {/* Personality & Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Traits de Personnalité</h3>
              <div className="space-y-2 text-xs">
                {Object.entries(agent.personality).map(([trait, val]) => {
                  const translatedTrait = trait === 'intelligence' ? 'Intelligence'
                    : trait === 'curiosity' ? 'Curiosité'
                    : trait === 'ambition' ? 'Ambition'
                    : trait === 'courage' ? 'Courage'
                    : trait === 'sociability' ? 'Sociabilité'
                    : trait === 'aggressiveness' ? 'Agressivité' : 'Créativité';
                  return (
                    <div key={trait} className="flex items-center justify-between">
                      <span className="text-slate-300">{translatedTrait}</span>
                      <div className="flex items-center gap-2 w-32">
                        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-violet-500 h-full" style={{ width: `${(val as number) * 100}%` }} />
                        </div>
                        <span className="font-mono text-slate-400">{Math.round((val as number) * 100)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Compétences</h3>
              <div className="space-y-2 text-xs">
                {Object.entries(agent.skills).map(([skill, val]) => {
                  const translatedSkill = skill === 'foraging' ? 'Cueillette'
                    : skill === 'woodcutting' ? 'Bûcheronnage'
                    : skill === 'mining' ? 'Minage'
                    : skill === 'building' ? 'Construction'
                    : skill === 'combat' ? 'Combat'
                    : skill === 'crafting' ? 'Artisanat'
                    : skill === 'magic' ? 'Magie' : 'Leadership';
                  return (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-slate-300">{translatedSkill}</span>
                      <span className="font-mono text-indigo-400 font-bold">{Math.round(val as number)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Social Status & Influence */}
          {agent.socialStatus && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">Statut Social & Influence</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Économique</span>
                  <span className="font-mono text-emerald-400 font-bold">{agent.socialStatus.economic}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Politique</span>
                  <span className="font-mono text-indigo-400 font-bold">{agent.socialStatus.political}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Culturel</span>
                  <span className="font-mono text-pink-400 font-bold">{agent.socialStatus.cultural}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Intellectuel</span>
                  <span className="font-mono text-amber-400 font-bold">{agent.socialStatus.intellectual}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Militaire</span>
                  <span className="font-mono text-rose-400 font-bold">{agent.socialStatus.military}</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">Réputation</span>
                  <span className="font-mono text-cyan-400 font-bold">{agent.socialStatus.reputation}</span>
                </div>
              </div>
            </div>
          )}

          {/* Inventory & Memories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <Backpack className="w-4 h-4 text-indigo-400" /> Inventaire
              </h3>
              {agent.inventory.length === 0 ? (
                <div className="text-xs text-slate-500">L'inventaire est vide.</div>
              ) : (
                <div className="space-y-2">
                  {agent.inventory.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-900 px-3 py-2 rounded-lg border border-slate-800 text-xs">
                      <span className="text-slate-200 font-medium">{item.name}</span>
                      <span className="font-mono text-indigo-400">x{item.amount}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" /> Souvenirs Récents
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {agent.memories.slice(-5).reverse().map((mem) => (
                  <div key={mem.id} className="text-xs bg-slate-900 p-2 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-slate-500 font-mono">An {mem.year}, Jour {mem.day}</div>
                    <div className="text-slate-300">{mem.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
