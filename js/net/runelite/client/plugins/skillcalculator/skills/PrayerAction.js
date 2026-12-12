import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { PrayerBonus } from './PrayerBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { BLESSED_SUNFIRE_WINE } from './PrayerBonus.js';
import { DEMONIC_OFFERING } from './PrayerBonus.js';
import { MORYTANIA_DIARY_3_SHADES } from './PrayerBonus.js';
import { SACRED_BONE_BURNER } from './PrayerBonus.js';
import { ZEALOT_ROBES } from './PrayerBonus.js';

export class PrayerAction {
  static GUPPY = Object.assign(new PrayerAction(), { __enumName: "GUPPY" });
  static BONES = Object.assign(new PrayerAction(), { __enumName: "BONES" });
  static BURNT_BONES = Object.assign(new PrayerAction(), { __enumName: "BURNT_BONES" });
  static WOLF_BONES = Object.assign(new PrayerAction(), { __enumName: "WOLF_BONES" });
  static MONKEY_BONES = Object.assign(new PrayerAction(), { __enumName: "MONKEY_BONES" });
  static BAT_BONES = Object.assign(new PrayerAction(), { __enumName: "BAT_BONES" });
  static CAVEFISH = Object.assign(new PrayerAction(), { __enumName: "CAVEFISH" });
  static FIENDISH_ASHES = Object.assign(new PrayerAction(), { __enumName: "FIENDISH_ASHES" });
  static TETRA = Object.assign(new PrayerAction(), { __enumName: "TETRA" });
  static BIG_BONES = Object.assign(new PrayerAction(), { __enumName: "BIG_BONES" });
  static JOGRE_BONES = Object.assign(new PrayerAction(), { __enumName: "JOGRE_BONES" });
  static CATFISH = Object.assign(new PrayerAction(), { __enumName: "CATFISH" });
  static WYRMLING_BONES = Object.assign(new PrayerAction(), { __enumName: "WYRMLING_BONES" });
  static ZOGRE_BONES = Object.assign(new PrayerAction(), { __enumName: "ZOGRE_BONES" });
  static SHAIKAHAN_BONES = Object.assign(new PrayerAction(), { __enumName: "SHAIKAHAN_BONES" });
  static VILE_ASHES = Object.assign(new PrayerAction(), { __enumName: "VILE_ASHES" });
  static BABYDRAGON_BONES = Object.assign(new PrayerAction(), { __enumName: "BABYDRAGON_BONES" });
  static LOAR_REMAINS = Object.assign(new PrayerAction(), { __enumName: "LOAR_REMAINS" });
  static PHRIN_REMAINS = Object.assign(new PrayerAction(), { __enumName: "PHRIN_REMAINS" });
  static WYRM_BONES = Object.assign(new PrayerAction(), { __enumName: "WYRM_BONES" });
  static RIYL_REMAINS = Object.assign(new PrayerAction(), { __enumName: "RIYL_REMAINS" });
  static STRYKEWYRM_BONES = Object.assign(new PrayerAction(), { __enumName: "STRYKEWYRM_BONES" });
  static MALICIOUS_ASHES = Object.assign(new PrayerAction(), { __enumName: "MALICIOUS_ASHES" });
  static DRAGON_BONES = Object.assign(new PrayerAction(), { __enumName: "DRAGON_BONES" });
  static WYVERN_BONES = Object.assign(new PrayerAction(), { __enumName: "WYVERN_BONES" });
  static DRAKE_BONES = Object.assign(new PrayerAction(), { __enumName: "DRAKE_BONES" });
  static ASYN_REMAINS = Object.assign(new PrayerAction(), { __enumName: "ASYN_REMAINS" });
  static FAYRG_BONES = Object.assign(new PrayerAction(), { __enumName: "FAYRG_BONES" });
  static FIYR_REMAINS = Object.assign(new PrayerAction(), { __enumName: "FIYR_REMAINS" });
  static ABYSSAL_ASHES = Object.assign(new PrayerAction(), { __enumName: "ABYSSAL_ASHES" });
  static LAVA_DRAGON_BONES = Object.assign(new PrayerAction(), { __enumName: "LAVA_DRAGON_BONES" });
  static RAURG_BONES = Object.assign(new PrayerAction(), { __enumName: "RAURG_BONES" });
  static FROST_DRAGON_BONES = Object.assign(new PrayerAction(), { __enumName: "FROST_DRAGON_BONES" });
  static HYDRA_BONES = Object.assign(new PrayerAction(), { __enumName: "HYDRA_BONES" });
  static INFERNAL_ASHES = Object.assign(new PrayerAction(), { __enumName: "INFERNAL_ASHES" });
  static URIUM_REMAINS = Object.assign(new PrayerAction(), { __enumName: "URIUM_REMAINS" });
  static DAGANNOTH_BONES = Object.assign(new PrayerAction(), { __enumName: "DAGANNOTH_BONES" });
  static ENSOULED_GOBLIN_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_GOBLIN_HEAD" });
  static OURG_BONES = Object.assign(new PrayerAction(), { __enumName: "OURG_BONES" });
  static ENSOULED_MONKEY_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_MONKEY_HEAD" });
  static ENSOULED_IMP_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_IMP_HEAD" });
  static ENSOULED_MINOTAUR_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_MINOTAUR_HEAD" });
  static ENSOULED_SCORPION_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_SCORPION_HEAD" });
  static ENSOULED_BEAR_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_BEAR_HEAD" });
  static ENSOULED_UNICORN_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_UNICORN_HEAD" });
  static ENSOULED_DOG_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_DOG_HEAD" });
  static ENSOULED_CHAOS_DRUID_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_CHAOS_DRUID_HEAD" });
  static ENSOULED_GIANT_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_GIANT_HEAD" });
  static ENSOULED_OGRE_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_OGRE_HEAD" });
  static ENSOULED_ELF_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_ELF_HEAD" });
  static ENSOULED_TROLL_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_TROLL_HEAD" });
  static ENSOULED_HORROR_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_HORROR_HEAD" });
  static ENSOULED_KALPHITE_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_KALPHITE_HEAD" });
  static ENSOULED_DAGANNOTH_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_DAGANNOTH_HEAD" });
  static ENSOULED_BLOODVELD_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_BLOODVELD_HEAD" });
  static ENSOULED_TZHAAR_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_TZHAAR_HEAD" });
  static ENSOULED_DEMON_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_DEMON_HEAD" });
  static ENSOULED_HELLHOUND_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_HELLHOUND_HEAD" });
  static ENSOULED_AVIANSIE_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_AVIANSIE_HEAD" });
  static ENSOULED_ABYSSAL_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_ABYSSAL_HEAD" });
  static ENSOULED_DRAGON_HEAD = Object.assign(new PrayerAction(), { __enumName: "ENSOULED_DRAGON_HEAD" });
  static BLESSED_BONE_SHARDS = Object.assign(new PrayerAction(), { __enumName: "BLESSED_BONE_SHARDS" });
  static SUPERIOR_DRAGON_BONES = Object.assign(new PrayerAction(), { __enumName: "SUPERIOR_DRAGON_BONES" });
  name() { return this.__enumName; }
  static values() { return [PrayerAction.GUPPY, PrayerAction.BONES, PrayerAction.BURNT_BONES, PrayerAction.WOLF_BONES, PrayerAction.MONKEY_BONES, PrayerAction.BAT_BONES, PrayerAction.CAVEFISH, PrayerAction.FIENDISH_ASHES, PrayerAction.TETRA, PrayerAction.BIG_BONES, PrayerAction.JOGRE_BONES, PrayerAction.CATFISH, PrayerAction.WYRMLING_BONES, PrayerAction.ZOGRE_BONES, PrayerAction.SHAIKAHAN_BONES, PrayerAction.VILE_ASHES, PrayerAction.BABYDRAGON_BONES, PrayerAction.LOAR_REMAINS, PrayerAction.PHRIN_REMAINS, PrayerAction.WYRM_BONES, PrayerAction.RIYL_REMAINS, PrayerAction.STRYKEWYRM_BONES, PrayerAction.MALICIOUS_ASHES, PrayerAction.DRAGON_BONES, PrayerAction.WYVERN_BONES, PrayerAction.DRAKE_BONES, PrayerAction.ASYN_REMAINS, PrayerAction.FAYRG_BONES, PrayerAction.FIYR_REMAINS, PrayerAction.ABYSSAL_ASHES, PrayerAction.LAVA_DRAGON_BONES, PrayerAction.RAURG_BONES, PrayerAction.FROST_DRAGON_BONES, PrayerAction.HYDRA_BONES, PrayerAction.INFERNAL_ASHES, PrayerAction.URIUM_REMAINS, PrayerAction.DAGANNOTH_BONES, PrayerAction.ENSOULED_GOBLIN_HEAD, PrayerAction.OURG_BONES, PrayerAction.ENSOULED_MONKEY_HEAD, PrayerAction.ENSOULED_IMP_HEAD, PrayerAction.ENSOULED_MINOTAUR_HEAD, PrayerAction.ENSOULED_SCORPION_HEAD, PrayerAction.ENSOULED_BEAR_HEAD, PrayerAction.ENSOULED_UNICORN_HEAD, PrayerAction.ENSOULED_DOG_HEAD, PrayerAction.ENSOULED_CHAOS_DRUID_HEAD, PrayerAction.ENSOULED_GIANT_HEAD, PrayerAction.ENSOULED_OGRE_HEAD, PrayerAction.ENSOULED_ELF_HEAD, PrayerAction.ENSOULED_TROLL_HEAD, PrayerAction.ENSOULED_HORROR_HEAD, PrayerAction.ENSOULED_KALPHITE_HEAD, PrayerAction.ENSOULED_DAGANNOTH_HEAD, PrayerAction.ENSOULED_BLOODVELD_HEAD, PrayerAction.ENSOULED_TZHAAR_HEAD, PrayerAction.ENSOULED_DEMON_HEAD, PrayerAction.ENSOULED_HELLHOUND_HEAD, PrayerAction.ENSOULED_AVIANSIE_HEAD, PrayerAction.ENSOULED_ABYSSAL_HEAD, PrayerAction.ENSOULED_DRAGON_HEAD, PrayerAction.BLESSED_BONE_SHARDS, PrayerAction.SUPERIOR_DRAGON_BONES]; }

