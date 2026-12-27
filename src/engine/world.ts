import { Tile, BiomeType, ResourceNode } from '../types';
import { SeededRandom } from './seedrandom';

export class WorldGenerator {
  private width: number;
  private height: number;
  private rng: SeededRandom;

  constructor(width = 64, height = 64, seed: number | string = 42) {
    this.width = width;
    this.height = height;
    this.rng = new SeededRandom(seed);
  }

  public generate(): Tile[][] {
    const grid: Tile[][] = [];
    
    const elevations: number[][] = [];
    for (let y = 0; y < this.height; y++) {
      elevations[y] = [];
      for (let x = 0; x < this.width; x++) {
        const nx = x / this.width - 0.5;
        const ny = y / this.height - 0.5;
        const distFromCenter = Math.sqrt(nx * nx + ny * ny) * 2;

        const base = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 0.3
                   + Math.sin(x * 0.03) * 0.4
                   + Math.cos(y * 0.03) * 0.3;
        
        let elevation = (base + 1) / 2 - distFromCenter * 0.35;
        elevation = Math.max(0, Math.min(1, elevation));
        elevations[y][x] = elevation;
      }
    }

    // Generate tiles with widespread resource availability across the entire map
    for (let y = 0; y < this.height; y++) {
      grid[y] = [];
      for (let x = 0; x < this.width; x++) {
        const elevation = elevations[y][x];
        const moisture = Math.max(0.2, Math.min(1, (Math.sin(x * 0.08 + y * 0.05) + 1) / 2 + (this.rng.next() * 0.2)));
        const temperature = Math.round(35 * (1 - Math.abs(y - this.height / 2) / (this.height / 2)) + (this.rng.next() * 10 - 5));

        let biome: BiomeType = 'plains';
        let fertility = 0.6;
        const resources: ResourceNode[] = [];

        // Ensure every land tile has baseline food and wood/stone so no region is a death trap
        if (elevation < 0.28) {
          biome = 'ocean';
          fertility = 0.0;
        } else if (elevation >= 0.28 && elevation < 0.34) {
          biome = 'river';
          fertility = 0.9;
          resources.push({ type: 'food', amount: 300, maxAmount: 300 });
        } else if (elevation > 0.82) {
          biome = 'mountain';
          fertility = 0.3;
          resources.push({ type: 'stone', amount: 400, maxAmount: 400 });
          resources.push({ type: 'iron', amount: 200, maxAmount: 200 });
          resources.push({ type: 'food', amount: 150, maxAmount: 150 });
        } else if (moisture > 0.6) {
          biome = 'forest';
          fertility = 0.8;
          resources.push({ type: 'wood', amount: 400, maxAmount: 400 });
          resources.push({ type: 'food', amount: 300, maxAmount: 300 });
        } else if (fertility > 0.7) {
          biome = 'fertile';
          fertility = 0.95;
          resources.push({ type: 'food', amount: 500, maxAmount: 500 });
          resources.push({ type: 'wood', amount: 200, maxAmount: 200 });
        } else {
          biome = 'plains';
          fertility = 0.6;
          resources.push({ type: 'food', amount: 250, maxAmount: 250 });
          resources.push({ type: 'wood', amount: 150, maxAmount: 150 });
        }

        grid[y][x] = {
          x,
          y,
          biome,
          elevation,
          temperature,
          moisture,
          fertility,
          resources,
          shelterLevel: 0
        };
      }
    }

    return grid;
  }
}
