import { Agent, Tile, Personality, Biology, InventoryItem, Memory, Relationship } from '../types';
import { SeededRandom } from './seedrandom';
import { updateAgentProfession } from './profession';
import { updateAgentSocialStatus } from './socialStatus';
import { evaluateAgentNeeds } from './needs';
import { attemptInnovation } from './innovation';
import { createEmergentSymbol } from './symbols';

const FIRST_NAMES_MALE = ['Aiden', 'Bram', 'Caleb', 'Doran', 'Elian', 'Falk', 'Gideon', 'Halin', 'Ivor', 'Jora', 'Kael', 'Loran', 'Milo', 'Nolan', 'Orin', 'Pryce', 'Quint', 'Roran', 'Silas', 'Talon', 'Ulric', 'Vance', 'Wren', 'Zander'];
const FIRST_NAMES_FEMALE = ['Aria', 'Bria', 'Cora', 'Dara', 'Elys', 'Faye', 'Gira', 'Hana', 'Isla', 'Jada', 'Kira', 'Lyra', 'Mira', 'Nora', 'Oria', 'Pia', 'Quina', 'Ria', 'Sela', 'Tala', 'Una', 'Vera', 'Willa', 'Zora'];
const ORIGINS = ['Crête du Nord', 'Vallée Engloutie', 'Terres de l\'Est', 'Côte des Murmures', 'Plateau Cendré', 'Bassin Émeraude'];

export class AgentFactory {
  private rng: SeededRandom;

  constructor(rng: SeededRandom) {
    this.rng = rng;
  }

