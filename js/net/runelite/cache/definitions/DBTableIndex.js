import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { BaseVarType } from '../util/BaseVarType.js';

export class DBTableIndex {
  tableId = 0;
  columnId = 0;
  tupleTypes;
  tupleIndexes;

  getTableId() {
    return this.tableId;
  }

  setTableId(v) {
    this.tableId = v;
  }

  getColumnId() {
    return this.columnId;
  }

  setColumnId(v) {
    this.columnId = v;
  }

  getTupleTypes() {
    return this.tupleTypes;
  }

  setTupleTypes(v) {
    this.tupleTypes = v;
  }

  getTupleIndexes() {
    return this.tupleIndexes;
  }

  setTupleIndexes(v) {
    this.tupleIndexes = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DBTableIndex.__clinitDone) return;
    DBTableIndex.__clinitDone = true;
  }

}

