import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class HerbloreAction {
  static GUAM_LEAF = Object.assign(new HerbloreAction(), { __enumName: "GUAM_LEAF" });
  static ATTACK_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "ATTACK_POTION_3" });
  static MARRENTILL = Object.assign(new HerbloreAction(), { __enumName: "MARRENTILL" });
  static ANTIPOISON_3 = Object.assign(new HerbloreAction(), { __enumName: "ANTIPOISON_3" });
  static RELICYMS_BALM_3 = Object.assign(new HerbloreAction(), { __enumName: "RELICYMS_BALM_3" });
  static TARROMIN = Object.assign(new HerbloreAction(), { __enumName: "TARROMIN" });
  static STRENGTH_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "STRENGTH_POTION_3" });
  static SERUM_207_3 = Object.assign(new HerbloreAction(), { __enumName: "SERUM_207_3" });
  static GUTHIX_REST_3 = Object.assign(new HerbloreAction(), { __enumName: "GUTHIX_REST_3" });
  static GUAM_TAR = Object.assign(new HerbloreAction(), { __enumName: "GUAM_TAR" });
  static HARRALANDER = Object.assign(new HerbloreAction(), { __enumName: "HARRALANDER" });
  static COMPOST_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "COMPOST_POTION_3" });
  static RESTORE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "RESTORE_POTION_3" });
  static RANARR_WEED = Object.assign(new HerbloreAction(), { __enumName: "RANARR_WEED" });
  static ENERGY_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "ENERGY_POTION_3" });
  static TOADFLAX = Object.assign(new HerbloreAction(), { __enumName: "TOADFLAX" });
  static DEFENCE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "DEFENCE_POTION_3" });
  static MARRENTILL_TAR = Object.assign(new HerbloreAction(), { __enumName: "MARRENTILL_TAR" });
  static AGILITY_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "AGILITY_POTION_3" });
  static COMBAT_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "COMBAT_POTION_3" });
  static PRAYER_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "PRAYER_POTION_3" });
  static TARROMIN_TAR = Object.assign(new HerbloreAction(), { __enumName: "TARROMIN_TAR" });
  static IRIT_LEAF = Object.assign(new HerbloreAction(), { __enumName: "IRIT_LEAF" });
  static HARRALANDER_TAR = Object.assign(new HerbloreAction(), { __enumName: "HARRALANDER_TAR" });
  static SUPER_ATTACK_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_ATTACK_3" });
  static AVANTOE = Object.assign(new HerbloreAction(), { __enumName: "AVANTOE" });
  static SUPERANTIPOISON_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPERANTIPOISON_3" });
  static ANTI_ODOUR_SALT = Object.assign(new HerbloreAction(), { __enumName: "ANTI_ODOUR_SALT" });
  static FISHING_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "FISHING_POTION_3" });
  static SUPER_ENERGY_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_ENERGY_3" });
  static HUNTER_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "HUNTER_POTION_3" });
  static KWUARM = Object.assign(new HerbloreAction(), { __enumName: "KWUARM" });
  static GOADING_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "GOADING_POTION_3" });
  static IRIT_TAR = Object.assign(new HerbloreAction(), { __enumName: "IRIT_TAR" });
  static SUPER_STRENGTH_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_STRENGTH_3" });
  static HAEMOSTATIC_POULTICE = Object.assign(new HerbloreAction(), { __enumName: "HAEMOSTATIC_POULTICE" });
  static HAEMOSTATIC_DRESSING_3 = Object.assign(new HerbloreAction(), { __enumName: "HAEMOSTATIC_DRESSING_3" });
  static MAGIC_ESSENCE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "MAGIC_ESSENCE_POTION_3" });
  static HUASCA = Object.assign(new HerbloreAction(), { __enumName: "HUASCA" });
  static PRAYER_REGENERATION_POTION = Object.assign(new HerbloreAction(), { __enumName: "PRAYER_REGENERATION_POTION" });
  static SNAPDRAGON = Object.assign(new HerbloreAction(), { __enumName: "SNAPDRAGON" });
  static WEAPON_POISON = Object.assign(new HerbloreAction(), { __enumName: "WEAPON_POISON" });
  static ALCOAUGMENTATOR = Object.assign(new HerbloreAction(), { __enumName: "ALCOAUGMENTATOR" });
  static LIPLACK_LIQUOR = Object.assign(new HerbloreAction(), { __enumName: "LIPLACK_LIQUOR" });
  static MAMMOTHMIGHT_MIX = Object.assign(new HerbloreAction(), { __enumName: "MAMMOTHMIGHT_MIX" });
  static SUPER_FISHING_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_FISHING_POTION_3" });
  static SUPER_RESTORE_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_RESTORE_3" });
  static MYSTIC_MANA_AMALGAM = Object.assign(new HerbloreAction(), { __enumName: "MYSTIC_MANA_AMALGAM" });
  static CADANTINE = Object.assign(new HerbloreAction(), { __enumName: "CADANTINE" });
  static SANFEW_SERUM_3 = Object.assign(new HerbloreAction(), { __enumName: "SANFEW_SERUM_3" });
  static EXTREME_ENERGY_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "EXTREME_ENERGY_POTION_4" });
  static SUPER_DEFENCE_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_DEFENCE_3" });
  static MARLEYS_MOONLIGHT = Object.assign(new HerbloreAction(), { __enumName: "MARLEYS_MOONLIGHT" });
  static LANTADYME = Object.assign(new HerbloreAction(), { __enumName: "LANTADYME" });
  static SUPER_HUNTER_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_HUNTER_POTION_3" });
  static ANTIDOTE_PLUS_4 = Object.assign(new HerbloreAction(), { __enumName: "ANTIDOTE_PLUS_4" });
  static ANTIFIRE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "ANTIFIRE_POTION_3" });
  static AZURE_AURA_MIX = Object.assign(new HerbloreAction(), { __enumName: "AZURE_AURA_MIX" });
  static DIVINE_SUPER_ATTACK_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_SUPER_ATTACK_POTION_4" });
  static DIVINE_SUPER_DEFENCE_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_SUPER_DEFENCE_POTION_4" });
  static DIVINE_SUPER_STRENGTH_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_SUPER_STRENGTH_POTION_4" });
  static DWARF_WEED = Object.assign(new HerbloreAction(), { __enumName: "DWARF_WEED" });
  static RANGING_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "RANGING_POTION_3" });
  static AQUALUX_AMALGAM = Object.assign(new HerbloreAction(), { __enumName: "AQUALUX_AMALGAM" });
  static WEAPON_POISON_PLUS = Object.assign(new HerbloreAction(), { __enumName: "WEAPON_POISON_PLUS" });
  static DIVINE_RANGING_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_RANGING_POTION_4" });
  static TORSTOL = Object.assign(new HerbloreAction(), { __enumName: "TORSTOL" });
  static MEGALITE_LIQUID = Object.assign(new HerbloreAction(), { __enumName: "MEGALITE_LIQUID" });
  static MAGIC_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "MAGIC_POTION_3" });
  static STAMINA_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "STAMINA_POTION_4" });
  static DIVINE_MAGIC_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_MAGIC_POTION_4" });
  static ZAMORAK_BREW_3 = Object.assign(new HerbloreAction(), { __enumName: "ZAMORAK_BREW_3" });
  static ANTILEECH_LOTION = Object.assign(new HerbloreAction(), { __enumName: "ANTILEECH_LOTION" });
  static ANTIDOTE_PLUS_PLUS_4 = Object.assign(new HerbloreAction(), { __enumName: "ANTIDOTE_PLUS_PLUS_4" });
  static BASTION_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "BASTION_POTION_3" });
  static BATTLEMAGE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "BATTLEMAGE_POTION_3" });
  static SARADOMIN_BREW_3 = Object.assign(new HerbloreAction(), { __enumName: "SARADOMIN_BREW_3" });
  static SURGE_POTION_3 = Object.assign(new HerbloreAction(), { __enumName: "SURGE_POTION_3" });
  static MIXALOT = Object.assign(new HerbloreAction(), { __enumName: "MIXALOT" });
  static WEAPON_POISON_PLUS_PLUS = Object.assign(new HerbloreAction(), { __enumName: "WEAPON_POISON_PLUS_PLUS" });
  static EXTENDED_ANTIFIRE_4 = Object.assign(new HerbloreAction(), { __enumName: "EXTENDED_ANTIFIRE_4" });
  static EXTENDED_STAMINA_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "EXTENDED_STAMINA_POTION_4" });
  static ANCIENT_BREW_4 = Object.assign(new HerbloreAction(), { __enumName: "ANCIENT_BREW_4" });
  static DIVINE_BASTION_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_BASTION_POTION_4" });
  static DIVINE_BATTLEMAGE_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_BATTLEMAGE_POTION_4" });
  static ANTIVENOM_4 = Object.assign(new HerbloreAction(), { __enumName: "ANTIVENOM_4" });
  static MENAPHITE_REMEDY_3 = Object.assign(new HerbloreAction(), { __enumName: "MENAPHITE_REMEDY_3" });
  static ARMADYL_BREW_3 = Object.assign(new HerbloreAction(), { __enumName: "ARMADYL_BREW_3" });
  static SUPER_COMBAT_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_COMBAT_POTION_4" });
  static FORGOTTEN_BREW_4 = Object.assign(new HerbloreAction(), { __enumName: "FORGOTTEN_BREW_4" });
  static SUPER_ANTIFIRE_4 = Object.assign(new HerbloreAction(), { __enumName: "SUPER_ANTIFIRE_4" });
  static EXTENDED_ANTIVENOM_PLUS_4 = Object.assign(new HerbloreAction(), { __enumName: "EXTENDED_ANTIVENOM_PLUS_4" });
  static ANTIVENOM_PLUS_4 = Object.assign(new HerbloreAction(), { __enumName: "ANTIVENOM_PLUS_4" });
  static DIVINE_SUPER_COMBAT_POTION_4 = Object.assign(new HerbloreAction(), { __enumName: "DIVINE_SUPER_COMBAT_POTION_4" });
  static EXTENDED_SUPER_ANTIFIRE_4 = Object.assign(new HerbloreAction(), { __enumName: "EXTENDED_SUPER_ANTIFIRE_4" });
  name() { return this.__enumName; }
  static values() { return [HerbloreAction.GUAM_LEAF, HerbloreAction.ATTACK_POTION_3, HerbloreAction.MARRENTILL, HerbloreAction.ANTIPOISON_3, HerbloreAction.RELICYMS_BALM_3, HerbloreAction.TARROMIN, HerbloreAction.STRENGTH_POTION_3, HerbloreAction.SERUM_207_3, HerbloreAction.GUTHIX_REST_3, HerbloreAction.GUAM_TAR, HerbloreAction.HARRALANDER, HerbloreAction.COMPOST_POTION_3, HerbloreAction.RESTORE_POTION_3, HerbloreAction.RANARR_WEED, HerbloreAction.ENERGY_POTION_3, HerbloreAction.TOADFLAX, HerbloreAction.DEFENCE_POTION_3, HerbloreAction.MARRENTILL_TAR, HerbloreAction.AGILITY_POTION_3, HerbloreAction.COMBAT_POTION_3, HerbloreAction.PRAYER_POTION_3, HerbloreAction.TARROMIN_TAR, HerbloreAction.IRIT_LEAF, HerbloreAction.HARRALANDER_TAR, HerbloreAction.SUPER_ATTACK_3, HerbloreAction.AVANTOE, HerbloreAction.SUPERANTIPOISON_3, HerbloreAction.ANTI_ODOUR_SALT, HerbloreAction.FISHING_POTION_3, HerbloreAction.SUPER_ENERGY_3, HerbloreAction.HUNTER_POTION_3, HerbloreAction.KWUARM, HerbloreAction.GOADING_POTION_3, HerbloreAction.IRIT_TAR, HerbloreAction.SUPER_STRENGTH_3, HerbloreAction.HAEMOSTATIC_POULTICE, HerbloreAction.HAEMOSTATIC_DRESSING_3, HerbloreAction.MAGIC_ESSENCE_POTION_3, HerbloreAction.HUASCA, HerbloreAction.PRAYER_REGENERATION_POTION, HerbloreAction.SNAPDRAGON, HerbloreAction.WEAPON_POISON, HerbloreAction.ALCOAUGMENTATOR, HerbloreAction.LIPLACK_LIQUOR, HerbloreAction.MAMMOTHMIGHT_MIX, HerbloreAction.SUPER_FISHING_POTION_3, HerbloreAction.SUPER_RESTORE_3, HerbloreAction.MYSTIC_MANA_AMALGAM, HerbloreAction.CADANTINE, HerbloreAction.SANFEW_SERUM_3, HerbloreAction.EXTREME_ENERGY_POTION_4, HerbloreAction.SUPER_DEFENCE_3, HerbloreAction.MARLEYS_MOONLIGHT, HerbloreAction.LANTADYME, HerbloreAction.SUPER_HUNTER_POTION_3, HerbloreAction.ANTIDOTE_PLUS_4, HerbloreAction.ANTIFIRE_POTION_3, HerbloreAction.AZURE_AURA_MIX, HerbloreAction.DIVINE_SUPER_ATTACK_POTION_4, HerbloreAction.DIVINE_SUPER_DEFENCE_POTION_4, HerbloreAction.DIVINE_SUPER_STRENGTH_POTION_4, HerbloreAction.DWARF_WEED, HerbloreAction.RANGING_POTION_3, HerbloreAction.AQUALUX_AMALGAM, HerbloreAction.WEAPON_POISON_PLUS, HerbloreAction.DIVINE_RANGING_POTION_4, HerbloreAction.TORSTOL, HerbloreAction.MEGALITE_LIQUID, HerbloreAction.MAGIC_POTION_3, HerbloreAction.STAMINA_POTION_4, HerbloreAction.DIVINE_MAGIC_POTION_4, HerbloreAction.ZAMORAK_BREW_3, HerbloreAction.ANTILEECH_LOTION, HerbloreAction.ANTIDOTE_PLUS_PLUS_4, HerbloreAction.BASTION_POTION_3, HerbloreAction.BATTLEMAGE_POTION_3, HerbloreAction.SARADOMIN_BREW_3, HerbloreAction.SURGE_POTION_3, HerbloreAction.MIXALOT, HerbloreAction.WEAPON_POISON_PLUS_PLUS, HerbloreAction.EXTENDED_ANTIFIRE_4, HerbloreAction.EXTENDED_STAMINA_POTION_4, HerbloreAction.ANCIENT_BREW_4, HerbloreAction.DIVINE_BASTION_POTION_4, HerbloreAction.DIVINE_BATTLEMAGE_POTION_4, HerbloreAction.ANTIVENOM_4, HerbloreAction.MENAPHITE_REMEDY_3, HerbloreAction.ARMADYL_BREW_3, HerbloreAction.SUPER_COMBAT_POTION_4, HerbloreAction.FORGOTTEN_BREW_4, HerbloreAction.SUPER_ANTIFIRE_4, HerbloreAction.EXTENDED_ANTIVENOM_PLUS_4, HerbloreAction.ANTIVENOM_PLUS_4, HerbloreAction.DIVINE_SUPER_COMBAT_POTION_4, HerbloreAction.EXTENDED_SUPER_ANTIFIRE_4]; }

  itemId = 0;
  level = 0;
  xp;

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

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbloreAction.__clinitDone) return;
    HerbloreAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

