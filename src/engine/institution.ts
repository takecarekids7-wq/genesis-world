import { Community, Agent, Institution } from '../types';

export function manageInstitutions(
  communities: Community[],
  agents: Agent[],
  currentYear: number,
  currentDay: number,
  addHistoryEvent: (event: any) => void
): void {
  for (const comm of communities) {
    if (comm.members.length >= 10 && comm.institutions.length === 0) {
      const leader = agents.find(a => a.id === comm.leaderId && a.isAlive);
      const instId = `inst_${Math.random().toString(36).substring(2, 9)}`;
      const newInst: Institution = {
        id: instId,
        name: `Conseil des Anciens de ${comm.name}`,
        type: 'council',
        leaderId: comm.leaderId,
        rules: ['Partage équitable des ressources de base', 'Défense mutuelle du territoire'],
        establishedYear: currentYear
      };

      comm.institutions.push(newInst);

      addHistoryEvent({
        id: `inst_${Math.random().toString(36).substring(2, 9)}`,
        year: currentYear,
        day: currentDay,
        hour: 0,
        type: 'milestone',
        title: `Institution Fondée : ${newInst.name}`,
        description: `Face à la croissance de la population, la communauté ${comm.name} s'est dotée d'une structure de gouvernance officielle.`,
        location: leader ? { x: leader.x, y: leader.y } : undefined,
        communityId: comm.id
      });
    }
  }
}
