import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SimulationEngine } from './engine/simulation';
import { TitleScreen } from './components/TitleScreen';
import { HeaderBar } from './components/HeaderBar';
import { WorldMapCanvas } from './components/WorldMapCanvas';
import { LeftSidebar } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { AgentModal } from './components/AgentModal';
import { Agent, Tile, Community, KnowledgeItem, HistoryEvent, SimSpeed } from './types';

export default function App() {
  const [started, setStarted] = useState<boolean>(false);
  const [seed, setSeed] = useState<string | number>('genesis-prime-2026');
  const [initialPop, setInitialPop] = useState<number>(100);

  const simRef = useRef<SimulationEngine | null>(null);
  const [tickCounter, setTickCounter] = useState<number>(0);

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [selectedTile, setSelectedTile] = useState<Tile | null>(null);

  // Initialize simulation engine
  const initSimulation = useCallback(() => {
    const sim = new SimulationEngine(seed, 64, 64, initialPop);
    simRef.current = sim;
    setTickCounter(prev => prev + 1);
  }, [seed, initialPop]);

  // Handle start from title screen
  const handleStart = () => {
    initSimulation();
    setStarted(true);
    if (simRef.current) {
      simRef.current.isRunning = true;
      simRef.current.speed = 1;
    }
  };

  // Simulation tick loop interval
  useEffect(() => {
    if (!started || !simRef.current) return;

    const intervalTime = simRef.current.speed === 0 ? 1000 : Math.max(20, 200 / simRef.current.speed);

    const timer = setInterval(() => {
      const sim = simRef.current;
      if (!sim || !sim.isRunning || sim.speed === 0) return;

      // Execute steps depending on speed
      const stepsToRun = sim.speed >= 1000 ? 50 : sim.speed >= 100 ? 5 : sim.speed >= 20 ? 3 : 1;
      for (let i = 0; i < stepsToRun; i++) {
        sim.step();
      }

      setTickCounter(prev => prev + 1);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [started, simRef.current?.speed, simRef.current?.isRunning]);

  if (!started) {
    return (
      <TitleScreen
        onStart={handleStart}
        seed={seed}
        setSeed={setSeed}
        initialPop={initialPop}
        setInitialPop={setInitialPop}
      />
    );
  }

  const sim = simRef.current;
  if (!sim) return null;

  const stats = sim.getStats();
  const agents = sim.agents;
  const communities = sim.communities;
  const knowledge = sim.knowledge;
  const historyEvents = sim.history.getEvents();

  // Control handlers
  const handleTogglePlay = () => {
    sim.isRunning = !sim.isRunning;
    setTickCounter(prev => prev + 1);
  };

  const handleSetSpeed = (newSpeed: SimSpeed) => {
    sim.speed = newSpeed;
    sim.isRunning = true;
    setTickCounter(prev => prev + 1);
  };

  const handleStepDay = () => {
    for (let i = 0; i < 24; i++) {
      sim.step();
    }
    setTickCounter(prev => prev + 1);
  };

  const handleStepYear = () => {
    for (let i = 0; i < 365 * 24; i++) {
      sim.step();
    }
    setTickCounter(prev => prev + 1);
  };

  const handleStep5Years = () => {
    for (let i = 0; i < 5 * 365 * 24; i++) {
      sim.step();
    }
    setTickCounter(prev => prev + 1);
  };

  const handleSave = () => {
    try {
      sim.saveToLocalStorage();
      alert('Simulation saved successfully to local storage.');
    } catch (e) {
      alert('Échec de la sauvegarde : espace de stockage local insuffisant (Quota dépassé).');
    }
  };

  const handleLoad = () => {
    const success = sim.loadFromLocalStorage();
    if (success) {
      setTickCounter(prev => prev + 1);
      alert('Simulation loaded successfully.');
    } else {
      alert('No save found in local storage.');
    }
  };

  const handleExport = () => {
    const json = sim.exportJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `genesis_world_${sim.seed}_year_${sim.year}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset and regenerate the world?')) {
      initSimulation();
    }
  };

  const handleRegenerate = () => {
    initSimulation();
  };

  // Find latest agent data if modal is open
  const currentSelectedAgent = selectedAgent ? agents.find(a => a.id === selectedAgent.id) || selectedAgent : null;

  return (
    <div className="w-full h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <HeaderBar
        year={stats.year}
        day={stats.day}
        hour={stats.hour}
        speed={sim.speed}
        isRunning={sim.isRunning}
        onTogglePlay={handleTogglePlay}
        onSetSpeed={handleSetSpeed}
        onStepDay={handleStepDay}
        onStepYear={handleStepYear}
        onStep5Years={handleStep5Years}
        onSave={handleSave}
        onLoad={handleLoad}
        onExport={handleExport}
        onReset={handleReset}
      />

      <div className="flex-1 flex overflow-hidden">
        <LeftSidebar
          seed={seed}
          setSeed={setSeed}
          initialPop={initialPop}
          setInitialPop={setInitialPop}
          onRegenerateWorld={handleRegenerate}
          selectedTile={selectedTile}
          selectedAgent={currentSelectedAgent}
        />

        <main className="flex-1 relative overflow-hidden">
          <WorldMapCanvas
            world={sim.world}
            agents={agents}
            communities={communities}
            onSelectAgent={(agent) => setSelectedAgent(agent)}
            onSelectTile={(tile) => setSelectedTile(tile)}
          />
        </main>

        <RightSidebar
          stats={stats}
          communities={communities}
          knowledge={knowledge}
          historyEvents={historyEvents}
          agents={agents}
          onSelectAgent={(agentId) => {
            const found = agents.find(a => a.id === agentId);
            if (found) setSelectedAgent(found);
          }}
        />
      </div>

      {currentSelectedAgent && (
        <AgentModal
          agent={currentSelectedAgent}
          onClose={() => setSelectedAgent(null)}
        />
      )}
    </div>
  );
}