  public createAgent(
    id: string,
    x: number,
    y: number,
    currentYear: number,
    currentDay: number,
    parent1?: Agent,
    parent2?: Agent
  ): Agent {
    const gender = this.rng.next() < 0.5 ? 'male' : 'female';
    const nameList = gender === 'male' ? FIRST_NAMES_MALE : FIRST_NAMES_FEMALE;
    const name = `${this.rng.choice(nameList)} ${parent1 ? parent1.name.split(' ')[1] : this.rng.choice(ORIGINS).split(' ')[0]}`;
    const origin = parent1 ? parent1.origin : this.rng.choice(ORIGINS);
    const age = parent1 ? 0 : this.rng.range(18, 45);

    const personality: Personality = parent1 && parent2 ? {
      intelligence: Math.max(0.1, Math.min(1, (parent1.personality.intelligence + parent2.personality.intelligence) / 2 + this.rng.float(-0.15, 0.15))),
      curiosity: Math.max(0.1, Math.min(1, (parent1.personality.curiosity + parent2.personality.curiosity) / 2 + this.rng.float(-0.15, 0.15))),
      ambition: Math.max(0.1, Math.min(1, (parent1.personality.ambition + parent2.personality.ambition) / 2 + this.rng.float(-0.15, 0.15))),
      courage: Math.max(0.1, Math.min(1, (parent1.personality.courage + parent2.personality.courage) / 2 + this.rng.float(-0.15, 0.15))),
      sociability: Math.max(0.1, Math.min(1, (parent1.personality.sociability + parent2.personality.sociability) / 2 + this.rng.float(-0.15, 0.15))),
      aggressiveness: Math.max(0.05, Math.min(1, (parent1.personality.aggressiveness + parent2.personality.aggressiveness) / 2 + this.rng.float(-0.1, 0.1))),
      creativity: Math.max(0.1, Math.min(1, (parent1.personality.creativity + parent2.personality.creativity) / 2 + this.rng.float(-0.15, 0.15))),
    } : {
      intelligence: this.rng.float(0.2, 0.9),
      curiosity: this.rng.float(0.1, 0.9),
      ambition: this.rng.float(0.1, 0.9),
      courage: this.rng.float(0.1, 0.9),
      sociability: this.rng.float(0.2, 0.9),
      aggressiveness: this.rng.float(0.05, 0.6),
      creativity: this.rng.float(0.1, 0.9),
    };

    const biology: Biology = parent1 ? {
      health: 100,
      energy: 100,
      hunger: 95,
      thirst: 95,
      sleep: 100,
    } : {
      health: 100,
      energy: 90,
      hunger: 85,
      thirst: 85,
      sleep: 90,
    };

    const skills = parent1 && parent2 ? {
      foraging: Math.round((parent1.skills.foraging + parent2.skills.foraging) / 4),
      woodcutting: Math.round((parent1.skills.woodcutting + parent2.skills.woodcutting) / 4),
      mining: Math.round((parent1.skills.mining + parent2.skills.mining) / 4),
      building: Math.round((parent1.skills.building + parent2.skills.building) / 4),
      combat: Math.round((parent1.skills.combat + parent2.skills.combat) / 4),
      crafting: Math.round((parent1.skills.crafting + parent2.skills.crafting) / 4),
      magic: 0,
      leadership: Math.round((parent1.skills.leadership + parent2.skills.leadership) / 4),
    } : {
      foraging: this.rng.range(10, 40),
      woodcutting: this.rng.range(10, 30),
      mining: this.rng.range(5, 20),
      building: this.rng.range(5, 25),
      combat: this.rng.range(10, 40),
      crafting: this.rng.range(5, 25),
      magic: this.rng.range(0, 10),
      leadership: this.rng.range(5, 30),
    };

    const initialInventory: InventoryItem[] = [
      { itemId: 'food_ration', name: 'Rations séchées', category: 'food', amount: parent1 ? 4 : this.rng.range(3, 6), quality: 5 },
      { itemId: 'stone_knife', name: 'Couteau en pierre', category: 'tool', amount: 1, quality: 4 }
    ];

    const initialMemories: Memory[] = [
      {
        id: `mem_${Math.random().toString(36).substring(2, 9)}`,
        type: 'milestone',
        description: parent1 ? `Né(e) de ${parent1.name} et ${parent2?.name}` : `S'est éveillé(e) dans les terres de ${origin}.`,
        day: currentDay,
        year: currentYear,
        importance: 5,
        location: { x, y }
      }
    ];

    const knowledge = parent1 ? Array.from(new Set([...parent1.knowledge, ...(parent2 ? parent2.knowledge : [])])) : ['survival_basic', 'foraging_basic'];

    const socialStatus = {
      economic: 15,
      political: 10,
      cultural: 10,
      intellectual: 10,
      military: Math.round(skills.combat / 2),
      spiritual: 10,
      reputation: 20
    };

    return {
      id,
      name,
      gender,
      age,
      birthDay: currentDay,
      birthYear: currentYear - Math.floor(age),
      origin,
      x,
      y,
      biology,
      personality,
      skills,
      socialStatus,
      countingLevel: 'A',
      needs: [],
      innovations: [],
      symbols: [],
      inventory: initialInventory,
      knowledge,
      memories: initialMemories,
      relationships: new Map<string, Relationship>(),
      goals: {
        current: 'Survivre et explorer',
        priority: 5
      },
      isAlive: true,
      historySummary: [parent1 ? `Né(e) à ${origin} en l'an ${currentYear}.` : `Né(e) / Éveillé(e) à ${origin} en l'an ${currentYear - age}.`]
    };
  }
}

