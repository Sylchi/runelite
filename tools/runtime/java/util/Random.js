/**
 * java.util.Random — the exact Java algorithm (48-bit LCG), so seeded
 * sequences match the JVM bit-for-bit.
 */

const MASK48 = (1n << 48n) - 1n;
const MULT = 0x5DEECE66Dn;
const ADDEND = 0xBn;

export class Random {
  constructor(seed) {
    let s;
    if (seed === undefined) {
      // java.lang.Math.random()-derived seed when no seed is given.
      s = BigInt(Math.floor(Math.random() * (1 << 48))) | 0n;
    } else {
      s = BigInt(typeof seed === 'bigint' ? seed : Math.floor(seed));
    }
    this.seed = (s ^ MULT) & MASK48;
  }

  /** Advances the state and returns `bits` high bits of the new seed. */
  next(bits) {
    this.seed = (this.seed * MULT + ADDEND) & MASK48;
    return Number((this.seed >> BigInt(48 - bits)) & ((1n << BigInt(bits)) - 1n));
  }

  nextInt(bound) {
    if (bound === undefined) {
      return this.next(32) | 0; // signed 32-bit
    }
    if (bound <= 0) throw new RangeError('bound must be positive');
    let bits;
    let val;
    do {
      bits = this.next(31);
      val = bits % bound;
    } while (bits - val + (bound - 1) < 0);
    return val;
  }

  nextLong() {
    const hi = BigInt(this.next(32));
    const lo = BigInt(this.next(32));
    return Number((hi << 32n) | lo);
  }

  nextDouble() {
    const hi = this.next(26);
    const lo = this.next(27);
    return (hi * (1 << 27) + lo) / (1 << 53);
  }

  nextBoolean() { return this.next(31) % 2 === 0; }

  nextFloat() { return this.next(32) / (1 << 32); }

  nextGaussian() {
    if (this.nextNextGaussian !== undefined) {
      const v = this.nextNextGaussian;
      this.nextNextGaussian = undefined;
      return v;
    }
    let v1, v2, s;
    do {
      v1 = 2 * this.nextDouble() - 1;
      v2 = 2 * this.nextDouble() - 1;
      s = v1 * v1 + v2 * v2;
    } while (s >= 1 || s === 0);
    const mul = Math.sqrt(-2 * Math.log(s) / s);
    this.nextNextGaussian = v2 * mul;
    return v1 * mul;
  }

  setSeed(seed) {
    this.seed = (BigInt(Math.floor(seed)) ^ MULT) & MASK48;
    this.nextNextGaussian = undefined;
  }
}