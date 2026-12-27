import { KnowledgeItem, Agent } from '../types';
import { SeededRandom } from './seedrandom';

export const INITIAL_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: 'survival_basic',
    name: 'Survie Fondamentale',
    description: 'Instincts de base pour la recherche de nourriture et l\'abris.',
    category: 'survival',
    prerequisites: [],
    inventorId: 'ancestors',
    inventorName: 'Les Anciens',
    year: 1,
    day: 1,
    diffusionCount: 100
  },
  {
    id: 'foraging_basic',
    name: 'Cueillette Sauvage',
    description: 'Identification des baies et racines comestibles.',
    category: 'survival',
    prerequisites: ['survival_basic'],
    inventorId: 'ancestors',
    inventorName: 'Les Anciens',
    year: 1,
    day: 1,
    diffusionCount: 100
  },
  {
    id: 'stone_working',
    name: 'Taille de la Pierre',
    description: 'Façonnage du silex et de la pierre pour créer des lames tranchantes.',
    category: 'crafting',
    prerequisites: ['survival_basic'],
    inventorId: 'pioneer_1',
    inventorName: 'Pionnier',
    year: 1,
    day: 5,
    diffusionCount: 10
  },
  {
    id: 'fire_making',
    name: 'Maîtrise du Feu',
    description: 'Allumage de feu par friction pour la chaleur et la cuisson.',
    category: 'survival',
    prerequisites: ['survival_basic'],
    inventorId: 'pioneer_2',
    inventorName: 'Pionnier',
    year: 1,
    day: 12,
    diffusionCount: 15
  },
  {
    id: 'agriculture_basic',
    name: 'Agriculture Primitive',
    description: 'Plantation et culture de graines sauvages en sol fertile.',
    category: 'survival',
    prerequisites: ['foraging_basic'],
    inventorId: 'pioneer_3',
    inventorName: 'Pionnier',
    year: 2,
    day: 30,
    diffusionCount: 5
  },
  {
    id: 'arcane_resonance',
    name: 'Résonance Arcanique',
    description: 'Perception et canalisation des flux d\'énergie magique ambiante.',
    category: 'magic',
    prerequisites: ['survival_basic'],
    inventorId: 'mystic_1',
    inventorName: 'Mystique',
    year: 3,
    day: 10,
    diffusionCount: 2
  }
];

export function checkNewDiscoveries(
  agent: Agent,
  knowledgeList: KnowledgeItem[],
  rng: SeededRandom,
  currentYear: number,
  currentDay: number,
  addHistoryEvent: (event: any) => void
): void {
  if (agent.personality.intelligence + agent.personality.creativity > 1.2 && agent.skills.crafting > 20) {
    const unlearned = knowledgeList.filter(k => !agent.knowledge.includes(k.id));
    if (unlearned.length > 0 && rng.next() < 0.05) {
      const discovered = rng.choice(unlearned);
      const hasPrereqs = discovered.prerequisites.every(p => agent.knowledge.includes(p));
      if (hasPrereqs || discovered.prerequisites.length === 0) {
        agent.knowledge.push(discovered.id);
        discovered.diffusionCount++;

        addHistoryEvent({
          id: `disc_${Math.random().toString(36).substring(2, 9)}`,
          year: currentYear,
          day: currentDay,
          hour: 0,
          type: 'discovery',
          title: `Invention Découverte : ${discovered.name}`,
          description: `${agent.name} a découvert ${discovered.name} (${discovered.description}).`,
          location: { x: agent.x, y: agent.y },
          agentIds: [agent.id]
        });
      }
    }
  }
}
