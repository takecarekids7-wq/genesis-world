import { Agent, Community } from '../types';
import { SeededRandom } from './seedrandom';

export function diffuseInnovationsAndCulture(
  agents: Agent[],
  communities: Community[],
  rng: SeededRandom
): void {
  for (const comm of communities) {
    const members = agents.filter(a => a.isAlive && comm.members.includes(a.id));
    if (members.length < 2) continue;

    const teacher = rng.choice(members);
    const learner = rng.choice(members.filter(m => m.id !== teacher.id));

    if (!teacher || !learner) continue;

    // Share innovations
    if (teacher.innovations.length > 0) {
      const innov = rng.choice(teacher.innovations);
      if (!learner.innovations.some(i => i.id === innov.id) && rng.next() < 0.3) {
        learner.innovations.push({ ...innov });
        if (!innov.adoptedBy.includes(learner.id)) {
          innov.adoptedBy.push(learner.id);
        }
      }
    }

    // Share symbols
    if (teacher.symbols.length > 0) {
      const sym = rng.choice(teacher.symbols);
      if (!learner.symbols.some(s => s.id === sym.id) && rng.next() < 0.3) {
        learner.symbols.push({ ...sym });
        if (learner.countingLevel === 'A') learner.countingLevel = 'B';
      }
    }
  }
}
