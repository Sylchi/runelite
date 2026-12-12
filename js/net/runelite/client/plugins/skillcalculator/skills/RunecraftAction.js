import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { RunecraftBonus } from './RunecraftBonus.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';

export class RunecraftAction {
  static AIR_RUNE = Object.assign(new RunecraftAction(), { __enumName: "AIR_RUNE" });
  static AIR_TIARA = Object.assign(new RunecraftAction(), { __enumName: "AIR_TIARA" });
  static MIND_TIARA = Object.assign(new RunecraftAction(), { __enumName: "MIND_TIARA" });
  static WATER_TIARA = Object.assign(new RunecraftAction(), { __enumName: "WATER_TIARA" });
  static EARTH_TIARA = Object.assign(new RunecraftAction(), { __enumName: "EARTH_TIARA" });
  static FIRE_TIARA = Object.assign(new RunecraftAction(), { __enumName: "FIRE_TIARA" });
  static BODY_TIARA = Object.assign(new RunecraftAction(), { __enumName: "BODY_TIARA" });
  static COSMIC_TIARA = Object.assign(new RunecraftAction(), { __enumName: "COSMIC_TIARA" });
  static CHAOS_TIARA = Object.assign(new RunecraftAction(), { __enumName: "CHAOS_TIARA" });
  static NATURE_TIARA = Object.assign(new RunecraftAction(), { __enumName: "NATURE_TIARA" });
  static LAW_TIARA = Object.assign(new RunecraftAction(), { __enumName: "LAW_TIARA" });
  static DEATH_TIARA = Object.assign(new RunecraftAction(), { __enumName: "DEATH_TIARA" });
  static WRATH_TIARA = Object.assign(new RunecraftAction(), { __enumName: "WRATH_TIARA" });
  static MIND_RUNE = Object.assign(new RunecraftAction(), { __enumName: "MIND_RUNE" });
  static MIND_CORE = Object.assign(new RunecraftAction(), { __enumName: "MIND_CORE" });
  static WATER_RUNE = Object.assign(new RunecraftAction(), { __enumName: "WATER_RUNE" });
  static MIST_RUNE = Object.assign(new RunecraftAction(), { __enumName: "MIST_RUNE" });
  static EARTH_RUNE = Object.assign(new RunecraftAction(), { __enumName: "EARTH_RUNE" });
  static DUST_RUNE = Object.assign(new RunecraftAction(), { __enumName: "DUST_RUNE" });
  static MUD_RUNE = Object.assign(new RunecraftAction(), { __enumName: "MUD_RUNE" });
  static FIRE_RUNE = Object.assign(new RunecraftAction(), { __enumName: "FIRE_RUNE" });
  static SMOKE_RUNE = Object.assign(new RunecraftAction(), { __enumName: "SMOKE_RUNE" });
  static STEAM_RUNE = Object.assign(new RunecraftAction(), { __enumName: "STEAM_RUNE" });
  static BODY_RUNE = Object.assign(new RunecraftAction(), { __enumName: "BODY_RUNE" });
  static BODY_CORE = Object.assign(new RunecraftAction(), { __enumName: "BODY_CORE" });
  static LAVA_RUNE = Object.assign(new RunecraftAction(), { __enumName: "LAVA_RUNE" });
  static COSMIC_RUNE = Object.assign(new RunecraftAction(), { __enumName: "COSMIC_RUNE" });
  static SUNFIRE_RUNE = Object.assign(new RunecraftAction(), { __enumName: "SUNFIRE_RUNE" });
  static CHAOS_RUNE = Object.assign(new RunecraftAction(), { __enumName: "CHAOS_RUNE" });
  static CHAOS_CORE = Object.assign(new RunecraftAction(), { __enumName: "CHAOS_CORE" });
  static ASTRAL_RUNE = Object.assign(new RunecraftAction(), { __enumName: "ASTRAL_RUNE" });
  static NATURE_RUNE = Object.assign(new RunecraftAction(), { __enumName: "NATURE_RUNE" });
  static LAW_RUNE = Object.assign(new RunecraftAction(), { __enumName: "LAW_RUNE" });
  static DEATH_RUNE = Object.assign(new RunecraftAction(), { __enumName: "DEATH_RUNE" });
  static TRUE_BLOOD_RUNE = Object.assign(new RunecraftAction(), { __enumName: "TRUE_BLOOD_RUNE" });
  static ZEAH_BLOOD_RUNE = Object.assign(new RunecraftAction(), { __enumName: "ZEAH_BLOOD_RUNE" });
  static AETHER_RUNE = Object.assign(new RunecraftAction(), { __enumName: "AETHER_RUNE" });
  static SOUL_RUNE = Object.assign(new RunecraftAction(), { __enumName: "SOUL_RUNE" });
  static WRATH_RUNE = Object.assign(new RunecraftAction(), { __enumName: "WRATH_RUNE" });
  name() { return this.__enumName; }
  static values() { return [RunecraftAction.AIR_RUNE, RunecraftAction.AIR_TIARA, RunecraftAction.MIND_TIARA, RunecraftAction.WATER_TIARA, RunecraftAction.EARTH_TIARA, RunecraftAction.FIRE_TIARA, RunecraftAction.BODY_TIARA, RunecraftAction.COSMIC_TIARA, RunecraftAction.CHAOS_TIARA, RunecraftAction.NATURE_TIARA, RunecraftAction.LAW_TIARA, RunecraftAction.DEATH_TIARA, RunecraftAction.WRATH_TIARA, RunecraftAction.MIND_RUNE, RunecraftAction.MIND_CORE, RunecraftAction.WATER_RUNE, RunecraftAction.MIST_RUNE, RunecraftAction.EARTH_RUNE, RunecraftAction.DUST_RUNE, RunecraftAction.MUD_RUNE, RunecraftAction.FIRE_RUNE, RunecraftAction.SMOKE_RUNE, RunecraftAction.STEAM_RUNE, RunecraftAction.BODY_RUNE, RunecraftAction.BODY_CORE, RunecraftAction.LAVA_RUNE, RunecraftAction.COSMIC_RUNE, RunecraftAction.SUNFIRE_RUNE, RunecraftAction.CHAOS_RUNE, RunecraftAction.CHAOS_CORE, RunecraftAction.ASTRAL_RUNE, RunecraftAction.NATURE_RUNE, RunecraftAction.LAW_RUNE, RunecraftAction.DEATH_RUNE, RunecraftAction.TRUE_BLOOD_RUNE, RunecraftAction.ZEAH_BLOOD_RUNE, RunecraftAction.AETHER_RUNE, RunecraftAction.SOUL_RUNE, RunecraftAction.WRATH_RUNE]; }