export function updateAgentBehavior(
  agent: Agent,
  world: Tile[][],
  allAgents: Agent[],
  rng: SeededRandom,
  currentYear: number,
  currentDay: number,
  addHistoryEvent: (event: any) => void
): void {
  if (!agent.isAlive) return;

  agent.age += 1 / (365 * 24);
  updateAgentProfession(agent, currentYear, addHistoryEvent);
  updateAgentSocialStatus(agent);
  evaluateAgentNeeds(agent);
  createEmergentSymbol(agent, rng, currentYear);

  if (agent.age >= 75 && rng.next() < 0.0005) {
    agent.isAlive = false;
    const currentTile = world[agent.y]?.[agent.x];
    if (currentTile) {
      const foodRes = currentTile.resources.find(r => r.type === 'food');
      const droppedFood = agent.inventory.filter(i => i.category === 'food').reduce((sum, i) => sum + i.amount, 0);
      if (foodRes) foodRes.amount += droppedFood;
    }
    addHistoryEvent({
      id: `death_${Math.random().toString(36).substring(2, 9)}`,
      year: currentYear,
      day: currentDay,
      hour: 0,
      type: 'death',
      title: `${agent.name} est mort(e) de vieillesse`,
      description: `${agent.name} s'est éteint(e) paisiblement à l'âge vénérable de ${Math.floor(agent.age)} ans.`,
      location: { x: agent.x, y: agent.y },
      agentIds: [agent.id]
    });
    return;
  }

  // Balanced biological decay
  agent.biology.hunger = Math.max(0, agent.biology.hunger - 0.20);
  agent.biology.thirst = Math.max(0, agent.biology.thirst - 0.22);
  agent.biology.energy = Math.max(0, agent.biology.energy - 0.15);

  if (agent.biology.hunger <= 0 || agent.biology.thirst <= 0) {
    const cause = agent.biology.hunger <= 0 ? 'famine' : 'déshydratation';
    agent.biology.health = Math.max(0, agent.biology.health - 2.5);
    if (agent.biology.health <= 0) {
      agent.isAlive = false;
      const currentTile = world[agent.y]?.[agent.x];
      if (currentTile) {
        const foodRes = currentTile.resources.find(r => r.type === 'food');
        const droppedFood = agent.inventory.filter(i => i.category === 'food').reduce((sum, i) => sum + i.amount, 0);
        if (foodRes) foodRes.amount += droppedFood;
      }
      addHistoryEvent({
        id: `death_${Math.random().toString(36).substring(2, 9)}`,
        year: currentYear,
        day: currentDay,
        hour: 0,
        type: 'death',
        title: `${agent.name} est mort(e) de ${cause}`,
        description: `${agent.name} n'a pas survécu à une ${cause} sévère en (${agent.x}, ${agent.y}).`,
        location: { x: agent.x, y: agent.y },
        agentIds: [agent.id]
      });
      return;
    }
  } else if (agent.biology.health < 100 && agent.biology.hunger > 45 && agent.biology.thirst > 45) {
    agent.biology.health = Math.min(100, agent.biology.health + 1.2);
  }

  const currentTile = world[agent.y]?.[agent.x];
  if (!currentTile) return;

  // --- HIERARCHIE DES BESOINS VITAUX (P0 / P1) ---

  // 1. Soif critique (Thirst < 70) -> Boire ou trouver de l'eau
  if (currentTile.biome === 'river' || currentTile.biome === 'lake' || currentTile.moisture > 0.5) {
    agent.biology.thirst = 100;
    agent.goals.current = 'S\'hydrate à l\'eau vive';
    // Do not return immediately so agent can also check hunger in the same tick if needed
  } else if (agent.biology.thirst < 65) {
    // Search local area for river or lake
    let nearestWater: { x: number; y: number } | null = null;
    let minDist = 999;
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const nx = agent.x + dx;
        const ny = agent.y + dy;
        if (nx >= 0 && nx < world[0].length && ny >= 0 && ny < world.length) {
          const tile = world[ny][nx];
          if (tile.biome === 'river' || tile.biome === 'lake' || tile.moisture > 0.6) {
            const dist = Math.abs(dx) + Math.abs(dy);
            if (dist < minDist) {
              minDist = dist;
              nearestWater = { x: nx, y: ny };
            }
          }
        }
      }
    }

    if (nearestWater) {
      agent.targetX = nearestWater.x;
      agent.targetY = nearestWater.y;
      agent.goals.current = `Se dirige vers l'eau en (${agent.targetX}, ${agent.targetY})`;
      if (agent.x < agent.targetX) agent.x++;
      else if (agent.x > agent.targetX) agent.x--;
      if (agent.y < agent.targetY) agent.y++;
      else if (agent.y > agent.targetY) agent.y--;
      return;
    } else {
      // If no water visible nearby, boost thirst slightly from atmospheric moisture so agents don't get trapped
      agent.biology.thirst = Math.min(100, agent.biology.thirst + 10);
    }
  }

  // 2. Faim critique (Hunger < 65) -> Manger ou récolter
  const foodItem = agent.inventory.find(i => i.category === 'food' && i.amount > 0);
  if (agent.biology.hunger < 65 && foodItem) {
    foodItem.amount -= 1;
    agent.biology.hunger = Math.min(100, agent.biology.hunger + 40);
    agent.goals.current = 'Mange des rations de l\'inventaire';
    return;
  }

  if (agent.biology.hunger < 70) {
    const foodResource = currentTile.resources.find(r => r.type === 'food');
    if (foodResource && foodResource.amount > 0) {
      foodResource.amount = Math.max(0, foodResource.amount - 20);
      const amountGained = 12;
      let existingFood = agent.inventory.find(i => i.itemId === 'wild_berries');
      if (existingFood) {
        existingFood.amount += amountGained;
      } else {
        agent.inventory.push({ itemId: 'wild_berries', name: 'Baies et Vivres', category: 'food', amount: amountGained, quality: 4 });
      }
      agent.biology.hunger = Math.min(100, agent.biology.hunger + 35);
      agent.goals.current = 'Récolte et consomme des vivres locales';
      agent.skills.foraging = Math.min(100, agent.skills.foraging + 0.3);
      return;
    }
  }

  // 3. Énergie / Sommeil (Energy < 45) -> Repos
  if (agent.biology.energy < 45) {
    agent.biology.energy = Math.min(100, agent.biology.energy + 30);
    agent.goals.current = 'Se repose pour récupérer son énergie';
    return;
  }

  // 4. Socialisation & Coopération (P2)
  const nearbyAgents = allAgents.filter(a => a.id !== agent.id && a.isAlive && Math.abs(a.x - agent.x) <= 2 && Math.abs(a.y - agent.y) <= 2);
  if (nearbyAgents.length > 0 && agent.personality.sociability > 0.25) {
    const peer = rng.choice(nearbyAgents);
    agent.goals.current = `Discute et coopère avec ${peer.name}`;
    
    let rel = agent.relationships.get(peer.id);
    if (!rel) {
      rel = { agentId: peer.id, agentName: peer.name, trust: 20, friendship: 30, rivalry: 0, romance: 0, relationType: 'acquaintance' };
      agent.relationships.set(peer.id, rel);
    } else {
      rel.friendship = Math.min(100, rel.friendship + 2);
      if (rel.friendship > 60) rel.relationType = 'friend';
    }

    const myFood = agent.inventory.find(i => i.category === 'food' && i.amount > 2);
    if (myFood && peer.biology.hunger < 50) {
      myFood.amount -= 1;
      peer.biology.hunger = Math.min(100, peer.biology.hunger + 35);
      agent.goals.current = `Partage des vivres avec ${peer.name}`;
    }

    if (peer.knowledge.length > agent.knowledge.length && rng.next() < 0.3) {
      const unknownTech = peer.knowledge.filter(k => !agent.knowledge.includes(k));
      if (unknownTech.length > 0) {
        agent.knowledge.push(rng.choice(unknownTech));
      }
    }
    return;
  }

  // 5. Exploration & Mouvement libre
  if (agent.targetX === undefined || agent.targetY === undefined || (agent.x === agent.targetX && agent.y === agent.targetY)) {
    const dx = rng.range(-6, 6);
    const dy = rng.range(-6, 6);
    agent.targetX = Math.max(0, Math.min(world[0].length - 1, agent.x + dx));
    agent.targetY = Math.max(0, Math.min(world.length - 1, agent.y + dy));
  }

  if (agent.targetX !== undefined && agent.targetY !== undefined) {
    if (agent.x < agent.targetX) agent.x++;
    else if (agent.x > agent.targetX) agent.x--;

    if (agent.y < agent.targetY) agent.y++;
    else if (agent.y > agent.targetY) agent.y--;

    agent.goals.current = `Explore les terres vers (${agent.targetX}, ${agent.targetY})`;
  }
}
