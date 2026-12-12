/**
 * java.lang.Class — minimal class token used as a value (Class.class,
 * Class.forName). Type-position uses are pruned by the port.
 */

export class Class {
  constructor(name) {
    this.name = name;
  }
  getName() { return this.name; }
  getSimpleName() { return (this.name || '').split('.').pop(); }
  getCanonicalName() { return this.name; }
  isInstance(obj) { return obj != null && obj.getClass && obj.getClass() === this; }
  asSubclass(other) { return this; }
  isAssignableFrom(other) { return this === other; }
  isInterface() { return false; }
  isPrimitive() { return false; }
  isArray() { return false; }
}

// Class.class — the token for the Class class itself.
Object.defineProperty(Class, 'class', {
  get() {
    return {
      __ctor: Class,
      getName: () => 'java.lang.Class',
      getSimpleName: () => 'Class',
      getCanonicalName: () => 'java.lang.Class',
      isInstance: (o) => o instanceof Class,
      isAssignableFrom: (o) => o === Class,
      isInterface: () => false,
    };
  },
  configurable: true,
});

Class.forName = (name) => new Class(name);

export default Class;
