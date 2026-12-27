import { Agent, SymbolItem } from '../types';
import { SeededRandom } from './seedrandom';

export function createEmergentSymbol(
  agent: Agent,
  rng: SeededRandom,
  currentYear: number
): void {
  if (agent.countingLevel !== 'B' && agent.countingLevel !== 'C') return;
  if (agent.symbols.length >= 3) return;
  if (rng.next() > 0.1) return;

  const shapes = ['|', 'O', 'X', '||', 'V', '#', '()'];
  const meanings = ['Unité de nourriture', 'Membre de clan', 'Troc validé', 'Dépôt d’entrepôt'];

  const symbol: SymbolItem = {
    id: `sym_${Math.random().toString(36).substring(2, 9)}`,
    type: 'quantitative',
    meaning: rng.choice(meanings),
    shape: rng.choice(shapes),
    creatorId: agent.id,
    year: currentYear
  };

  agent.symbols.push(symbol);
}
