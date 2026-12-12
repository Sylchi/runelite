import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class InstanceTemplates {
  static RAIDS_LOBBY = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_LOBBY" });
  static RAIDS_START = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_START" });
  static RAIDS_END = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_END" });
  static RAIDS_SCAVENGERS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_SCAVENGERS" });
  static RAIDS_SHAMANS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_SHAMANS" });
  static RAIDS_VASA = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_VASA" });
  static RAIDS_VANGUARDS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_VANGUARDS" });
  static RAIDS_ICE_DEMON = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_ICE_DEMON" });
  static RAIDS_THIEVING = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_THIEVING" });
  static RAIDS_FARMING = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_FARMING" });
  static RAIDS_SCAVENGERS2 = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_SCAVENGERS2" });
  static RAIDS_MUTTADILES = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_MUTTADILES" });
  static RAIDS_MYSTICS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_MYSTICS" });
  static RAIDS_TEKTON = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_TEKTON" });
  static RAIDS_TIGHTROPE = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_TIGHTROPE" });
  static RAIDS_FARMING2 = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_FARMING2" });
  static RAIDS_GUARDIANS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_GUARDIANS" });
  static RAIDS_VESPULA = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_VESPULA" });
  static RAIDS_CRABS = Object.assign(new InstanceTemplates(), { __enumName: "RAIDS_CRABS" });
  name() { return this.__enumName; }
  static values() { return [InstanceTemplates.RAIDS_LOBBY, InstanceTemplates.RAIDS_START, InstanceTemplates.RAIDS_END, InstanceTemplates.RAIDS_SCAVENGERS, InstanceTemplates.RAIDS_SHAMANS, InstanceTemplates.RAIDS_VASA, InstanceTemplates.RAIDS_VANGUARDS, InstanceTemplates.RAIDS_ICE_DEMON, InstanceTemplates.RAIDS_THIEVING, InstanceTemplates.RAIDS_FARMING, InstanceTemplates.RAIDS_SCAVENGERS2, InstanceTemplates.RAIDS_MUTTADILES, InstanceTemplates.RAIDS_MYSTICS, InstanceTemplates.RAIDS_TEKTON, InstanceTemplates.RAIDS_TIGHTROPE, InstanceTemplates.RAIDS_FARMING2, InstanceTemplates.RAIDS_GUARDIANS, InstanceTemplates.RAIDS_VESPULA, InstanceTemplates.RAIDS_CRABS]; }

  baseX = 0;
  baseY = 0;
  plane = 0;
  width = 0;
  height = 0;

  static __fieldAnns = {
    baseX: { type: "int", anns: ["Getter"] },
    baseY: { type: "int", anns: ["Getter"] },
    plane: { type: "int", anns: ["Getter"] },
    width: { type: "int", anns: ["Getter"] },
    height: { type: "int", anns: ["Getter"] },
  };

  constructor(a0, a1, a2, a3, a4) {
    this.baseX = a0;
    this.baseY = a1;
    this.plane = a2;
    this.width = a3;
    this.height = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (InstanceTemplates.__clinitDone) return;
    InstanceTemplates.__clinitDone = true;
  }

  static findMatch(chunkData) {
    InstanceTemplates.__clinit();
    let rotation = ((chunkData >> 1) & 3);
    let y = (((chunkData >> 3) & 2047) * 8);
    let x = (((chunkData >> 14) & 1023) * 8);
    let plane = ((chunkData >> 24) & 3);
    for (const template of InstanceTemplates.values())
    {
      if ((((((plane == template.getPlane()) && (x >= template.getBaseX())) && (x < (template.getBaseX() + template.getWidth()))) && (y >= template.getBaseY())) && (y < (template.getBaseY() + template.getHeight()))))
      {
        return template;
      }
    }
    return null;
  }

}

