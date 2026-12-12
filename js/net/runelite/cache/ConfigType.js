import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class ConfigType {
  static UNDERLAY = Object.assign(new ConfigType(), { __enumName: "UNDERLAY" });
  static IDENTKIT = Object.assign(new ConfigType(), { __enumName: "IDENTKIT" });
  static OVERLAY = Object.assign(new ConfigType(), { __enumName: "OVERLAY" });
  static INV = Object.assign(new ConfigType(), { __enumName: "INV" });
  static OBJECT = Object.assign(new ConfigType(), { __enumName: "OBJECT" });
  static ENUM = Object.assign(new ConfigType(), { __enumName: "ENUM" });
  static NPC = Object.assign(new ConfigType(), { __enumName: "NPC" });
  static ITEM = Object.assign(new ConfigType(), { __enumName: "ITEM" });
  static PARAMS = Object.assign(new ConfigType(), { __enumName: "PARAMS" });
  static SEQUENCE = Object.assign(new ConfigType(), { __enumName: "SEQUENCE" });
  static SPOTANIM = Object.assign(new ConfigType(), { __enumName: "SPOTANIM" });
  static VARBIT = Object.assign(new ConfigType(), { __enumName: "VARBIT" });
  static VARCLIENT = Object.assign(new ConfigType(), { __enumName: "VARCLIENT" });
  static VARCLIENTSTRING = Object.assign(new ConfigType(), { __enumName: "VARCLIENTSTRING" });
  static VARPLAYER = Object.assign(new ConfigType(), { __enumName: "VARPLAYER" });
  static HITSPLAT = Object.assign(new ConfigType(), { __enumName: "HITSPLAT" });
  static HEALTHBAR = Object.assign(new ConfigType(), { __enumName: "HEALTHBAR" });
  static STRUCT = Object.assign(new ConfigType(), { __enumName: "STRUCT" });
  static AREA = Object.assign(new ConfigType(), { __enumName: "AREA" });
  static DBROW = Object.assign(new ConfigType(), { __enumName: "DBROW" });
  static DBTABLE = Object.assign(new ConfigType(), { __enumName: "DBTABLE" });
  name() { return this.__enumName; }
  static values() { return [ConfigType.UNDERLAY, ConfigType.IDENTKIT, ConfigType.OVERLAY, ConfigType.INV, ConfigType.OBJECT, ConfigType.ENUM, ConfigType.NPC, ConfigType.ITEM, ConfigType.PARAMS, ConfigType.SEQUENCE, ConfigType.SPOTANIM, ConfigType.VARBIT, ConfigType.VARCLIENT, ConfigType.VARCLIENTSTRING, ConfigType.VARPLAYER, ConfigType.HITSPLAT, ConfigType.HEALTHBAR, ConfigType.STRUCT, ConfigType.AREA, ConfigType.DBROW, ConfigType.DBTABLE]; }

  id = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(id) {
    (this.id = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigType.__clinitDone) return;
    ConfigType.__clinitDone = true;
  }

  getId() {
    return this.id;
  }

}

