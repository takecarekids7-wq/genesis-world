import React, { useState } from 'react';
import { BarChart3, Users, BookOpen, ScrollText, TrendingUp, Crown, Sparkles } from 'lucide-react';
import { SimulationStats, Community, KnowledgeItem, HistoryEvent, Agent } from '../types';

interface RightSidebarProps {
  stats: SimulationStats;
  communities: Community[];
  knowledge: KnowledgeItem[];
  historyEvents: HistoryEvent[];
  agents: Agent[];
  onSelectAgent: (agentId: string) => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  stats,
  communities,
  knowledge,
  historyEvents,
  agents,
  onSelectAgent,
}) => {
  const [activeTab, setActiveTab] = useState<'stats' | 'communities' | 'knowledge' | 'history' | 'leaders' | 'culture'>('stats');
  const [historyFilter, setHistoryFilter] = useState<string>('all');

  const filteredHistory = historyEvents.filter(ev => {
    if (historyFilter === 'all') return true;
    return ev.type === historyFilter;
  });

  return (
    <aside className="w-96 bg-slate-900 border-l border-slate-800 flex flex-col h-full text-slate-100 select-none">
      {/* Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950">
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'stats' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4" /> Stats
        </button>
        <button
          onClick={() => setActiveTab('communities')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'communities' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" /> Sociétés
        </button>
        <button
          onClick={() => setActiveTab('leaders')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'leaders' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Crown className="w-4 h-4 text-amber-400" /> Chefs
        </button>
        <button
          onClick={() => setActiveTab('culture')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'culture' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-pink-400" /> Culture
        </button>
        <button
          onClick={() => setActiveTab('knowledge')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'knowledge' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Tech
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-wider flex flex-col items-center gap-1 transition ${
            activeTab === 'history' ? 'bg-slate-900 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ScrollText className="w-4 h-4" /> Histoire
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" /> Démographie & Monde
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-500 text-xs">Population</div>
                  <div className="text-xl font-bold font-mono text-indigo-400">{stats.population}</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-500 text-xs">Communautés</div>
                  <div className="text-xl font-bold font-mono text-violet-400">{stats.communitiesCount}</div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-500 text-xs">Naissances / Décès</div>
                  <div className="text-sm font-bold font-mono text-emerald-400">{stats.birthsTotal} / <span className="text-rose-400">{stats.deathsTotal}</span></div>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-500 text-xs">Découvertes</div>
                  <div className="text-xl font-bold font-mono text-amber-400">{stats.discoveriesCount}</div>
                </div>
              </div>

              {stats.demographics && (
                <div className="mt-4 pt-3 border-t border-slate-900">
                  <div className="text-xs font-semibold text-slate-400 mb-2">Répartition par Tranche d'Âge</div>
                  <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500">0-5a</div>
                      <div className="text-cyan-400 font-bold">{stats.demographics.age0_5}</div>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500">6-15a</div>
                      <div className="text-teal-400 font-bold">{stats.demographics.age6_15}</div>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500">16-30a</div>
                      <div className="text-indigo-400 font-bold">{stats.demographics.age16_30}</div>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500">31-50a</div>
                      <div className="text-purple-400 font-bold">{stats.demographics.age31_50}</div>
                    </div>
                    <div className="bg-slate-900 p-2 rounded border border-slate-800">
                      <div className="text-[10px] text-slate-500">50+a</div>
                      <div className="text-amber-400 font-bold">{stats.demographics.age50Plus}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Ressources Naturelles</h3>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Nourriture disponible :</span>
                  <span className="text-emerald-400 font-bold">{stats.foodAvailable}</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Bois disponible :</span>
                  <span className="text-amber-600 font-bold">{stats.woodAvailable}</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Pierre disponible :</span>
                  <span className="text-slate-300 font-bold">{stats.stoneAvailable}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'communities' && (
          <div className="space-y-3">
            {communities.filter(c => c.members.length > 0).length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                Aucune communauté formée pour l'instant.<br />Les agents doivent se regrouper et coopérer.
              </div>
            ) : (
              communities.filter(c => c.members.length > 0).map((comm) => (
                <div key={comm.id} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-indigo-300 text-sm">{comm.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400">Niveau {comm.civilizationLevel}</span>
                  </div>
                  <div className="text-xs text-slate-400 flex justify-between">
                    <span>Membres : <strong className="text-slate-200">{comm.members.length}</strong></span>
                    <span>Fondé en An {comm.foundedYear}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'leaders' && (
          <div className="space-y-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
                <Crown className="w-4 h-4" /> Dirigeants de Communautés
              </h3>
              <div className="space-y-2.5">
                {communities.filter(c => c.members.length > 0).length === 0 ? (
                  <div className="text-xs text-slate-500 text-center py-4">Aucune communauté active.</div>
                ) : (
                  communities.filter(c => c.members.length > 0).map(comm => {
                    const leader = agents.find(a => a.id === comm.leaderId && a.isAlive);
                    return (
                      <div key={comm.id} className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-indigo-300">{comm.name}</span>
                          <span className="text-[10px] text-slate-500">Membres: {comm.members.length}</span>
                        </div>
                        {leader ? (
                          <div 
                            onClick={() => onSelectAgent(leader.id)}
                            className="mt-1 bg-slate-950/80 hover:bg-slate-800/80 p-2 rounded border border-slate-800 cursor-pointer transition flex items-center justify-between"
                          >
                            <div>
                              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                                <Crown className="w-3.5 h-3.5 text-amber-400" /> {leader.name}
                              </div>
                              <div className="text-[10px] text-slate-400">Âge : {Math.floor(leader.age)} ans | Leadership : {Math.round(leader.skills.leadership)}</div>
                            </div>
                            <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">Inspecter</span>
                          </div>
                        ) : (
                          <div className="text-xs text-rose-400 italic">Dirigeant introuvable ou décédé</div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" /> Aînés & Plus Anciens Vivants
              </h3>
              <div className="space-y-2">
                {agents.filter(a => a.isAlive).sort((a, b) => b.age - a.age).slice(0, 5).map(agent => (
                  <div 
                    key={agent.id}
                    onClick={() => onSelectAgent(agent.id)}
                    className="bg-slate-900 hover:bg-slate-800/80 border border-slate-800 rounded-lg p-2.5 cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{agent.name}</div>
                      <div className="text-[10px] text-slate-400">Âge : {Math.floor(agent.age)} ans • Origine : {agent.origin}</div>
                    </div>
                    <div className="text-right font-mono text-xs text-indigo-400">
                      Santé {Math.round(agent.biology.health)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'culture' && (
          <div className="space-y-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Traditions & Normes Culturelles
              </h3>
              <div className="space-y-2.5">
                {communities.flatMap(c => c.traditions).length === 0 ? (
                  <div className="text-xs text-slate-500 text-center py-4">Aucune tradition développée pour l'instant.</div>
                ) : (
                  communities.flatMap(c => c.traditions).map(trad => (
                    <div key={trad.id} className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-pink-300">{trad.name}</span>
                        <span className="text-[10px] text-indigo-400">An {trad.foundedYear}</span>
                      </div>
                      <p className="text-xs text-slate-400">{trad.description}</p>
                      <div className="text-[10px] text-slate-500 flex justify-between pt-1 border-t border-slate-800">
                        <span>Fondateur : {trad.founderName}</span>
                        <span>Popularité : {trad.popularity}%</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Innovations & Symboles Émergents
              </h3>
              <div className="space-y-2.5">
                {communities.flatMap(c => c.innovations).length === 0 ? (
                  <div className="text-xs text-slate-500 text-center py-4">Aucune innovation autonome enregistrée.</div>
                ) : (
                  communities.flatMap(c => c.innovations).map(innov => (
                    <div key={innov.id} className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-amber-300">{innov.name}</span>
                        <span className="text-[10px] text-indigo-400">An {innov.year}</span>
                      </div>
                      <p className="text-xs text-slate-400">{innov.description}</p>
                      <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                        Inventeur : {innov.inventorName} • Adopté par {innov.adoptedBy.length} membre(s)
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'knowledge' && (
          <div className="space-y-3">
            {knowledge.map((k) => (
              <div key={k.id} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-300 text-sm">{k.name}</span>
                  <span className="text-xs uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">{k.category}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{k.description}</p>
                <div className="text-xs text-slate-500 pt-1 border-t border-slate-900 flex justify-between">
                  <span>Invention par : {k.inventorName}</span>
                  <span>An {k.year}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-3">
            <div className="flex gap-1 overflow-x-auto pb-1 text-xs">
              {[
                { key: 'all', label: 'Tous' },
                { key: 'birth', label: 'Naissances' },
                { key: 'death', label: 'Décès' },
                { key: 'discovery', label: 'Découvertes' },
                { key: 'community', label: 'Communautés' },
                { key: 'milestone', label: 'Jalons' }
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setHistoryFilter(f.key)}
                  className={`px-2.5 py-1 rounded-lg capitalize whitespace-nowrap cursor-pointer transition ${
                    historyFilter === f.key ? 'bg-indigo-600 text-white font-medium' : 'bg-slate-950 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredHistory.map((ev) => (
                <div key={ev.id} className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                  <div className="flex justify-between text-slate-500">
                    <span className="font-mono text-indigo-400">An {ev.year} J{ev.day}</span>
                    <span className="uppercase px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">{ev.type}</span>
                  </div>
                  <div className="font-bold text-slate-200">{ev.title}</div>
                  <div className="text-slate-400 leading-relaxed">{ev.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