  static EXCLUDED_BONUSES_FOR_BONES = EnumSet.of_(MORYTANIA_DIARY_3_SHADES, DEMONIC_OFFERING, BLESSED_SUNFIRE_WINE);
  static EXCLUDED_BONUSES_FOR_ASHES = EnumSet.complementOf(EnumSet.of_(DEMONIC_OFFERING, SACRED_BONE_BURNER));
  static EXCLUDED_BONUSES_FOR_REMAINS = EnumSet.complementOf(EnumSet.of_(MORYTANIA_DIARY_3_SHADES));
  static EXCLUDED_BONUSES_FOR_BLESSED_SUNFIRE_WINE = EnumSet.complementOf(EnumSet.of_(ZEALOT_ROBES, BLESSED_SUNFIRE_WINE));
  static EXCLUDE_ALL_EXCEPT_ZEALOT_ROBES = EnumSet.complementOf(EnumSet.of_(ZEALOT_ROBES));
  itemId = 0;
  level = 0;
  xp;
  methodType;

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

  getMethodType() {
    return this.methodType;
  }

  setMethodType(v) {
    this.methodType = v;
  }

  constructor(a0, a1, a2, a3) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
    this.methodType = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerAction.__clinitDone) return;
    PrayerAction.__clinitDone = true;
  }

  getExcludedSkillBonuses() {
    switch (getMethodType()) {
      case (typeof BONES === 'undefined' ? null : BONES):
      case (typeof DEMONIC_ASHES === 'undefined' ? null : DEMONIC_ASHES):
      case (typeof ENSOULED_HEAD === 'undefined' ? null : ENSOULED_HEAD):
      case (typeof PREPARED_FISH === 'undefined' ? null : PREPARED_FISH):
      case (typeof SHADE_REMAINS === 'undefined' ? null : SHADE_REMAINS):
      case BLESSED_SUNFIRE_WINE:
      default:
    }
  }

}


export class PrayerMethod {
  static BONES = Object.assign(new PrayerMethod(), { __enumName: "BONES" });
  static DEMONIC_ASHES = Object.assign(new PrayerMethod(), { __enumName: "DEMONIC_ASHES" });
  static ENSOULED_HEAD = Object.assign(new PrayerMethod(), { __enumName: "ENSOULED_HEAD" });
  static PREPARED_FISH = Object.assign(new PrayerMethod(), { __enumName: "PREPARED_FISH" });
  static SHADE_REMAINS = Object.assign(new PrayerMethod(), { __enumName: "SHADE_REMAINS" });
  static BLESSED_SUNFIRE_WINE = Object.assign(new PrayerMethod(), { __enumName: "BLESSED_SUNFIRE_WINE" });
  name() { return this.__enumName; }
  static values() { return [PrayerMethod.BONES, PrayerMethod.DEMONIC_ASHES, PrayerMethod.ENSOULED_HEAD, PrayerMethod.PREPARED_FISH, PrayerMethod.SHADE_REMAINS, PrayerMethod.BLESSED_SUNFIRE_WINE]; }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerMethod.__clinitDone) return;
    PrayerMethod.__clinitDone = true;
  }

}

