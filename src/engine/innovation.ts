import { Agent, Community, Innovation } from '../types';
import { SeededRandom } from './seedrandom';

export function attemptInnovation(
  agent: Agent,
  community?: Community,
  rng: SeededRandom = new SeededRandom(42),
  currentYear: number = 1,
  currentDay: number = 1,
  addHistoryEvent: (event: any) => void = () => {}
): void {
  if (!agent.needs || agent.needs.length === 0) return;
  if (rng.next() > agent.personality.creativity * 0.25) return;

  const need = rng.choice(agent.needs);
  let newInnovation: Innovation | null = null;

  // Check if community already has advanced tech
  const existingTechs = community ? community.innovations.map(i => i.name) : agent.innovations.map(i => i.name);

  if ((need.type === 'economy' || need.type === 'memory') && !existingTechs.some(t => t.includes('Comptage'))) {
    newInnovation = {
      id: `innov_${Math.random().toString(36).substring(2, 9)}`,
      name: `Système de jetons de comptage de ${agent.name}`,
      description: 'Utilisation de cailloux et encoches pour noter les quantités de ressources.',
      category: 'economy',
      inventorId: agent.id,
      inventorName: agent.name,
      successRate: 85,
      adoptedBy: [agent.id],
      year: currentYear,
      day: currentDay
    };
    agent.countingLevel = 'B';
  } else if (need.type === 'survival' && !existingTechs.some(t => t.includes('séchage'))) {
    newInnovation = {
      id: `innov_${Math.random().toString(36).substring(2, 9)}`,
      name: `Méthode de conservation de ${agent.name}`,
      description: 'Technique avancée pour sécher et saler les vivres, réduisant la pourriture annuelle.',
      category: 'survival',
      inventorId: agent.id,
      inventorName: agent.name,
      successRate: 80,
      adoptedBy: [agent.id],
      year: currentYear,
      day: currentDay
    };
  } else if (need.type === 'transmission' && agent.age > 25 && !existingTechs.some(t => t.includes('Écriture'))) {
    newInnovation = {
      id: `innov_${Math.random().toString(36).substring(2, 9)}`,
      name: `Proto-écriture administrative de ${agent.name}`,
      description: 'Signes gravés sur argile et bois pour enregistrer les lois et contrats communautaires.',
      category: 'social',
      inventorId: agent.id,
      inventorName: agent.name,
      successRate: 70,
      adoptedBy: [agent.id],
      year: currentYear,
      day: currentDay
    };
    agent.countingLevel = 'D';
  }

  if (newInnovation) {
    if (!agent.innovations.some(i => i.name === newInnovation!.name)) {
      agent.innovations.push(newInnovation);
    }
    if (community && !community.innovations.some(i => i.name === newInnovation!.name)) {
      community.innovations.push(newInnovation);
    }

    addHistoryEvent({
      id: `innov_hist_${Math.random().toString(36).substring(2, 9)}`,
      year: currentYear,
      day: currentDay,
      hour: 10,
      type: 'discovery',
      title: `Avancée Technologique : ${newInnovation.name}`,
      description: `${agent.name} a inventé : "${newInnovation.description}". Cette découverte révolutionne les capacités de la civilisation.`,
      location: { x: agent.x, y: agent.y },
      agentIds: [agent.id],
      communityId: community?.id
    });
  }
}