  static RUNECRAFT_BONUSES = EnumSet.allOf((RunecraftBonus).class);
  itemId = 0;
  level = 0;
  xp;
  ignoreBonus;
  isMembersOverride;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXp() {
    return this.xp;
  }

  setXp(v) {
    this.xp = v;
  }

  isIgnoreBonus() {
    return this.ignoreBonus;
  }

  setIgnoreBonus(v) {
    this.ignoreBonus = v;
  }

  isIsMembersOverride() {
    return this.isMembersOverride;
  }

  setIsMembersOverride(v) {
    this.isMembersOverride = v;
  }

  static __ctorParams = {
    4: [{ type: "int" }, { type: "int" }, { type: "float" }, { type: "boolean" }],
  };

  __chain5(a0, a1, a2, a3, a4) {
    this.itemId = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.level = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.xp = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.ignoreBonus = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.isMembersOverride = a4;
    if (typeof a4 === 'function') a4.test = a4;
  }

  constructor(itemId, level, xp, ignoreBonus) {
    this.__chain5(itemId, level, xp, ignoreBonus, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunecraftAction.__clinitDone) return;
    RunecraftAction.__clinitDone = true;
  }

  getExcludedSkillBonuses() {
    if (this.ignoreBonus)
    {
      return RunecraftAction.RUNECRAFT_BONUSES;
    }
    return Collections.emptySet();
  }

}

