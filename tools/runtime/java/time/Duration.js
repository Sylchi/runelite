/** java.time.Duration — minimal stand-in backed by millis. */
export class Duration {
  constructor(millis = 0) { this.millis = millis; }
  static ofMillis(m) { return new Duration(m); }
  static ofSeconds(s) { return new Duration(s * 1000); }
  static ofMinutes(m) { return new Duration(m * 60000); }
  static ofHours(h) { return new Duration(h * 3600000); }
  static ofDays(d) { return new Duration(d * 86400000); }
  static of(a, unit) { return new Duration(unit.toMillis(a)); }
  static between(a, b) { return new Duration(b.toEpochMilli ? b.toEpochMilli() - a.toEpochMilli() : b - a); }
  static from(a) { return a instanceof Duration ? a : new Duration(Number(a)); }
  static ZERO = new Duration(0);
  static EXTENDED = new Duration(Number.MAX_SAFE_INTEGER);
  static ANTIDOPE() { return new Duration(0); }
  static ANTIDOTE() { return new Duration(0); }
  toMillis() { return this.millis; }
  toSeconds() { return Math.floor(this.millis / 1000); }
  toMinutes() { return Math.floor(this.millis / 60000); }
  toHours() { return Math.floor(this.millis / 3600000); }
  toDays() { return Math.floor(this.millis / 86400000); }
  toNanos() { return this.millis * 1e6; }
  isZero() { return this.millis === 0; }
  isNegative() { return this.millis < 0; }
  isPositive() { return this.millis > 0; }
  plusMillis(m) { return new Duration(this.millis + m); }
  plusSeconds(s) { return new Duration(this.millis + s * 1000); }
  plusMinutes(m) { return new Duration(this.millis + m * 60000); }
  plusHours(h) { return new Duration(this.millis + h * 3600000); }
  plusDays(d) { return new Duration(this.millis + d * 86400000); }
  plus(n, unit) { return new Duration(this.millis + unit.toMillis(n)); }
  minusMillis(m) { return new Duration(this.millis - m); }
  minusSeconds(s) { return new Duration(this.millis - s * 1000); }
  minusMinutes(m) { return new Duration(this.millis - m * 60000); }
  minusHours(h) { return new Duration(this.millis - h * 3600000); }
  minusDays(d) { return new Duration(this.millis - d * 86400000); }
  minus(n, unit) { return new Duration(this.millis - unit.toMillis(n)); }
  multipliedBy(m) { return new Duration(this.millis * m); }
  negated() { return new Duration(-this.millis); }
  abs() { return new Duration(Math.abs(this.millis)); }
  compareTo(o) { return this.millis - o.millis; }
  equals(o) { return o instanceof Duration && o.millis === this.millis; }
  hashCode() { return this.millis; }
  toString() { return `PT${this.millis}MS`; }
}
Duration.ANTIDOPE = Duration.ANTIDOTE = new Duration(0);
export default Duration;
