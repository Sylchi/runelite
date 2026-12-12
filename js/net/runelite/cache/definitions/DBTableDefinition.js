import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class DBTableDefinition {
  id = 0;
  types;
  defaultColumnValues;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getTypes() {
    return this.types;
  }

  setTypes(v) {
    this.types = v;
  }

  getDefaultColumnValues() {
    return this.defaultColumnValues;
  }

  setDefaultColumnValues(v) {
    this.defaultColumnValues = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBTableDefinition.__clinitDone) return;
    DBTableDefinition.__clinitDone = true;
  }

}

