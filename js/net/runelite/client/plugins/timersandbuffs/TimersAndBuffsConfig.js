import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimersAndBuffsConfig extends Config {
  GROUP = "timers";
  bossesSection = "bossesSection";
  consumablesSection = "consumablesSection";
  spellsSection = "spellsSection";
  miscellaneousSection = "miscellaneousSection";

  static __fieldAnns = {
    bossesSection: { type: "String", anns: ["ConfigSection(name=Bosses,description=Timers and buffs related to bosses.,position=0)"], ctor: () => String },
    consumablesSection: { type: "String", anns: ["ConfigSection(name=Potions & consumables,description=Timers and buffs related to potions/consumables/boosts.,position=1)"], ctor: () => String },
    spellsSection: { type: "String", anns: ["ConfigSection(name=Spells,description=Timers and buffs related to spells you cast.,position=2)"], ctor: () => String },
    miscellaneousSection: { type: "String", anns: ["ConfigSection(name=Miscellaneous,description=Timers and buffs related to miscellaneous items or activities.,position=3)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimersAndBuffsConfig.__clinitDone) return;
    TimersAndBuffsConfig.__clinitDone = true;
  }

  showHomeMinigameTeleports() {
    return true;
  }

  showAntiPoison() {
    return true;
  }

  showAntiFire() {
    return true;
  }

  showStamina() {
    return true;
  }

  showOverload() {
    return true;
  }

  showLiquidAdrenaline() {
    return true;
  }

  showMenaphiteRemedy() {
    return true;
  }

  showSilkDressing() {
    return true;
  }

  showBlessedCrystalScarab() {
    return true;
  }

  showPrayerEnhance() {
    return true;
  }

  showGoading() {
    return true;
  }

  showPrayerRegneration() {
    return true;
  }

  showDivine() {
    return true;
  }

  showCannon() {
    return true;
  }

  showMagicImbue() {
    return true;
  }

  showCharge() {
    return true;
  }

  showImbuedHeart() {
    return true;
  }

  showVengeance() {
    return true;
  }

  showVengeanceActive() {
    return true;
  }

  showHealGroup() {
    return true;
  }

  showTeleblock() {
    return true;
  }

  showFreezes() {
    return true;
  }

  showGodWarsAltar() {
    return true;
  }

  showTzhaarTimers() {
    return true;
  }

  tzhaarStartTime(...__args) {
    if (__args.length === 0) {
      return this.tzhaarStartTime$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Instant) return this.tzhaarStartTime$1(...__args);
    }
  }

  tzhaarStartTime$0() {
  }

  tzhaarStartTime$1(tzhaarStartTime) {
  }

  tzhaarLastTime(...__args) {
    if (__args.length === 0) {
      return this.tzhaarLastTime$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Instant) return this.tzhaarLastTime$1(...__args);
    }
  }

  tzhaarLastTime$0() {
  }

  tzhaarLastTime$1(tzhaarLastTime) {
  }

  showStaffOfTheDead() {
    return true;
  }

  showAbyssalSireStun() {
    return true;
  }

  showDFSSpecial() {
    return true;
  }

  showArceuus() {
    return true;
  }

  showArceuusCooldown() {
    return false;
  }

  showPickpocketStun() {
    return true;
  }

  showFarmersAffinity() {
    return true;
  }

  showSpellbookSwap() {
    return true;
  }

  showCurseOfTheMoons() {
    return true;
  }

  showColosseumDoom() {
    return true;
  }

  showMoonlightPotion() {
    return true;
  }

  showBurnDamageAccumulated() {
    return true;
  }

  showBurnDamageNextHit() {
    return false;
  }

  showScurriusFoodPile() {
    return true;
  }

  showTormentedDemonBuffs() {
    return true;
  }

  showSurge() {
    return true;
  }

}

