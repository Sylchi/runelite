/** java.time.Instant — minimal stand-in backed by epoch millis. */
export class Instant {
  constructor(epochMilli = 0) { this.epochMilli = epochMilli; }
  static now() { return new Instant(Date.now()); }
  static ofEpochMilli(m) { return new Instant(m); }
  static ofSeconds(s) { return new Instant(s * 1000); }
  static ofEpochSecond(s, nano) { return new Instant(s * 1000 + Math.floor((nano || 0) / 1e6)); }
  static from(t) { return t instanceof Instant ? t : new Instant(Number(t)); }
  static max() { return new Instant(Number.MAX_SAFE_INTEGER); }
  static min() { return new Instant(Number.MIN_SAFE_INTEGER); }
  toEpochMilli() { return this.epochMilli; }
  getEpochSecond() { return Math.floor(this.epochMilli / 1000); }
  nano() { return (this.epochMilli % 1000) * 1e6; }
  plusMillis(m) { return new Instant(this.epochMilli + m); }
  plusSeconds(s) { return new Instant(this.epochMilli + s * 1000); }
  plusMinutes(m) { return new Instant(this.epochMilli + m * 60000); }
  plusHours(h) { return new Instant(this.epochMilli + h * 3600000); }
  plusDays(d) { return new Instant(this.epochMilli + d * 86400000); }
  plus(n, unit) { return new Instant(this.epochMilli + unit.toMillis(n)); }
  minusMillis(m) { return new Instant(this.epochMilli - m); }
  minusSeconds(s) { return new Instant(this.epochMilli - s * 1000); }
  minusMinutes(m) { return new Instant(this.epochMilli - m * 60000); }
  minusHours(h) { return new Instant(this.epochMilli - h * 3600000); }
  minusDays(d) { return new Instant(this.epochMilli - d * 86400000); }
  minus(n, unit) { return new Instant(this.epochMilli - unit.toMillis(n)); }
  isAfter(o) { return this.epochMilli > o.epochMilli; }
  isBefore(o) { return this.epochMilli < o.epochMilli; }
  equals(o) { return o instanceof Instant && o.epochMilli === this.epochMilli; }
  hashCode() { return this.epochMilli; }
  compareTo(o) { return this.epochMilli - o.epochMilli; }
  toString() { return new Date(this.epochMilli).toISOString(); }
  atZone(z) { return this; }
}
export default Instant;
