/** java.time.temporal.ChronoUnit — minimal enum-like stand-in. */
class Unit {
  constructor(name, millisPer) { this.name = name; this._mpm = millisPer; }
  toMillis(n) { return n * this._mpm; }
  getDurationUnit() { return this; }
  isDurationEstimated() { return false; }
  isDateBased() { return false; }
  isTimeBased() { return false; }
  addTo(temporal, amount) { return temporal; }
  subtractFrom(temporal, amount) { return temporal; }
  toString() { return this.name; }
}
const UNITS = [
  new Unit('Nanos', 0), new Unit('MICROS', 0), new Unit('MILLIS', 1),
  new Unit('SECONDS', 1000), new Unit('MINUTES', 60000), new Unit('HOURS', 3600000),
  new Unit('HALF_DAYS', 43200000), new Unit('DAYS', 86400000), new Unit('WEEKS', 604800000),
  new Unit('MONTHS', 2629800000), new Unit('YEARS', 31556952000), new Unit('DECADES', 315569520000),
  new Unit('CENTURIES', 3155695200000), new Unit('MILLENNIA', 31556952000000),
  new Unit('ERAS', 0), new Unit('FOREVER', 0),
];
const byName = Object.fromEntries(UNITS.map((u) => [u.name, u]));
export const ChronoUnit = Object.assign({}, byName, {
  values: () => UNITS.slice(),
  valueOf: (n) => byName[n],
});
export default ChronoUnit;
