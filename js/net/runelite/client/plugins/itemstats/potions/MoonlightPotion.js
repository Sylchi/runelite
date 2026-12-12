import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Client } from '../../../../api/Client.js';
import { Skill } from '../../../../api/Skill.js';
import { Effect } from '../Effect.js';
import { SingleEffect } from '../SingleEffect.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { Stat } from '../stats/Stat.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { ATTACK } from '../stats/Stats.js';
import { DEFENCE } from '../stats/Stats.js';
import { PRAYER } from '../stats/Stats.js';
import { STRENGTH } from '../stats/Stats.js';

export class MoonlightPotion {
  static __clinitDone = false;
  static __clinit() {
    if (MoonlightPotion.__clinitDone) return;
    MoonlightPotion.__clinitDone = true;
  }

  calculate(client) {
    let changes = new StatsChanges(4);
    let statChanges = new ArrayList();
    this.getStatChange(client, ATTACK).ifPresent((e) => statChanges.add(e.getEffect().effect(client)));
    this.getStatChange(client, DEFENCE).ifPresent((e) => statChanges.add(e.getEffect().effect(client)));
    this.getStatChange(client, STRENGTH).ifPresent((e) => statChanges.add(e.getEffect().effect(client)));
    this.getStatChange(client, PRAYER).ifPresent((e) => statChanges.add(e.getEffect().effect(client)));
    changes.setStatChanges(statChanges.toArray(__mref(StatChange, "new")));
    return changes;
  }

  getStatChange(client, stat) {
    return Arrays.stream(StatEffect.values()).filter((t) => ((t.getStat() == stat) && (client.getBoostedSkillLevel(Skill.HERBLORE) >= t.getLevelRequirement()))).max(Comparator.comparingInt(__mref(StatEffect, "getLevelRequirement")));
  }

}

export class StatEffect {
  static ATTACK_POTION = Object.assign(new StatEffect(), { __enumName: "ATTACK_POTION" });
  static DEFENCE_POTION = Object.assign(new StatEffect(), { __enumName: "DEFENCE_POTION" });
  static DIVINE_SUPER_DEFENCE_POTION = Object.assign(new StatEffect(), { __enumName: "DIVINE_SUPER_DEFENCE_POTION" });
  static STRENGTH_POTION = Object.assign(new StatEffect(), { __enumName: "STRENGTH_POTION" });
  static SUPER_ATTACK_POTION = Object.assign(new StatEffect(), { __enumName: "SUPER_ATTACK_POTION" });
  static SUPER_DEFENCE_POTION = Object.assign(new StatEffect(), { __enumName: "SUPER_DEFENCE_POTION" });
  static SUPER_STRENGTH_POTION = Object.assign(new StatEffect(), { __enumName: "SUPER_STRENGTH_POTION" });
  static PRAYER_POTION = Object.assign(new StatEffect(), { __enumName: "PRAYER_POTION" });
  name() { return this.__enumName; }
  static values() { return [StatEffect.ATTACK_POTION, StatEffect.DEFENCE_POTION, StatEffect.DIVINE_SUPER_DEFENCE_POTION, StatEffect.STRENGTH_POTION, StatEffect.SUPER_ATTACK_POTION, StatEffect.SUPER_DEFENCE_POTION, StatEffect.SUPER_STRENGTH_POTION, StatEffect.PRAYER_POTION]; }

  stat;
  levelRequirement = 0;
  effect;

  getStat() {
    return this.stat;
  }

  setStat(v) {
    this.stat = v;
  }

  getLevelRequirement() {
    return this.levelRequirement;
  }

  setLevelRequirement(v) {
    this.levelRequirement = v;
  }

  getEffect() {
    return this.effect;
  }

  setEffect(v) {
    this.effect = v;
  }

  static __ctorParams = {
    3: [{ type: "Stat", ctor: () => Stat }, { type: "int" }, { type: "SingleEffect", ctor: () => SingleEffect }],
  };

  constructor(stat, levelRequirement, effect) {
    (this.stat = stat);
    (this.levelRequirement = levelRequirement);
    (this.effect = effect);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatEffect.__clinitDone) return;
    StatEffect.__clinitDone = true;
  }

}

