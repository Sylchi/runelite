import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ImplingsConfig extends Config {
  GROUP = "implings";
  implingSection = "implings";

  static __fieldAnns = {
    implingSection: { type: "String", anns: ["ConfigSection(name=Impling type settings,description=Configuration for each type of impling.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingsConfig.__clinitDone) return;
    ImplingsConfig.__clinitDone = true;
  }

  showBaby() {
    return ImplingMode.NONE;
  }

  getBabyColor() {
    return new Color(177, 143, 179);
  }

  showYoung() {
    return ImplingMode.NONE;
  }

  getYoungColor() {
    return new Color(175, 164, 136);
  }

  showGourmet() {
    return ImplingMode.NONE;
  }

  getGourmetColor() {
    return new Color(169, 131, 98);
  }

  showEarth() {
    return ImplingMode.NONE;
  }

  getEarthColor() {
    return new Color(62, 86, 64);
  }

  showEssence() {
    return ImplingMode.NONE;
  }

  getEssenceColor() {
    return new Color(32, 89, 90);
  }

  showEclectic() {
    return ImplingMode.NONE;
  }

  getEclecticColor() {
    return new Color(145, 155, 69);
  }

  showNature() {
    return ImplingMode.NONE;
  }

  getNatureColor() {
    return new Color(92, 138, 95);
  }

  showMagpie() {
    return ImplingMode.NONE;
  }

  getMagpieColor() {
    return new Color(142, 142, 19);
  }

  showNinja() {
    return ImplingMode.NONE;
  }

  getNinjaColor() {
    return new Color(71, 70, 75);
  }

  showCrystal() {
    return ImplingMode.NONE;
  }

  getCrystalColor() {
    return new Color(93, 188, 210);
  }

  showDragon() {
    return ImplingMode.HIGHLIGHT;
  }

  getDragonColor() {
    return new Color(210, 85, 75);
  }

  showLucky() {
    return ImplingMode.HIGHLIGHT;
  }

  getLuckyColor() {
    return new Color(102, 7, 101);
  }

  showSpawn() {
    return false;
  }

  getSpawnColor() {
    return Color.WHITE;
  }

  showName() {
    return false;
  }

}


export class ImplingMode {
  static NONE = Object.assign(new ImplingMode(), { __enumName: "NONE" });
  static HIGHLIGHT = Object.assign(new ImplingMode(), { __enumName: "HIGHLIGHT" });
  static NOTIFY = Object.assign(new ImplingMode(), { __enumName: "NOTIFY" });
  name() { return this.__enumName; }
  static values() { return [ImplingMode.NONE, ImplingMode.HIGHLIGHT, ImplingMode.NOTIFY]; }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingMode.__clinitDone) return;
    ImplingMode.__clinitDone = true;
  }

}

