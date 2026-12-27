import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Tile, Agent, Community } from '../types';

interface WorldMapCanvasProps {
  world: Tile[][];
  agents: Agent[];
  communities: Community[];
  onSelectAgent: (agent: Agent) => void;
  onSelectTile: (tile: Tile) => void;
}

const BIOME_COLORS: Record<string, string> = {
  ocean: '#0f172a',     // Deep slate navy
  river: '#38bdf8',     // Sky blue
  lake: '#0ea5e9',      // Blue
  forest: '#15803d',    // Forest green
  plains: '#65a30d',    // Olive lime
  mountain: '#78716c',  // Stone gray
  desert: '#d97706',    // Amber orange
  fertile: '#16a34a',   // Bright green
};

export const WorldMapCanvas: React.FC<WorldMapCanvasProps> = ({
  world,
  agents,
  communities,
  onSelectAgent,
  onSelectTile,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scale, setScale] = useState<number>(12); // pixels per tile
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showAgents, setShowAgents] = useState<boolean>(true);

  const width = world[0]?.length || 64;
  const height = world.length || 64;

  // Center map on initial load
  useEffect(() => {
    if (canvasRef.current) {
      const parent = canvasRef.current.parentElement;
      if (parent) {
        setOffset({
          x: (parent.clientWidth - width * scale) / 2,
          y: (parent.clientHeight - height * scale) / 2,
        });
      }
    }
  }, [width, height]);

  // Render loop
  const renderMap = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(scale, scale);

    // Draw tiles
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const tile = world[y][x];
        ctx.fillStyle = BIOME_COLORS[tile.biome] || '#1e293b';
        ctx.fillRect(x, y, 1, 1);

        if (showGrid && scale >= 8) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
          ctx.lineWidth = 0.05;
          ctx.strokeRect(x, y, 1, 1);
        }
      }
    }

    // Draw communities
    for (const comm of communities) {
      if (comm.members.length === 0) continue;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 0.1;
      for (const t of comm.territory) {
        ctx.strokeRect(t.x + 0.1, t.y + 0.1, 0.8, 0.8);
      }
    }

    // Draw agents
    if (showAgents) {
      for (const agent of agents) {
        if (!agent.isAlive) continue;
        ctx.fillStyle = agent.gender === 'male' ? '#60a5fa' : '#f472b6';
        ctx.beginPath();
        ctx.arc(agent.x + 0.5, agent.y + 0.5, Math.max(0.3, 0.45 * (scale / 15)), 0, Math.PI * 2);
        ctx.fill();

        if (scale >= 14) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 0.05;
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }, [world, agents, communities, scale, offset, showGrid, showAgents, width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvas.parentElement?.clientWidth || 800;
    canvas.height = canvas.parentElement?.clientHeight || 600;
    renderMap();
  }, [renderMap]);

  // Mouse Handlers for Pan & Zoom
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.85;
    const newScale = Math.max(4, Math.min(40, scale * zoomFactor));
    setScale(newScale);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = (e.clientX - rect.left - offset.x) / scale;
    const clickY = (e.clientY - rect.top - offset.y) / scale;

    const tileX = Math.floor(clickX);
    const tileY = Math.floor(clickY);

    if (tileX >= 0 && tileX < width && tileY >= 0 && tileY < height) {
      // Check if clicked agent
      const clickedAgent = agents.find(a => a.isAlive && Math.abs(a.x - tileX) < 0.8 && Math.abs(a.y - tileY) < 0.8);
      if (clickedAgent) {
        onSelectAgent(clickedAgent);
      } else {
        onSelectTile(world[tileY][tileX]);
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-slate-950 overflow-hidden flex flex-col select-none">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        onClick={handleClick}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Map Control Overlay */}
      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 flex items-center gap-3 text-xs text-slate-300 shadow-xl">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
            className="accent-indigo-500 rounded"
          />
          Grid
        </label>
        <div className="h-4 w-px bg-slate-700" />
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={showAgents}
            onChange={(e) => setShowAgents(e.target.checked)}
            className="accent-indigo-500 rounded"
          />
          Agents ({agents.filter(a => a.isAlive).length})
        </label>
        <div className="h-4 w-px bg-slate-700" />
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Zoom:</span>
          <button onClick={() => setScale(Math.max(4, scale - 2))} className="px-2 py-0.5 bg-slate-800 rounded hover:bg-slate-700">-</button>
          <span className="font-mono">{Math.round(scale)}x</span>
          <button onClick={() => setScale(Math.min(40, scale + 2))} className="px-2 py-0.5 bg-slate-800 rounded hover:bg-slate-700">+</button>
        </div>
      </div>
    </div>
  );
};
