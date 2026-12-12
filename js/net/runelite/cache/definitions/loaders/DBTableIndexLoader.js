import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { DBTableIndex } from '../DBTableIndex.js';
import { InputStream } from '../../io/InputStream.js';
import { BaseVarType } from '../../util/BaseVarType.js';

export class DBTableIndexLoader {
  static __clinitDone = false;
  static __clinit() {
    if (DBTableIndexLoader.__clinitDone) return;
    DBTableIndexLoader.__clinitDone = true;
  }

  load(tableId, columnId, b) {
    let index = new DBTableIndex(tableId, columnId);
    let is = new InputStream(b);
    this.decode(index, is);
    return index;
  }

  decode(index, stream) {
    let tupleSize = stream.readVarInt2();
    let tupleTypes = new Array(tupleSize);
    let tupleIndexes = new ArrayList(tupleSize);
    for (let i = 0; (i < tupleSize); (i++))
    {
      (tupleTypes[i] = BaseVarType.forId(stream.readUnsignedByte()));
      let valueCount = stream.readVarInt2();
      let valueToRows = new HashMap(valueCount);
      while (((valueCount--) > 0))
      {
        let value_ = DBTableIndexLoader.decodeValue(tupleTypes[i], stream);
        let rowCount = stream.readVarInt2();
        let rowIds = new ArrayList(rowCount);
        while (((rowCount--) > 0))
        {
          rowIds.add(stream.readVarInt2());
        }
        valueToRows.put(value_, rowIds);
      }
      tupleIndexes.add(i, valueToRows);
    }
    index.setTupleTypes(tupleTypes);
    index.setTupleIndexes(tupleIndexes);
  }

  static decodeValue(baseType, stream) {
    DBTableIndexLoader.__clinit();
    switch (baseType) {
      case (typeof INTEGER === 'undefined' ? null : INTEGER):
      case (typeof LONG === 'undefined' ? null : LONG):
      case (typeof STRING === 'undefined' ? null : STRING):
    }
    return null;
  }

}

