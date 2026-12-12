import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DBTableDefinition } from '../DBTableDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { ScriptVarType } from '../../util/ScriptVarType.js';

export class DBTableLoader {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (DBTableLoader.__clinitDone) return;
    DBTableLoader.__clinitDone = true;
  }

  load(id, b) {
    let def = new DBTableDefinition(id);
    let is = new InputStream(b);
    while (true)
    {
      let opcode = is.readUnsignedByte();
      if ((opcode == 0))
      {
        break;
      }
      this.decode(opcode, def, is);
    }
    return def;
  }

  decode(opcode, def, stream) {
    if ((opcode == 1))
    {
      let numColumns = stream.readUnsignedByte();
      let types = new Array(numColumns);
      let defaultValues = null;
      for (let setting = stream.readUnsignedByte(); (setting != 255); (setting = stream.readUnsignedByte()))
      {
        let columnId = (setting & 127);
        let hasDefault = ((setting & 128) != 0);
        let columnTypes = new Array(stream.readUnsignedByte());
        for (let i = 0; (i < columnTypes.length); (i++))
        {
          (columnTypes[i] = ScriptVarType.forId(stream.readUnsignedShortSmart()));
        }
        (types[columnId] = columnTypes);
        if (hasDefault)
        {
          if ((defaultValues == null))
          {
            (defaultValues = new Array(types.length));
          }
          (defaultValues[columnId] = DBTableLoader.decodeColumnFields(stream, columnTypes));
        }
      }
      def.setTypes(types);
      def.setDefaultColumnValues(defaultValues);
    }
    else
    {
      DBTableLoader.log.warn("Unrecognized dbtable opcode {}", opcode);
    }
  }

  static decodeColumnFields(stream, types) {
    DBTableLoader.__clinit();
    let fieldCount = stream.readUnsignedShortSmart();
    let values = new Array((fieldCount * types.length));
    for (let fieldIndex = 0; (fieldIndex < fieldCount); (fieldIndex++))
    {
      for (let typeIndex = 0; (typeIndex < types.length); (typeIndex++))
      {
        let type = types[typeIndex];
        let valuesIndex = ((fieldIndex * types.length) + typeIndex);
        if ((type == ScriptVarType.STRING))
        {
          (values[valuesIndex] = stream.readString());
        }
        else
        {
          (values[valuesIndex] = stream.readInt());
        }
      }
    }
    return values;
  }

}

