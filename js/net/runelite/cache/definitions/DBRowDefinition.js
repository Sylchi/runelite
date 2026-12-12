import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class DBRowDefinition {
  id = 0;
  tableId = 0;
  columnTypes;
  columnValues;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getTableId() {
    return this.tableId;
  }

  setTableId(v) {
    this.tableId = v;
  }

  getColumnTypes() {
    return this.columnTypes;
  }

  setColumnTypes(v) {
    this.columnTypes = v;
  }

  getColumnValues() {
    return this.columnValues;
  }

  setColumnValues(v) {
    this.columnValues = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBRowDefinition.__clinitDone) return;
    DBRowDefinition.__clinitDone = true;
  }

}

