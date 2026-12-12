/** org.slf4j.MarkerFactory — markers are opaque named objects. */
class MarkerImpl {
  constructor(name) { this.name = name; }
  getName() { return this.name; }
  contains(other) { return other === this; }
  iterator() { return [][Symbol.iterator](); }
}
export const MarkerFactory = {
  getMarker(name) { return new MarkerImpl(name); },
};
export default MarkerFactory;
