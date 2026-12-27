import { Community, Agent, Tradition } from '../types';
import { SeededRandom } from './seedrandom';

export function manageCultureAndTraditions(
  communities: Community[],
  agents: Agent[],
  rng: SeededRandom,
  currentYear: number,
  currentDay: number,
  addHistoryEvent: (event: any) => void
): void {
  for (const comm of communities) {
    if (comm.members.length < 5) continue;

    // Check if community needs or spawns a tradition
    if (comm.traditions.length < 3 && rng.next() < 0.05) {
      const founders = agents.filter(a => comm.members.includes(a.id) && a.isAlive);
      if (founders.length === 0) continue;
      const founder = rng.choice(founders);

      const traditionTypes = [
        {
          name: 'Cérémonie des Premières Moissons',
          desc: 'Rassemblement annuel pour honorer les récoltes et partager les réserves.',
          utility: 'Cohésion et sécurité alimentaire'
        },
        {
          name: 'Code d’Honneur de la Forge',
          desc: 'Transmission rigoureuse des techniques de fabrication entre aînés et cadets.',
          utility: 'Amélioration de l’artisanat'
        },
        {
          name: 'Cercle des Sages',
          desc: 'Consultation des plus anciens pour résoudre les litiges et orienter la colonie.',
          utility: 'Stabilité politique et sociale'
        }
      ];

      const tData = rng.choice(traditionTypes);
      const existing = comm.traditions.find(t => t.name === tData.name);

      if (!existing && currentYear >= comm.foundedYear + 2) {
        const newTradition: Tradition = {
          id: `trad_${Math.random().toString(36).substring(2, 9)}`,
          name: tData.name,
          description: tData.desc,
          origin: `Émergence collective suite au développement de ${comm.name}`,
          founderName: founder.name,
          utility: tData.utility,
          popularity: 65,
          foundedYear: currentYear,
          foundedDay: currentDay
        };

        comm.traditions.push(newTradition);

        addHistoryEvent({
          id: `tradition_${Math.random().toString(36).substring(2, 9)}`,
          year: currentYear,
          day: currentDay,
          hour: 0,
          type: 'milestone',
          title: `Nouvelle Tradition : ${newTradition.name}`,
          description: `Initié(e) par ${founder.name}, le village de ${comm.name} adopte la tradition "${newTradition.name}".`,
          location: { x: founder.x, y: founder.y },
          communityId: comm.id
        });
      }
    }
  }
}
