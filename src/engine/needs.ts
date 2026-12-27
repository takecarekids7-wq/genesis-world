import { Agent, Need } from '../types';

export function evaluateAgentNeeds(agent: Agent): void {
  const needs: Need[] = [];

  if (agent.biology.hunger < 60) {
    needs.push({
      id: 'need_hunger',
      type: 'survival',
      description: 'Nourriture insuffisante ou risque de famine',
      urgency: Math.round(100 - agent.biology.hunger)
    });
  }

  if (agent.knowledge.length < 3 && agent.age > 20) {
    needs.push({
      id: 'need_knowledge',
      type: 'transmission',
      description: 'Besoin d’enregistrer et de transmettre des savoirs',
      urgency: 40
    });
  }

  if (agent.relationships.size > 3 && agent.countingLevel === 'A') {
    needs.push({
      id: 'need_counting',
      type: 'economy',
      description: 'Difficulté à évaluer et mémoriser les échanges',
      urgency: 60
    });
  }

  agent.needs = needs;
}
