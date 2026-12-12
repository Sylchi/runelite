/**
 * com.google.common.base.MoreObjects — toStringHelper subset used by the port.
 */

export class ToStringHelper {
  constructor(className) {
    this.parts = [className || 'Object'];
  }
  add(name, value) { this.parts.push(`${name}=${value}`); return this; }
  add(name, value, _) { this.parts.push(`${name}=${value}`); return this; }
  add(value) { this.parts.push(String(value)); return this; }
  omitNullValues() { return this; }
  omitNullDetails() { return this; }
  toString() { return `${this.parts[0]}(${this.parts.slice(1).join(', ')})`; }
}

export const MoreObjects = {
  toStringHelper(instanceOrClass) {
    const name = typeof instanceOrClass === 'string'
      ? instanceOrClass
      : (instanceOrClass && instanceOrClass.name) || 'Object';
    return new ToStringHelper(name);
  },
  firstNonNull(...args) {
    for (const a of args) if (a !== null && a !== undefined) return a;
    return null;
  },
  moreObjects() { return new ToStringHelper(); },
};

export default MoreObjects;
