/**
 * Deterministic Pseudo-Random Number Generator (Mulberry32)
 */
export class SeededRandom {
  private s: number;

  constructor(seed: number | string) {
    if (typeof seed === 'string') {
      let hash = 0;
      for (let i = 0; i < seed.length; i++) {
        hash = (hash << 5) - hash + seed.charCodeAt(i);
        hash |= 0;
      }
      this.s = Math.abs(hash) + 1;
    } else {
      this.s = Math.abs(seed) + 1;
    }
  }

  // Returns float between 0 (inclusive) and 1 (exclusive)
  public next(): number {
    let t = (this.s += 0x6d2b79f5);
    Math.imul;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Returns integer between min (inclusive) and max (inclusive)
  public range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  public float(min: number, max: number): number {
    return this.next() * (max - min) + min;
  }

  public choice<T>(array: T[]): T {
    return array[this.range(0, array.length - 1)];
  }
}
