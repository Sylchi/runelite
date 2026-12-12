import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class VarPlayer {
  static __f_CANNON_STATE_done = false;
  static get CANNON_STATE() {
    if (!VarPlayer.__f_CANNON_STATE_done) { VarPlayer.__f_CANNON_STATE_done = true; VarPlayer.__f_CANNON_STATE = 2; }
    return VarPlayer.__f_CANNON_STATE;
  }
  static set CANNON_STATE(v) { VarPlayer.__f_CANNON_STATE = v; VarPlayer.__f_CANNON_STATE_done = true; }
  static __f_CANNON_AMMO_done = false;
  static get CANNON_AMMO() {
    if (!VarPlayer.__f_CANNON_AMMO_done) { VarPlayer.__f_CANNON_AMMO_done = true; VarPlayer.__f_CANNON_AMMO = 3; }
    return VarPlayer.__f_CANNON_AMMO;
  }
  static set CANNON_AMMO(v) { VarPlayer.__f_CANNON_AMMO = v; VarPlayer.__f_CANNON_AMMO_done = true; }
  static __f_CANNON_COORD_done = false;
  static get CANNON_COORD() {
    if (!VarPlayer.__f_CANNON_COORD_done) { VarPlayer.__f_CANNON_COORD_done = true; VarPlayer.__f_CANNON_COORD = 4; }
    return VarPlayer.__f_CANNON_COORD;
  }
  static set CANNON_COORD(v) { VarPlayer.__f_CANNON_COORD = v; VarPlayer.__f_CANNON_COORD_done = true; }
  static __f_ATTACK_STYLE_done = false;
  static get ATTACK_STYLE() {
    if (!VarPlayer.__f_ATTACK_STYLE_done) { VarPlayer.__f_ATTACK_STYLE_done = true; VarPlayer.__f_ATTACK_STYLE = 43; }
    return VarPlayer.__f_ATTACK_STYLE;
  }
  static set ATTACK_STYLE(v) { VarPlayer.__f_ATTACK_STYLE = v; VarPlayer.__f_ATTACK_STYLE_done = true; }
  static __f_QUEST_POINTS_done = false;
  static get QUEST_POINTS() {
    if (!VarPlayer.__f_QUEST_POINTS_done) { VarPlayer.__f_QUEST_POINTS_done = true; VarPlayer.__f_QUEST_POINTS = 101; }
    return VarPlayer.__f_QUEST_POINTS;
  }
  static set QUEST_POINTS(v) { VarPlayer.__f_QUEST_POINTS = v; VarPlayer.__f_QUEST_POINTS_done = true; }
  static __f_DISEASE_VALUE_done = false;
  static get DISEASE_VALUE() {
    if (!VarPlayer.__f_DISEASE_VALUE_done) { VarPlayer.__f_DISEASE_VALUE_done = true; VarPlayer.__f_DISEASE_VALUE = 456; }
    return VarPlayer.__f_DISEASE_VALUE;
  }
  static set DISEASE_VALUE(v) { VarPlayer.__f_DISEASE_VALUE = v; VarPlayer.__f_DISEASE_VALUE_done = true; }
  static __f_BANK_TAB_done = false;
  static get BANK_TAB() {
    if (!VarPlayer.__f_BANK_TAB_done) { VarPlayer.__f_BANK_TAB_done = true; VarPlayer.__f_BANK_TAB = 115; }
    return VarPlayer.__f_BANK_TAB;
  }
  static set BANK_TAB(v) { VarPlayer.__f_BANK_TAB = v; VarPlayer.__f_BANK_TAB_done = true; }
  static __f_MEMBERSHIP_DAYS_done = false;
  static get MEMBERSHIP_DAYS() {
    if (!VarPlayer.__f_MEMBERSHIP_DAYS_done) { VarPlayer.__f_MEMBERSHIP_DAYS_done = true; VarPlayer.__f_MEMBERSHIP_DAYS = 1780; }
    return VarPlayer.__f_MEMBERSHIP_DAYS;
  }
  static set MEMBERSHIP_DAYS(v) { VarPlayer.__f_MEMBERSHIP_DAYS = v; VarPlayer.__f_MEMBERSHIP_DAYS_done = true; }
  static __f_SPECIAL_ATTACK_PERCENT_done = false;
  static get SPECIAL_ATTACK_PERCENT() {
    if (!VarPlayer.__f_SPECIAL_ATTACK_PERCENT_done) { VarPlayer.__f_SPECIAL_ATTACK_PERCENT_done = true; VarPlayer.__f_SPECIAL_ATTACK_PERCENT = 300; }
    return VarPlayer.__f_SPECIAL_ATTACK_PERCENT;
  }
  static set SPECIAL_ATTACK_PERCENT(v) { VarPlayer.__f_SPECIAL_ATTACK_PERCENT = v; VarPlayer.__f_SPECIAL_ATTACK_PERCENT_done = true; }
  static __f_SPECIAL_ATTACK_ENABLED_done = false;
  static get SPECIAL_ATTACK_ENABLED() {
    if (!VarPlayer.__f_SPECIAL_ATTACK_ENABLED_done) { VarPlayer.__f_SPECIAL_ATTACK_ENABLED_done = true; VarPlayer.__f_SPECIAL_ATTACK_ENABLED = 301; }
    return VarPlayer.__f_SPECIAL_ATTACK_ENABLED;
  }
  static set SPECIAL_ATTACK_ENABLED(v) { VarPlayer.__f_SPECIAL_ATTACK_ENABLED = v; VarPlayer.__f_SPECIAL_ATTACK_ENABLED_done = true; }
  static __f_IN_RAID_PARTY_done = false;
  static get IN_RAID_PARTY() {
    if (!VarPlayer.__f_IN_RAID_PARTY_done) { VarPlayer.__f_IN_RAID_PARTY_done = true; VarPlayer.__f_IN_RAID_PARTY = 1427; }
    return VarPlayer.__f_IN_RAID_PARTY;
  }
  static set IN_RAID_PARTY(v) { VarPlayer.__f_IN_RAID_PARTY = v; VarPlayer.__f_IN_RAID_PARTY_done = true; }
  static __f_NMZ_REWARD_POINTS_done = false;
  static get NMZ_REWARD_POINTS() {
    if (!VarPlayer.__f_NMZ_REWARD_POINTS_done) { VarPlayer.__f_NMZ_REWARD_POINTS_done = true; VarPlayer.__f_NMZ_REWARD_POINTS = 1060; }
    return VarPlayer.__f_NMZ_REWARD_POINTS;
  }
  static set NMZ_REWARD_POINTS(v) { VarPlayer.__f_NMZ_REWARD_POINTS = v; VarPlayer.__f_NMZ_REWARD_POINTS_done = true; }
  static __f_POISON_done = false;
  static get POISON() {
    if (!VarPlayer.__f_POISON_done) { VarPlayer.__f_POISON_done = true; VarPlayer.__f_POISON = 102; }
    return VarPlayer.__f_POISON;
  }
  static set POISON(v) { VarPlayer.__f_POISON = v; VarPlayer.__f_POISON_done = true; }
  static __f_THRONE_OF_MISCELLANIA_done = false;
  static get THRONE_OF_MISCELLANIA() {
    if (!VarPlayer.__f_THRONE_OF_MISCELLANIA_done) { VarPlayer.__f_THRONE_OF_MISCELLANIA_done = true; VarPlayer.__f_THRONE_OF_MISCELLANIA = 359; }
    return VarPlayer.__f_THRONE_OF_MISCELLANIA;
  }
  static set THRONE_OF_MISCELLANIA(v) { VarPlayer.__f_THRONE_OF_MISCELLANIA = v; VarPlayer.__f_THRONE_OF_MISCELLANIA_done = true; }
  static __f_CURRENT_GE_ITEM_done = false;
  static get CURRENT_GE_ITEM() {
    if (!VarPlayer.__f_CURRENT_GE_ITEM_done) { VarPlayer.__f_CURRENT_GE_ITEM_done = true; VarPlayer.__f_CURRENT_GE_ITEM = 1151; }
    return VarPlayer.__f_CURRENT_GE_ITEM;
  }
  static set CURRENT_GE_ITEM(v) { VarPlayer.__f_CURRENT_GE_ITEM = v; VarPlayer.__f_CURRENT_GE_ITEM_done = true; }
  static __f_ATTACK_GOAL_START_done = false;
  static get ATTACK_GOAL_START() {
    if (!VarPlayer.__f_ATTACK_GOAL_START_done) { VarPlayer.__f_ATTACK_GOAL_START_done = true; VarPlayer.__f_ATTACK_GOAL_START = 1229; }
    return VarPlayer.__f_ATTACK_GOAL_START;
  }
  static set ATTACK_GOAL_START(v) { VarPlayer.__f_ATTACK_GOAL_START = v; VarPlayer.__f_ATTACK_GOAL_START_done = true; }
  static __f_STRENGTH_GOAL_START_done = false;
  static get STRENGTH_GOAL_START() {
    if (!VarPlayer.__f_STRENGTH_GOAL_START_done) { VarPlayer.__f_STRENGTH_GOAL_START_done = true; VarPlayer.__f_STRENGTH_GOAL_START = 1230; }
    return VarPlayer.__f_STRENGTH_GOAL_START;
  }
  static set STRENGTH_GOAL_START(v) { VarPlayer.__f_STRENGTH_GOAL_START = v; VarPlayer.__f_STRENGTH_GOAL_START_done = true; }
  static __f_RANGED_GOAL_START_done = false;
  static get RANGED_GOAL_START() {
    if (!VarPlayer.__f_RANGED_GOAL_START_done) { VarPlayer.__f_RANGED_GOAL_START_done = true; VarPlayer.__f_RANGED_GOAL_START = 1231; }
    return VarPlayer.__f_RANGED_GOAL_START;
  }
  static set RANGED_GOAL_START(v) { VarPlayer.__f_RANGED_GOAL_START = v; VarPlayer.__f_RANGED_GOAL_START_done = true; }
  static __f_MAGIC_GOAL_START_done = false;
  static get MAGIC_GOAL_START() {
    if (!VarPlayer.__f_MAGIC_GOAL_START_done) { VarPlayer.__f_MAGIC_GOAL_START_done = true; VarPlayer.__f_MAGIC_GOAL_START = 1232; }
    return VarPlayer.__f_MAGIC_GOAL_START;
  }
  static set MAGIC_GOAL_START(v) { VarPlayer.__f_MAGIC_GOAL_START = v; VarPlayer.__f_MAGIC_GOAL_START_done = true; }
  static __f_DEFENCE_GOAL_START_done = false;
  static get DEFENCE_GOAL_START() {
    if (!VarPlayer.__f_DEFENCE_GOAL_START_done) { VarPlayer.__f_DEFENCE_GOAL_START_done = true; VarPlayer.__f_DEFENCE_GOAL_START = 1233; }
    return VarPlayer.__f_DEFENCE_GOAL_START;
  }
  static set DEFENCE_GOAL_START(v) { VarPlayer.__f_DEFENCE_GOAL_START = v; VarPlayer.__f_DEFENCE_GOAL_START_done = true; }
  static __f_HITPOINTS_GOAL_START_done = false;
  static get HITPOINTS_GOAL_START() {
    if (!VarPlayer.__f_HITPOINTS_GOAL_START_done) { VarPlayer.__f_HITPOINTS_GOAL_START_done = true; VarPlayer.__f_HITPOINTS_GOAL_START = 1234; }
    return VarPlayer.__f_HITPOINTS_GOAL_START;
  }
  static set HITPOINTS_GOAL_START(v) { VarPlayer.__f_HITPOINTS_GOAL_START = v; VarPlayer.__f_HITPOINTS_GOAL_START_done = true; }
  static __f_PRAYER_GOAL_START_done = false;
  static get PRAYER_GOAL_START() {
    if (!VarPlayer.__f_PRAYER_GOAL_START_done) { VarPlayer.__f_PRAYER_GOAL_START_done = true; VarPlayer.__f_PRAYER_GOAL_START = 1235; }
    return VarPlayer.__f_PRAYER_GOAL_START;
  }
  static set PRAYER_GOAL_START(v) { VarPlayer.__f_PRAYER_GOAL_START = v; VarPlayer.__f_PRAYER_GOAL_START_done = true; }
  static __f_AGILITY_GOAL_START_done = false;
  static get AGILITY_GOAL_START() {
    if (!VarPlayer.__f_AGILITY_GOAL_START_done) { VarPlayer.__f_AGILITY_GOAL_START_done = true; VarPlayer.__f_AGILITY_GOAL_START = 1236; }
    return VarPlayer.__f_AGILITY_GOAL_START;
  }
  static set AGILITY_GOAL_START(v) { VarPlayer.__f_AGILITY_GOAL_START = v; VarPlayer.__f_AGILITY_GOAL_START_done = true; }
  static __f_HERBLORE_GOAL_START_done = false;
  static get HERBLORE_GOAL_START() {
    if (!VarPlayer.__f_HERBLORE_GOAL_START_done) { VarPlayer.__f_HERBLORE_GOAL_START_done = true; VarPlayer.__f_HERBLORE_GOAL_START = 1237; }
    return VarPlayer.__f_HERBLORE_GOAL_START;
  }
  static set HERBLORE_GOAL_START(v) { VarPlayer.__f_HERBLORE_GOAL_START = v; VarPlayer.__f_HERBLORE_GOAL_START_done = true; }
  static __f_THIEVING_GOAL_START_done = false;
  static get THIEVING_GOAL_START() {
    if (!VarPlayer.__f_THIEVING_GOAL_START_done) { VarPlayer.__f_THIEVING_GOAL_START_done = true; VarPlayer.__f_THIEVING_GOAL_START = 1238; }
    return VarPlayer.__f_THIEVING_GOAL_START;
  }
  static set THIEVING_GOAL_START(v) { VarPlayer.__f_THIEVING_GOAL_START = v; VarPlayer.__f_THIEVING_GOAL_START_done = true; }
  static __f_CRAFTING_GOAL_START_done = false;
  static get CRAFTING_GOAL_START() {
    if (!VarPlayer.__f_CRAFTING_GOAL_START_done) { VarPlayer.__f_CRAFTING_GOAL_START_done = true; VarPlayer.__f_CRAFTING_GOAL_START = 1239; }
    return VarPlayer.__f_CRAFTING_GOAL_START;
  }
  static set CRAFTING_GOAL_START(v) { VarPlayer.__f_CRAFTING_GOAL_START = v; VarPlayer.__f_CRAFTING_GOAL_START_done = true; }
  static __f_RUNECRAFT_GOAL_START_done = false;
  static get RUNECRAFT_GOAL_START() {
    if (!VarPlayer.__f_RUNECRAFT_GOAL_START_done) { VarPlayer.__f_RUNECRAFT_GOAL_START_done = true; VarPlayer.__f_RUNECRAFT_GOAL_START = 1240; }
    return VarPlayer.__f_RUNECRAFT_GOAL_START;
  }
  static set RUNECRAFT_GOAL_START(v) { VarPlayer.__f_RUNECRAFT_GOAL_START = v; VarPlayer.__f_RUNECRAFT_GOAL_START_done = true; }
  static __f_MINING_GOAL_START_done = false;
  static get MINING_GOAL_START() {
    if (!VarPlayer.__f_MINING_GOAL_START_done) { VarPlayer.__f_MINING_GOAL_START_done = true; VarPlayer.__f_MINING_GOAL_START = 1241; }
    return VarPlayer.__f_MINING_GOAL_START;
  }
  static set MINING_GOAL_START(v) { VarPlayer.__f_MINING_GOAL_START = v; VarPlayer.__f_MINING_GOAL_START_done = true; }
  static __f_SMITHING_GOAL_START_done = false;
  static get SMITHING_GOAL_START() {
    if (!VarPlayer.__f_SMITHING_GOAL_START_done) { VarPlayer.__f_SMITHING_GOAL_START_done = true; VarPlayer.__f_SMITHING_GOAL_START = 1242; }
    return VarPlayer.__f_SMITHING_GOAL_START;
  }
  static set SMITHING_GOAL_START(v) { VarPlayer.__f_SMITHING_GOAL_START = v; VarPlayer.__f_SMITHING_GOAL_START_done = true; }
  static __f_FISHING_GOAL_START_done = false;
  static get FISHING_GOAL_START() {
    if (!VarPlayer.__f_FISHING_GOAL_START_done) { VarPlayer.__f_FISHING_GOAL_START_done = true; VarPlayer.__f_FISHING_GOAL_START = 1243; }
    return VarPlayer.__f_FISHING_GOAL_START;
  }
  static set FISHING_GOAL_START(v) { VarPlayer.__f_FISHING_GOAL_START = v; VarPlayer.__f_FISHING_GOAL_START_done = true; }
  static __f_COOKING_GOAL_START_done = false;
  static get COOKING_GOAL_START() {
    if (!VarPlayer.__f_COOKING_GOAL_START_done) { VarPlayer.__f_COOKING_GOAL_START_done = true; VarPlayer.__f_COOKING_GOAL_START = 1244; }
    return VarPlayer.__f_COOKING_GOAL_START;
  }
  static set COOKING_GOAL_START(v) { VarPlayer.__f_COOKING_GOAL_START = v; VarPlayer.__f_COOKING_GOAL_START_done = true; }
  static __f_FIREMAKING_GOAL_START_done = false;
  static get FIREMAKING_GOAL_START() {
    if (!VarPlayer.__f_FIREMAKING_GOAL_START_done) { VarPlayer.__f_FIREMAKING_GOAL_START_done = true; VarPlayer.__f_FIREMAKING_GOAL_START = 1245; }
    return VarPlayer.__f_FIREMAKING_GOAL_START;
  }
  static set FIREMAKING_GOAL_START(v) { VarPlayer.__f_FIREMAKING_GOAL_START = v; VarPlayer.__f_FIREMAKING_GOAL_START_done = true; }
  static __f_WOODCUTTING_GOAL_START_done = false;
  static get WOODCUTTING_GOAL_START() {
    if (!VarPlayer.__f_WOODCUTTING_GOAL_START_done) { VarPlayer.__f_WOODCUTTING_GOAL_START_done = true; VarPlayer.__f_WOODCUTTING_GOAL_START = 1246; }
    return VarPlayer.__f_WOODCUTTING_GOAL_START;
  }
  static set WOODCUTTING_GOAL_START(v) { VarPlayer.__f_WOODCUTTING_GOAL_START = v; VarPlayer.__f_WOODCUTTING_GOAL_START_done = true; }
  static __f_FLETCHING_GOAL_START_done = false;
  static get FLETCHING_GOAL_START() {
    if (!VarPlayer.__f_FLETCHING_GOAL_START_done) { VarPlayer.__f_FLETCHING_GOAL_START_done = true; VarPlayer.__f_FLETCHING_GOAL_START = 1247; }
    return VarPlayer.__f_FLETCHING_GOAL_START;
  }
  static set FLETCHING_GOAL_START(v) { VarPlayer.__f_FLETCHING_GOAL_START = v; VarPlayer.__f_FLETCHING_GOAL_START_done = true; }
  static __f_SLAYER_GOAL_START_done = false;
  static get SLAYER_GOAL_START() {
    if (!VarPlayer.__f_SLAYER_GOAL_START_done) { VarPlayer.__f_SLAYER_GOAL_START_done = true; VarPlayer.__f_SLAYER_GOAL_START = 1248; }
    return VarPlayer.__f_SLAYER_GOAL_START;
  }
  static set SLAYER_GOAL_START(v) { VarPlayer.__f_SLAYER_GOAL_START = v; VarPlayer.__f_SLAYER_GOAL_START_done = true; }
  static __f_FARMING_GOAL_START_done = false;
  static get FARMING_GOAL_START() {
    if (!VarPlayer.__f_FARMING_GOAL_START_done) { VarPlayer.__f_FARMING_GOAL_START_done = true; VarPlayer.__f_FARMING_GOAL_START = 1249; }
    return VarPlayer.__f_FARMING_GOAL_START;
  }
  static set FARMING_GOAL_START(v) { VarPlayer.__f_FARMING_GOAL_START = v; VarPlayer.__f_FARMING_GOAL_START_done = true; }
  static __f_CONSTRUCTION_GOAL_START_done = false;
  static get CONSTRUCTION_GOAL_START() {
    if (!VarPlayer.__f_CONSTRUCTION_GOAL_START_done) { VarPlayer.__f_CONSTRUCTION_GOAL_START_done = true; VarPlayer.__f_CONSTRUCTION_GOAL_START = 1250; }
    return VarPlayer.__f_CONSTRUCTION_GOAL_START;
  }
  static set CONSTRUCTION_GOAL_START(v) { VarPlayer.__f_CONSTRUCTION_GOAL_START = v; VarPlayer.__f_CONSTRUCTION_GOAL_START_done = true; }
  static __f_HUNTER_GOAL_START_done = false;
  static get HUNTER_GOAL_START() {
    if (!VarPlayer.__f_HUNTER_GOAL_START_done) { VarPlayer.__f_HUNTER_GOAL_START_done = true; VarPlayer.__f_HUNTER_GOAL_START = 1251; }
    return VarPlayer.__f_HUNTER_GOAL_START;
  }
  static set HUNTER_GOAL_START(v) { VarPlayer.__f_HUNTER_GOAL_START = v; VarPlayer.__f_HUNTER_GOAL_START_done = true; }
  static __f_ATTACK_GOAL_END_done = false;
  static get ATTACK_GOAL_END() {
    if (!VarPlayer.__f_ATTACK_GOAL_END_done) { VarPlayer.__f_ATTACK_GOAL_END_done = true; VarPlayer.__f_ATTACK_GOAL_END = 1253; }
    return VarPlayer.__f_ATTACK_GOAL_END;
  }
  static set ATTACK_GOAL_END(v) { VarPlayer.__f_ATTACK_GOAL_END = v; VarPlayer.__f_ATTACK_GOAL_END_done = true; }
  static __f_STRENGTH_GOAL_END_done = false;
  static get STRENGTH_GOAL_END() {
    if (!VarPlayer.__f_STRENGTH_GOAL_END_done) { VarPlayer.__f_STRENGTH_GOAL_END_done = true; VarPlayer.__f_STRENGTH_GOAL_END = 1254; }
    return VarPlayer.__f_STRENGTH_GOAL_END;
  }
  static set STRENGTH_GOAL_END(v) { VarPlayer.__f_STRENGTH_GOAL_END = v; VarPlayer.__f_STRENGTH_GOAL_END_done = true; }
  static __f_RANGED_GOAL_END_done = false;
  static get RANGED_GOAL_END() {
    if (!VarPlayer.__f_RANGED_GOAL_END_done) { VarPlayer.__f_RANGED_GOAL_END_done = true; VarPlayer.__f_RANGED_GOAL_END = 1255; }
    return VarPlayer.__f_RANGED_GOAL_END;
  }
  static set RANGED_GOAL_END(v) { VarPlayer.__f_RANGED_GOAL_END = v; VarPlayer.__f_RANGED_GOAL_END_done = true; }
  static __f_MAGIC_GOAL_END_done = false;
  static get MAGIC_GOAL_END() {
    if (!VarPlayer.__f_MAGIC_GOAL_END_done) { VarPlayer.__f_MAGIC_GOAL_END_done = true; VarPlayer.__f_MAGIC_GOAL_END = 1256; }
    return VarPlayer.__f_MAGIC_GOAL_END;
  }
  static set MAGIC_GOAL_END(v) { VarPlayer.__f_MAGIC_GOAL_END = v; VarPlayer.__f_MAGIC_GOAL_END_done = true; }
  static __f_DEFENCE_GOAL_END_done = false;
  static get DEFENCE_GOAL_END() {
    if (!VarPlayer.__f_DEFENCE_GOAL_END_done) { VarPlayer.__f_DEFENCE_GOAL_END_done = true; VarPlayer.__f_DEFENCE_GOAL_END = 1257; }
    return VarPlayer.__f_DEFENCE_GOAL_END;
  }
  static set DEFENCE_GOAL_END(v) { VarPlayer.__f_DEFENCE_GOAL_END = v; VarPlayer.__f_DEFENCE_GOAL_END_done = true; }
  static __f_HITPOINTS_GOAL_END_done = false;
  static get HITPOINTS_GOAL_END() {
    if (!VarPlayer.__f_HITPOINTS_GOAL_END_done) { VarPlayer.__f_HITPOINTS_GOAL_END_done = true; VarPlayer.__f_HITPOINTS_GOAL_END = 1258; }
    return VarPlayer.__f_HITPOINTS_GOAL_END;
  }
  static set HITPOINTS_GOAL_END(v) { VarPlayer.__f_HITPOINTS_GOAL_END = v; VarPlayer.__f_HITPOINTS_GOAL_END_done = true; }
  static __f_PRAYER_GOAL_END_done = false;
  static get PRAYER_GOAL_END() {
    if (!VarPlayer.__f_PRAYER_GOAL_END_done) { VarPlayer.__f_PRAYER_GOAL_END_done = true; VarPlayer.__f_PRAYER_GOAL_END = 1259; }
    return VarPlayer.__f_PRAYER_GOAL_END;
  }
  static set PRAYER_GOAL_END(v) { VarPlayer.__f_PRAYER_GOAL_END = v; VarPlayer.__f_PRAYER_GOAL_END_done = true; }
  static __f_AGILITY_GOAL_END_done = false;
  static get AGILITY_GOAL_END() {
    if (!VarPlayer.__f_AGILITY_GOAL_END_done) { VarPlayer.__f_AGILITY_GOAL_END_done = true; VarPlayer.__f_AGILITY_GOAL_END = 1260; }
    return VarPlayer.__f_AGILITY_GOAL_END;
  }
  static set AGILITY_GOAL_END(v) { VarPlayer.__f_AGILITY_GOAL_END = v; VarPlayer.__f_AGILITY_GOAL_END_done = true; }
  static __f_HERBLORE_GOAL_END_done = false;
  static get HERBLORE_GOAL_END() {
    if (!VarPlayer.__f_HERBLORE_GOAL_END_done) { VarPlayer.__f_HERBLORE_GOAL_END_done = true; VarPlayer.__f_HERBLORE_GOAL_END = 1261; }
    return VarPlayer.__f_HERBLORE_GOAL_END;
  }
  static set HERBLORE_GOAL_END(v) { VarPlayer.__f_HERBLORE_GOAL_END = v; VarPlayer.__f_HERBLORE_GOAL_END_done = true; }
  static __f_THIEVING_GOAL_END_done = false;
  static get THIEVING_GOAL_END() {
    if (!VarPlayer.__f_THIEVING_GOAL_END_done) { VarPlayer.__f_THIEVING_GOAL_END_done = true; VarPlayer.__f_THIEVING_GOAL_END = 1262; }
    return VarPlayer.__f_THIEVING_GOAL_END;
  }
  static set THIEVING_GOAL_END(v) { VarPlayer.__f_THIEVING_GOAL_END = v; VarPlayer.__f_THIEVING_GOAL_END_done = true; }
  static __f_CRAFTING_GOAL_END_done = false;
  static get CRAFTING_GOAL_END() {
    if (!VarPlayer.__f_CRAFTING_GOAL_END_done) { VarPlayer.__f_CRAFTING_GOAL_END_done = true; VarPlayer.__f_CRAFTING_GOAL_END = 1263; }
    return VarPlayer.__f_CRAFTING_GOAL_END;
  }
  static set CRAFTING_GOAL_END(v) { VarPlayer.__f_CRAFTING_GOAL_END = v; VarPlayer.__f_CRAFTING_GOAL_END_done = true; }
  static __f_RUNECRAFT_GOAL_END_done = false;
  static get RUNECRAFT_GOAL_END() {
    if (!VarPlayer.__f_RUNECRAFT_GOAL_END_done) { VarPlayer.__f_RUNECRAFT_GOAL_END_done = true; VarPlayer.__f_RUNECRAFT_GOAL_END = 1264; }
    return VarPlayer.__f_RUNECRAFT_GOAL_END;
  }
  static set RUNECRAFT_GOAL_END(v) { VarPlayer.__f_RUNECRAFT_GOAL_END = v; VarPlayer.__f_RUNECRAFT_GOAL_END_done = true; }
  static __f_MINING_GOAL_END_done = false;
  static get MINING_GOAL_END() {
    if (!VarPlayer.__f_MINING_GOAL_END_done) { VarPlayer.__f_MINING_GOAL_END_done = true; VarPlayer.__f_MINING_GOAL_END = 1265; }
    return VarPlayer.__f_MINING_GOAL_END;
  }
  static set MINING_GOAL_END(v) { VarPlayer.__f_MINING_GOAL_END = v; VarPlayer.__f_MINING_GOAL_END_done = true; }
  static __f_SMITHING_GOAL_END_done = false;
  static get SMITHING_GOAL_END() {
    if (!VarPlayer.__f_SMITHING_GOAL_END_done) { VarPlayer.__f_SMITHING_GOAL_END_done = true; VarPlayer.__f_SMITHING_GOAL_END = 1266; }
    return VarPlayer.__f_SMITHING_GOAL_END;
  }
  static set SMITHING_GOAL_END(v) { VarPlayer.__f_SMITHING_GOAL_END = v; VarPlayer.__f_SMITHING_GOAL_END_done = true; }
  static __f_FISHING_GOAL_END_done = false;
  static get FISHING_GOAL_END() {
    if (!VarPlayer.__f_FISHING_GOAL_END_done) { VarPlayer.__f_FISHING_GOAL_END_done = true; VarPlayer.__f_FISHING_GOAL_END = 1267; }
    return VarPlayer.__f_FISHING_GOAL_END;
  }
  static set FISHING_GOAL_END(v) { VarPlayer.__f_FISHING_GOAL_END = v; VarPlayer.__f_FISHING_GOAL_END_done = true; }
  static __f_COOKING_GOAL_END_done = false;
  static get COOKING_GOAL_END() {
    if (!VarPlayer.__f_COOKING_GOAL_END_done) { VarPlayer.__f_COOKING_GOAL_END_done = true; VarPlayer.__f_COOKING_GOAL_END = 1268; }
    return VarPlayer.__f_COOKING_GOAL_END;
  }
  static set COOKING_GOAL_END(v) { VarPlayer.__f_COOKING_GOAL_END = v; VarPlayer.__f_COOKING_GOAL_END_done = true; }
  static __f_FIREMAKING_GOAL_END_done = false;
  static get FIREMAKING_GOAL_END() {
    if (!VarPlayer.__f_FIREMAKING_GOAL_END_done) { VarPlayer.__f_FIREMAKING_GOAL_END_done = true; VarPlayer.__f_FIREMAKING_GOAL_END = 1269; }
    return VarPlayer.__f_FIREMAKING_GOAL_END;
  }
  static set FIREMAKING_GOAL_END(v) { VarPlayer.__f_FIREMAKING_GOAL_END = v; VarPlayer.__f_FIREMAKING_GOAL_END_done = true; }
  static __f_WOODCUTTING_GOAL_END_done = false;
  static get WOODCUTTING_GOAL_END() {
    if (!VarPlayer.__f_WOODCUTTING_GOAL_END_done) { VarPlayer.__f_WOODCUTTING_GOAL_END_done = true; VarPlayer.__f_WOODCUTTING_GOAL_END = 1270; }
    return VarPlayer.__f_WOODCUTTING_GOAL_END;
  }
  static set WOODCUTTING_GOAL_END(v) { VarPlayer.__f_WOODCUTTING_GOAL_END = v; VarPlayer.__f_WOODCUTTING_GOAL_END_done = true; }
  static __f_FLETCHING_GOAL_END_done = false;
  static get FLETCHING_GOAL_END() {
    if (!VarPlayer.__f_FLETCHING_GOAL_END_done) { VarPlayer.__f_FLETCHING_GOAL_END_done = true; VarPlayer.__f_FLETCHING_GOAL_END = 1271; }
    return VarPlayer.__f_FLETCHING_GOAL_END;
  }
  static set FLETCHING_GOAL_END(v) { VarPlayer.__f_FLETCHING_GOAL_END = v; VarPlayer.__f_FLETCHING_GOAL_END_done = true; }
  static __f_SLAYER_GOAL_END_done = false;
  static get SLAYER_GOAL_END() {
    if (!VarPlayer.__f_SLAYER_GOAL_END_done) { VarPlayer.__f_SLAYER_GOAL_END_done = true; VarPlayer.__f_SLAYER_GOAL_END = 1272; }
    return VarPlayer.__f_SLAYER_GOAL_END;
  }
  static set SLAYER_GOAL_END(v) { VarPlayer.__f_SLAYER_GOAL_END = v; VarPlayer.__f_SLAYER_GOAL_END_done = true; }
  static __f_FARMING_GOAL_END_done = false;
  static get FARMING_GOAL_END() {
    if (!VarPlayer.__f_FARMING_GOAL_END_done) { VarPlayer.__f_FARMING_GOAL_END_done = true; VarPlayer.__f_FARMING_GOAL_END = 1273; }
    return VarPlayer.__f_FARMING_GOAL_END;
  }
  static set FARMING_GOAL_END(v) { VarPlayer.__f_FARMING_GOAL_END = v; VarPlayer.__f_FARMING_GOAL_END_done = true; }
  static __f_CONSTRUCTION_GOAL_END_done = false;
  static get CONSTRUCTION_GOAL_END() {
    if (!VarPlayer.__f_CONSTRUCTION_GOAL_END_done) { VarPlayer.__f_CONSTRUCTION_GOAL_END_done = true; VarPlayer.__f_CONSTRUCTION_GOAL_END = 1274; }
    return VarPlayer.__f_CONSTRUCTION_GOAL_END;
  }
  static set CONSTRUCTION_GOAL_END(v) { VarPlayer.__f_CONSTRUCTION_GOAL_END = v; VarPlayer.__f_CONSTRUCTION_GOAL_END_done = true; }
  static __f_HUNTER_GOAL_END_done = false;
  static get HUNTER_GOAL_END() {
    if (!VarPlayer.__f_HUNTER_GOAL_END_done) { VarPlayer.__f_HUNTER_GOAL_END_done = true; VarPlayer.__f_HUNTER_GOAL_END = 1275; }
    return VarPlayer.__f_HUNTER_GOAL_END;
  }
  static set HUNTER_GOAL_END(v) { VarPlayer.__f_HUNTER_GOAL_END = v; VarPlayer.__f_HUNTER_GOAL_END_done = true; }
  static __f_BIRD_HOUSE_MEADOW_NORTH_done = false;
  static get BIRD_HOUSE_MEADOW_NORTH() {
    if (!VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH_done) { VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH_done = true; VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH = 1626; }
    return VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH;
  }
  static set BIRD_HOUSE_MEADOW_NORTH(v) { VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH = v; VarPlayer.__f_BIRD_HOUSE_MEADOW_NORTH_done = true; }
  static __f_BIRD_HOUSE_MEADOW_SOUTH_done = false;
  static get BIRD_HOUSE_MEADOW_SOUTH() {
    if (!VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH_done) { VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH_done = true; VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH = 1627; }
    return VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH;
  }
  static set BIRD_HOUSE_MEADOW_SOUTH(v) { VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH = v; VarPlayer.__f_BIRD_HOUSE_MEADOW_SOUTH_done = true; }
  static __f_BIRD_HOUSE_VALLEY_NORTH_done = false;
  static get BIRD_HOUSE_VALLEY_NORTH() {
    if (!VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH_done) { VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH_done = true; VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH = 1628; }
    return VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH;
  }
  static set BIRD_HOUSE_VALLEY_NORTH(v) { VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH = v; VarPlayer.__f_BIRD_HOUSE_VALLEY_NORTH_done = true; }
  static __f_BIRD_HOUSE_VALLEY_SOUTH_done = false;
  static get BIRD_HOUSE_VALLEY_SOUTH() {
    if (!VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH_done) { VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH_done = true; VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH = 1629; }
    return VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH;
  }
  static set BIRD_HOUSE_VALLEY_SOUTH(v) { VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH = v; VarPlayer.__f_BIRD_HOUSE_VALLEY_SOUTH_done = true; }
  static __f_SLAYER_UNLOCK_1_done = false;
  static get SLAYER_UNLOCK_1() {
    if (!VarPlayer.__f_SLAYER_UNLOCK_1_done) { VarPlayer.__f_SLAYER_UNLOCK_1_done = true; VarPlayer.__f_SLAYER_UNLOCK_1 = 1076; }
    return VarPlayer.__f_SLAYER_UNLOCK_1;
  }
  static set SLAYER_UNLOCK_1(v) { VarPlayer.__f_SLAYER_UNLOCK_1 = v; VarPlayer.__f_SLAYER_UNLOCK_1_done = true; }
  static __f_SLAYER_UNLOCK_2_done = false;
  static get SLAYER_UNLOCK_2() {
    if (!VarPlayer.__f_SLAYER_UNLOCK_2_done) { VarPlayer.__f_SLAYER_UNLOCK_2_done = true; VarPlayer.__f_SLAYER_UNLOCK_2 = 1344; }
    return VarPlayer.__f_SLAYER_UNLOCK_2;
  }
  static set SLAYER_UNLOCK_2(v) { VarPlayer.__f_SLAYER_UNLOCK_2 = v; VarPlayer.__f_SLAYER_UNLOCK_2_done = true; }
  static __f_MUSIC_VOLUME_done = false;
  static get MUSIC_VOLUME() {
    if (!VarPlayer.__f_MUSIC_VOLUME_done) { VarPlayer.__f_MUSIC_VOLUME_done = true; VarPlayer.__f_MUSIC_VOLUME = 168; }
    return VarPlayer.__f_MUSIC_VOLUME;
  }
  static set MUSIC_VOLUME(v) { VarPlayer.__f_MUSIC_VOLUME = v; VarPlayer.__f_MUSIC_VOLUME_done = true; }
  static __f_SOUND_EFFECT_VOLUME_done = false;
  static get SOUND_EFFECT_VOLUME() {
    if (!VarPlayer.__f_SOUND_EFFECT_VOLUME_done) { VarPlayer.__f_SOUND_EFFECT_VOLUME_done = true; VarPlayer.__f_SOUND_EFFECT_VOLUME = 169; }
    return VarPlayer.__f_SOUND_EFFECT_VOLUME;
  }
  static set SOUND_EFFECT_VOLUME(v) { VarPlayer.__f_SOUND_EFFECT_VOLUME = v; VarPlayer.__f_SOUND_EFFECT_VOLUME_done = true; }
  static __f_AREA_EFFECT_VOLUME_done = false;
  static get AREA_EFFECT_VOLUME() {
    if (!VarPlayer.__f_AREA_EFFECT_VOLUME_done) { VarPlayer.__f_AREA_EFFECT_VOLUME_done = true; VarPlayer.__f_AREA_EFFECT_VOLUME = 872; }
    return VarPlayer.__f_AREA_EFFECT_VOLUME;
  }
  static set AREA_EFFECT_VOLUME(v) { VarPlayer.__f_AREA_EFFECT_VOLUME = v; VarPlayer.__f_AREA_EFFECT_VOLUME_done = true; }
  static __f_MOUSE_BUTTONS_done = false;
  static get MOUSE_BUTTONS() {
    if (!VarPlayer.__f_MOUSE_BUTTONS_done) { VarPlayer.__f_MOUSE_BUTTONS_done = true; VarPlayer.__f_MOUSE_BUTTONS = 170; }
    return VarPlayer.__f_MOUSE_BUTTONS;
  }
  static set MOUSE_BUTTONS(v) { VarPlayer.__f_MOUSE_BUTTONS = v; VarPlayer.__f_MOUSE_BUTTONS_done = true; }
  static __f_HP_HUD_NPC_ID_done = false;
  static get HP_HUD_NPC_ID() {
    if (!VarPlayer.__f_HP_HUD_NPC_ID_done) { VarPlayer.__f_HP_HUD_NPC_ID_done = true; VarPlayer.__f_HP_HUD_NPC_ID = 1683; }
    return VarPlayer.__f_HP_HUD_NPC_ID;
  }
  static set HP_HUD_NPC_ID(v) { VarPlayer.__f_HP_HUD_NPC_ID = v; VarPlayer.__f_HP_HUD_NPC_ID_done = true; }
  static __f_CLOG_LOGGED_done = false;
  static get CLOG_LOGGED() {
    if (!VarPlayer.__f_CLOG_LOGGED_done) { VarPlayer.__f_CLOG_LOGGED_done = true; VarPlayer.__f_CLOG_LOGGED = 2943; }
    return VarPlayer.__f_CLOG_LOGGED;
  }
  static set CLOG_LOGGED(v) { VarPlayer.__f_CLOG_LOGGED = v; VarPlayer.__f_CLOG_LOGGED_done = true; }
  static __f_CLOG_TOTAL_done = false;
  static get CLOG_TOTAL() {
    if (!VarPlayer.__f_CLOG_TOTAL_done) { VarPlayer.__f_CLOG_TOTAL_done = true; VarPlayer.__f_CLOG_TOTAL = 2944; }
    return VarPlayer.__f_CLOG_TOTAL;
  }
  static set CLOG_TOTAL(v) { VarPlayer.__f_CLOG_TOTAL = v; VarPlayer.__f_CLOG_TOTAL_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_PUBLIC_done = false;
  static get SETTINGS_OPAQUE_CHAT_PUBLIC() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC = 2992; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC;
  }
  static set SETTINGS_OPAQUE_CHAT_PUBLIC(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PUBLIC_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_PRIVATE_done = false;
  static get SETTINGS_OPAQUE_CHAT_PRIVATE() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE = 2993; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE;
  }
  static set SETTINGS_OPAQUE_CHAT_PRIVATE(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_PRIVATE_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_AUTO_done = false;
  static get SETTINGS_OPAQUE_CHAT_AUTO() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO = 2994; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO;
  }
  static set SETTINGS_OPAQUE_CHAT_AUTO(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_AUTO_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_BROADCAST_done = false;
  static get SETTINGS_OPAQUE_CHAT_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST = 2995; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST;
  }
  static set SETTINGS_OPAQUE_CHAT_BROADCAST(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_BROADCAST_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_FRIEND_done = false;
  static get SETTINGS_OPAQUE_CHAT_FRIEND() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND = 2996; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND;
  }
  static set SETTINGS_OPAQUE_CHAT_FRIEND(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_FRIEND_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_CLAN_done = false;
  static get SETTINGS_OPAQUE_CHAT_CLAN() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN = 2997; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN;
  }
  static set SETTINGS_OPAQUE_CHAT_CLAN(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN_done = false;
  static get SETTINGS_OPAQUE_CHAT_GUEST_CLAN() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN = 3060; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN;
  }
  static set SETTINGS_OPAQUE_CHAT_GUEST_CLAN(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_GUEST_CLAN_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST_done = false;
  static get SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST = 3192; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST;
  }
  static set SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CLAN_BROADCAST_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT_done = false;
  static get SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT = 3191; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT;
  }
  static set SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_CHAT_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST_done = false;
  static get SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST = 3193; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST;
  }
  static set SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_IRON_GROUP_BROADCAST_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST_done = false;
  static get SETTINGS_OPAQUE_CHAT_TRADE_REQUEST() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST = 2998; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST;
  }
  static set SETTINGS_OPAQUE_CHAT_TRADE_REQUEST(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_TRADE_REQUEST_done = true; }
  static __f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST_done = false;
  static get SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST() {
    if (!VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST_done) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST_done = true; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST = 2999; }
    return VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST;
  }
  static set SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST(v) { VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST = v; VarPlayer.__f_SETTINGS_OPAQUE_CHAT_CHALLENGE_REQUEST_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_PUBLIC_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_PUBLIC() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC = 3000; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC;
  }
  static set SETTINGS_TRANSPARENT_CHAT_PUBLIC(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PUBLIC_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_PRIVATE_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_PRIVATE() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE = 3001; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE;
  }
  static set SETTINGS_TRANSPARENT_CHAT_PRIVATE(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_PRIVATE_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_AUTO_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_AUTO() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO = 3002; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO;
  }
  static set SETTINGS_TRANSPARENT_CHAT_AUTO(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_AUTO_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_BROADCAST_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST = 3003; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST;
  }
  static set SETTINGS_TRANSPARENT_CHAT_BROADCAST(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_BROADCAST_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_FRIEND_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_FRIEND() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND = 3004; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND;
  }
  static set SETTINGS_TRANSPARENT_CHAT_FRIEND(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_FRIEND_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_CLAN_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_CLAN() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN = 3005; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN;
  }
  static set SETTINGS_TRANSPARENT_CHAT_CLAN(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN = 3061; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN;
  }
  static set SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_GUEST_CLAN_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST = 3195; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST;
  }
  static set SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CLAN_BROADCAST_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT = 3194; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT;
  }
  static set SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_CHAT_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST = 3196; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST;
  }
  static set SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_IRON_GROUP_BROADCAST_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST = 3006; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST;
  }
  static set SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_TRADE_REQUEST_done = true; }
  static __f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST_done = false;
  static get SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST() {
    if (!VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST_done) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST_done = true; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST = 3007; }
    return VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST;
  }
  static set SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST(v) { VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST = v; VarPlayer.__f_SETTINGS_TRANSPARENT_CHAT_CHALLENGE_REQUEST_done = true; }
  static __f_LAST_HOME_TELEPORT_done = false;
  static get LAST_HOME_TELEPORT() {
    if (!VarPlayer.__f_LAST_HOME_TELEPORT_done) { VarPlayer.__f_LAST_HOME_TELEPORT_done = true; VarPlayer.__f_LAST_HOME_TELEPORT = 892; }
    return VarPlayer.__f_LAST_HOME_TELEPORT;
  }
  static set LAST_HOME_TELEPORT(v) { VarPlayer.__f_LAST_HOME_TELEPORT = v; VarPlayer.__f_LAST_HOME_TELEPORT_done = true; }
  static __f_CHARGE_GOD_SPELL_done = false;
  static get CHARGE_GOD_SPELL() {
    if (!VarPlayer.__f_CHARGE_GOD_SPELL_done) { VarPlayer.__f_CHARGE_GOD_SPELL_done = true; VarPlayer.__f_CHARGE_GOD_SPELL = 272; }
    return VarPlayer.__f_CHARGE_GOD_SPELL;
  }
  static set CHARGE_GOD_SPELL(v) { VarPlayer.__f_CHARGE_GOD_SPELL = v; VarPlayer.__f_CHARGE_GOD_SPELL_done = true; }
  static __f_LAST_MINIGAME_TELEPORT_done = false;
  static get LAST_MINIGAME_TELEPORT() {
    if (!VarPlayer.__f_LAST_MINIGAME_TELEPORT_done) { VarPlayer.__f_LAST_MINIGAME_TELEPORT_done = true; VarPlayer.__f_LAST_MINIGAME_TELEPORT = 888; }
    return VarPlayer.__f_LAST_MINIGAME_TELEPORT;
  }
  static set LAST_MINIGAME_TELEPORT(v) { VarPlayer.__f_LAST_MINIGAME_TELEPORT = v; VarPlayer.__f_LAST_MINIGAME_TELEPORT_done = true; }
  static __f_SLAYER_TASK_SIZE_done = false;
  static get SLAYER_TASK_SIZE() {
    if (!VarPlayer.__f_SLAYER_TASK_SIZE_done) { VarPlayer.__f_SLAYER_TASK_SIZE_done = true; VarPlayer.__f_SLAYER_TASK_SIZE = 394; }
    return VarPlayer.__f_SLAYER_TASK_SIZE;
  }
  static set SLAYER_TASK_SIZE(v) { VarPlayer.__f_SLAYER_TASK_SIZE = v; VarPlayer.__f_SLAYER_TASK_SIZE_done = true; }
  static __f_SLAYER_TASK_CREATURE_done = false;
  static get SLAYER_TASK_CREATURE() {
    if (!VarPlayer.__f_SLAYER_TASK_CREATURE_done) { VarPlayer.__f_SLAYER_TASK_CREATURE_done = true; VarPlayer.__f_SLAYER_TASK_CREATURE = 395; }
    return VarPlayer.__f_SLAYER_TASK_CREATURE;
  }
  static set SLAYER_TASK_CREATURE(v) { VarPlayer.__f_SLAYER_TASK_CREATURE = v; VarPlayer.__f_SLAYER_TASK_CREATURE_done = true; }
  static __f_SLAYER_TASK_LOCATION_done = false;
  static get SLAYER_TASK_LOCATION() {
    if (!VarPlayer.__f_SLAYER_TASK_LOCATION_done) { VarPlayer.__f_SLAYER_TASK_LOCATION_done = true; VarPlayer.__f_SLAYER_TASK_LOCATION = 2096; }
    return VarPlayer.__f_SLAYER_TASK_LOCATION;
  }
  static set SLAYER_TASK_LOCATION(v) { VarPlayer.__f_SLAYER_TASK_LOCATION = v; VarPlayer.__f_SLAYER_TASK_LOCATION_done = true; }
  static __f_BUFF_BAR_WC_GROUP_BONUS_done = false;
  static get BUFF_BAR_WC_GROUP_BONUS() {
    if (!VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS_done) { VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS_done = true; VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS = 4007; }
    return VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS;
  }
  static set BUFF_BAR_WC_GROUP_BONUS(v) { VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS = v; VarPlayer.__f_BUFF_BAR_WC_GROUP_BONUS_done = true; }
  static __f_DIZANAS_QUIVER_ITEM_COUNT_done = false;
  static get DIZANAS_QUIVER_ITEM_COUNT() {
    if (!VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT_done) { VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT_done = true; VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT = 4141; }
    return VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT;
  }
  static set DIZANAS_QUIVER_ITEM_COUNT(v) { VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT = v; VarPlayer.__f_DIZANAS_QUIVER_ITEM_COUNT_done = true; }
  static __f_DIZANAS_QUIVER_ITEM_ID_done = false;
  static get DIZANAS_QUIVER_ITEM_ID() {
    if (!VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID_done) { VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID_done = true; VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID = 4142; }
    return VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID;
  }
  static set DIZANAS_QUIVER_ITEM_ID(v) { VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID = v; VarPlayer.__f_DIZANAS_QUIVER_ITEM_ID_done = true; }
  static __f_ESSENCE_POUCH_MEDIUM_DEGRADE_done = false;
  static get ESSENCE_POUCH_MEDIUM_DEGRADE() {
    if (!VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE_done) { VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE_done = true; VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE = 488; }
    return VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE;
  }
  static set ESSENCE_POUCH_MEDIUM_DEGRADE(v) { VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE = v; VarPlayer.__f_ESSENCE_POUCH_MEDIUM_DEGRADE_done = true; }
  static __f_ESSENCE_POUCH_LARGE_DEGRADE_done = false;
  static get ESSENCE_POUCH_LARGE_DEGRADE() {
    if (!VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE_done) { VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE_done = true; VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE = 489; }
    return VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE;
  }
  static set ESSENCE_POUCH_LARGE_DEGRADE(v) { VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE = v; VarPlayer.__f_ESSENCE_POUCH_LARGE_DEGRADE_done = true; }
  static __f_ESSENCE_POUCH_GIANT_DEGRADE_done = false;
  static get ESSENCE_POUCH_GIANT_DEGRADE() {
    if (!VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE_done) { VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE_done = true; VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE = 490; }
    return VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE;
  }
  static set ESSENCE_POUCH_GIANT_DEGRADE(v) { VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE = v; VarPlayer.__f_ESSENCE_POUCH_GIANT_DEGRADE_done = true; }
  static __f_RAIDS_PERSONAL_POINTS_done = false;
  static get RAIDS_PERSONAL_POINTS() {
    if (!VarPlayer.__f_RAIDS_PERSONAL_POINTS_done) { VarPlayer.__f_RAIDS_PERSONAL_POINTS_done = true; VarPlayer.__f_RAIDS_PERSONAL_POINTS = 4609; }
    return VarPlayer.__f_RAIDS_PERSONAL_POINTS;
  }
  static set RAIDS_PERSONAL_POINTS(v) { VarPlayer.__f_RAIDS_PERSONAL_POINTS = v; VarPlayer.__f_RAIDS_PERSONAL_POINTS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (VarPlayer.__clinitDone) return;
    VarPlayer.__clinitDone = true;
  }

}

