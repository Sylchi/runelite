import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { EnergyStat } from './EnergyStat.js';
import { SkillStat } from './SkillStat.js';
import { Skill } from '../../../../api/Skill.js';
import { Stat } from './Stat.js';

export class Stats {
  static __f_ATTACK_done = false;
  static get ATTACK() {
    if (!Stats.__f_ATTACK_done) { Stats.__f_ATTACK_done = true; Stats.__f_ATTACK = new SkillStat(Skill.ATTACK); }
    return Stats.__f_ATTACK;
  }
  static set ATTACK(v) { Stats.__f_ATTACK = v; Stats.__f_ATTACK_done = true; }
  static __f_DEFENCE_done = false;
  static get DEFENCE() {
    if (!Stats.__f_DEFENCE_done) { Stats.__f_DEFENCE_done = true; Stats.__f_DEFENCE = new SkillStat(Skill.DEFENCE); }
    return Stats.__f_DEFENCE;
  }
  static set DEFENCE(v) { Stats.__f_DEFENCE = v; Stats.__f_DEFENCE_done = true; }
  static __f_STRENGTH_done = false;
  static get STRENGTH() {
    if (!Stats.__f_STRENGTH_done) { Stats.__f_STRENGTH_done = true; Stats.__f_STRENGTH = new SkillStat(Skill.STRENGTH); }
    return Stats.__f_STRENGTH;
  }
  static set STRENGTH(v) { Stats.__f_STRENGTH = v; Stats.__f_STRENGTH_done = true; }
  static __f_HITPOINTS_done = false;
  static get HITPOINTS() {
    if (!Stats.__f_HITPOINTS_done) { Stats.__f_HITPOINTS_done = true; Stats.__f_HITPOINTS = new SkillStat(Skill.HITPOINTS); }
    return Stats.__f_HITPOINTS;
  }
  static set HITPOINTS(v) { Stats.__f_HITPOINTS = v; Stats.__f_HITPOINTS_done = true; }
  static __f_RANGED_done = false;
  static get RANGED() {
    if (!Stats.__f_RANGED_done) { Stats.__f_RANGED_done = true; Stats.__f_RANGED = new SkillStat(Skill.RANGED); }
    return Stats.__f_RANGED;
  }
  static set RANGED(v) { Stats.__f_RANGED = v; Stats.__f_RANGED_done = true; }
  static __f_PRAYER_done = false;
  static get PRAYER() {
    if (!Stats.__f_PRAYER_done) { Stats.__f_PRAYER_done = true; Stats.__f_PRAYER = new SkillStat(Skill.PRAYER); }
    return Stats.__f_PRAYER;
  }
  static set PRAYER(v) { Stats.__f_PRAYER = v; Stats.__f_PRAYER_done = true; }
  static __f_MAGIC_done = false;
  static get MAGIC() {
    if (!Stats.__f_MAGIC_done) { Stats.__f_MAGIC_done = true; Stats.__f_MAGIC = new SkillStat(Skill.MAGIC); }
    return Stats.__f_MAGIC;
  }
  static set MAGIC(v) { Stats.__f_MAGIC = v; Stats.__f_MAGIC_done = true; }
  static __f_COOKING_done = false;
  static get COOKING() {
    if (!Stats.__f_COOKING_done) { Stats.__f_COOKING_done = true; Stats.__f_COOKING = new SkillStat(Skill.COOKING); }
    return Stats.__f_COOKING;
  }
  static set COOKING(v) { Stats.__f_COOKING = v; Stats.__f_COOKING_done = true; }
  static __f_WOODCUTTING_done = false;
  static get WOODCUTTING() {
    if (!Stats.__f_WOODCUTTING_done) { Stats.__f_WOODCUTTING_done = true; Stats.__f_WOODCUTTING = new SkillStat(Skill.WOODCUTTING); }
    return Stats.__f_WOODCUTTING;
  }
  static set WOODCUTTING(v) { Stats.__f_WOODCUTTING = v; Stats.__f_WOODCUTTING_done = true; }
  static __f_FLETCHING_done = false;
  static get FLETCHING() {
    if (!Stats.__f_FLETCHING_done) { Stats.__f_FLETCHING_done = true; Stats.__f_FLETCHING = new SkillStat(Skill.FLETCHING); }
    return Stats.__f_FLETCHING;
  }
  static set FLETCHING(v) { Stats.__f_FLETCHING = v; Stats.__f_FLETCHING_done = true; }
  static __f_FISHING_done = false;
  static get FISHING() {
    if (!Stats.__f_FISHING_done) { Stats.__f_FISHING_done = true; Stats.__f_FISHING = new SkillStat(Skill.FISHING); }
    return Stats.__f_FISHING;
  }
  static set FISHING(v) { Stats.__f_FISHING = v; Stats.__f_FISHING_done = true; }
  static __f_FIREMAKING_done = false;
  static get FIREMAKING() {
    if (!Stats.__f_FIREMAKING_done) { Stats.__f_FIREMAKING_done = true; Stats.__f_FIREMAKING = new SkillStat(Skill.FIREMAKING); }
    return Stats.__f_FIREMAKING;
  }
  static set FIREMAKING(v) { Stats.__f_FIREMAKING = v; Stats.__f_FIREMAKING_done = true; }
  static __f_CRAFTING_done = false;
  static get CRAFTING() {
    if (!Stats.__f_CRAFTING_done) { Stats.__f_CRAFTING_done = true; Stats.__f_CRAFTING = new SkillStat(Skill.CRAFTING); }
    return Stats.__f_CRAFTING;
  }
  static set CRAFTING(v) { Stats.__f_CRAFTING = v; Stats.__f_CRAFTING_done = true; }
  static __f_SMITHING_done = false;
  static get SMITHING() {
    if (!Stats.__f_SMITHING_done) { Stats.__f_SMITHING_done = true; Stats.__f_SMITHING = new SkillStat(Skill.SMITHING); }
    return Stats.__f_SMITHING;
  }
  static set SMITHING(v) { Stats.__f_SMITHING = v; Stats.__f_SMITHING_done = true; }
  static __f_MINING_done = false;
  static get MINING() {
    if (!Stats.__f_MINING_done) { Stats.__f_MINING_done = true; Stats.__f_MINING = new SkillStat(Skill.MINING); }
    return Stats.__f_MINING;
  }
  static set MINING(v) { Stats.__f_MINING = v; Stats.__f_MINING_done = true; }
  static __f_HERBLORE_done = false;
  static get HERBLORE() {
    if (!Stats.__f_HERBLORE_done) { Stats.__f_HERBLORE_done = true; Stats.__f_HERBLORE = new SkillStat(Skill.HERBLORE); }
    return Stats.__f_HERBLORE;
  }
  static set HERBLORE(v) { Stats.__f_HERBLORE = v; Stats.__f_HERBLORE_done = true; }
  static __f_AGILITY_done = false;
  static get AGILITY() {
    if (!Stats.__f_AGILITY_done) { Stats.__f_AGILITY_done = true; Stats.__f_AGILITY = new SkillStat(Skill.AGILITY); }
    return Stats.__f_AGILITY;
  }
  static set AGILITY(v) { Stats.__f_AGILITY = v; Stats.__f_AGILITY_done = true; }
  static __f_THIEVING_done = false;
  static get THIEVING() {
    if (!Stats.__f_THIEVING_done) { Stats.__f_THIEVING_done = true; Stats.__f_THIEVING = new SkillStat(Skill.THIEVING); }
    return Stats.__f_THIEVING;
  }
  static set THIEVING(v) { Stats.__f_THIEVING = v; Stats.__f_THIEVING_done = true; }
  static __f_SLAYER_done = false;
  static get SLAYER() {
    if (!Stats.__f_SLAYER_done) { Stats.__f_SLAYER_done = true; Stats.__f_SLAYER = new SkillStat(Skill.SLAYER); }
    return Stats.__f_SLAYER;
  }
  static set SLAYER(v) { Stats.__f_SLAYER = v; Stats.__f_SLAYER_done = true; }
  static __f_FARMING_done = false;
  static get FARMING() {
    if (!Stats.__f_FARMING_done) { Stats.__f_FARMING_done = true; Stats.__f_FARMING = new SkillStat(Skill.FARMING); }
    return Stats.__f_FARMING;
  }
  static set FARMING(v) { Stats.__f_FARMING = v; Stats.__f_FARMING_done = true; }
  static __f_RUNECRAFT_done = false;
  static get RUNECRAFT() {
    if (!Stats.__f_RUNECRAFT_done) { Stats.__f_RUNECRAFT_done = true; Stats.__f_RUNECRAFT = new SkillStat(Skill.RUNECRAFT); }
    return Stats.__f_RUNECRAFT;
  }
  static set RUNECRAFT(v) { Stats.__f_RUNECRAFT = v; Stats.__f_RUNECRAFT_done = true; }
  static __f_HUNTER_done = false;
  static get HUNTER() {
    if (!Stats.__f_HUNTER_done) { Stats.__f_HUNTER_done = true; Stats.__f_HUNTER = new SkillStat(Skill.HUNTER); }
    return Stats.__f_HUNTER;
  }
  static set HUNTER(v) { Stats.__f_HUNTER = v; Stats.__f_HUNTER_done = true; }
  static __f_CONSTRUCTION_done = false;
  static get CONSTRUCTION() {
    if (!Stats.__f_CONSTRUCTION_done) { Stats.__f_CONSTRUCTION_done = true; Stats.__f_CONSTRUCTION = new SkillStat(Skill.CONSTRUCTION); }
    return Stats.__f_CONSTRUCTION;
  }
  static set CONSTRUCTION(v) { Stats.__f_CONSTRUCTION = v; Stats.__f_CONSTRUCTION_done = true; }
  static __f_SAILING_done = false;
  static get SAILING() {
    if (!Stats.__f_SAILING_done) { Stats.__f_SAILING_done = true; Stats.__f_SAILING = new SkillStat(Skill.SAILING); }
    return Stats.__f_SAILING;
  }
  static set SAILING(v) { Stats.__f_SAILING = v; Stats.__f_SAILING_done = true; }
  static __f_RUN_ENERGY_done = false;
  static get RUN_ENERGY() {
    if (!Stats.__f_RUN_ENERGY_done) { Stats.__f_RUN_ENERGY_done = true; Stats.__f_RUN_ENERGY = new EnergyStat(); }
    return Stats.__f_RUN_ENERGY;
  }
  static set RUN_ENERGY(v) { Stats.__f_RUN_ENERGY = v; Stats.__f_RUN_ENERGY_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Stats.__clinitDone) return;
    Stats.__clinitDone = true;
  }

}

export const ATTACK = Stats.ATTACK;
export const DEFENCE = Stats.DEFENCE;
export const STRENGTH = Stats.STRENGTH;
export const HITPOINTS = Stats.HITPOINTS;
export const RANGED = Stats.RANGED;
export const PRAYER = Stats.PRAYER;
export const MAGIC = Stats.MAGIC;
export const COOKING = Stats.COOKING;
export const WOODCUTTING = Stats.WOODCUTTING;
export const FLETCHING = Stats.FLETCHING;
export const FISHING = Stats.FISHING;
export const FIREMAKING = Stats.FIREMAKING;
export const CRAFTING = Stats.CRAFTING;
export const SMITHING = Stats.SMITHING;
export const MINING = Stats.MINING;
export const HERBLORE = Stats.HERBLORE;
export const AGILITY = Stats.AGILITY;
export const THIEVING = Stats.THIEVING;
export const SLAYER = Stats.SLAYER;
export const FARMING = Stats.FARMING;
export const RUNECRAFT = Stats.RUNECRAFT;
export const HUNTER = Stats.HUNTER;
export const CONSTRUCTION = Stats.CONSTRUCTION;
export const SAILING = Stats.SAILING;
export const RUN_ENERGY = Stats.RUN_ENERGY;

