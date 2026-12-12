import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RunecraftingAltarLocation {
  static AIR_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "AIR_ALTAR" });
  static MIND_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "MIND_ALTAR" });
  static WATER_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "WATER_ALTAR" });
  static EARTH_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "EARTH_ALTAR" });
  static FIRE_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "FIRE_ALTAR" });
  static BODY_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "BODY_ALTAR" });
  static COSMIC_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "COSMIC_ALTAR" });
  static CHAOS_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "CHAOS_ALTAR" });
  static ASTRAL_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "ASTRAL_ALTAR" });
  static NATURE_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "NATURE_ALTAR" });
  static LAW_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "LAW_ALTAR" });
  static DEATH_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "DEATH_ALTAR" });
  static BLOOD_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "BLOOD_ALTAR" });
  static TRUE_BLOOD_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "TRUE_BLOOD_ALTAR" });
  static SOUL_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "SOUL_ALTAR" });
  static WRATH_ALTAR = Object.assign(new RunecraftingAltarLocation(), { __enumName: "WRATH_ALTAR" });
  name() { return this.__enumName; }
  static values() { return [RunecraftingAltarLocation.AIR_ALTAR, RunecraftingAltarLocation.MIND_ALTAR, RunecraftingAltarLocation.WATER_ALTAR, RunecraftingAltarLocation.EARTH_ALTAR, RunecraftingAltarLocation.FIRE_ALTAR, RunecraftingAltarLocation.BODY_ALTAR, RunecraftingAltarLocation.COSMIC_ALTAR, RunecraftingAltarLocation.CHAOS_ALTAR, RunecraftingAltarLocation.ASTRAL_ALTAR, RunecraftingAltarLocation.NATURE_ALTAR, RunecraftingAltarLocation.LAW_ALTAR, RunecraftingAltarLocation.DEATH_ALTAR, RunecraftingAltarLocation.BLOOD_ALTAR, RunecraftingAltarLocation.TRUE_BLOOD_ALTAR, RunecraftingAltarLocation.SOUL_ALTAR, RunecraftingAltarLocation.WRATH_ALTAR]; }

  tooltip;
  location;
  levelReq = 0;
  iconPath;

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getLevelReq() {
    return this.levelReq;
  }

  setLevelReq(v) {
    this.levelReq = v;
  }

  getIconPath() {
    return this.iconPath;
  }

  setIconPath(v) {
    this.iconPath = v;
  }

  static __ctorParams = {
    4: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
  };

  constructor(description, level, location, iconPath) {
    (this.tooltip = ((description + " - Level ") + level));
    (this.location = location);
    (this.levelReq = level);
    (this.iconPath = iconPath);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunecraftingAltarLocation.__clinitDone) return;
    RunecraftingAltarLocation.__clinitDone = true;
  }

}

