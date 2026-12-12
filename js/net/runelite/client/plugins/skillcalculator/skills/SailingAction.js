import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { SailingBonus } from './SailingBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class SailingAction {
  static SMALL_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "SMALL_SHIPWRECK_SORTING" });
  static SMALL_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "SMALL_SHIPWRECK_SALVAGE" });
  static FISHY_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "FISHY_SHIPWRECK_SORTING" });
  static FISHY_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "FISHY_SHIPWRECK_SALVAGE" });
  static TEMPEST_TRIAL_UNRANKED = Object.assign(new SailingAction(), { __enumName: "TEMPEST_TRIAL_UNRANKED" });
  static TEMPEST_TRIAL_SWORDFISH = Object.assign(new SailingAction(), { __enumName: "TEMPEST_TRIAL_SWORDFISH" });
  static TEMPEST_TRIAL_SHARK = Object.assign(new SailingAction(), { __enumName: "TEMPEST_TRIAL_SHARK" });
  static TEMPEST_TRIAL_MARLIN = Object.assign(new SailingAction(), { __enumName: "TEMPEST_TRIAL_MARLIN" });
  static BULL_SHARK_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "BULL_SHARK_BOUNTY_TASK" });
  static EAGLE_RAY_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "EAGLE_RAY_BOUNTY_TASK" });
  static MOGRE_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "MOGRE_BOUNTY_TASK" });
  static OSPREY_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "OSPREY_BOUNTY_TASK" });
  static TERN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "TERN_BOUNTY_TASK" });
  static BARRACUDA_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "BARRACUDA_SHIPWRECK_SORTING" });
  static BARRACUDA_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "BARRACUDA_SHIPWRECK_SALVAGE" });
  static BUTTERFLY_RAY_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "BUTTERFLY_RAY_BOUNTY_TASK" });
  static HAMMERHEAD_SHARK_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "HAMMERHEAD_SHARK_BOUNTY_TASK" });
  static FRIGATEBIRD_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "FRIGATEBIRD_BOUNTY_TASK" });
  static STINGRAY_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "STINGRAY_BOUNTY_TASK" });
  static ALBATROSS_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "ALBATROSS_BOUNTY_TASK" });
  static PYGMY_KRAKEN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "PYGMY_KRAKEN_BOUNTY_TASK" });
  static LARGE_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "LARGE_SHIPWRECK_SORTING" });
  static LARGE_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "LARGE_SHIPWRECK_SALVAGE" });
  static JIVE_TRIAL_UNRANKED = Object.assign(new SailingAction(), { __enumName: "JIVE_TRIAL_UNRANKED" });
  static JIVE_TRIAL_SWORDFISH = Object.assign(new SailingAction(), { __enumName: "JIVE_TRIAL_SWORDFISH" });
  static JIVE_TRIAL_SHARK = Object.assign(new SailingAction(), { __enumName: "JIVE_TRIAL_SHARK" });
  static JIVE_TRIAL_MARLIN = Object.assign(new SailingAction(), { __enumName: "JIVE_TRIAL_MARLIN" });
  static TIGER_SHARK_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "TIGER_SHARK_BOUNTY_TASK" });
  static MANTA_RAY_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "MANTA_RAY_BOUNTY_TASK" });
  static NARWHAL_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "NARWHAL_BOUNTY_TASK" });
  static PLUNDERED_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "PLUNDERED_SHIPWRECK_SORTING" });
  static PLUNDERED_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "PLUNDERED_SHIPWRECK_SALVAGE" });
  static SPINED_KRAKEN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "SPINED_KRAKEN_BOUNTY_TASK" });
  static GLIDE_TRIAL_UNRANKED = Object.assign(new SailingAction(), { __enumName: "GLIDE_TRIAL_UNRANKED" });
  static GLIDE_TRIAL_SWORDFISH = Object.assign(new SailingAction(), { __enumName: "GLIDE_TRIAL_SWORDFISH" });
  static GLIDE_TRIAL_SHARK = Object.assign(new SailingAction(), { __enumName: "GLIDE_TRIAL_SHARK" });
  static GLIDE_TRIAL_MARLIN = Object.assign(new SailingAction(), { __enumName: "GLIDE_TRIAL_MARLIN" });
  static MARTIAL_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "MARTIAL_SHIPWRECK_SORTING" });
  static MARTIAL_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "MARTIAL_SHIPWRECK_SALVAGE" });
  static ARMOURED_KRAKEN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "ARMOURED_KRAKEN_BOUNTY_TASK" });
  static GREAT_WHITE_SHARK_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "GREAT_WHITE_SHARK_BOUNTY_TASK" });
  static FREMENNIK_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "FREMENNIK_SHIPWRECK_SORTING" });
  static FREMENNIK_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "FREMENNIK_SHIPWRECK_SALVAGE" });
  static ORCA_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "ORCA_BOUNTY_TASK" });
  static VAMPYRE_KRAKEN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "VAMPYRE_KRAKEN_BOUNTY_TASK" });
  static VEILED_KRAKEN_BOUNTY_TASK = Object.assign(new SailingAction(), { __enumName: "VEILED_KRAKEN_BOUNTY_TASK" });
  static OPULENT_SHIPWRECK_SORTING = Object.assign(new SailingAction(), { __enumName: "OPULENT_SHIPWRECK_SORTING" });
  static OPULENT_SHIPWRECK_SALVAGE = Object.assign(new SailingAction(), { __enumName: "OPULENT_SHIPWRECK_SALVAGE" });
  name() { return this.__enumName; }
  static values() { return [SailingAction.SMALL_SHIPWRECK_SORTING, SailingAction.SMALL_SHIPWRECK_SALVAGE, SailingAction.FISHY_SHIPWRECK_SORTING, SailingAction.FISHY_SHIPWRECK_SALVAGE, SailingAction.TEMPEST_TRIAL_UNRANKED, SailingAction.TEMPEST_TRIAL_SWORDFISH, SailingAction.TEMPEST_TRIAL_SHARK, SailingAction.TEMPEST_TRIAL_MARLIN, SailingAction.BULL_SHARK_BOUNTY_TASK, SailingAction.EAGLE_RAY_BOUNTY_TASK, SailingAction.MOGRE_BOUNTY_TASK, SailingAction.OSPREY_BOUNTY_TASK, SailingAction.TERN_BOUNTY_TASK, SailingAction.BARRACUDA_SHIPWRECK_SORTING, SailingAction.BARRACUDA_SHIPWRECK_SALVAGE, SailingAction.BUTTERFLY_RAY_BOUNTY_TASK, SailingAction.HAMMERHEAD_SHARK_BOUNTY_TASK, SailingAction.FRIGATEBIRD_BOUNTY_TASK, SailingAction.STINGRAY_BOUNTY_TASK, SailingAction.ALBATROSS_BOUNTY_TASK, SailingAction.PYGMY_KRAKEN_BOUNTY_TASK, SailingAction.LARGE_SHIPWRECK_SORTING, SailingAction.LARGE_SHIPWRECK_SALVAGE, SailingAction.JIVE_TRIAL_UNRANKED, SailingAction.JIVE_TRIAL_SWORDFISH, SailingAction.JIVE_TRIAL_SHARK, SailingAction.JIVE_TRIAL_MARLIN, SailingAction.TIGER_SHARK_BOUNTY_TASK, SailingAction.MANTA_RAY_BOUNTY_TASK, SailingAction.NARWHAL_BOUNTY_TASK, SailingAction.PLUNDERED_SHIPWRECK_SORTING, SailingAction.PLUNDERED_SHIPWRECK_SALVAGE, SailingAction.SPINED_KRAKEN_BOUNTY_TASK, SailingAction.GLIDE_TRIAL_UNRANKED, SailingAction.GLIDE_TRIAL_SWORDFISH, SailingAction.GLIDE_TRIAL_SHARK, SailingAction.GLIDE_TRIAL_MARLIN, SailingAction.MARTIAL_SHIPWRECK_SORTING, SailingAction.MARTIAL_SHIPWRECK_SALVAGE, SailingAction.ARMOURED_KRAKEN_BOUNTY_TASK, SailingAction.GREAT_WHITE_SHARK_BOUNTY_TASK, SailingAction.FREMENNIK_SHIPWRECK_SORTING, SailingAction.FREMENNIK_SHIPWRECK_SALVAGE, SailingAction.ORCA_BOUNTY_TASK, SailingAction.VAMPYRE_KRAKEN_BOUNTY_TASK, SailingAction.VEILED_KRAKEN_BOUNTY_TASK, SailingAction.OPULENT_SHIPWRECK_SORTING, SailingAction.OPULENT_SHIPWRECK_SALVAGE]; }

  name;
  level = 0;
  xp;
  icon = 0;
  sailingMethod;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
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

  getIcon() {
    return this.icon;
  }

  setIcon(v) {
    this.icon = v;
  }

  getSailingMethod() {
    return this.sailingMethod;
  }

  setSailingMethod(v) {
    this.sailingMethod = v;
  }

  constructor(a0, a1, a2, a3, a4) {
    this.name = a0;
    this.level = a1;
    this.xp = a2;
    this.icon = a3;
    this.sailingMethod = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SailingAction.__clinitDone) return;
    SailingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

  getExcludedSkillBonuses() {
    switch (getSailingMethod()) {
      case (typeof SALVAGING === 'undefined' ? null : SALVAGING):
      default:
    }
  }

}


export class SailingMethod {
  static SALVAGING = Object.assign(new SailingMethod(), { __enumName: "SALVAGING" });
  static SORTING = Object.assign(new SailingMethod(), { __enumName: "SORTING" });
  static BARRACUDA_TRIALS = Object.assign(new SailingMethod(), { __enumName: "BARRACUDA_TRIALS" });
  static BOUNTY_TASKS = Object.assign(new SailingMethod(), { __enumName: "BOUNTY_TASKS" });
  name() { return this.__enumName; }
  static values() { return [SailingMethod.SALVAGING, SailingMethod.SORTING, SailingMethod.BARRACUDA_TRIALS, SailingMethod.BOUNTY_TASKS]; }

  static __clinitDone = false;
  static __clinit() {
    if (SailingMethod.__clinitDone) return;
    SailingMethod.__clinitDone = true;
  }

}

