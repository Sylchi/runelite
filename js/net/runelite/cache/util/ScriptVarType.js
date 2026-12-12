import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ScriptVarType {
  static INTEGER = Object.assign(new ScriptVarType(), { __enumName: "INTEGER" });
  static BOOLEAN = Object.assign(new ScriptVarType(), { __enumName: "BOOLEAN" });
  static SEQ = Object.assign(new ScriptVarType(), { __enumName: "SEQ" });
  static COLOUR = Object.assign(new ScriptVarType(), { __enumName: "COLOUR" });
  static LOC_SHAPE = Object.assign(new ScriptVarType(), { __enumName: "LOC_SHAPE" });
  static COMPONENT = Object.assign(new ScriptVarType(), { __enumName: "COMPONENT" });
  static IDKIT = Object.assign(new ScriptVarType(), { __enumName: "IDKIT" });
  static MIDI = Object.assign(new ScriptVarType(), { __enumName: "MIDI" });
  static NAMEDOBJ = Object.assign(new ScriptVarType(), { __enumName: "NAMEDOBJ" });
  static SYNTH = Object.assign(new ScriptVarType(), { __enumName: "SYNTH" });
  static STAT = Object.assign(new ScriptVarType(), { __enumName: "STAT" });
  static COORDGRID = Object.assign(new ScriptVarType(), { __enumName: "COORDGRID" });
  static GRAPHIC = Object.assign(new ScriptVarType(), { __enumName: "GRAPHIC" });
  static FONTMETRICS = Object.assign(new ScriptVarType(), { __enumName: "FONTMETRICS" });
  static ENUM = Object.assign(new ScriptVarType(), { __enumName: "ENUM" });
  static JINGLE = Object.assign(new ScriptVarType(), { __enumName: "JINGLE" });
  static LOC = Object.assign(new ScriptVarType(), { __enumName: "LOC" });
  static MODEL = Object.assign(new ScriptVarType(), { __enumName: "MODEL" });
  static NPC = Object.assign(new ScriptVarType(), { __enumName: "NPC" });
  static OBJ = Object.assign(new ScriptVarType(), { __enumName: "OBJ" });
  static STRING = Object.assign(new ScriptVarType(), { __enumName: "STRING" });
  static SPOTANIM = Object.assign(new ScriptVarType(), { __enumName: "SPOTANIM" });
  static INV = Object.assign(new ScriptVarType(), { __enumName: "INV" });
  static TEXTURE = Object.assign(new ScriptVarType(), { __enumName: "TEXTURE" });
  static CATEGORY = Object.assign(new ScriptVarType(), { __enumName: "CATEGORY" });
  static CHAR = Object.assign(new ScriptVarType(), { __enumName: "CHAR" });
  static MAPSCENEICON = Object.assign(new ScriptVarType(), { __enumName: "MAPSCENEICON" });
  static MAPELEMENT = Object.assign(new ScriptVarType(), { __enumName: "MAPELEMENT" });
  static HITMARK = Object.assign(new ScriptVarType(), { __enumName: "HITMARK" });
  static STRUCT = Object.assign(new ScriptVarType(), { __enumName: "STRUCT" });
  static DBROW = Object.assign(new ScriptVarType(), { __enumName: "DBROW" });
  static DBTABLE = Object.assign(new ScriptVarType(), { __enumName: "DBTABLE" });
  static VARP = Object.assign(new ScriptVarType(), { __enumName: "VARP" });
  name() { return this.__enumName; }
  static values() { return [ScriptVarType.INTEGER, ScriptVarType.BOOLEAN, ScriptVarType.SEQ, ScriptVarType.COLOUR, ScriptVarType.LOC_SHAPE, ScriptVarType.COMPONENT, ScriptVarType.IDKIT, ScriptVarType.MIDI, ScriptVarType.NAMEDOBJ, ScriptVarType.SYNTH, ScriptVarType.STAT, ScriptVarType.COORDGRID, ScriptVarType.GRAPHIC, ScriptVarType.FONTMETRICS, ScriptVarType.ENUM, ScriptVarType.JINGLE, ScriptVarType.LOC, ScriptVarType.MODEL, ScriptVarType.NPC, ScriptVarType.OBJ, ScriptVarType.STRING, ScriptVarType.SPOTANIM, ScriptVarType.INV, ScriptVarType.TEXTURE, ScriptVarType.CATEGORY, ScriptVarType.CHAR, ScriptVarType.MAPSCENEICON, ScriptVarType.MAPELEMENT, ScriptVarType.HITMARK, ScriptVarType.STRUCT, ScriptVarType.DBROW, ScriptVarType.DBTABLE, ScriptVarType.VARP]; }

  static idToTypeMap = new HashMap();
  static keyToTypeMap = new HashMap();
  id = 0;
  keyChar;
  fullName;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getKeyChar() {
    return this.keyChar;
  }

  setKeyChar(v) {
    this.keyChar = v;
  }

  getFullName() {
    return this.fullName;
  }

  setFullName(v) {
    this.fullName = v;
  }

  constructor(a0, a1, a2) {
    this.id = a0;
    this.keyChar = a1;
    this.fullName = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptVarType.__clinitDone) return;
    ScriptVarType.__clinitDone = true;
    for (const type of values())
    {
      if ((type.id != (-1)))
      {
        ScriptVarType.idToTypeMap.put(type.id, type);
      }
      ScriptVarType.keyToTypeMap.put(type.keyChar, type);
    }
  }

  static forId(id) {
    ScriptVarType.__clinit();
    return ScriptVarType.idToTypeMap.get_(id);
  }

  static forCharKey(key) {
    ScriptVarType.__clinit();
    return ScriptVarType.keyToTypeMap.get_(key);
  }

}

