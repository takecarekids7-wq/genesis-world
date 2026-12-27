import { Tile, Agent, Community, KnowledgeItem, HistoryEvent, SimSpeed, SimulationStats } from '../types';
import { SeededRandom } from './seedrandom';
import { WorldGenerator } from './world';
import { AgentFactory, updateAgentBehavior } from './agent';
import { manageCommunities } from './community';
import { manageCultureAndTraditions } from './culture';
import { manageInstitutions } from './institution';
import { diffuseInnovationsAndCulture } from './knowledgeEvolution';
import { INITIAL_KNOWLEDGE, checkNewDiscoveries } from './knowledge';
import { attemptInnovation } from './innovation';
import { HistoryEngine } from './history';

export class SimulationEngine {
  public seed: string | number;
  public worldWidth: number;
  public worldHeight: number;
  public world: Tile[][];
  public agents: Agent[];
  public communities: Community[];
  public knowledge: KnowledgeItem[];
  public history: HistoryEngine;
  public rng: SeededRandom;
  
  public year: number;
  public day: number;
  public hour: number;
  public speed: SimSpeed;
  public isRunning: boolean;
  public initialPopulation: number;

  constructor(seed: string | number = 42, width = 64, height = 64, initialPop = 100) {
    this.seed = seed;
    this.worldWidth = width;
    this.worldHeight = height;
    this.initialPopulation = initialPop;
    this.rng = new SeededRandom(seed);
    
    const generator = new WorldGenerator(width, height, seed);
    this.world = generator.generate();
    this.agents = [];
    this.communities = [];
    this.knowledge = JSON.parse(JSON.stringify(INITIAL_KNOWLEDGE));
    this.history = new HistoryEngine();
    
    this.year = 1;
    this.day = 1;
    this.hour = 8;
    this.speed = 1;
    this.isRunning = false;

    this.initializePopulation(initialPop);
  }

  public initializePopulation(popCount: number): void {
    this.agents = [];
    this.communities = [];
    this.history.clear();
    this.year = 1;
    this.day = 1;
    this.hour = 8;

    const factory = new AgentFactory(this.rng);

    // Find land tiles to place agents
    const landTiles: { x: number; y: number }[] = [];
    for (let y = 0; y < this.worldHeight; y++) {
      for (let x = 0; x < this.worldWidth; x++) {
        if (this.world[y][x].biome !== 'ocean') {
          landTiles.push({ x, y });
        }
      }
    }

    for (let i = 0; i < popCount; i++) {
      const tile = landTiles.length > 0 ? this.rng.choice(landTiles) : { x: 10, y: 10 };
      const agent = factory.createAgent(`agent_${i + 1}`, tile.x, tile.y, this.year, this.day);
      this.agents.push(agent);
    }

    this.history.addEvent({
      id: 'init_world',
      year: 1,
      day: 1,
      hour: 8,
      type: 'milestone',
      title: 'Création du Monde Genesis',
      description: `Monde généré avec la graine ${this.seed} et ${popCount} agents pionniers initiaux.`,
    });
  }

  public step(): void {
    this.hour += 1;
    if (this.hour >= 24) {
      this.hour = 0;
      this.day += 1;
      if (this.day > 365) {
        this.day = 1;
        this.year += 1;
        // Annual food spoilage (mitigated if community has survival conservation tech)
        for (const comm of this.communities) {
          const hasConservation = comm.innovations.some(i => i.category === 'survival');
          const spoilageRate = hasConservation ? 0.98 : 0.95;
          comm.storage.resources.food = Math.max(0, Math.floor(comm.storage.resources.food * spoilageRate));
        }
      }
    }

    // Update agents
    for (const agent of this.agents) {
      if (!agent.isAlive) continue;
      updateAgentBehavior(agent, this.world, this.agents, this.rng, this.year, this.day, (ev) => this.history.addEvent(ev));
      checkNewDiscoveries(agent, this.knowledge, this.rng, this.year, this.day, (ev) => this.history.addEvent(ev));
      const comm = this.communities.find(c => c.id === agent.communityId);
      attemptInnovation(agent, comm, this.rng, this.year, this.day, (ev) => this.history.addEvent(ev));
    }

    // Manage communities
    manageCommunities(this.agents, this.communities, this.world, this.rng, this.year, this.day, (ev) => this.history.addEvent(ev));
    manageCultureAndTraditions(this.communities, this.agents, this.rng, this.year, this.day, (ev) => this.history.addEvent(ev));
    manageInstitutions(this.communities, this.agents, this.year, this.day, (ev) => this.history.addEvent(ev));
    diffuseInnovationsAndCulture(this.agents, this.communities, this.rng);

    // Natural reproduction / births (Genesis V0.6 balanced renewal)
    const aliveAdults = this.agents.filter(a => a.isAlive && a.age >= 16 && a.age <= 60);
    if (this.hour === 12 && aliveAdults.length < 500 && aliveAdults.length > 2 && this.rng.next() < 0.25) {
      const parent1 = this.rng.choice(aliveAdults);
      const parent2 = this.rng.choice(aliveAdults.filter(a => a.id !== parent1.id && a.gender !== parent1.gender && Math.abs(a.x - parent1.x) <= 3 && Math.abs(a.y - parent1.y) <= 3));
      
      if (parent2 && parent1.biology.health > 50 && parent2.biology.health > 50 && parent1.biology.hunger > 50 && parent2.biology.hunger > 50) {
        const factory = new AgentFactory(this.rng);
        const childId = `agent_${this.agents.length + 1}`;
        const child = factory.createAgent(childId, parent1.x, parent1.y, this.year, this.day, parent1, parent2);
        if (parent1.communityId) child.communityId = parent1.communityId;

        this.agents.push(child);

        this.history.addEvent({
          id: `birth_${Math.random().toString(36).substring(2, 9)}`,
          year: this.year,
          day: this.day,
          hour: this.hour,
          type: 'birth',
          title: `Nouveau-né : ${child.name}`,
          description: `${child.name} est né(e) de ${parent1.name} et ${parent2.name}.`,
          location: { x: parent1.x, y: parent1.y },
          agentIds: [parent1.id, parent2.id, child.id]
        });
      }
    }
  }

