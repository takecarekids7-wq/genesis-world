import { Agent } from '../types';

export function updateAgentSocialStatus(agent: Agent): void {
  if (!agent.socialStatus) {
    agent.socialStatus = {
      economic: 10,
      political: 10,
      cultural: 10,
      intellectual: Math.round(agent.knowledge.length * 5),
      military: Math.round(agent.skills.combat / 2),
      spiritual: 10,
      reputation: 20
    };
  }

  // Economic influence based on inventory / food / tools
  const foodCount = agent.inventory.filter(i => i.category === 'food').reduce((sum, i) => sum + i.amount, 0);
  agent.socialStatus.economic = Math.min(100, Math.round(foodCount / 2 + agent.inventory.length * 5));

  // Political influence based on leadership skill & relationships
  agent.socialStatus.political = Math.min(100, Math.round(agent.skills.leadership + agent.relationships.size * 2));

  // Intellectual influence based on knowledge count & skill
  agent.socialStatus.intellectual = Math.min(100, Math.round(agent.knowledge.length * 10 + (agent.skills.crafting + agent.skills.foraging) / 4));

  // Military influence based on combat skill
  agent.socialStatus.military = Math.min(100, Math.round(agent.skills.combat));

  // Cultural influence based on age & social interactions
  agent.socialStatus.cultural = Math.min(100, Math.round(agent.age * 2 + agent.relationships.size * 3));
}
