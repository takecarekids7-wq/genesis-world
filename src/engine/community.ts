import { Community, Agent, Tile } from '../types';
import { SeededRandom } from './seedrandom';

const VILLAGE_NAMES = ['Rivage-Fer', 'Méandre', 'Havre-Soleil', 'Lande-Verte', 'Val-Chêne', 'Gardepierre', 'Crête-Haute', 'Vent-Murmurant'];

export function manageCommunities(
  agents: Agent[],
  communities: Community[],
  world: Tile[][],
  rng: SeededRandom,
  currentYear: number,
  currentDay: number,
  addHistoryEvent: (event: any) => void
): void {
  const unassignedAgents = agents.filter(a => a.isAlive && !a.communityId);
  
  if (unassignedAgents.length >= 3 && communities.length < 8) {
    for (const agent of unassignedAgents) {
      const nearbyPeers = unassignedAgents.filter(p => p.id !== agent.id && Math.abs(p.x - agent.x) <= 3 && Math.abs(p.y - agent.y) <= 3);
      if (nearbyPeers.length >= 2) {
        const founders = [agent, ...nearbyPeers.slice(0, 3)];
        const communityId = `comm_${Math.random().toString(36).substring(2, 9)}`;
        const name = rng.choice(VILLAGE_NAMES.filter(n => !communities.some(c => c.name === n))) || `Colonie ${communities.length + 1}`;
        
        const newComm: Community = {
          id: communityId,
          name,
          leaderId: agent.id,
          members: founders.map(f => f.id),
          territory: founders.map(f => ({ x: f.x, y: f.y })),
          treasury: [],
          storage: {
            communityId,
            resources: { food: 150, water: 150, wood: 80, stone: 40, ore: 20 },
            capacity: 2000,
            reserveTarget: 500,
            accessPolicy: 'open'
          },
          traditions: [],
          institutions: [],
          innovations: [],
          symbols: [],
          foundedYear: currentYear,
          foundedDay: currentDay,
          allies: [],
          rivals: [],
          rules: ['Coopérer pour les ressources', 'Défendre le territoire'],
          civilizationLevel: 1
        };

        founders.forEach(f => {
          f.communityId = communityId;
        });

        communities.push(newComm);

        addHistoryEvent({
          id: `comm_found_${Math.random().toString(36).substring(2, 9)}`,
          year: currentYear,
          day: currentDay,
          hour: 0,
          type: 'community',
          title: `Fondation du Village : ${name}`,
          description: `${agent.name} et ${founders.length - 1} autres ont fondé la colonie de ${name}.`,
          location: { x: agent.x, y: agent.y },
          communityId
        });
        break;
      }
    }
  }

  for (const comm of communities) {
    const activeMembers = agents.filter(a => a.isAlive && a.communityId === comm.id);
    comm.members = activeMembers.map(m => m.id);

    if (comm.members.length === 0) {
      comm.civilizationLevel = 0;
      continue;
    }

    if (activeMembers.length > 0) {
      activeMembers.sort((a, b) => b.skills.leadership - a.skills.leadership);
      const currentLeaderAlive = activeMembers.some(m => m.id === comm.leaderId);
      if (!currentLeaderAlive || !comm.leaderId) {
        comm.leaderId = activeMembers[0].id;
        addHistoryEvent({
          id: `comm_leader_${Math.random().toString(36).substring(2, 9)}`,
          year: currentYear,
          day: currentDay,
          hour: 0,
          type: 'community',
          title: `Nouveau dirigeant pour ${comm.name}`,
          description: `${activeMembers[0].name} a pris la tête de la communauté ${comm.name}.`,
          location: { x: activeMembers[0].x, y: activeMembers[0].y },
          communityId: comm.id
        });
      }

      // Civilization level advancement based on members & technology
      if (comm.members.length >= 10 && comm.civilizationLevel < 2) {
        comm.civilizationLevel = 2;
      } else if (comm.members.length >= 25 && comm.civilizationLevel < 3) {
        comm.civilizationLevel = 3;
      }
    }
  }
}