  public getStats(): SimulationStats {
    let foodTotal = 0;
    let woodTotal = 0;
    let stoneTotal = 0;

    for (let y = 0; y < this.worldHeight; y++) {
      for (let x = 0; x < this.worldWidth; x++) {
        for (const res of this.world[y][x].resources) {
          if (res.type === 'food') foodTotal += Math.max(0, res.amount);
          if (res.type === 'wood') woodTotal += Math.max(0, res.amount);
          if (res.type === 'stone') stoneTotal += Math.max(0, res.amount);
        }
      }
    }

    const aliveAgents = this.agents.filter(a => a.isAlive);
    const demo = {
      age0_5: aliveAgents.filter(a => a.age <= 5).length,
      age6_15: aliveAgents.filter(a => a.age > 5 && a.age <= 15).length,
      age16_30: aliveAgents.filter(a => a.age > 15 && a.age <= 30).length,
      age31_50: aliveAgents.filter(a => a.age > 30 && a.age <= 50).length,
      age50Plus: aliveAgents.filter(a => a.age > 50).length,
    };

    const deaths = this.agents.filter(a => !a.isAlive).length;
    const births = this.history.getEvents().filter(e => e.type === 'birth').length;
    const discoveries = this.knowledge.filter(k => k.diffusionCount > 1 || k.inventorId !== 'ancestors').length;
    const conflicts = this.history.getEvents().filter(e => e.type === 'conflict').length;

    return {
      year: this.year,
      day: this.day,
      hour: this.hour,
      population: aliveAgents.length,
      birthsTotal: births,
      deathsTotal: deaths,
      communitiesCount: this.communities.filter(c => c.members.length > 0).length,
      discoveriesCount: discoveries,
      conflictsCount: conflicts,
      foodAvailable: Math.round(foodTotal),
      woodAvailable: Math.round(woodTotal),
      stoneAvailable: Math.round(stoneTotal),
      demographics: demo
    };
  }

  public saveToLocalStorage(slotName = 'genesis_save'): void {
    const saveData = {
      seed: this.seed,
      worldWidth: this.worldWidth,
      worldHeight: this.worldHeight,
      agents: this.agents.map(a => ({
        ...a,
        relationships: Object.fromEntries(a.relationships)
      })),
      communities: this.communities,
      knowledge: this.knowledge,
      history: this.history.getEvents().slice(-500),
      year: this.year,
      day: this.day,
      hour: this.hour,
      initialPopulation: this.initialPopulation
    };
    try {
      localStorage.setItem(slotName, JSON.stringify(saveData));
    } catch (e) {
      console.error('Storage quota exceeded', e);
      throw e;
    }
  }

  public loadFromLocalStorage(slotName = 'genesis_save'): boolean {
    const raw = localStorage.getItem(slotName);
    if (!raw) return false;
    try {
      const data = JSON.parse(raw);
      this.seed = data.seed;
      this.worldWidth = data.worldWidth || 64;
      this.worldHeight = data.worldHeight || 64;
      const generator = new WorldGenerator(this.worldWidth, this.worldHeight, this.seed);
      this.world = generator.generate();

      // Restore agent relationship maps
      this.agents = (data.agents || []).map((a: any) => ({
        ...a,
        relationships: new Map(Object.entries(a.relationships || {}))
      }));
      this.communities = data.communities || [];
      this.knowledge = data.knowledge || [];
      this.history = new HistoryEngine(data.history || []);
      this.year = data.year || 1;
      this.day = data.day || 1;
      this.hour = data.hour || 8;
      this.initialPopulation = data.initialPopulation || 100;
      this.rng = new SeededRandom(this.seed);
      return true;
    } catch (e) {
      console.error('Failed to load save', e);
      return false;
    }
  }

  public exportJSON(): string {
    return JSON.stringify({
      seed: this.seed,
      stats: this.getStats(),
      agents: this.agents.map(a => ({
        ...a,
        relationships: Object.fromEntries(a.relationships)
      })),
      communities: this.communities,
      knowledge: this.knowledge,
      history: this.history.getEvents()
    }, null, 2);
  }

  public exportCSV(): string {
    const events = this.history.getEvents();
    let csv = 'ID,Year,Day,Hour,Type,Title,Description\n';
    for (const ev of events) {
      csv += `"${ev.id}",${ev.year},${ev.day},${ev.hour},"${ev.type}","${ev.title.replace(/"/g, '""')}","${ev.description.replace(/"/g, '""')}"\n`;
    }
    return csv;
  }
}
