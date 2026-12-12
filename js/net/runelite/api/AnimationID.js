import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class AnimationID {
  static __f_IDLE_done = false;
  static get IDLE() {
    if (!AnimationID.__f_IDLE_done) { AnimationID.__f_IDLE_done = true; AnimationID.__f_IDLE = (-1); }
    return AnimationID.__f_IDLE;
  }
  static set IDLE(v) { AnimationID.__f_IDLE = v; AnimationID.__f_IDLE_done = true; }
  static __f_HERBLORE_PESTLE_AND_MORTAR_done = false;
  static get HERBLORE_PESTLE_AND_MORTAR() {
    if (!AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR_done) { AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR_done = true; AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR = 364; }
    return AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR;
  }
  static set HERBLORE_PESTLE_AND_MORTAR(v) { AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR = v; AnimationID.__f_HERBLORE_PESTLE_AND_MORTAR_done = true; }
  static __f_WOODCUTTING_BRONZE_done = false;
  static get WOODCUTTING_BRONZE() {
    if (!AnimationID.__f_WOODCUTTING_BRONZE_done) { AnimationID.__f_WOODCUTTING_BRONZE_done = true; AnimationID.__f_WOODCUTTING_BRONZE = 879; }
    return AnimationID.__f_WOODCUTTING_BRONZE;
  }
  static set WOODCUTTING_BRONZE(v) { AnimationID.__f_WOODCUTTING_BRONZE = v; AnimationID.__f_WOODCUTTING_BRONZE_done = true; }
  static __f_WOODCUTTING_IRON_done = false;
  static get WOODCUTTING_IRON() {
    if (!AnimationID.__f_WOODCUTTING_IRON_done) { AnimationID.__f_WOODCUTTING_IRON_done = true; AnimationID.__f_WOODCUTTING_IRON = 877; }
    return AnimationID.__f_WOODCUTTING_IRON;
  }
  static set WOODCUTTING_IRON(v) { AnimationID.__f_WOODCUTTING_IRON = v; AnimationID.__f_WOODCUTTING_IRON_done = true; }
  static __f_WOODCUTTING_STEEL_done = false;
  static get WOODCUTTING_STEEL() {
    if (!AnimationID.__f_WOODCUTTING_STEEL_done) { AnimationID.__f_WOODCUTTING_STEEL_done = true; AnimationID.__f_WOODCUTTING_STEEL = 875; }
    return AnimationID.__f_WOODCUTTING_STEEL;
  }
  static set WOODCUTTING_STEEL(v) { AnimationID.__f_WOODCUTTING_STEEL = v; AnimationID.__f_WOODCUTTING_STEEL_done = true; }
  static __f_WOODCUTTING_BLACK_done = false;
  static get WOODCUTTING_BLACK() {
    if (!AnimationID.__f_WOODCUTTING_BLACK_done) { AnimationID.__f_WOODCUTTING_BLACK_done = true; AnimationID.__f_WOODCUTTING_BLACK = 873; }
    return AnimationID.__f_WOODCUTTING_BLACK;
  }
  static set WOODCUTTING_BLACK(v) { AnimationID.__f_WOODCUTTING_BLACK = v; AnimationID.__f_WOODCUTTING_BLACK_done = true; }
  static __f_WOODCUTTING_MITHRIL_done = false;
  static get WOODCUTTING_MITHRIL() {
    if (!AnimationID.__f_WOODCUTTING_MITHRIL_done) { AnimationID.__f_WOODCUTTING_MITHRIL_done = true; AnimationID.__f_WOODCUTTING_MITHRIL = 871; }
    return AnimationID.__f_WOODCUTTING_MITHRIL;
  }
  static set WOODCUTTING_MITHRIL(v) { AnimationID.__f_WOODCUTTING_MITHRIL = v; AnimationID.__f_WOODCUTTING_MITHRIL_done = true; }
  static __f_WOODCUTTING_ADAMANT_done = false;
  static get WOODCUTTING_ADAMANT() {
    if (!AnimationID.__f_WOODCUTTING_ADAMANT_done) { AnimationID.__f_WOODCUTTING_ADAMANT_done = true; AnimationID.__f_WOODCUTTING_ADAMANT = 869; }
    return AnimationID.__f_WOODCUTTING_ADAMANT;
  }
  static set WOODCUTTING_ADAMANT(v) { AnimationID.__f_WOODCUTTING_ADAMANT = v; AnimationID.__f_WOODCUTTING_ADAMANT_done = true; }
  static __f_WOODCUTTING_RUNE_done = false;
  static get WOODCUTTING_RUNE() {
    if (!AnimationID.__f_WOODCUTTING_RUNE_done) { AnimationID.__f_WOODCUTTING_RUNE_done = true; AnimationID.__f_WOODCUTTING_RUNE = 867; }
    return AnimationID.__f_WOODCUTTING_RUNE;
  }
  static set WOODCUTTING_RUNE(v) { AnimationID.__f_WOODCUTTING_RUNE = v; AnimationID.__f_WOODCUTTING_RUNE_done = true; }
  static __f_WOODCUTTING_GILDED_done = false;
  static get WOODCUTTING_GILDED() {
    if (!AnimationID.__f_WOODCUTTING_GILDED_done) { AnimationID.__f_WOODCUTTING_GILDED_done = true; AnimationID.__f_WOODCUTTING_GILDED = 8303; }
    return AnimationID.__f_WOODCUTTING_GILDED;
  }
  static set WOODCUTTING_GILDED(v) { AnimationID.__f_WOODCUTTING_GILDED = v; AnimationID.__f_WOODCUTTING_GILDED_done = true; }
  static __f_WOODCUTTING_DRAGON_done = false;
  static get WOODCUTTING_DRAGON() {
    if (!AnimationID.__f_WOODCUTTING_DRAGON_done) { AnimationID.__f_WOODCUTTING_DRAGON_done = true; AnimationID.__f_WOODCUTTING_DRAGON = 2846; }
    return AnimationID.__f_WOODCUTTING_DRAGON;
  }
  static set WOODCUTTING_DRAGON(v) { AnimationID.__f_WOODCUTTING_DRAGON = v; AnimationID.__f_WOODCUTTING_DRAGON_done = true; }
  static __f_WOODCUTTING_DRAGON_OR_done = false;
  static get WOODCUTTING_DRAGON_OR() {
    if (!AnimationID.__f_WOODCUTTING_DRAGON_OR_done) { AnimationID.__f_WOODCUTTING_DRAGON_OR_done = true; AnimationID.__f_WOODCUTTING_DRAGON_OR = 24; }
    return AnimationID.__f_WOODCUTTING_DRAGON_OR;
  }
  static set WOODCUTTING_DRAGON_OR(v) { AnimationID.__f_WOODCUTTING_DRAGON_OR = v; AnimationID.__f_WOODCUTTING_DRAGON_OR_done = true; }
  static __f_WOODCUTTING_INFERNAL_done = false;
  static get WOODCUTTING_INFERNAL() {
    if (!AnimationID.__f_WOODCUTTING_INFERNAL_done) { AnimationID.__f_WOODCUTTING_INFERNAL_done = true; AnimationID.__f_WOODCUTTING_INFERNAL = 2117; }
    return AnimationID.__f_WOODCUTTING_INFERNAL;
  }
  static set WOODCUTTING_INFERNAL(v) { AnimationID.__f_WOODCUTTING_INFERNAL = v; AnimationID.__f_WOODCUTTING_INFERNAL_done = true; }
  static __f_WOODCUTTING_3A_AXE_done = false;
  static get WOODCUTTING_3A_AXE() {
    if (!AnimationID.__f_WOODCUTTING_3A_AXE_done) { AnimationID.__f_WOODCUTTING_3A_AXE_done = true; AnimationID.__f_WOODCUTTING_3A_AXE = 7264; }
    return AnimationID.__f_WOODCUTTING_3A_AXE;
  }
  static set WOODCUTTING_3A_AXE(v) { AnimationID.__f_WOODCUTTING_3A_AXE = v; AnimationID.__f_WOODCUTTING_3A_AXE_done = true; }
  static __f_WOODCUTTING_CRYSTAL_done = false;
  static get WOODCUTTING_CRYSTAL() {
    if (!AnimationID.__f_WOODCUTTING_CRYSTAL_done) { AnimationID.__f_WOODCUTTING_CRYSTAL_done = true; AnimationID.__f_WOODCUTTING_CRYSTAL = 8324; }
    return AnimationID.__f_WOODCUTTING_CRYSTAL;
  }
  static set WOODCUTTING_CRYSTAL(v) { AnimationID.__f_WOODCUTTING_CRYSTAL = v; AnimationID.__f_WOODCUTTING_CRYSTAL_done = true; }
  static __f_WOODCUTTING_TRAILBLAZER_done = false;
  static get WOODCUTTING_TRAILBLAZER() {
    if (!AnimationID.__f_WOODCUTTING_TRAILBLAZER_done) { AnimationID.__f_WOODCUTTING_TRAILBLAZER_done = true; AnimationID.__f_WOODCUTTING_TRAILBLAZER = 8778; }
    return AnimationID.__f_WOODCUTTING_TRAILBLAZER;
  }
  static set WOODCUTTING_TRAILBLAZER(v) { AnimationID.__f_WOODCUTTING_TRAILBLAZER = v; AnimationID.__f_WOODCUTTING_TRAILBLAZER_done = true; }
  static __f_WOODCUTTING_2H_BRONZE_done = false;
  static get WOODCUTTING_2H_BRONZE() {
    if (!AnimationID.__f_WOODCUTTING_2H_BRONZE_done) { AnimationID.__f_WOODCUTTING_2H_BRONZE_done = true; AnimationID.__f_WOODCUTTING_2H_BRONZE = 10064; }
    return AnimationID.__f_WOODCUTTING_2H_BRONZE;
  }
  static set WOODCUTTING_2H_BRONZE(v) { AnimationID.__f_WOODCUTTING_2H_BRONZE = v; AnimationID.__f_WOODCUTTING_2H_BRONZE_done = true; }
  static __f_WOODCUTTING_2H_IRON_done = false;
  static get WOODCUTTING_2H_IRON() {
    if (!AnimationID.__f_WOODCUTTING_2H_IRON_done) { AnimationID.__f_WOODCUTTING_2H_IRON_done = true; AnimationID.__f_WOODCUTTING_2H_IRON = 10065; }
    return AnimationID.__f_WOODCUTTING_2H_IRON;
  }
  static set WOODCUTTING_2H_IRON(v) { AnimationID.__f_WOODCUTTING_2H_IRON = v; AnimationID.__f_WOODCUTTING_2H_IRON_done = true; }
  static __f_WOODCUTTING_2H_STEEL_done = false;
  static get WOODCUTTING_2H_STEEL() {
    if (!AnimationID.__f_WOODCUTTING_2H_STEEL_done) { AnimationID.__f_WOODCUTTING_2H_STEEL_done = true; AnimationID.__f_WOODCUTTING_2H_STEEL = 10066; }
    return AnimationID.__f_WOODCUTTING_2H_STEEL;
  }
  static set WOODCUTTING_2H_STEEL(v) { AnimationID.__f_WOODCUTTING_2H_STEEL = v; AnimationID.__f_WOODCUTTING_2H_STEEL_done = true; }
  static __f_WOODCUTTING_2H_BLACK_done = false;
  static get WOODCUTTING_2H_BLACK() {
    if (!AnimationID.__f_WOODCUTTING_2H_BLACK_done) { AnimationID.__f_WOODCUTTING_2H_BLACK_done = true; AnimationID.__f_WOODCUTTING_2H_BLACK = 10067; }
    return AnimationID.__f_WOODCUTTING_2H_BLACK;
  }
  static set WOODCUTTING_2H_BLACK(v) { AnimationID.__f_WOODCUTTING_2H_BLACK = v; AnimationID.__f_WOODCUTTING_2H_BLACK_done = true; }
  static __f_WOODCUTTING_2H_MITHRIL_done = false;
  static get WOODCUTTING_2H_MITHRIL() {
    if (!AnimationID.__f_WOODCUTTING_2H_MITHRIL_done) { AnimationID.__f_WOODCUTTING_2H_MITHRIL_done = true; AnimationID.__f_WOODCUTTING_2H_MITHRIL = 10068; }
    return AnimationID.__f_WOODCUTTING_2H_MITHRIL;
  }
  static set WOODCUTTING_2H_MITHRIL(v) { AnimationID.__f_WOODCUTTING_2H_MITHRIL = v; AnimationID.__f_WOODCUTTING_2H_MITHRIL_done = true; }
  static __f_WOODCUTTING_2H_ADAMANT_done = false;
  static get WOODCUTTING_2H_ADAMANT() {
    if (!AnimationID.__f_WOODCUTTING_2H_ADAMANT_done) { AnimationID.__f_WOODCUTTING_2H_ADAMANT_done = true; AnimationID.__f_WOODCUTTING_2H_ADAMANT = 10069; }
    return AnimationID.__f_WOODCUTTING_2H_ADAMANT;
  }
  static set WOODCUTTING_2H_ADAMANT(v) { AnimationID.__f_WOODCUTTING_2H_ADAMANT = v; AnimationID.__f_WOODCUTTING_2H_ADAMANT_done = true; }
  static __f_WOODCUTTING_2H_RUNE_done = false;
  static get WOODCUTTING_2H_RUNE() {
    if (!AnimationID.__f_WOODCUTTING_2H_RUNE_done) { AnimationID.__f_WOODCUTTING_2H_RUNE_done = true; AnimationID.__f_WOODCUTTING_2H_RUNE = 10070; }
    return AnimationID.__f_WOODCUTTING_2H_RUNE;
  }
  static set WOODCUTTING_2H_RUNE(v) { AnimationID.__f_WOODCUTTING_2H_RUNE = v; AnimationID.__f_WOODCUTTING_2H_RUNE_done = true; }
  static __f_WOODCUTTING_2H_DRAGON_done = false;
  static get WOODCUTTING_2H_DRAGON() {
    if (!AnimationID.__f_WOODCUTTING_2H_DRAGON_done) { AnimationID.__f_WOODCUTTING_2H_DRAGON_done = true; AnimationID.__f_WOODCUTTING_2H_DRAGON = 10071; }
    return AnimationID.__f_WOODCUTTING_2H_DRAGON;
  }
  static set WOODCUTTING_2H_DRAGON(v) { AnimationID.__f_WOODCUTTING_2H_DRAGON = v; AnimationID.__f_WOODCUTTING_2H_DRAGON_done = true; }
  static __f_WOODCUTTING_2H_CRYSTAL_done = false;
  static get WOODCUTTING_2H_CRYSTAL() {
    if (!AnimationID.__f_WOODCUTTING_2H_CRYSTAL_done) { AnimationID.__f_WOODCUTTING_2H_CRYSTAL_done = true; AnimationID.__f_WOODCUTTING_2H_CRYSTAL = 10072; }
    return AnimationID.__f_WOODCUTTING_2H_CRYSTAL;
  }
  static set WOODCUTTING_2H_CRYSTAL(v) { AnimationID.__f_WOODCUTTING_2H_CRYSTAL = v; AnimationID.__f_WOODCUTTING_2H_CRYSTAL_done = true; }
  static __f_WOODCUTTING_2H_CRYSTAL_INACTIVE_done = false;
  static get WOODCUTTING_2H_CRYSTAL_INACTIVE() {
    if (!AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE_done) { AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE_done = true; AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE = 10073; }
    return AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE;
  }
  static set WOODCUTTING_2H_CRYSTAL_INACTIVE(v) { AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE = v; AnimationID.__f_WOODCUTTING_2H_CRYSTAL_INACTIVE_done = true; }
  static __f_WOODCUTTING_2H_3A_done = false;
  static get WOODCUTTING_2H_3A() {
    if (!AnimationID.__f_WOODCUTTING_2H_3A_done) { AnimationID.__f_WOODCUTTING_2H_3A_done = true; AnimationID.__f_WOODCUTTING_2H_3A = 10074; }
    return AnimationID.__f_WOODCUTTING_2H_3A;
  }
  static set WOODCUTTING_2H_3A(v) { AnimationID.__f_WOODCUTTING_2H_3A = v; AnimationID.__f_WOODCUTTING_2H_3A_done = true; }
  static __f_WOODCUTTING_ENT_BRONZE_done = false;
  static get WOODCUTTING_ENT_BRONZE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_BRONZE_done) { AnimationID.__f_WOODCUTTING_ENT_BRONZE_done = true; AnimationID.__f_WOODCUTTING_ENT_BRONZE = 3291; }
    return AnimationID.__f_WOODCUTTING_ENT_BRONZE;
  }
  static set WOODCUTTING_ENT_BRONZE(v) { AnimationID.__f_WOODCUTTING_ENT_BRONZE = v; AnimationID.__f_WOODCUTTING_ENT_BRONZE_done = true; }
  static __f_WOODCUTTING_ENT_IRON_done = false;
  static get WOODCUTTING_ENT_IRON() {
    if (!AnimationID.__f_WOODCUTTING_ENT_IRON_done) { AnimationID.__f_WOODCUTTING_ENT_IRON_done = true; AnimationID.__f_WOODCUTTING_ENT_IRON = 3290; }
    return AnimationID.__f_WOODCUTTING_ENT_IRON;
  }
  static set WOODCUTTING_ENT_IRON(v) { AnimationID.__f_WOODCUTTING_ENT_IRON = v; AnimationID.__f_WOODCUTTING_ENT_IRON_done = true; }
  static __f_WOODCUTTING_ENT_STEEL_done = false;
  static get WOODCUTTING_ENT_STEEL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_STEEL_done) { AnimationID.__f_WOODCUTTING_ENT_STEEL_done = true; AnimationID.__f_WOODCUTTING_ENT_STEEL = 3289; }
    return AnimationID.__f_WOODCUTTING_ENT_STEEL;
  }
  static set WOODCUTTING_ENT_STEEL(v) { AnimationID.__f_WOODCUTTING_ENT_STEEL = v; AnimationID.__f_WOODCUTTING_ENT_STEEL_done = true; }
  static __f_WOODCUTTING_ENT_BLACK_done = false;
  static get WOODCUTTING_ENT_BLACK() {
    if (!AnimationID.__f_WOODCUTTING_ENT_BLACK_done) { AnimationID.__f_WOODCUTTING_ENT_BLACK_done = true; AnimationID.__f_WOODCUTTING_ENT_BLACK = 3288; }
    return AnimationID.__f_WOODCUTTING_ENT_BLACK;
  }
  static set WOODCUTTING_ENT_BLACK(v) { AnimationID.__f_WOODCUTTING_ENT_BLACK = v; AnimationID.__f_WOODCUTTING_ENT_BLACK_done = true; }
  static __f_WOODCUTTING_ENT_MITHRIL_done = false;
  static get WOODCUTTING_ENT_MITHRIL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_MITHRIL_done) { AnimationID.__f_WOODCUTTING_ENT_MITHRIL_done = true; AnimationID.__f_WOODCUTTING_ENT_MITHRIL = 3287; }
    return AnimationID.__f_WOODCUTTING_ENT_MITHRIL;
  }
  static set WOODCUTTING_ENT_MITHRIL(v) { AnimationID.__f_WOODCUTTING_ENT_MITHRIL = v; AnimationID.__f_WOODCUTTING_ENT_MITHRIL_done = true; }
  static __f_WOODCUTTING_ENT_ADAMANT_done = false;
  static get WOODCUTTING_ENT_ADAMANT() {
    if (!AnimationID.__f_WOODCUTTING_ENT_ADAMANT_done) { AnimationID.__f_WOODCUTTING_ENT_ADAMANT_done = true; AnimationID.__f_WOODCUTTING_ENT_ADAMANT = 3286; }
    return AnimationID.__f_WOODCUTTING_ENT_ADAMANT;
  }
  static set WOODCUTTING_ENT_ADAMANT(v) { AnimationID.__f_WOODCUTTING_ENT_ADAMANT = v; AnimationID.__f_WOODCUTTING_ENT_ADAMANT_done = true; }
  static __f_WOODCUTTING_ENT_RUNE_done = false;
  static get WOODCUTTING_ENT_RUNE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_RUNE_done) { AnimationID.__f_WOODCUTTING_ENT_RUNE_done = true; AnimationID.__f_WOODCUTTING_ENT_RUNE = 3285; }
    return AnimationID.__f_WOODCUTTING_ENT_RUNE;
  }
  static set WOODCUTTING_ENT_RUNE(v) { AnimationID.__f_WOODCUTTING_ENT_RUNE = v; AnimationID.__f_WOODCUTTING_ENT_RUNE_done = true; }
  static __f_WOODCUTTING_ENT_GILDED_done = false;
  static get WOODCUTTING_ENT_GILDED() {
    if (!AnimationID.__f_WOODCUTTING_ENT_GILDED_done) { AnimationID.__f_WOODCUTTING_ENT_GILDED_done = true; AnimationID.__f_WOODCUTTING_ENT_GILDED = 8305; }
    return AnimationID.__f_WOODCUTTING_ENT_GILDED;
  }
  static set WOODCUTTING_ENT_GILDED(v) { AnimationID.__f_WOODCUTTING_ENT_GILDED = v; AnimationID.__f_WOODCUTTING_ENT_GILDED_done = true; }
  static __f_WOODCUTTING_ENT_DRAGON_done = false;
  static get WOODCUTTING_ENT_DRAGON() {
    if (!AnimationID.__f_WOODCUTTING_ENT_DRAGON_done) { AnimationID.__f_WOODCUTTING_ENT_DRAGON_done = true; AnimationID.__f_WOODCUTTING_ENT_DRAGON = 3292; }
    return AnimationID.__f_WOODCUTTING_ENT_DRAGON;
  }
  static set WOODCUTTING_ENT_DRAGON(v) { AnimationID.__f_WOODCUTTING_ENT_DRAGON = v; AnimationID.__f_WOODCUTTING_ENT_DRAGON_done = true; }
  static __f_WOODCUTTING_ENT_DRAGON_OR_done = false;
  static get WOODCUTTING_ENT_DRAGON_OR() {
    if (!AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR_done) { AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR_done = true; AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR = 23; }
    return AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR;
  }
  static set WOODCUTTING_ENT_DRAGON_OR(v) { AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR = v; AnimationID.__f_WOODCUTTING_ENT_DRAGON_OR_done = true; }
  static __f_WOODCUTTING_ENT_INFERNAL_done = false;
  static get WOODCUTTING_ENT_INFERNAL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_INFERNAL_done) { AnimationID.__f_WOODCUTTING_ENT_INFERNAL_done = true; AnimationID.__f_WOODCUTTING_ENT_INFERNAL = 2116; }
    return AnimationID.__f_WOODCUTTING_ENT_INFERNAL;
  }
  static set WOODCUTTING_ENT_INFERNAL(v) { AnimationID.__f_WOODCUTTING_ENT_INFERNAL = v; AnimationID.__f_WOODCUTTING_ENT_INFERNAL_done = true; }
  static __f_WOODCUTTING_ENT_INFERNAL_OR_done = false;
  static get WOODCUTTING_ENT_INFERNAL_OR() {
    if (!AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR_done) { AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR_done = true; AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR = 8777; }
    return AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR;
  }
  static set WOODCUTTING_ENT_INFERNAL_OR(v) { AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR = v; AnimationID.__f_WOODCUTTING_ENT_INFERNAL_OR_done = true; }
  static __f_WOODCUTTING_ENT_3A_done = false;
  static get WOODCUTTING_ENT_3A() {
    if (!AnimationID.__f_WOODCUTTING_ENT_3A_done) { AnimationID.__f_WOODCUTTING_ENT_3A_done = true; AnimationID.__f_WOODCUTTING_ENT_3A = 7266; }
    return AnimationID.__f_WOODCUTTING_ENT_3A;
  }
  static set WOODCUTTING_ENT_3A(v) { AnimationID.__f_WOODCUTTING_ENT_3A = v; AnimationID.__f_WOODCUTTING_ENT_3A_done = true; }
  static __f_WOODCUTTING_ENT_CRYSTAL_done = false;
  static get WOODCUTTING_ENT_CRYSTAL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_done) { AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_done = true; AnimationID.__f_WOODCUTTING_ENT_CRYSTAL = 8323; }
    return AnimationID.__f_WOODCUTTING_ENT_CRYSTAL;
  }
  static set WOODCUTTING_ENT_CRYSTAL(v) { AnimationID.__f_WOODCUTTING_ENT_CRYSTAL = v; AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_done = true; }
  static __f_WOODCUTTING_ENT_CRYSTAL_INACTIVE_done = false;
  static get WOODCUTTING_ENT_CRYSTAL_INACTIVE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE_done) { AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE_done = true; AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE = 8327; }
    return AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE;
  }
  static set WOODCUTTING_ENT_CRYSTAL_INACTIVE(v) { AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE = v; AnimationID.__f_WOODCUTTING_ENT_CRYSTAL_INACTIVE_done = true; }
  static __f_WOODCUTTING_ENT_TRAILBLAZER_done = false;
  static get WOODCUTTING_ENT_TRAILBLAZER() {
    if (!AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER_done) { AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER_done = true; AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER = 8780; }
    return AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER;
  }
  static set WOODCUTTING_ENT_TRAILBLAZER(v) { AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER = v; AnimationID.__f_WOODCUTTING_ENT_TRAILBLAZER_done = true; }
  static __f_WOODCUTTING_ENT_2H_BRONZE_done = false;
  static get WOODCUTTING_ENT_2H_BRONZE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE_done) { AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE = 10517; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE;
  }
  static set WOODCUTTING_ENT_2H_BRONZE(v) { AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE = v; AnimationID.__f_WOODCUTTING_ENT_2H_BRONZE_done = true; }
  static __f_WOODCUTTING_ENT_2H_IRON_done = false;
  static get WOODCUTTING_ENT_2H_IRON() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_IRON_done) { AnimationID.__f_WOODCUTTING_ENT_2H_IRON_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_IRON = 10518; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_IRON;
  }
  static set WOODCUTTING_ENT_2H_IRON(v) { AnimationID.__f_WOODCUTTING_ENT_2H_IRON = v; AnimationID.__f_WOODCUTTING_ENT_2H_IRON_done = true; }
  static __f_WOODCUTTING_ENT_2H_STEEL_done = false;
  static get WOODCUTTING_ENT_2H_STEEL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_STEEL_done) { AnimationID.__f_WOODCUTTING_ENT_2H_STEEL_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_STEEL = 10519; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_STEEL;
  }
  static set WOODCUTTING_ENT_2H_STEEL(v) { AnimationID.__f_WOODCUTTING_ENT_2H_STEEL = v; AnimationID.__f_WOODCUTTING_ENT_2H_STEEL_done = true; }
  static __f_WOODCUTTING_ENT_2H_BLACK_done = false;
  static get WOODCUTTING_ENT_2H_BLACK() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_BLACK_done) { AnimationID.__f_WOODCUTTING_ENT_2H_BLACK_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_BLACK = 10520; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_BLACK;
  }
  static set WOODCUTTING_ENT_2H_BLACK(v) { AnimationID.__f_WOODCUTTING_ENT_2H_BLACK = v; AnimationID.__f_WOODCUTTING_ENT_2H_BLACK_done = true; }
  static __f_WOODCUTTING_ENT_2H_MITHRIL_done = false;
  static get WOODCUTTING_ENT_2H_MITHRIL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL_done) { AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL = 10521; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL;
  }
  static set WOODCUTTING_ENT_2H_MITHRIL(v) { AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL = v; AnimationID.__f_WOODCUTTING_ENT_2H_MITHRIL_done = true; }
  static __f_WOODCUTTING_ENT_2H_ADAMANT_done = false;
  static get WOODCUTTING_ENT_2H_ADAMANT() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT_done) { AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT = 10522; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT;
  }
  static set WOODCUTTING_ENT_2H_ADAMANT(v) { AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT = v; AnimationID.__f_WOODCUTTING_ENT_2H_ADAMANT_done = true; }
  static __f_WOODCUTTING_ENT_2H_RUNE_done = false;
  static get WOODCUTTING_ENT_2H_RUNE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_RUNE_done) { AnimationID.__f_WOODCUTTING_ENT_2H_RUNE_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_RUNE = 10523; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_RUNE;
  }
  static set WOODCUTTING_ENT_2H_RUNE(v) { AnimationID.__f_WOODCUTTING_ENT_2H_RUNE = v; AnimationID.__f_WOODCUTTING_ENT_2H_RUNE_done = true; }
  static __f_WOODCUTTING_ENT_2H_DRAGON_done = false;
  static get WOODCUTTING_ENT_2H_DRAGON() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON_done) { AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON = 10524; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON;
  }
  static set WOODCUTTING_ENT_2H_DRAGON(v) { AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON = v; AnimationID.__f_WOODCUTTING_ENT_2H_DRAGON_done = true; }
  static __f_WOODCUTTING_ENT_2H_CRYSTAL_done = false;
  static get WOODCUTTING_ENT_2H_CRYSTAL() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_done) { AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL = 10525; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL;
  }
  static set WOODCUTTING_ENT_2H_CRYSTAL(v) { AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL = v; AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_done = true; }
  static __f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE_done = false;
  static get WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE_done) { AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE = 10526; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE;
  }
  static set WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE(v) { AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE = v; AnimationID.__f_WOODCUTTING_ENT_2H_CRYSTAL_INACTIVE_done = true; }
  static __f_WOODCUTTING_ENT_2H_3A_done = false;
  static get WOODCUTTING_ENT_2H_3A() {
    if (!AnimationID.__f_WOODCUTTING_ENT_2H_3A_done) { AnimationID.__f_WOODCUTTING_ENT_2H_3A_done = true; AnimationID.__f_WOODCUTTING_ENT_2H_3A = 10527; }
    return AnimationID.__f_WOODCUTTING_ENT_2H_3A;
  }
  static set WOODCUTTING_ENT_2H_3A(v) { AnimationID.__f_WOODCUTTING_ENT_2H_3A = v; AnimationID.__f_WOODCUTTING_ENT_2H_3A_done = true; }
  static __f_CONSUMING_done = false;
  static get CONSUMING() {
    if (!AnimationID.__f_CONSUMING_done) { AnimationID.__f_CONSUMING_done = true; AnimationID.__f_CONSUMING = 829; }
    return AnimationID.__f_CONSUMING;
  }
  static set CONSUMING(v) { AnimationID.__f_CONSUMING = v; AnimationID.__f_CONSUMING_done = true; }
  static __f_FIREMAKING_done = false;
  static get FIREMAKING() {
    if (!AnimationID.__f_FIREMAKING_done) { AnimationID.__f_FIREMAKING_done = true; AnimationID.__f_FIREMAKING = 733; }
    return AnimationID.__f_FIREMAKING;
  }
  static set FIREMAKING(v) { AnimationID.__f_FIREMAKING = v; AnimationID.__f_FIREMAKING_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE = 10563; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_ARCTIC_PINE_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD = 10564; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_BLISTERWOOD_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_LOGS() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS = 10565; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_LOGS(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_LOGS_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_MAGIC() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC = 10566; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_MAGIC(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAGIC_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY = 10567; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAHOGANY_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_MAPLE() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE = 10568; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_MAPLE(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_MAPLE_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_OAK_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_OAK() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK = 10569; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_OAK(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_OAK_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD = 10570; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_REDWOOD_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_TEAK() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK = 10571; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_TEAK(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_TEAK_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_WILLOW() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW = 10572; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_WILLOW(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_WILLOW_done = true; }
  static __f_FIREMAKING_FORESTERS_CAMPFIRE_YEW_done = false;
  static get FIREMAKING_FORESTERS_CAMPFIRE_YEW() {
    if (!AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW_done) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW_done = true; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW = 10573; }
    return AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW;
  }
  static set FIREMAKING_FORESTERS_CAMPFIRE_YEW(v) { AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW = v; AnimationID.__f_FIREMAKING_FORESTERS_CAMPFIRE_YEW_done = true; }
  static __f_DEATH_done = false;
  static get DEATH() {
    if (!AnimationID.__f_DEATH_done) { AnimationID.__f_DEATH_done = true; AnimationID.__f_DEATH = 836; }
    return AnimationID.__f_DEATH;
  }
  static set DEATH(v) { AnimationID.__f_DEATH = v; AnimationID.__f_DEATH_done = true; }
  static __f_COOKING_FIRE_done = false;
  static get COOKING_FIRE() {
    if (!AnimationID.__f_COOKING_FIRE_done) { AnimationID.__f_COOKING_FIRE_done = true; AnimationID.__f_COOKING_FIRE = 897; }
    return AnimationID.__f_COOKING_FIRE;
  }
  static set COOKING_FIRE(v) { AnimationID.__f_COOKING_FIRE = v; AnimationID.__f_COOKING_FIRE_done = true; }
  static __f_COOKING_RANGE_done = false;
  static get COOKING_RANGE() {
    if (!AnimationID.__f_COOKING_RANGE_done) { AnimationID.__f_COOKING_RANGE_done = true; AnimationID.__f_COOKING_RANGE = 896; }
    return AnimationID.__f_COOKING_RANGE;
  }
  static set COOKING_RANGE(v) { AnimationID.__f_COOKING_RANGE = v; AnimationID.__f_COOKING_RANGE_done = true; }
  static __f_COOKING_WINE_done = false;
  static get COOKING_WINE() {
    if (!AnimationID.__f_COOKING_WINE_done) { AnimationID.__f_COOKING_WINE_done = true; AnimationID.__f_COOKING_WINE = 7529; }
    return AnimationID.__f_COOKING_WINE;
  }
  static set COOKING_WINE(v) { AnimationID.__f_COOKING_WINE = v; AnimationID.__f_COOKING_WINE_done = true; }
  static __f_FLETCHING_BOW_CUTTING_done = false;
  static get FLETCHING_BOW_CUTTING() {
    if (!AnimationID.__f_FLETCHING_BOW_CUTTING_done) { AnimationID.__f_FLETCHING_BOW_CUTTING_done = true; AnimationID.__f_FLETCHING_BOW_CUTTING = 1248; }
    return AnimationID.__f_FLETCHING_BOW_CUTTING;
  }
  static set FLETCHING_BOW_CUTTING(v) { AnimationID.__f_FLETCHING_BOW_CUTTING = v; AnimationID.__f_FLETCHING_BOW_CUTTING_done = true; }
  static __f_HUNTER_LAY_BOXTRAP_BIRDSNARE_done = false;
  static get HUNTER_LAY_BOXTRAP_BIRDSNARE() {
    if (!AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE_done) { AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE_done = true; AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE = 5208; }
    return AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE;
  }
  static set HUNTER_LAY_BOXTRAP_BIRDSNARE(v) { AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE = v; AnimationID.__f_HUNTER_LAY_BOXTRAP_BIRDSNARE_done = true; }
  static __f_HUNTER_LAY_NETTRAP_done = false;
  static get HUNTER_LAY_NETTRAP() {
    if (!AnimationID.__f_HUNTER_LAY_NETTRAP_done) { AnimationID.__f_HUNTER_LAY_NETTRAP_done = true; AnimationID.__f_HUNTER_LAY_NETTRAP = 5215; }
    return AnimationID.__f_HUNTER_LAY_NETTRAP;
  }
  static set HUNTER_LAY_NETTRAP(v) { AnimationID.__f_HUNTER_LAY_NETTRAP = v; AnimationID.__f_HUNTER_LAY_NETTRAP_done = true; }
  static __f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP_done = false;
  static get HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP() {
    if (!AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP_done) { AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP_done = true; AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP = 7259; }
    return AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP;
  }
  static set HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP(v) { AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP = v; AnimationID.__f_HUNTER_LAY_MANIACAL_MONKEY_BOULDER_TRAP_done = true; }
  static __f_HUNTER_CHECK_BIRD_SNARE_done = false;
  static get HUNTER_CHECK_BIRD_SNARE() {
    if (!AnimationID.__f_HUNTER_CHECK_BIRD_SNARE_done) { AnimationID.__f_HUNTER_CHECK_BIRD_SNARE_done = true; AnimationID.__f_HUNTER_CHECK_BIRD_SNARE = 5207; }
    return AnimationID.__f_HUNTER_CHECK_BIRD_SNARE;
  }
  static set HUNTER_CHECK_BIRD_SNARE(v) { AnimationID.__f_HUNTER_CHECK_BIRD_SNARE = v; AnimationID.__f_HUNTER_CHECK_BIRD_SNARE_done = true; }
  static __f_HERBLORE_MAKE_TAR_done = false;
  static get HERBLORE_MAKE_TAR() {
    if (!AnimationID.__f_HERBLORE_MAKE_TAR_done) { AnimationID.__f_HERBLORE_MAKE_TAR_done = true; AnimationID.__f_HERBLORE_MAKE_TAR = 5249; }
    return AnimationID.__f_HERBLORE_MAKE_TAR;
  }
  static set HERBLORE_MAKE_TAR(v) { AnimationID.__f_HERBLORE_MAKE_TAR = v; AnimationID.__f_HERBLORE_MAKE_TAR_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS = 4436; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BRONZE_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS = 4437; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_BLURITE_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS = 4438; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_IRON_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS = 4439; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_STEEL_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS = 4440; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_MITHRIL_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS = 4441; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_ADAMANTITE_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS = 4442; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_RUNITE_LIMBS_done = true; }
  static __f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS_done = false;
  static get FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS_done) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS_done = true; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS = 7860; }
    return AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS;
  }
  static set FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS(v) { AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS = v; AnimationID.__f_FLETCHING_ATTACH_STOCK_TO_DRAGON_LIMBS_done = true; }
  static __f_FLETCHING_STRING_NORMAL_SHORTBOW_done = false;
  static get FLETCHING_STRING_NORMAL_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW = 6678; }
    return AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW;
  }
  static set FLETCHING_STRING_NORMAL_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_NORMAL_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_NORMAL_LONGBOW_done = false;
  static get FLETCHING_STRING_NORMAL_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW = 6684; }
    return AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW;
  }
  static set FLETCHING_STRING_NORMAL_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_NORMAL_LONGBOW_done = true; }
  static __f_FLETCHING_STRING_OAK_SHORTBOW_done = false;
  static get FLETCHING_STRING_OAK_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW = 6679; }
    return AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW;
  }
  static set FLETCHING_STRING_OAK_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_OAK_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_OAK_LONGBOW_done = false;
  static get FLETCHING_STRING_OAK_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW = 6685; }
    return AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW;
  }
  static set FLETCHING_STRING_OAK_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_OAK_LONGBOW_done = true; }
  static __f_FLETCHING_STRING_WILLOW_SHORTBOW_done = false;
  static get FLETCHING_STRING_WILLOW_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW = 6680; }
    return AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW;
  }
  static set FLETCHING_STRING_WILLOW_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_WILLOW_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_WILLOW_LONGBOW_done = false;
  static get FLETCHING_STRING_WILLOW_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW = 6686; }
    return AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW;
  }
  static set FLETCHING_STRING_WILLOW_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_WILLOW_LONGBOW_done = true; }
  static __f_FLETCHING_STRING_MAPLE_SHORTBOW_done = false;
  static get FLETCHING_STRING_MAPLE_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW = 6681; }
    return AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW;
  }
  static set FLETCHING_STRING_MAPLE_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_MAPLE_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_MAPLE_LONGBOW_done = false;
  static get FLETCHING_STRING_MAPLE_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW = 6687; }
    return AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW;
  }
  static set FLETCHING_STRING_MAPLE_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_MAPLE_LONGBOW_done = true; }
  static __f_FLETCHING_STRING_YEW_SHORTBOW_done = false;
  static get FLETCHING_STRING_YEW_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW = 6682; }
    return AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW;
  }
  static set FLETCHING_STRING_YEW_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_YEW_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_YEW_LONGBOW_done = false;
  static get FLETCHING_STRING_YEW_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW = 6688; }
    return AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW;
  }
  static set FLETCHING_STRING_YEW_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_YEW_LONGBOW_done = true; }
  static __f_FLETCHING_STRING_MAGIC_SHORTBOW_done = false;
  static get FLETCHING_STRING_MAGIC_SHORTBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW_done) { AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW_done = true; AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW = 6683; }
    return AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW;
  }
  static set FLETCHING_STRING_MAGIC_SHORTBOW(v) { AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW = v; AnimationID.__f_FLETCHING_STRING_MAGIC_SHORTBOW_done = true; }
  static __f_FLETCHING_STRING_MAGIC_LONGBOW_done = false;
  static get FLETCHING_STRING_MAGIC_LONGBOW() {
    if (!AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW_done) { AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW_done = true; AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW = 6689; }
    return AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW;
  }
  static set FLETCHING_STRING_MAGIC_LONGBOW(v) { AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW = v; AnimationID.__f_FLETCHING_STRING_MAGIC_LONGBOW_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT = 8472; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BRONZE_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT = 8473; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_IRON_BROAD_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT = 8474; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_BLURITE_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT = 8475; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_STEEL_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT = 8476; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_MITHRIL_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT = 8477; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_ADAMANT_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT = 8478; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_RUNE_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT_done = false;
  static get FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT_done) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT_done = true; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT = 8479; }
    return AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT;
  }
  static set FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT(v) { AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT = v; AnimationID.__f_FLETCHING_ATTACH_BOLT_TIPS_TO_DRAGON_BOLT_done = true; }
  static __f_FLETCHING_ATTACH_HEADS_done = false;
  static get FLETCHING_ATTACH_HEADS() {
    if (!AnimationID.__f_FLETCHING_ATTACH_HEADS_done) { AnimationID.__f_FLETCHING_ATTACH_HEADS_done = true; AnimationID.__f_FLETCHING_ATTACH_HEADS = 8480; }
    return AnimationID.__f_FLETCHING_ATTACH_HEADS;
  }
  static set FLETCHING_ATTACH_HEADS(v) { AnimationID.__f_FLETCHING_ATTACH_HEADS = v; AnimationID.__f_FLETCHING_ATTACH_HEADS_done = true; }
  static __f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT_done = false;
  static get FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT() {
    if (!AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT_done) { AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT_done = true; AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT = 8481; }
    return AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT;
  }
  static set FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT(v) { AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT = v; AnimationID.__f_FLETCHING_ATTACH_FEATHERS_TO_ARROWSHAFT_done = true; }
  static __f_GEM_CUTTING_OPAL_done = false;
  static get GEM_CUTTING_OPAL() {
    if (!AnimationID.__f_GEM_CUTTING_OPAL_done) { AnimationID.__f_GEM_CUTTING_OPAL_done = true; AnimationID.__f_GEM_CUTTING_OPAL = 890; }
    return AnimationID.__f_GEM_CUTTING_OPAL;
  }
  static set GEM_CUTTING_OPAL(v) { AnimationID.__f_GEM_CUTTING_OPAL = v; AnimationID.__f_GEM_CUTTING_OPAL_done = true; }
  static __f_GEM_CUTTING_JADE_done = false;
  static get GEM_CUTTING_JADE() {
    if (!AnimationID.__f_GEM_CUTTING_JADE_done) { AnimationID.__f_GEM_CUTTING_JADE_done = true; AnimationID.__f_GEM_CUTTING_JADE = 891; }
    return AnimationID.__f_GEM_CUTTING_JADE;
  }
  static set GEM_CUTTING_JADE(v) { AnimationID.__f_GEM_CUTTING_JADE = v; AnimationID.__f_GEM_CUTTING_JADE_done = true; }
  static __f_GEM_CUTTING_REDTOPAZ_done = false;
  static get GEM_CUTTING_REDTOPAZ() {
    if (!AnimationID.__f_GEM_CUTTING_REDTOPAZ_done) { AnimationID.__f_GEM_CUTTING_REDTOPAZ_done = true; AnimationID.__f_GEM_CUTTING_REDTOPAZ = 892; }
    return AnimationID.__f_GEM_CUTTING_REDTOPAZ;
  }
  static set GEM_CUTTING_REDTOPAZ(v) { AnimationID.__f_GEM_CUTTING_REDTOPAZ = v; AnimationID.__f_GEM_CUTTING_REDTOPAZ_done = true; }
  static __f_GEM_CUTTING_SAPPHIRE_done = false;
  static get GEM_CUTTING_SAPPHIRE() {
    if (!AnimationID.__f_GEM_CUTTING_SAPPHIRE_done) { AnimationID.__f_GEM_CUTTING_SAPPHIRE_done = true; AnimationID.__f_GEM_CUTTING_SAPPHIRE = 888; }
    return AnimationID.__f_GEM_CUTTING_SAPPHIRE;
  }
  static set GEM_CUTTING_SAPPHIRE(v) { AnimationID.__f_GEM_CUTTING_SAPPHIRE = v; AnimationID.__f_GEM_CUTTING_SAPPHIRE_done = true; }
  static __f_GEM_CUTTING_EMERALD_done = false;
  static get GEM_CUTTING_EMERALD() {
    if (!AnimationID.__f_GEM_CUTTING_EMERALD_done) { AnimationID.__f_GEM_CUTTING_EMERALD_done = true; AnimationID.__f_GEM_CUTTING_EMERALD = 889; }
    return AnimationID.__f_GEM_CUTTING_EMERALD;
  }
  static set GEM_CUTTING_EMERALD(v) { AnimationID.__f_GEM_CUTTING_EMERALD = v; AnimationID.__f_GEM_CUTTING_EMERALD_done = true; }
  static __f_GEM_CUTTING_RUBY_done = false;
  static get GEM_CUTTING_RUBY() {
    if (!AnimationID.__f_GEM_CUTTING_RUBY_done) { AnimationID.__f_GEM_CUTTING_RUBY_done = true; AnimationID.__f_GEM_CUTTING_RUBY = 887; }
    return AnimationID.__f_GEM_CUTTING_RUBY;
  }
  static set GEM_CUTTING_RUBY(v) { AnimationID.__f_GEM_CUTTING_RUBY = v; AnimationID.__f_GEM_CUTTING_RUBY_done = true; }
  static __f_GEM_CUTTING_DIAMOND_done = false;
  static get GEM_CUTTING_DIAMOND() {
    if (!AnimationID.__f_GEM_CUTTING_DIAMOND_done) { AnimationID.__f_GEM_CUTTING_DIAMOND_done = true; AnimationID.__f_GEM_CUTTING_DIAMOND = 886; }
    return AnimationID.__f_GEM_CUTTING_DIAMOND;
  }
  static set GEM_CUTTING_DIAMOND(v) { AnimationID.__f_GEM_CUTTING_DIAMOND = v; AnimationID.__f_GEM_CUTTING_DIAMOND_done = true; }
  static __f_GEM_CUTTING_AMETHYST_done = false;
  static get GEM_CUTTING_AMETHYST() {
    if (!AnimationID.__f_GEM_CUTTING_AMETHYST_done) { AnimationID.__f_GEM_CUTTING_AMETHYST_done = true; AnimationID.__f_GEM_CUTTING_AMETHYST = 6295; }
    return AnimationID.__f_GEM_CUTTING_AMETHYST;
  }
  static set GEM_CUTTING_AMETHYST(v) { AnimationID.__f_GEM_CUTTING_AMETHYST = v; AnimationID.__f_GEM_CUTTING_AMETHYST_done = true; }
  static __f_CRAFTING_LEATHER_done = false;
  static get CRAFTING_LEATHER() {
    if (!AnimationID.__f_CRAFTING_LEATHER_done) { AnimationID.__f_CRAFTING_LEATHER_done = true; AnimationID.__f_CRAFTING_LEATHER = 1249; }
    return AnimationID.__f_CRAFTING_LEATHER;
  }
  static set CRAFTING_LEATHER(v) { AnimationID.__f_CRAFTING_LEATHER = v; AnimationID.__f_CRAFTING_LEATHER_done = true; }
  static __f_CRAFTING_GLASSBLOWING_done = false;
  static get CRAFTING_GLASSBLOWING() {
    if (!AnimationID.__f_CRAFTING_GLASSBLOWING_done) { AnimationID.__f_CRAFTING_GLASSBLOWING_done = true; AnimationID.__f_CRAFTING_GLASSBLOWING = 884; }
    return AnimationID.__f_CRAFTING_GLASSBLOWING;
  }
  static set CRAFTING_GLASSBLOWING(v) { AnimationID.__f_CRAFTING_GLASSBLOWING = v; AnimationID.__f_CRAFTING_GLASSBLOWING_done = true; }
  static __f_CRAFTING_SPINNING_done = false;
  static get CRAFTING_SPINNING() {
    if (!AnimationID.__f_CRAFTING_SPINNING_done) { AnimationID.__f_CRAFTING_SPINNING_done = true; AnimationID.__f_CRAFTING_SPINNING = 894; }
    return AnimationID.__f_CRAFTING_SPINNING;
  }
  static set CRAFTING_SPINNING(v) { AnimationID.__f_CRAFTING_SPINNING = v; AnimationID.__f_CRAFTING_SPINNING_done = true; }
  static __f_CRAFTING_POTTERS_WHEEL_done = false;
  static get CRAFTING_POTTERS_WHEEL() {
    if (!AnimationID.__f_CRAFTING_POTTERS_WHEEL_done) { AnimationID.__f_CRAFTING_POTTERS_WHEEL_done = true; AnimationID.__f_CRAFTING_POTTERS_WHEEL = 883; }
    return AnimationID.__f_CRAFTING_POTTERS_WHEEL;
  }
  static set CRAFTING_POTTERS_WHEEL(v) { AnimationID.__f_CRAFTING_POTTERS_WHEEL = v; AnimationID.__f_CRAFTING_POTTERS_WHEEL_done = true; }
  static __f_CRAFTING_POTTERY_OVEN_done = false;
  static get CRAFTING_POTTERY_OVEN() {
    if (!AnimationID.__f_CRAFTING_POTTERY_OVEN_done) { AnimationID.__f_CRAFTING_POTTERY_OVEN_done = true; AnimationID.__f_CRAFTING_POTTERY_OVEN = 24975; }
    return AnimationID.__f_CRAFTING_POTTERY_OVEN;
  }
  static set CRAFTING_POTTERY_OVEN(v) { AnimationID.__f_CRAFTING_POTTERY_OVEN = v; AnimationID.__f_CRAFTING_POTTERY_OVEN_done = true; }
  static __f_CRAFTING_LOOM_done = false;
  static get CRAFTING_LOOM() {
    if (!AnimationID.__f_CRAFTING_LOOM_done) { AnimationID.__f_CRAFTING_LOOM_done = true; AnimationID.__f_CRAFTING_LOOM = 2270; }
    return AnimationID.__f_CRAFTING_LOOM;
  }
  static set CRAFTING_LOOM(v) { AnimationID.__f_CRAFTING_LOOM = v; AnimationID.__f_CRAFTING_LOOM_done = true; }
  static __f_CRAFTING_CRUSH_BLESSED_BONES_done = false;
  static get CRAFTING_CRUSH_BLESSED_BONES() {
    if (!AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES_done) { AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES_done = true; AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES = 11099; }
    return AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES;
  }
  static set CRAFTING_CRUSH_BLESSED_BONES(v) { AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES = v; AnimationID.__f_CRAFTING_CRUSH_BLESSED_BONES_done = true; }
  static __f_SMITHING_SMELTING_done = false;
  static get SMITHING_SMELTING() {
    if (!AnimationID.__f_SMITHING_SMELTING_done) { AnimationID.__f_SMITHING_SMELTING_done = true; AnimationID.__f_SMITHING_SMELTING = 899; }
    return AnimationID.__f_SMITHING_SMELTING;
  }
  static set SMITHING_SMELTING(v) { AnimationID.__f_SMITHING_SMELTING = v; AnimationID.__f_SMITHING_SMELTING_done = true; }
  static __f_SMITHING_CANNONBALL_done = false;
  static get SMITHING_CANNONBALL() {
    if (!AnimationID.__f_SMITHING_CANNONBALL_done) { AnimationID.__f_SMITHING_CANNONBALL_done = true; AnimationID.__f_SMITHING_CANNONBALL = 827; }
    return AnimationID.__f_SMITHING_CANNONBALL;
  }
  static set SMITHING_CANNONBALL(v) { AnimationID.__f_SMITHING_CANNONBALL = v; AnimationID.__f_SMITHING_CANNONBALL_done = true; }
  static __f_SMITHING_ANVIL_done = false;
  static get SMITHING_ANVIL() {
    if (!AnimationID.__f_SMITHING_ANVIL_done) { AnimationID.__f_SMITHING_ANVIL_done = true; AnimationID.__f_SMITHING_ANVIL = 898; }
    return AnimationID.__f_SMITHING_ANVIL;
  }
  static set SMITHING_ANVIL(v) { AnimationID.__f_SMITHING_ANVIL = v; AnimationID.__f_SMITHING_ANVIL_done = true; }
  static __f_SMITHING_IMCANDO_HAMMER_done = false;
  static get SMITHING_IMCANDO_HAMMER() {
    if (!AnimationID.__f_SMITHING_IMCANDO_HAMMER_done) { AnimationID.__f_SMITHING_IMCANDO_HAMMER_done = true; AnimationID.__f_SMITHING_IMCANDO_HAMMER = 8911; }
    return AnimationID.__f_SMITHING_IMCANDO_HAMMER;
  }
  static set SMITHING_IMCANDO_HAMMER(v) { AnimationID.__f_SMITHING_IMCANDO_HAMMER = v; AnimationID.__f_SMITHING_IMCANDO_HAMMER_done = true; }
  static __f_FISHING_BIG_NET_done = false;
  static get FISHING_BIG_NET() {
    if (!AnimationID.__f_FISHING_BIG_NET_done) { AnimationID.__f_FISHING_BIG_NET_done = true; AnimationID.__f_FISHING_BIG_NET = 620; }
    return AnimationID.__f_FISHING_BIG_NET;
  }
  static set FISHING_BIG_NET(v) { AnimationID.__f_FISHING_BIG_NET = v; AnimationID.__f_FISHING_BIG_NET_done = true; }
  static __f_FISHING_NET_done = false;
  static get FISHING_NET() {
    if (!AnimationID.__f_FISHING_NET_done) { AnimationID.__f_FISHING_NET_done = true; AnimationID.__f_FISHING_NET = 621; }
    return AnimationID.__f_FISHING_NET;
  }
  static set FISHING_NET(v) { AnimationID.__f_FISHING_NET = v; AnimationID.__f_FISHING_NET_done = true; }
  static __f_FISHING_POLE_CAST_done = false;
  static get FISHING_POLE_CAST() {
    if (!AnimationID.__f_FISHING_POLE_CAST_done) { AnimationID.__f_FISHING_POLE_CAST_done = true; AnimationID.__f_FISHING_POLE_CAST = 623; }
    return AnimationID.__f_FISHING_POLE_CAST;
  }
  static set FISHING_POLE_CAST(v) { AnimationID.__f_FISHING_POLE_CAST = v; AnimationID.__f_FISHING_POLE_CAST_done = true; }
  static __f_FISHING_CAGE_done = false;
  static get FISHING_CAGE() {
    if (!AnimationID.__f_FISHING_CAGE_done) { AnimationID.__f_FISHING_CAGE_done = true; AnimationID.__f_FISHING_CAGE = 619; }
    return AnimationID.__f_FISHING_CAGE;
  }
  static set FISHING_CAGE(v) { AnimationID.__f_FISHING_CAGE = v; AnimationID.__f_FISHING_CAGE_done = true; }
  static __f_FISHING_HARPOON_done = false;
  static get FISHING_HARPOON() {
    if (!AnimationID.__f_FISHING_HARPOON_done) { AnimationID.__f_FISHING_HARPOON_done = true; AnimationID.__f_FISHING_HARPOON = 618; }
    return AnimationID.__f_FISHING_HARPOON;
  }
  static set FISHING_HARPOON(v) { AnimationID.__f_FISHING_HARPOON = v; AnimationID.__f_FISHING_HARPOON_done = true; }
  static __f_FISHING_BARBTAIL_HARPOON_done = false;
  static get FISHING_BARBTAIL_HARPOON() {
    if (!AnimationID.__f_FISHING_BARBTAIL_HARPOON_done) { AnimationID.__f_FISHING_BARBTAIL_HARPOON_done = true; AnimationID.__f_FISHING_BARBTAIL_HARPOON = 5108; }
    return AnimationID.__f_FISHING_BARBTAIL_HARPOON;
  }
  static set FISHING_BARBTAIL_HARPOON(v) { AnimationID.__f_FISHING_BARBTAIL_HARPOON = v; AnimationID.__f_FISHING_BARBTAIL_HARPOON_done = true; }
  static __f_FISHING_DRAGON_HARPOON_done = false;
  static get FISHING_DRAGON_HARPOON() {
    if (!AnimationID.__f_FISHING_DRAGON_HARPOON_done) { AnimationID.__f_FISHING_DRAGON_HARPOON_done = true; AnimationID.__f_FISHING_DRAGON_HARPOON = 7401; }
    return AnimationID.__f_FISHING_DRAGON_HARPOON;
  }
  static set FISHING_DRAGON_HARPOON(v) { AnimationID.__f_FISHING_DRAGON_HARPOON = v; AnimationID.__f_FISHING_DRAGON_HARPOON_done = true; }
  static __f_FISHING_DRAGON_HARPOON_OR_done = false;
  static get FISHING_DRAGON_HARPOON_OR() {
    if (!AnimationID.__f_FISHING_DRAGON_HARPOON_OR_done) { AnimationID.__f_FISHING_DRAGON_HARPOON_OR_done = true; AnimationID.__f_FISHING_DRAGON_HARPOON_OR = 88; }
    return AnimationID.__f_FISHING_DRAGON_HARPOON_OR;
  }
  static set FISHING_DRAGON_HARPOON_OR(v) { AnimationID.__f_FISHING_DRAGON_HARPOON_OR = v; AnimationID.__f_FISHING_DRAGON_HARPOON_OR_done = true; }
  static __f_FISHING_INFERNAL_HARPOON_done = false;
  static get FISHING_INFERNAL_HARPOON() {
    if (!AnimationID.__f_FISHING_INFERNAL_HARPOON_done) { AnimationID.__f_FISHING_INFERNAL_HARPOON_done = true; AnimationID.__f_FISHING_INFERNAL_HARPOON = 7402; }
    return AnimationID.__f_FISHING_INFERNAL_HARPOON;
  }
  static set FISHING_INFERNAL_HARPOON(v) { AnimationID.__f_FISHING_INFERNAL_HARPOON = v; AnimationID.__f_FISHING_INFERNAL_HARPOON_done = true; }
  static __f_FISHING_CRYSTAL_HARPOON_done = false;
  static get FISHING_CRYSTAL_HARPOON() {
    if (!AnimationID.__f_FISHING_CRYSTAL_HARPOON_done) { AnimationID.__f_FISHING_CRYSTAL_HARPOON_done = true; AnimationID.__f_FISHING_CRYSTAL_HARPOON = 8336; }
    return AnimationID.__f_FISHING_CRYSTAL_HARPOON;
  }
  static set FISHING_CRYSTAL_HARPOON(v) { AnimationID.__f_FISHING_CRYSTAL_HARPOON = v; AnimationID.__f_FISHING_CRYSTAL_HARPOON_done = true; }
  static __f_FISHING_TRAILBLAZER_HARPOON_done = false;
  static get FISHING_TRAILBLAZER_HARPOON() {
    if (!AnimationID.__f_FISHING_TRAILBLAZER_HARPOON_done) { AnimationID.__f_FISHING_TRAILBLAZER_HARPOON_done = true; AnimationID.__f_FISHING_TRAILBLAZER_HARPOON = 8784; }
    return AnimationID.__f_FISHING_TRAILBLAZER_HARPOON;
  }
  static set FISHING_TRAILBLAZER_HARPOON(v) { AnimationID.__f_FISHING_TRAILBLAZER_HARPOON = v; AnimationID.__f_FISHING_TRAILBLAZER_HARPOON_done = true; }
  static __f_FISHING_OILY_ROD_done = false;
  static get FISHING_OILY_ROD() {
    if (!AnimationID.__f_FISHING_OILY_ROD_done) { AnimationID.__f_FISHING_OILY_ROD_done = true; AnimationID.__f_FISHING_OILY_ROD = 622; }
    return AnimationID.__f_FISHING_OILY_ROD;
  }
  static set FISHING_OILY_ROD(v) { AnimationID.__f_FISHING_OILY_ROD = v; AnimationID.__f_FISHING_OILY_ROD_done = true; }
  static __f_FISHING_KARAMBWAN_done = false;
  static get FISHING_KARAMBWAN() {
    if (!AnimationID.__f_FISHING_KARAMBWAN_done) { AnimationID.__f_FISHING_KARAMBWAN_done = true; AnimationID.__f_FISHING_KARAMBWAN = 1193; }
    return AnimationID.__f_FISHING_KARAMBWAN;
  }
  static set FISHING_KARAMBWAN(v) { AnimationID.__f_FISHING_KARAMBWAN = v; AnimationID.__f_FISHING_KARAMBWAN_done = true; }
  static __f_FISHING_CRUSHING_INFERNAL_EELS_done = false;
  static get FISHING_CRUSHING_INFERNAL_EELS() {
    if (!AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_done) { AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_done = true; AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS = 7553; }
    return AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS;
  }
  static set FISHING_CRUSHING_INFERNAL_EELS(v) { AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS = v; AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_done = true; }
  static __f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER_done = false;
  static get FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER() {
    if (!AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER_done) { AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER_done = true; AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER = 8969; }
    return AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER;
  }
  static set FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER(v) { AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER = v; AnimationID.__f_FISHING_CRUSHING_INFERNAL_EELS_IMCANDO_HAMMER_done = true; }
  static __f_FISHING_CUTTING_SACRED_EELS_done = false;
  static get FISHING_CUTTING_SACRED_EELS() {
    if (!AnimationID.__f_FISHING_CUTTING_SACRED_EELS_done) { AnimationID.__f_FISHING_CUTTING_SACRED_EELS_done = true; AnimationID.__f_FISHING_CUTTING_SACRED_EELS = 7151; }
    return AnimationID.__f_FISHING_CUTTING_SACRED_EELS;
  }
  static set FISHING_CUTTING_SACRED_EELS(v) { AnimationID.__f_FISHING_CUTTING_SACRED_EELS = v; AnimationID.__f_FISHING_CUTTING_SACRED_EELS_done = true; }
  static __f_FISHING_BAREHAND_done = false;
  static get FISHING_BAREHAND() {
    if (!AnimationID.__f_FISHING_BAREHAND_done) { AnimationID.__f_FISHING_BAREHAND_done = true; AnimationID.__f_FISHING_BAREHAND = 6709; }
    return AnimationID.__f_FISHING_BAREHAND;
  }
  static set FISHING_BAREHAND(v) { AnimationID.__f_FISHING_BAREHAND = v; AnimationID.__f_FISHING_BAREHAND_done = true; }
  static __f_FISHING_BAREHAND_WINDUP_1_done = false;
  static get FISHING_BAREHAND_WINDUP_1() {
    if (!AnimationID.__f_FISHING_BAREHAND_WINDUP_1_done) { AnimationID.__f_FISHING_BAREHAND_WINDUP_1_done = true; AnimationID.__f_FISHING_BAREHAND_WINDUP_1 = 6703; }
    return AnimationID.__f_FISHING_BAREHAND_WINDUP_1;
  }
  static set FISHING_BAREHAND_WINDUP_1(v) { AnimationID.__f_FISHING_BAREHAND_WINDUP_1 = v; AnimationID.__f_FISHING_BAREHAND_WINDUP_1_done = true; }
  static __f_FISHING_BAREHAND_WINDUP_2_done = false;
  static get FISHING_BAREHAND_WINDUP_2() {
    if (!AnimationID.__f_FISHING_BAREHAND_WINDUP_2_done) { AnimationID.__f_FISHING_BAREHAND_WINDUP_2_done = true; AnimationID.__f_FISHING_BAREHAND_WINDUP_2 = 6704; }
    return AnimationID.__f_FISHING_BAREHAND_WINDUP_2;
  }
  static set FISHING_BAREHAND_WINDUP_2(v) { AnimationID.__f_FISHING_BAREHAND_WINDUP_2 = v; AnimationID.__f_FISHING_BAREHAND_WINDUP_2_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_SHARK_1_done = false;
  static get FISHING_BAREHAND_CAUGHT_SHARK_1() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1 = 6705; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1;
  }
  static set FISHING_BAREHAND_CAUGHT_SHARK_1(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_1_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_SHARK_2_done = false;
  static get FISHING_BAREHAND_CAUGHT_SHARK_2() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2 = 6706; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2;
  }
  static set FISHING_BAREHAND_CAUGHT_SHARK_2(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SHARK_2_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1_done = false;
  static get FISHING_BAREHAND_CAUGHT_SWORDFISH_1() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1 = 6707; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1;
  }
  static set FISHING_BAREHAND_CAUGHT_SWORDFISH_1(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_1_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2_done = false;
  static get FISHING_BAREHAND_CAUGHT_SWORDFISH_2() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2 = 6708; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2;
  }
  static set FISHING_BAREHAND_CAUGHT_SWORDFISH_2(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_SWORDFISH_2_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_TUNA_1_done = false;
  static get FISHING_BAREHAND_CAUGHT_TUNA_1() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1 = 6710; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1;
  }
  static set FISHING_BAREHAND_CAUGHT_TUNA_1(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_1_done = true; }
  static __f_FISHING_BAREHAND_CAUGHT_TUNA_2_done = false;
  static get FISHING_BAREHAND_CAUGHT_TUNA_2() {
    if (!AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2_done) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2_done = true; AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2 = 6711; }
    return AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2;
  }
  static set FISHING_BAREHAND_CAUGHT_TUNA_2(v) { AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2 = v; AnimationID.__f_FISHING_BAREHAND_CAUGHT_TUNA_2_done = true; }
  static __f_FISHING_PEARL_ROD_done = false;
  static get FISHING_PEARL_ROD() {
    if (!AnimationID.__f_FISHING_PEARL_ROD_done) { AnimationID.__f_FISHING_PEARL_ROD_done = true; AnimationID.__f_FISHING_PEARL_ROD = 8188; }
    return AnimationID.__f_FISHING_PEARL_ROD;
  }
  static set FISHING_PEARL_ROD(v) { AnimationID.__f_FISHING_PEARL_ROD = v; AnimationID.__f_FISHING_PEARL_ROD_done = true; }
  static __f_FISHING_PEARL_FLY_ROD_done = false;
  static get FISHING_PEARL_FLY_ROD() {
    if (!AnimationID.__f_FISHING_PEARL_FLY_ROD_done) { AnimationID.__f_FISHING_PEARL_FLY_ROD_done = true; AnimationID.__f_FISHING_PEARL_FLY_ROD = 8189; }
    return AnimationID.__f_FISHING_PEARL_FLY_ROD;
  }
  static set FISHING_PEARL_FLY_ROD(v) { AnimationID.__f_FISHING_PEARL_FLY_ROD = v; AnimationID.__f_FISHING_PEARL_FLY_ROD_done = true; }
  static __f_FISHING_PEARL_BARBARIAN_ROD_done = false;
  static get FISHING_PEARL_BARBARIAN_ROD() {
    if (!AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_done) { AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_done = true; AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD = 8190; }
    return AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD;
  }
  static set FISHING_PEARL_BARBARIAN_ROD(v) { AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD = v; AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_done = true; }
  static __f_FISHING_PEARL_ROD_2_done = false;
  static get FISHING_PEARL_ROD_2() {
    if (!AnimationID.__f_FISHING_PEARL_ROD_2_done) { AnimationID.__f_FISHING_PEARL_ROD_2_done = true; AnimationID.__f_FISHING_PEARL_ROD_2 = 8191; }
    return AnimationID.__f_FISHING_PEARL_ROD_2;
  }
  static set FISHING_PEARL_ROD_2(v) { AnimationID.__f_FISHING_PEARL_ROD_2 = v; AnimationID.__f_FISHING_PEARL_ROD_2_done = true; }
  static __f_FISHING_PEARL_FLY_ROD_2_done = false;
  static get FISHING_PEARL_FLY_ROD_2() {
    if (!AnimationID.__f_FISHING_PEARL_FLY_ROD_2_done) { AnimationID.__f_FISHING_PEARL_FLY_ROD_2_done = true; AnimationID.__f_FISHING_PEARL_FLY_ROD_2 = 8192; }
    return AnimationID.__f_FISHING_PEARL_FLY_ROD_2;
  }
  static set FISHING_PEARL_FLY_ROD_2(v) { AnimationID.__f_FISHING_PEARL_FLY_ROD_2 = v; AnimationID.__f_FISHING_PEARL_FLY_ROD_2_done = true; }
  static __f_FISHING_PEARL_BARBARIAN_ROD_2_done = false;
  static get FISHING_PEARL_BARBARIAN_ROD_2() {
    if (!AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2_done) { AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2_done = true; AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2 = 8193; }
    return AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2;
  }
  static set FISHING_PEARL_BARBARIAN_ROD_2(v) { AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2 = v; AnimationID.__f_FISHING_PEARL_BARBARIAN_ROD_2_done = true; }
  static __f_FISHING_PEARL_OILY_ROD_done = false;
  static get FISHING_PEARL_OILY_ROD() {
    if (!AnimationID.__f_FISHING_PEARL_OILY_ROD_done) { AnimationID.__f_FISHING_PEARL_OILY_ROD_done = true; AnimationID.__f_FISHING_PEARL_OILY_ROD = 6932; }
    return AnimationID.__f_FISHING_PEARL_OILY_ROD;
  }
  static set FISHING_PEARL_OILY_ROD(v) { AnimationID.__f_FISHING_PEARL_OILY_ROD = v; AnimationID.__f_FISHING_PEARL_OILY_ROD_done = true; }
  static __f_FISHING_BARBARIAN_ROD_done = false;
  static get FISHING_BARBARIAN_ROD() {
    if (!AnimationID.__f_FISHING_BARBARIAN_ROD_done) { AnimationID.__f_FISHING_BARBARIAN_ROD_done = true; AnimationID.__f_FISHING_BARBARIAN_ROD = 9350; }
    return AnimationID.__f_FISHING_BARBARIAN_ROD;
  }
  static set FISHING_BARBARIAN_ROD(v) { AnimationID.__f_FISHING_BARBARIAN_ROD = v; AnimationID.__f_FISHING_BARBARIAN_ROD_done = true; }
  static __f_MINING_BRONZE_PICKAXE_done = false;
  static get MINING_BRONZE_PICKAXE() {
    if (!AnimationID.__f_MINING_BRONZE_PICKAXE_done) { AnimationID.__f_MINING_BRONZE_PICKAXE_done = true; AnimationID.__f_MINING_BRONZE_PICKAXE = 625; }
    return AnimationID.__f_MINING_BRONZE_PICKAXE;
  }
  static set MINING_BRONZE_PICKAXE(v) { AnimationID.__f_MINING_BRONZE_PICKAXE = v; AnimationID.__f_MINING_BRONZE_PICKAXE_done = true; }
  static __f_MINING_IRON_PICKAXE_done = false;
  static get MINING_IRON_PICKAXE() {
    if (!AnimationID.__f_MINING_IRON_PICKAXE_done) { AnimationID.__f_MINING_IRON_PICKAXE_done = true; AnimationID.__f_MINING_IRON_PICKAXE = 626; }
    return AnimationID.__f_MINING_IRON_PICKAXE;
  }
  static set MINING_IRON_PICKAXE(v) { AnimationID.__f_MINING_IRON_PICKAXE = v; AnimationID.__f_MINING_IRON_PICKAXE_done = true; }
  static __f_MINING_STEEL_PICKAXE_done = false;
  static get MINING_STEEL_PICKAXE() {
    if (!AnimationID.__f_MINING_STEEL_PICKAXE_done) { AnimationID.__f_MINING_STEEL_PICKAXE_done = true; AnimationID.__f_MINING_STEEL_PICKAXE = 627; }
    return AnimationID.__f_MINING_STEEL_PICKAXE;
  }
  static set MINING_STEEL_PICKAXE(v) { AnimationID.__f_MINING_STEEL_PICKAXE = v; AnimationID.__f_MINING_STEEL_PICKAXE_done = true; }
  static __f_MINING_BLACK_PICKAXE_done = false;
  static get MINING_BLACK_PICKAXE() {
    if (!AnimationID.__f_MINING_BLACK_PICKAXE_done) { AnimationID.__f_MINING_BLACK_PICKAXE_done = true; AnimationID.__f_MINING_BLACK_PICKAXE = 3873; }
    return AnimationID.__f_MINING_BLACK_PICKAXE;
  }
  static set MINING_BLACK_PICKAXE(v) { AnimationID.__f_MINING_BLACK_PICKAXE = v; AnimationID.__f_MINING_BLACK_PICKAXE_done = true; }
  static __f_MINING_MITHRIL_PICKAXE_done = false;
  static get MINING_MITHRIL_PICKAXE() {
    if (!AnimationID.__f_MINING_MITHRIL_PICKAXE_done) { AnimationID.__f_MINING_MITHRIL_PICKAXE_done = true; AnimationID.__f_MINING_MITHRIL_PICKAXE = 629; }
    return AnimationID.__f_MINING_MITHRIL_PICKAXE;
  }
  static set MINING_MITHRIL_PICKAXE(v) { AnimationID.__f_MINING_MITHRIL_PICKAXE = v; AnimationID.__f_MINING_MITHRIL_PICKAXE_done = true; }
  static __f_MINING_ADAMANT_PICKAXE_done = false;
  static get MINING_ADAMANT_PICKAXE() {
    if (!AnimationID.__f_MINING_ADAMANT_PICKAXE_done) { AnimationID.__f_MINING_ADAMANT_PICKAXE_done = true; AnimationID.__f_MINING_ADAMANT_PICKAXE = 628; }
    return AnimationID.__f_MINING_ADAMANT_PICKAXE;
  }
  static set MINING_ADAMANT_PICKAXE(v) { AnimationID.__f_MINING_ADAMANT_PICKAXE = v; AnimationID.__f_MINING_ADAMANT_PICKAXE_done = true; }
  static __f_MINING_RUNE_PICKAXE_done = false;
  static get MINING_RUNE_PICKAXE() {
    if (!AnimationID.__f_MINING_RUNE_PICKAXE_done) { AnimationID.__f_MINING_RUNE_PICKAXE_done = true; AnimationID.__f_MINING_RUNE_PICKAXE = 624; }
    return AnimationID.__f_MINING_RUNE_PICKAXE;
  }
  static set MINING_RUNE_PICKAXE(v) { AnimationID.__f_MINING_RUNE_PICKAXE = v; AnimationID.__f_MINING_RUNE_PICKAXE_done = true; }
  static __f_MINING_GILDED_PICKAXE_done = false;
  static get MINING_GILDED_PICKAXE() {
    if (!AnimationID.__f_MINING_GILDED_PICKAXE_done) { AnimationID.__f_MINING_GILDED_PICKAXE_done = true; AnimationID.__f_MINING_GILDED_PICKAXE = 8313; }
    return AnimationID.__f_MINING_GILDED_PICKAXE;
  }
  static set MINING_GILDED_PICKAXE(v) { AnimationID.__f_MINING_GILDED_PICKAXE = v; AnimationID.__f_MINING_GILDED_PICKAXE_done = true; }
  static __f_MINING_DRAGON_PICKAXE_done = false;
  static get MINING_DRAGON_PICKAXE() {
    if (!AnimationID.__f_MINING_DRAGON_PICKAXE_done) { AnimationID.__f_MINING_DRAGON_PICKAXE_done = true; AnimationID.__f_MINING_DRAGON_PICKAXE = 7139; }
    return AnimationID.__f_MINING_DRAGON_PICKAXE;
  }
  static set MINING_DRAGON_PICKAXE(v) { AnimationID.__f_MINING_DRAGON_PICKAXE = v; AnimationID.__f_MINING_DRAGON_PICKAXE_done = true; }
  static __f_MINING_DRAGON_PICKAXE_UPGRADED_done = false;
  static get MINING_DRAGON_PICKAXE_UPGRADED() {
    if (!AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED_done) { AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED_done = true; AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED = 642; }
    return AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED;
  }
  static set MINING_DRAGON_PICKAXE_UPGRADED(v) { AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED = v; AnimationID.__f_MINING_DRAGON_PICKAXE_UPGRADED_done = true; }
  static __f_MINING_DRAGON_PICKAXE_OR_done = false;
  static get MINING_DRAGON_PICKAXE_OR() {
    if (!AnimationID.__f_MINING_DRAGON_PICKAXE_OR_done) { AnimationID.__f_MINING_DRAGON_PICKAXE_OR_done = true; AnimationID.__f_MINING_DRAGON_PICKAXE_OR = 8346; }
    return AnimationID.__f_MINING_DRAGON_PICKAXE_OR;
  }
  static set MINING_DRAGON_PICKAXE_OR(v) { AnimationID.__f_MINING_DRAGON_PICKAXE_OR = v; AnimationID.__f_MINING_DRAGON_PICKAXE_OR_done = true; }
  static __f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER_done = false;
  static get MINING_DRAGON_PICKAXE_OR_TRAILBLAZER() {
    if (!AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER_done) { AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER_done = true; AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER = 8887; }
    return AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER;
  }
  static set MINING_DRAGON_PICKAXE_OR_TRAILBLAZER(v) { AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER = v; AnimationID.__f_MINING_DRAGON_PICKAXE_OR_TRAILBLAZER_done = true; }
  static __f_MINING_INFERNAL_PICKAXE_done = false;
  static get MINING_INFERNAL_PICKAXE() {
    if (!AnimationID.__f_MINING_INFERNAL_PICKAXE_done) { AnimationID.__f_MINING_INFERNAL_PICKAXE_done = true; AnimationID.__f_MINING_INFERNAL_PICKAXE = 4482; }
    return AnimationID.__f_MINING_INFERNAL_PICKAXE;
  }
  static set MINING_INFERNAL_PICKAXE(v) { AnimationID.__f_MINING_INFERNAL_PICKAXE = v; AnimationID.__f_MINING_INFERNAL_PICKAXE_done = true; }
  static __f_MINING_3A_PICKAXE_done = false;
  static get MINING_3A_PICKAXE() {
    if (!AnimationID.__f_MINING_3A_PICKAXE_done) { AnimationID.__f_MINING_3A_PICKAXE_done = true; AnimationID.__f_MINING_3A_PICKAXE = 7283; }
    return AnimationID.__f_MINING_3A_PICKAXE;
  }
  static set MINING_3A_PICKAXE(v) { AnimationID.__f_MINING_3A_PICKAXE = v; AnimationID.__f_MINING_3A_PICKAXE_done = true; }
  static __f_MINING_CRYSTAL_PICKAXE_done = false;
  static get MINING_CRYSTAL_PICKAXE() {
    if (!AnimationID.__f_MINING_CRYSTAL_PICKAXE_done) { AnimationID.__f_MINING_CRYSTAL_PICKAXE_done = true; AnimationID.__f_MINING_CRYSTAL_PICKAXE = 8347; }
    return AnimationID.__f_MINING_CRYSTAL_PICKAXE;
  }
  static set MINING_CRYSTAL_PICKAXE(v) { AnimationID.__f_MINING_CRYSTAL_PICKAXE = v; AnimationID.__f_MINING_CRYSTAL_PICKAXE_done = true; }
  static __f_MINING_TRAILBLAZER_PICKAXE_done = false;
  static get MINING_TRAILBLAZER_PICKAXE() {
    if (!AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_done) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_done = true; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE = 8787; }
    return AnimationID.__f_MINING_TRAILBLAZER_PICKAXE;
  }
  static set MINING_TRAILBLAZER_PICKAXE(v) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE = v; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_done = true; }
  static __f_MINING_TRAILBLAZER_PICKAXE_2_done = false;
  static get MINING_TRAILBLAZER_PICKAXE_2() {
    if (!AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2_done) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2_done = true; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2 = 8788; }
    return AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2;
  }
  static set MINING_TRAILBLAZER_PICKAXE_2(v) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2 = v; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_2_done = true; }
  static __f_MINING_TRAILBLAZER_PICKAXE_3_done = false;
  static get MINING_TRAILBLAZER_PICKAXE_3() {
    if (!AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3_done) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3_done = true; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3 = 8789; }
    return AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3;
  }
  static set MINING_TRAILBLAZER_PICKAXE_3(v) { AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3 = v; AnimationID.__f_MINING_TRAILBLAZER_PICKAXE_3_done = true; }
  static __f_MINING_MOTHERLODE_BRONZE_done = false;
  static get MINING_MOTHERLODE_BRONZE() {
    if (!AnimationID.__f_MINING_MOTHERLODE_BRONZE_done) { AnimationID.__f_MINING_MOTHERLODE_BRONZE_done = true; AnimationID.__f_MINING_MOTHERLODE_BRONZE = 6753; }
    return AnimationID.__f_MINING_MOTHERLODE_BRONZE;
  }
  static set MINING_MOTHERLODE_BRONZE(v) { AnimationID.__f_MINING_MOTHERLODE_BRONZE = v; AnimationID.__f_MINING_MOTHERLODE_BRONZE_done = true; }
  static __f_MINING_MOTHERLODE_IRON_done = false;
  static get MINING_MOTHERLODE_IRON() {
    if (!AnimationID.__f_MINING_MOTHERLODE_IRON_done) { AnimationID.__f_MINING_MOTHERLODE_IRON_done = true; AnimationID.__f_MINING_MOTHERLODE_IRON = 6754; }
    return AnimationID.__f_MINING_MOTHERLODE_IRON;
  }
  static set MINING_MOTHERLODE_IRON(v) { AnimationID.__f_MINING_MOTHERLODE_IRON = v; AnimationID.__f_MINING_MOTHERLODE_IRON_done = true; }
  static __f_MINING_MOTHERLODE_STEEL_done = false;
  static get MINING_MOTHERLODE_STEEL() {
    if (!AnimationID.__f_MINING_MOTHERLODE_STEEL_done) { AnimationID.__f_MINING_MOTHERLODE_STEEL_done = true; AnimationID.__f_MINING_MOTHERLODE_STEEL = 6755; }
    return AnimationID.__f_MINING_MOTHERLODE_STEEL;
  }
  static set MINING_MOTHERLODE_STEEL(v) { AnimationID.__f_MINING_MOTHERLODE_STEEL = v; AnimationID.__f_MINING_MOTHERLODE_STEEL_done = true; }
  static __f_MINING_MOTHERLODE_BLACK_done = false;
  static get MINING_MOTHERLODE_BLACK() {
    if (!AnimationID.__f_MINING_MOTHERLODE_BLACK_done) { AnimationID.__f_MINING_MOTHERLODE_BLACK_done = true; AnimationID.__f_MINING_MOTHERLODE_BLACK = 3866; }
    return AnimationID.__f_MINING_MOTHERLODE_BLACK;
  }
  static set MINING_MOTHERLODE_BLACK(v) { AnimationID.__f_MINING_MOTHERLODE_BLACK = v; AnimationID.__f_MINING_MOTHERLODE_BLACK_done = true; }
  static __f_MINING_MOTHERLODE_MITHRIL_done = false;
  static get MINING_MOTHERLODE_MITHRIL() {
    if (!AnimationID.__f_MINING_MOTHERLODE_MITHRIL_done) { AnimationID.__f_MINING_MOTHERLODE_MITHRIL_done = true; AnimationID.__f_MINING_MOTHERLODE_MITHRIL = 6757; }
    return AnimationID.__f_MINING_MOTHERLODE_MITHRIL;
  }
  static set MINING_MOTHERLODE_MITHRIL(v) { AnimationID.__f_MINING_MOTHERLODE_MITHRIL = v; AnimationID.__f_MINING_MOTHERLODE_MITHRIL_done = true; }
  static __f_MINING_MOTHERLODE_ADAMANT_done = false;
  static get MINING_MOTHERLODE_ADAMANT() {
    if (!AnimationID.__f_MINING_MOTHERLODE_ADAMANT_done) { AnimationID.__f_MINING_MOTHERLODE_ADAMANT_done = true; AnimationID.__f_MINING_MOTHERLODE_ADAMANT = 6756; }
    return AnimationID.__f_MINING_MOTHERLODE_ADAMANT;
  }
  static set MINING_MOTHERLODE_ADAMANT(v) { AnimationID.__f_MINING_MOTHERLODE_ADAMANT = v; AnimationID.__f_MINING_MOTHERLODE_ADAMANT_done = true; }
  static __f_MINING_MOTHERLODE_RUNE_done = false;
  static get MINING_MOTHERLODE_RUNE() {
    if (!AnimationID.__f_MINING_MOTHERLODE_RUNE_done) { AnimationID.__f_MINING_MOTHERLODE_RUNE_done = true; AnimationID.__f_MINING_MOTHERLODE_RUNE = 6752; }
    return AnimationID.__f_MINING_MOTHERLODE_RUNE;
  }
  static set MINING_MOTHERLODE_RUNE(v) { AnimationID.__f_MINING_MOTHERLODE_RUNE = v; AnimationID.__f_MINING_MOTHERLODE_RUNE_done = true; }
  static __f_MINING_MOTHERLODE_GILDED_done = false;
  static get MINING_MOTHERLODE_GILDED() {
    if (!AnimationID.__f_MINING_MOTHERLODE_GILDED_done) { AnimationID.__f_MINING_MOTHERLODE_GILDED_done = true; AnimationID.__f_MINING_MOTHERLODE_GILDED = 8312; }
    return AnimationID.__f_MINING_MOTHERLODE_GILDED;
  }
  static set MINING_MOTHERLODE_GILDED(v) { AnimationID.__f_MINING_MOTHERLODE_GILDED = v; AnimationID.__f_MINING_MOTHERLODE_GILDED_done = true; }
  static __f_MINING_MOTHERLODE_DRAGON_done = false;
  static get MINING_MOTHERLODE_DRAGON() {
    if (!AnimationID.__f_MINING_MOTHERLODE_DRAGON_done) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_done = true; AnimationID.__f_MINING_MOTHERLODE_DRAGON = 6758; }
    return AnimationID.__f_MINING_MOTHERLODE_DRAGON;
  }
  static set MINING_MOTHERLODE_DRAGON(v) { AnimationID.__f_MINING_MOTHERLODE_DRAGON = v; AnimationID.__f_MINING_MOTHERLODE_DRAGON_done = true; }
  static __f_MINING_MOTHERLODE_DRAGON_UPGRADED_done = false;
  static get MINING_MOTHERLODE_DRAGON_UPGRADED() {
    if (!AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED_done) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED_done = true; AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED = 335; }
    return AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED;
  }
  static set MINING_MOTHERLODE_DRAGON_UPGRADED(v) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED = v; AnimationID.__f_MINING_MOTHERLODE_DRAGON_UPGRADED_done = true; }
  static __f_MINING_MOTHERLODE_DRAGON_OR_done = false;
  static get MINING_MOTHERLODE_DRAGON_OR() {
    if (!AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_done) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_done = true; AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR = 8344; }
    return AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR;
  }
  static set MINING_MOTHERLODE_DRAGON_OR(v) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR = v; AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_done = true; }
  static __f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER_done = false;
  static get MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER() {
    if (!AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER_done) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER_done = true; AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER = 8886; }
    return AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER;
  }
  static set MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER(v) { AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER = v; AnimationID.__f_MINING_MOTHERLODE_DRAGON_OR_TRAILBLAZER_done = true; }
  static __f_MINING_MOTHERLODE_INFERNAL_done = false;
  static get MINING_MOTHERLODE_INFERNAL() {
    if (!AnimationID.__f_MINING_MOTHERLODE_INFERNAL_done) { AnimationID.__f_MINING_MOTHERLODE_INFERNAL_done = true; AnimationID.__f_MINING_MOTHERLODE_INFERNAL = 4481; }
    return AnimationID.__f_MINING_MOTHERLODE_INFERNAL;
  }
  static set MINING_MOTHERLODE_INFERNAL(v) { AnimationID.__f_MINING_MOTHERLODE_INFERNAL = v; AnimationID.__f_MINING_MOTHERLODE_INFERNAL_done = true; }
  static __f_MINING_MOTHERLODE_3A_done = false;
  static get MINING_MOTHERLODE_3A() {
    if (!AnimationID.__f_MINING_MOTHERLODE_3A_done) { AnimationID.__f_MINING_MOTHERLODE_3A_done = true; AnimationID.__f_MINING_MOTHERLODE_3A = 7282; }
    return AnimationID.__f_MINING_MOTHERLODE_3A;
  }
  static set MINING_MOTHERLODE_3A(v) { AnimationID.__f_MINING_MOTHERLODE_3A = v; AnimationID.__f_MINING_MOTHERLODE_3A_done = true; }
  static __f_MINING_MOTHERLODE_CRYSTAL_done = false;
  static get MINING_MOTHERLODE_CRYSTAL() {
    if (!AnimationID.__f_MINING_MOTHERLODE_CRYSTAL_done) { AnimationID.__f_MINING_MOTHERLODE_CRYSTAL_done = true; AnimationID.__f_MINING_MOTHERLODE_CRYSTAL = 8345; }
    return AnimationID.__f_MINING_MOTHERLODE_CRYSTAL;
  }
  static set MINING_MOTHERLODE_CRYSTAL(v) { AnimationID.__f_MINING_MOTHERLODE_CRYSTAL = v; AnimationID.__f_MINING_MOTHERLODE_CRYSTAL_done = true; }
  static __f_MINING_MOTHERLODE_TRAILBLAZER_done = false;
  static get MINING_MOTHERLODE_TRAILBLAZER() {
    if (!AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER_done) { AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER_done = true; AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER = 8786; }
    return AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER;
  }
  static set MINING_MOTHERLODE_TRAILBLAZER(v) { AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER = v; AnimationID.__f_MINING_MOTHERLODE_TRAILBLAZER_done = true; }
  static __f_MINING_CRASHEDSTAR_BRONZE_done = false;
  static get MINING_CRASHEDSTAR_BRONZE() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_BRONZE_done) { AnimationID.__f_MINING_CRASHEDSTAR_BRONZE_done = true; AnimationID.__f_MINING_CRASHEDSTAR_BRONZE = 6747; }
    return AnimationID.__f_MINING_CRASHEDSTAR_BRONZE;
  }
  static set MINING_CRASHEDSTAR_BRONZE(v) { AnimationID.__f_MINING_CRASHEDSTAR_BRONZE = v; AnimationID.__f_MINING_CRASHEDSTAR_BRONZE_done = true; }
  static __f_MINING_CRASHEDSTAR_IRON_done = false;
  static get MINING_CRASHEDSTAR_IRON() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_IRON_done) { AnimationID.__f_MINING_CRASHEDSTAR_IRON_done = true; AnimationID.__f_MINING_CRASHEDSTAR_IRON = 6748; }
    return AnimationID.__f_MINING_CRASHEDSTAR_IRON;
  }
  static set MINING_CRASHEDSTAR_IRON(v) { AnimationID.__f_MINING_CRASHEDSTAR_IRON = v; AnimationID.__f_MINING_CRASHEDSTAR_IRON_done = true; }
  static __f_MINING_CRASHEDSTAR_STEEL_done = false;
  static get MINING_CRASHEDSTAR_STEEL() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_STEEL_done) { AnimationID.__f_MINING_CRASHEDSTAR_STEEL_done = true; AnimationID.__f_MINING_CRASHEDSTAR_STEEL = 6749; }
    return AnimationID.__f_MINING_CRASHEDSTAR_STEEL;
  }
  static set MINING_CRASHEDSTAR_STEEL(v) { AnimationID.__f_MINING_CRASHEDSTAR_STEEL = v; AnimationID.__f_MINING_CRASHEDSTAR_STEEL_done = true; }
  static __f_MINING_CRASHEDSTAR_BLACK_done = false;
  static get MINING_CRASHEDSTAR_BLACK() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_BLACK_done) { AnimationID.__f_MINING_CRASHEDSTAR_BLACK_done = true; AnimationID.__f_MINING_CRASHEDSTAR_BLACK = 6108; }
    return AnimationID.__f_MINING_CRASHEDSTAR_BLACK;
  }
  static set MINING_CRASHEDSTAR_BLACK(v) { AnimationID.__f_MINING_CRASHEDSTAR_BLACK = v; AnimationID.__f_MINING_CRASHEDSTAR_BLACK_done = true; }
  static __f_MINING_CRASHEDSTAR_MITHRIL_done = false;
  static get MINING_CRASHEDSTAR_MITHRIL() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL_done) { AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL_done = true; AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL = 6751; }
    return AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL;
  }
  static set MINING_CRASHEDSTAR_MITHRIL(v) { AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL = v; AnimationID.__f_MINING_CRASHEDSTAR_MITHRIL_done = true; }
  static __f_MINING_CRASHEDSTAR_ADAMANT_done = false;
  static get MINING_CRASHEDSTAR_ADAMANT() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT_done) { AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT_done = true; AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT = 6750; }
    return AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT;
  }
  static set MINING_CRASHEDSTAR_ADAMANT(v) { AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT = v; AnimationID.__f_MINING_CRASHEDSTAR_ADAMANT_done = true; }
  static __f_MINING_CRASHEDSTAR_RUNE_done = false;
  static get MINING_CRASHEDSTAR_RUNE() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_RUNE_done) { AnimationID.__f_MINING_CRASHEDSTAR_RUNE_done = true; AnimationID.__f_MINING_CRASHEDSTAR_RUNE = 6746; }
    return AnimationID.__f_MINING_CRASHEDSTAR_RUNE;
  }
  static set MINING_CRASHEDSTAR_RUNE(v) { AnimationID.__f_MINING_CRASHEDSTAR_RUNE = v; AnimationID.__f_MINING_CRASHEDSTAR_RUNE_done = true; }
  static __f_MINING_CRASHEDSTAR_GILDED_done = false;
  static get MINING_CRASHEDSTAR_GILDED() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_GILDED_done) { AnimationID.__f_MINING_CRASHEDSTAR_GILDED_done = true; AnimationID.__f_MINING_CRASHEDSTAR_GILDED = 8314; }
    return AnimationID.__f_MINING_CRASHEDSTAR_GILDED;
  }
  static set MINING_CRASHEDSTAR_GILDED(v) { AnimationID.__f_MINING_CRASHEDSTAR_GILDED = v; AnimationID.__f_MINING_CRASHEDSTAR_GILDED_done = true; }
  static __f_MINING_CRASHEDSTAR_DRAGON_done = false;
  static get MINING_CRASHEDSTAR_DRAGON() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_done) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_done = true; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON = 7140; }
    return AnimationID.__f_MINING_CRASHEDSTAR_DRAGON;
  }
  static set MINING_CRASHEDSTAR_DRAGON(v) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON = v; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_done = true; }
  static __f_MINING_CRASHEDSTAR_DRAGON_UPGRADED_done = false;
  static get MINING_CRASHEDSTAR_DRAGON_UPGRADED() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED_done) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED_done = true; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED = 643; }
    return AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED;
  }
  static set MINING_CRASHEDSTAR_DRAGON_UPGRADED(v) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED = v; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_UPGRADED_done = true; }
  static __f_MINING_CRASHEDSTAR_DRAGON_OR_done = false;
  static get MINING_CRASHEDSTAR_DRAGON_OR() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_done) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_done = true; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR = 8349; }
    return AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR;
  }
  static set MINING_CRASHEDSTAR_DRAGON_OR(v) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR = v; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_done = true; }
  static __f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER_done = false;
  static get MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER_done) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER_done = true; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER = 8888; }
    return AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER;
  }
  static set MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER(v) { AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER = v; AnimationID.__f_MINING_CRASHEDSTAR_DRAGON_OR_TRAILBLAZER_done = true; }
  static __f_MINING_CRASHEDSTAR_INFERNAL_done = false;
  static get MINING_CRASHEDSTAR_INFERNAL() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL_done) { AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL_done = true; AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL = 4483; }
    return AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL;
  }
  static set MINING_CRASHEDSTAR_INFERNAL(v) { AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL = v; AnimationID.__f_MINING_CRASHEDSTAR_INFERNAL_done = true; }
  static __f_MINING_CRASHEDSTAR_3A_done = false;
  static get MINING_CRASHEDSTAR_3A() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_3A_done) { AnimationID.__f_MINING_CRASHEDSTAR_3A_done = true; AnimationID.__f_MINING_CRASHEDSTAR_3A = 7284; }
    return AnimationID.__f_MINING_CRASHEDSTAR_3A;
  }
  static set MINING_CRASHEDSTAR_3A(v) { AnimationID.__f_MINING_CRASHEDSTAR_3A = v; AnimationID.__f_MINING_CRASHEDSTAR_3A_done = true; }
  static __f_MINING_CRASHEDSTAR_CRYSTAL_done = false;
  static get MINING_CRASHEDSTAR_CRYSTAL() {
    if (!AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL_done) { AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL_done = true; AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL = 8350; }
    return AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL;
  }
  static set MINING_CRASHEDSTAR_CRYSTAL(v) { AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL = v; AnimationID.__f_MINING_CRASHEDSTAR_CRYSTAL_done = true; }
  static __f_DENSE_ESSENCE_CHIPPING_done = false;
  static get DENSE_ESSENCE_CHIPPING() {
    if (!AnimationID.__f_DENSE_ESSENCE_CHIPPING_done) { AnimationID.__f_DENSE_ESSENCE_CHIPPING_done = true; AnimationID.__f_DENSE_ESSENCE_CHIPPING = 7201; }
    return AnimationID.__f_DENSE_ESSENCE_CHIPPING;
  }
  static set DENSE_ESSENCE_CHIPPING(v) { AnimationID.__f_DENSE_ESSENCE_CHIPPING = v; AnimationID.__f_DENSE_ESSENCE_CHIPPING_done = true; }
  static __f_DENSE_ESSENCE_CHISELING_done = false;
  static get DENSE_ESSENCE_CHISELING() {
    if (!AnimationID.__f_DENSE_ESSENCE_CHISELING_done) { AnimationID.__f_DENSE_ESSENCE_CHISELING_done = true; AnimationID.__f_DENSE_ESSENCE_CHISELING = 7202; }
    return AnimationID.__f_DENSE_ESSENCE_CHISELING;
  }
  static set DENSE_ESSENCE_CHISELING(v) { AnimationID.__f_DENSE_ESSENCE_CHISELING = v; AnimationID.__f_DENSE_ESSENCE_CHISELING_done = true; }
  static __f_HERBLORE_POTIONMAKING_done = false;
  static get HERBLORE_POTIONMAKING() {
    if (!AnimationID.__f_HERBLORE_POTIONMAKING_done) { AnimationID.__f_HERBLORE_POTIONMAKING_done = true; AnimationID.__f_HERBLORE_POTIONMAKING = 363; }
    return AnimationID.__f_HERBLORE_POTIONMAKING;
  }
  static set HERBLORE_POTIONMAKING(v) { AnimationID.__f_HERBLORE_POTIONMAKING = v; AnimationID.__f_HERBLORE_POTIONMAKING_done = true; }
  static __f_HERBLORE_MIXOLOGY_CONCENTRATE_done = false;
  static get HERBLORE_MIXOLOGY_CONCENTRATE() {
    if (!AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE_done) { AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE_done = true; AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE = 11644; }
    return AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE;
  }
  static set HERBLORE_MIXOLOGY_CONCENTRATE(v) { AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE = v; AnimationID.__f_HERBLORE_MIXOLOGY_CONCENTRATE_done = true; }
  static __f_HERBLORE_MIXOLOGY_CRYSTALIZE_done = false;
  static get HERBLORE_MIXOLOGY_CRYSTALIZE() {
    if (!AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE_done) { AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE_done = true; AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE = 11639; }
    return AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE;
  }
  static set HERBLORE_MIXOLOGY_CRYSTALIZE(v) { AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE = v; AnimationID.__f_HERBLORE_MIXOLOGY_CRYSTALIZE_done = true; }
  static __f_HERBLORE_MIXOLOGY_HOMOGENIZE_done = false;
  static get HERBLORE_MIXOLOGY_HOMOGENIZE() {
    if (!AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE_done) { AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE_done = true; AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE = 11634; }
    return AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE;
  }
  static set HERBLORE_MIXOLOGY_HOMOGENIZE(v) { AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE = v; AnimationID.__f_HERBLORE_MIXOLOGY_HOMOGENIZE_done = true; }
  static __f_HERBLORE_MIXOLOGY_REFINER_done = false;
  static get HERBLORE_MIXOLOGY_REFINER() {
    if (!AnimationID.__f_HERBLORE_MIXOLOGY_REFINER_done) { AnimationID.__f_HERBLORE_MIXOLOGY_REFINER_done = true; AnimationID.__f_HERBLORE_MIXOLOGY_REFINER = 11604; }
    return AnimationID.__f_HERBLORE_MIXOLOGY_REFINER;
  }
  static set HERBLORE_MIXOLOGY_REFINER(v) { AnimationID.__f_HERBLORE_MIXOLOGY_REFINER = v; AnimationID.__f_HERBLORE_MIXOLOGY_REFINER_done = true; }
  static __f_MAGIC_CHARGING_ORBS_done = false;
  static get MAGIC_CHARGING_ORBS() {
    if (!AnimationID.__f_MAGIC_CHARGING_ORBS_done) { AnimationID.__f_MAGIC_CHARGING_ORBS_done = true; AnimationID.__f_MAGIC_CHARGING_ORBS = 726; }
    return AnimationID.__f_MAGIC_CHARGING_ORBS;
  }
  static set MAGIC_CHARGING_ORBS(v) { AnimationID.__f_MAGIC_CHARGING_ORBS = v; AnimationID.__f_MAGIC_CHARGING_ORBS_done = true; }
  static __f_MAGIC_MAKE_TABLET_done = false;
  static get MAGIC_MAKE_TABLET() {
    if (!AnimationID.__f_MAGIC_MAKE_TABLET_done) { AnimationID.__f_MAGIC_MAKE_TABLET_done = true; AnimationID.__f_MAGIC_MAKE_TABLET = 4068; }
    return AnimationID.__f_MAGIC_MAKE_TABLET;
  }
  static set MAGIC_MAKE_TABLET(v) { AnimationID.__f_MAGIC_MAKE_TABLET = v; AnimationID.__f_MAGIC_MAKE_TABLET_done = true; }
  static __f_MAGIC_ENCHANTING_JEWELRY_done = false;
  static get MAGIC_ENCHANTING_JEWELRY() {
    if (!AnimationID.__f_MAGIC_ENCHANTING_JEWELRY_done) { AnimationID.__f_MAGIC_ENCHANTING_JEWELRY_done = true; AnimationID.__f_MAGIC_ENCHANTING_JEWELRY = 931; }
    return AnimationID.__f_MAGIC_ENCHANTING_JEWELRY;
  }
  static set MAGIC_ENCHANTING_JEWELRY(v) { AnimationID.__f_MAGIC_ENCHANTING_JEWELRY = v; AnimationID.__f_MAGIC_ENCHANTING_JEWELRY_done = true; }
  static __f_MAGIC_ENCHANTING_AMULET_1_done = false;
  static get MAGIC_ENCHANTING_AMULET_1() {
    if (!AnimationID.__f_MAGIC_ENCHANTING_AMULET_1_done) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_1_done = true; AnimationID.__f_MAGIC_ENCHANTING_AMULET_1 = 719; }
    return AnimationID.__f_MAGIC_ENCHANTING_AMULET_1;
  }
  static set MAGIC_ENCHANTING_AMULET_1(v) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_1 = v; AnimationID.__f_MAGIC_ENCHANTING_AMULET_1_done = true; }
  static __f_MAGIC_ENCHANTING_AMULET_2_done = false;
  static get MAGIC_ENCHANTING_AMULET_2() {
    if (!AnimationID.__f_MAGIC_ENCHANTING_AMULET_2_done) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_2_done = true; AnimationID.__f_MAGIC_ENCHANTING_AMULET_2 = 720; }
    return AnimationID.__f_MAGIC_ENCHANTING_AMULET_2;
  }
  static set MAGIC_ENCHANTING_AMULET_2(v) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_2 = v; AnimationID.__f_MAGIC_ENCHANTING_AMULET_2_done = true; }
  static __f_MAGIC_ENCHANTING_AMULET_3_done = false;
  static get MAGIC_ENCHANTING_AMULET_3() {
    if (!AnimationID.__f_MAGIC_ENCHANTING_AMULET_3_done) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_3_done = true; AnimationID.__f_MAGIC_ENCHANTING_AMULET_3 = 721; }
    return AnimationID.__f_MAGIC_ENCHANTING_AMULET_3;
  }
  static set MAGIC_ENCHANTING_AMULET_3(v) { AnimationID.__f_MAGIC_ENCHANTING_AMULET_3 = v; AnimationID.__f_MAGIC_ENCHANTING_AMULET_3_done = true; }
  static __f_MAGIC_ENCHANTING_BOLTS_done = false;
  static get MAGIC_ENCHANTING_BOLTS() {
    if (!AnimationID.__f_MAGIC_ENCHANTING_BOLTS_done) { AnimationID.__f_MAGIC_ENCHANTING_BOLTS_done = true; AnimationID.__f_MAGIC_ENCHANTING_BOLTS = 4462; }
    return AnimationID.__f_MAGIC_ENCHANTING_BOLTS;
  }
  static set MAGIC_ENCHANTING_BOLTS(v) { AnimationID.__f_MAGIC_ENCHANTING_BOLTS = v; AnimationID.__f_MAGIC_ENCHANTING_BOLTS_done = true; }
  static __f_BURYING_BONES_done = false;
  static get BURYING_BONES() {
    if (!AnimationID.__f_BURYING_BONES_done) { AnimationID.__f_BURYING_BONES_done = true; AnimationID.__f_BURYING_BONES = 827; }
    return AnimationID.__f_BURYING_BONES;
  }
  static set BURYING_BONES(v) { AnimationID.__f_BURYING_BONES = v; AnimationID.__f_BURYING_BONES_done = true; }
  static __f_USING_GILDED_ALTAR_done = false;
  static get USING_GILDED_ALTAR() {
    if (!AnimationID.__f_USING_GILDED_ALTAR_done) { AnimationID.__f_USING_GILDED_ALTAR_done = true; AnimationID.__f_USING_GILDED_ALTAR = 3705; }
    return AnimationID.__f_USING_GILDED_ALTAR;
  }
  static set USING_GILDED_ALTAR(v) { AnimationID.__f_USING_GILDED_ALTAR = v; AnimationID.__f_USING_GILDED_ALTAR_done = true; }
  static __f_LOOKING_INTO_done = false;
  static get LOOKING_INTO() {
    if (!AnimationID.__f_LOOKING_INTO_done) { AnimationID.__f_LOOKING_INTO_done = true; AnimationID.__f_LOOKING_INTO = 832; }
    return AnimationID.__f_LOOKING_INTO;
  }
  static set LOOKING_INTO(v) { AnimationID.__f_LOOKING_INTO = v; AnimationID.__f_LOOKING_INTO_done = true; }
  static __f_DIG_done = false;
  static get DIG() {
    if (!AnimationID.__f_DIG_done) { AnimationID.__f_DIG_done = true; AnimationID.__f_DIG = 830; }
    return AnimationID.__f_DIG;
  }
  static set DIG(v) { AnimationID.__f_DIG = v; AnimationID.__f_DIG_done = true; }
  static __f_DEMONIC_GORILLA_MAGIC_ATTACK_done = false;
  static get DEMONIC_GORILLA_MAGIC_ATTACK() {
    if (!AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK_done) { AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK_done = true; AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK = 7225; }
    return AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK;
  }
  static set DEMONIC_GORILLA_MAGIC_ATTACK(v) { AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK = v; AnimationID.__f_DEMONIC_GORILLA_MAGIC_ATTACK_done = true; }
  static __f_DEMONIC_GORILLA_MELEE_ATTACK_done = false;
  static get DEMONIC_GORILLA_MELEE_ATTACK() {
    if (!AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK_done) { AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK_done = true; AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK = 7226; }
    return AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK;
  }
  static set DEMONIC_GORILLA_MELEE_ATTACK(v) { AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK = v; AnimationID.__f_DEMONIC_GORILLA_MELEE_ATTACK_done = true; }
  static __f_DEMONIC_GORILLA_RANGED_ATTACK_done = false;
  static get DEMONIC_GORILLA_RANGED_ATTACK() {
    if (!AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK_done) { AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK_done = true; AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK = 7227; }
    return AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK;
  }
  static set DEMONIC_GORILLA_RANGED_ATTACK(v) { AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK = v; AnimationID.__f_DEMONIC_GORILLA_RANGED_ATTACK_done = true; }
  static __f_DEMONIC_GORILLA_DEFEND_done = false;
  static get DEMONIC_GORILLA_DEFEND() {
    if (!AnimationID.__f_DEMONIC_GORILLA_DEFEND_done) { AnimationID.__f_DEMONIC_GORILLA_DEFEND_done = true; AnimationID.__f_DEMONIC_GORILLA_DEFEND = 7224; }
    return AnimationID.__f_DEMONIC_GORILLA_DEFEND;
  }
  static set DEMONIC_GORILLA_DEFEND(v) { AnimationID.__f_DEMONIC_GORILLA_DEFEND = v; AnimationID.__f_DEMONIC_GORILLA_DEFEND_done = true; }
  static __f_BOOK_HOME_TELEPORT_1_done = false;
  static get BOOK_HOME_TELEPORT_1() {
    if (!AnimationID.__f_BOOK_HOME_TELEPORT_1_done) { AnimationID.__f_BOOK_HOME_TELEPORT_1_done = true; AnimationID.__f_BOOK_HOME_TELEPORT_1 = 4847; }
    return AnimationID.__f_BOOK_HOME_TELEPORT_1;
  }
  static set BOOK_HOME_TELEPORT_1(v) { AnimationID.__f_BOOK_HOME_TELEPORT_1 = v; AnimationID.__f_BOOK_HOME_TELEPORT_1_done = true; }
  static __f_BOOK_HOME_TELEPORT_2_done = false;
  static get BOOK_HOME_TELEPORT_2() {
    if (!AnimationID.__f_BOOK_HOME_TELEPORT_2_done) { AnimationID.__f_BOOK_HOME_TELEPORT_2_done = true; AnimationID.__f_BOOK_HOME_TELEPORT_2 = 4850; }
    return AnimationID.__f_BOOK_HOME_TELEPORT_2;
  }
  static set BOOK_HOME_TELEPORT_2(v) { AnimationID.__f_BOOK_HOME_TELEPORT_2 = v; AnimationID.__f_BOOK_HOME_TELEPORT_2_done = true; }
  static __f_BOOK_HOME_TELEPORT_3_done = false;
  static get BOOK_HOME_TELEPORT_3() {
    if (!AnimationID.__f_BOOK_HOME_TELEPORT_3_done) { AnimationID.__f_BOOK_HOME_TELEPORT_3_done = true; AnimationID.__f_BOOK_HOME_TELEPORT_3 = 4853; }
    return AnimationID.__f_BOOK_HOME_TELEPORT_3;
  }
  static set BOOK_HOME_TELEPORT_3(v) { AnimationID.__f_BOOK_HOME_TELEPORT_3 = v; AnimationID.__f_BOOK_HOME_TELEPORT_3_done = true; }
  static __f_BOOK_HOME_TELEPORT_4_done = false;
  static get BOOK_HOME_TELEPORT_4() {
    if (!AnimationID.__f_BOOK_HOME_TELEPORT_4_done) { AnimationID.__f_BOOK_HOME_TELEPORT_4_done = true; AnimationID.__f_BOOK_HOME_TELEPORT_4 = 4855; }
    return AnimationID.__f_BOOK_HOME_TELEPORT_4;
  }
  static set BOOK_HOME_TELEPORT_4(v) { AnimationID.__f_BOOK_HOME_TELEPORT_4 = v; AnimationID.__f_BOOK_HOME_TELEPORT_4_done = true; }
  static __f_BOOK_HOME_TELEPORT_5_done = false;
  static get BOOK_HOME_TELEPORT_5() {
    if (!AnimationID.__f_BOOK_HOME_TELEPORT_5_done) { AnimationID.__f_BOOK_HOME_TELEPORT_5_done = true; AnimationID.__f_BOOK_HOME_TELEPORT_5 = 4857; }
    return AnimationID.__f_BOOK_HOME_TELEPORT_5;
  }
  static set BOOK_HOME_TELEPORT_5(v) { AnimationID.__f_BOOK_HOME_TELEPORT_5 = v; AnimationID.__f_BOOK_HOME_TELEPORT_5_done = true; }
  static __f_COW_HOME_TELEPORT_1_done = false;
  static get COW_HOME_TELEPORT_1() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_1_done) { AnimationID.__f_COW_HOME_TELEPORT_1_done = true; AnimationID.__f_COW_HOME_TELEPORT_1 = 1696; }
    return AnimationID.__f_COW_HOME_TELEPORT_1;
  }
  static set COW_HOME_TELEPORT_1(v) { AnimationID.__f_COW_HOME_TELEPORT_1 = v; AnimationID.__f_COW_HOME_TELEPORT_1_done = true; }
  static __f_COW_HOME_TELEPORT_2_done = false;
  static get COW_HOME_TELEPORT_2() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_2_done) { AnimationID.__f_COW_HOME_TELEPORT_2_done = true; AnimationID.__f_COW_HOME_TELEPORT_2 = 1697; }
    return AnimationID.__f_COW_HOME_TELEPORT_2;
  }
  static set COW_HOME_TELEPORT_2(v) { AnimationID.__f_COW_HOME_TELEPORT_2 = v; AnimationID.__f_COW_HOME_TELEPORT_2_done = true; }
  static __f_COW_HOME_TELEPORT_3_done = false;
  static get COW_HOME_TELEPORT_3() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_3_done) { AnimationID.__f_COW_HOME_TELEPORT_3_done = true; AnimationID.__f_COW_HOME_TELEPORT_3 = 1698; }
    return AnimationID.__f_COW_HOME_TELEPORT_3;
  }
  static set COW_HOME_TELEPORT_3(v) { AnimationID.__f_COW_HOME_TELEPORT_3 = v; AnimationID.__f_COW_HOME_TELEPORT_3_done = true; }
  static __f_COW_HOME_TELEPORT_4_done = false;
  static get COW_HOME_TELEPORT_4() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_4_done) { AnimationID.__f_COW_HOME_TELEPORT_4_done = true; AnimationID.__f_COW_HOME_TELEPORT_4 = 1699; }
    return AnimationID.__f_COW_HOME_TELEPORT_4;
  }
  static set COW_HOME_TELEPORT_4(v) { AnimationID.__f_COW_HOME_TELEPORT_4 = v; AnimationID.__f_COW_HOME_TELEPORT_4_done = true; }
  static __f_COW_HOME_TELEPORT_5_done = false;
  static get COW_HOME_TELEPORT_5() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_5_done) { AnimationID.__f_COW_HOME_TELEPORT_5_done = true; AnimationID.__f_COW_HOME_TELEPORT_5 = 1700; }
    return AnimationID.__f_COW_HOME_TELEPORT_5;
  }
  static set COW_HOME_TELEPORT_5(v) { AnimationID.__f_COW_HOME_TELEPORT_5 = v; AnimationID.__f_COW_HOME_TELEPORT_5_done = true; }
  static __f_COW_HOME_TELEPORT_6_done = false;
  static get COW_HOME_TELEPORT_6() {
    if (!AnimationID.__f_COW_HOME_TELEPORT_6_done) { AnimationID.__f_COW_HOME_TELEPORT_6_done = true; AnimationID.__f_COW_HOME_TELEPORT_6 = 1701; }
    return AnimationID.__f_COW_HOME_TELEPORT_6;
  }
  static set COW_HOME_TELEPORT_6(v) { AnimationID.__f_COW_HOME_TELEPORT_6 = v; AnimationID.__f_COW_HOME_TELEPORT_6_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_1_done = false;
  static get LEAGUE_HOME_TELEPORT_1() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_1_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_1_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_1 = 8798; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_1;
  }
  static set LEAGUE_HOME_TELEPORT_1(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_1 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_1_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_2_done = false;
  static get LEAGUE_HOME_TELEPORT_2() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_2_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_2_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_2 = 8799; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_2;
  }
  static set LEAGUE_HOME_TELEPORT_2(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_2 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_2_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_3_done = false;
  static get LEAGUE_HOME_TELEPORT_3() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_3_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_3_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_3 = 8801; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_3;
  }
  static set LEAGUE_HOME_TELEPORT_3(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_3 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_3_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_4_done = false;
  static get LEAGUE_HOME_TELEPORT_4() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_4_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_4_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_4 = 8803; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_4;
  }
  static set LEAGUE_HOME_TELEPORT_4(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_4 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_4_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_5_done = false;
  static get LEAGUE_HOME_TELEPORT_5() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_5_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_5_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_5 = 8805; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_5;
  }
  static set LEAGUE_HOME_TELEPORT_5(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_5 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_5_done = true; }
  static __f_LEAGUE_HOME_TELEPORT_6_done = false;
  static get LEAGUE_HOME_TELEPORT_6() {
    if (!AnimationID.__f_LEAGUE_HOME_TELEPORT_6_done) { AnimationID.__f_LEAGUE_HOME_TELEPORT_6_done = true; AnimationID.__f_LEAGUE_HOME_TELEPORT_6 = 8807; }
    return AnimationID.__f_LEAGUE_HOME_TELEPORT_6;
  }
  static set LEAGUE_HOME_TELEPORT_6(v) { AnimationID.__f_LEAGUE_HOME_TELEPORT_6 = v; AnimationID.__f_LEAGUE_HOME_TELEPORT_6_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_1_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_1() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1 = 9209; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_1(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_1_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_2_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_2() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2 = 9210; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_2(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_2_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_3_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_3() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3 = 9211; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_3(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_3_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_4_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_4() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4 = 9212; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_4(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_4_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_5_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_5() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5 = 9213; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_5(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_5_done = true; }
  static __f_SHATTERED_LEAGUE_HOME_TELEPORT_6_done = false;
  static get SHATTERED_LEAGUE_HOME_TELEPORT_6() {
    if (!AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6_done) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6_done = true; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6 = 9214; }
    return AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6;
  }
  static set SHATTERED_LEAGUE_HOME_TELEPORT_6(v) { AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6 = v; AnimationID.__f_SHATTERED_LEAGUE_HOME_TELEPORT_6_done = true; }
  static __f_RAID_LIGHT_ANIMATION_done = false;
  static get RAID_LIGHT_ANIMATION() {
    if (!AnimationID.__f_RAID_LIGHT_ANIMATION_done) { AnimationID.__f_RAID_LIGHT_ANIMATION_done = true; AnimationID.__f_RAID_LIGHT_ANIMATION = 3101; }
    return AnimationID.__f_RAID_LIGHT_ANIMATION;
  }
  static set RAID_LIGHT_ANIMATION(v) { AnimationID.__f_RAID_LIGHT_ANIMATION = v; AnimationID.__f_RAID_LIGHT_ANIMATION_done = true; }
  static __f_LOOTBEAM_ANIMATION_done = false;
  static get LOOTBEAM_ANIMATION() {
    if (!AnimationID.__f_LOOTBEAM_ANIMATION_done) { AnimationID.__f_LOOTBEAM_ANIMATION_done = true; AnimationID.__f_LOOTBEAM_ANIMATION = 9260; }
    return AnimationID.__f_LOOTBEAM_ANIMATION;
  }
  static set LOOTBEAM_ANIMATION(v) { AnimationID.__f_LOOTBEAM_ANIMATION = v; AnimationID.__f_LOOTBEAM_ANIMATION_done = true; }
  static __f_BLISTERWOOD_JUMP_SCARE_done = false;
  static get BLISTERWOOD_JUMP_SCARE() {
    if (!AnimationID.__f_BLISTERWOOD_JUMP_SCARE_done) { AnimationID.__f_BLISTERWOOD_JUMP_SCARE_done = true; AnimationID.__f_BLISTERWOOD_JUMP_SCARE = 2390; }
    return AnimationID.__f_BLISTERWOOD_JUMP_SCARE;
  }
  static set BLISTERWOOD_JUMP_SCARE(v) { AnimationID.__f_BLISTERWOOD_JUMP_SCARE = v; AnimationID.__f_BLISTERWOOD_JUMP_SCARE_done = true; }
  static __f_CONSTRUCTION_done = false;
  static get CONSTRUCTION() {
    if (!AnimationID.__f_CONSTRUCTION_done) { AnimationID.__f_CONSTRUCTION_done = true; AnimationID.__f_CONSTRUCTION = 3676; }
    return AnimationID.__f_CONSTRUCTION;
  }
  static set CONSTRUCTION(v) { AnimationID.__f_CONSTRUCTION = v; AnimationID.__f_CONSTRUCTION_done = true; }
  static __f_CONSTRUCTION_IMCANDO_done = false;
  static get CONSTRUCTION_IMCANDO() {
    if (!AnimationID.__f_CONSTRUCTION_IMCANDO_done) { AnimationID.__f_CONSTRUCTION_IMCANDO_done = true; AnimationID.__f_CONSTRUCTION_IMCANDO = 8912; }
    return AnimationID.__f_CONSTRUCTION_IMCANDO;
  }
  static set CONSTRUCTION_IMCANDO(v) { AnimationID.__f_CONSTRUCTION_IMCANDO = v; AnimationID.__f_CONSTRUCTION_IMCANDO_done = true; }
  static __f_SAND_COLLECTION_done = false;
  static get SAND_COLLECTION() {
    if (!AnimationID.__f_SAND_COLLECTION_done) { AnimationID.__f_SAND_COLLECTION_done = true; AnimationID.__f_SAND_COLLECTION = 895; }
    return AnimationID.__f_SAND_COLLECTION;
  }
  static set SAND_COLLECTION(v) { AnimationID.__f_SAND_COLLECTION = v; AnimationID.__f_SAND_COLLECTION_done = true; }
  static __f_PISCARILIUS_CRANE_REPAIR_done = false;
  static get PISCARILIUS_CRANE_REPAIR() {
    if (!AnimationID.__f_PISCARILIUS_CRANE_REPAIR_done) { AnimationID.__f_PISCARILIUS_CRANE_REPAIR_done = true; AnimationID.__f_PISCARILIUS_CRANE_REPAIR = 7199; }
    return AnimationID.__f_PISCARILIUS_CRANE_REPAIR;
  }
  static set PISCARILIUS_CRANE_REPAIR(v) { AnimationID.__f_PISCARILIUS_CRANE_REPAIR = v; AnimationID.__f_PISCARILIUS_CRANE_REPAIR_done = true; }
  static __f_HOME_MAKE_TABLET_done = false;
  static get HOME_MAKE_TABLET() {
    if (!AnimationID.__f_HOME_MAKE_TABLET_done) { AnimationID.__f_HOME_MAKE_TABLET_done = true; AnimationID.__f_HOME_MAKE_TABLET = 4067; }
    return AnimationID.__f_HOME_MAKE_TABLET;
  }
  static set HOME_MAKE_TABLET(v) { AnimationID.__f_HOME_MAKE_TABLET = v; AnimationID.__f_HOME_MAKE_TABLET_done = true; }
  static __f_DRAGONFIRE_SHIELD_SPECIAL_done = false;
  static get DRAGONFIRE_SHIELD_SPECIAL() {
    if (!AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL_done) { AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL_done = true; AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL = 6696; }
    return AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL;
  }
  static set DRAGONFIRE_SHIELD_SPECIAL(v) { AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL = v; AnimationID.__f_DRAGONFIRE_SHIELD_SPECIAL_done = true; }
  static __f_MILKING_COW_done = false;
  static get MILKING_COW() {
    if (!AnimationID.__f_MILKING_COW_done) { AnimationID.__f_MILKING_COW_done = true; AnimationID.__f_MILKING_COW = 2305; }
    return AnimationID.__f_MILKING_COW;
  }
  static set MILKING_COW(v) { AnimationID.__f_MILKING_COW = v; AnimationID.__f_MILKING_COW_done = true; }
  static __f_CHURN_MILK_SHORT_done = false;
  static get CHURN_MILK_SHORT() {
    if (!AnimationID.__f_CHURN_MILK_SHORT_done) { AnimationID.__f_CHURN_MILK_SHORT_done = true; AnimationID.__f_CHURN_MILK_SHORT = 2793; }
    return AnimationID.__f_CHURN_MILK_SHORT;
  }
  static set CHURN_MILK_SHORT(v) { AnimationID.__f_CHURN_MILK_SHORT = v; AnimationID.__f_CHURN_MILK_SHORT_done = true; }
  static __f_CHURN_MILK_MEDIUM_done = false;
  static get CHURN_MILK_MEDIUM() {
    if (!AnimationID.__f_CHURN_MILK_MEDIUM_done) { AnimationID.__f_CHURN_MILK_MEDIUM_done = true; AnimationID.__f_CHURN_MILK_MEDIUM = 2794; }
    return AnimationID.__f_CHURN_MILK_MEDIUM;
  }
  static set CHURN_MILK_MEDIUM(v) { AnimationID.__f_CHURN_MILK_MEDIUM = v; AnimationID.__f_CHURN_MILK_MEDIUM_done = true; }
  static __f_CHURN_MILK_LONG_done = false;
  static get CHURN_MILK_LONG() {
    if (!AnimationID.__f_CHURN_MILK_LONG_done) { AnimationID.__f_CHURN_MILK_LONG_done = true; AnimationID.__f_CHURN_MILK_LONG = 2795; }
    return AnimationID.__f_CHURN_MILK_LONG;
  }
  static set CHURN_MILK_LONG(v) { AnimationID.__f_CHURN_MILK_LONG = v; AnimationID.__f_CHURN_MILK_LONG_done = true; }
  static __f_CLEANING_SPECIMENS_1_done = false;
  static get CLEANING_SPECIMENS_1() {
    if (!AnimationID.__f_CLEANING_SPECIMENS_1_done) { AnimationID.__f_CLEANING_SPECIMENS_1_done = true; AnimationID.__f_CLEANING_SPECIMENS_1 = 6217; }
    return AnimationID.__f_CLEANING_SPECIMENS_1;
  }
  static set CLEANING_SPECIMENS_1(v) { AnimationID.__f_CLEANING_SPECIMENS_1 = v; AnimationID.__f_CLEANING_SPECIMENS_1_done = true; }
  static __f_CLEANING_SPECIMENS_2_done = false;
  static get CLEANING_SPECIMENS_2() {
    if (!AnimationID.__f_CLEANING_SPECIMENS_2_done) { AnimationID.__f_CLEANING_SPECIMENS_2_done = true; AnimationID.__f_CLEANING_SPECIMENS_2 = 6459; }
    return AnimationID.__f_CLEANING_SPECIMENS_2;
  }
  static set CLEANING_SPECIMENS_2(v) { AnimationID.__f_CLEANING_SPECIMENS_2 = v; AnimationID.__f_CLEANING_SPECIMENS_2_done = true; }
  static __f_SACRIFICE_BLESSED_BONE_SHARDS_done = false;
  static get SACRIFICE_BLESSED_BONE_SHARDS() {
    if (!AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS_done) { AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS_done = true; AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS = 11102; }
    return AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS;
  }
  static set SACRIFICE_BLESSED_BONE_SHARDS(v) { AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS = v; AnimationID.__f_SACRIFICE_BLESSED_BONE_SHARDS_done = true; }
  static __f_MAKING_SUNFIRE_WINE_done = false;
  static get MAKING_SUNFIRE_WINE() {
    if (!AnimationID.__f_MAKING_SUNFIRE_WINE_done) { AnimationID.__f_MAKING_SUNFIRE_WINE_done = true; AnimationID.__f_MAKING_SUNFIRE_WINE = 11095; }
    return AnimationID.__f_MAKING_SUNFIRE_WINE;
  }
  static set MAKING_SUNFIRE_WINE(v) { AnimationID.__f_MAKING_SUNFIRE_WINE = v; AnimationID.__f_MAKING_SUNFIRE_WINE_done = true; }
  static __f_THIEVING_VARLAMORE_STEALING_VALUABLES_done = false;
  static get THIEVING_VARLAMORE_STEALING_VALUABLES() {
    if (!AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES_done) { AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES_done = true; AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES = 11075; }
    return AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES;
  }
  static set THIEVING_VARLAMORE_STEALING_VALUABLES(v) { AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES = v; AnimationID.__f_THIEVING_VARLAMORE_STEALING_VALUABLES_done = true; }
  static __f_ECTOFUNTUS_FILL_SLIME_BUCKET_done = false;
  static get ECTOFUNTUS_FILL_SLIME_BUCKET() {
    if (!AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET_done) { AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET_done = true; AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET = 4471; }
    return AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET;
  }
  static set ECTOFUNTUS_FILL_SLIME_BUCKET(v) { AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET = v; AnimationID.__f_ECTOFUNTUS_FILL_SLIME_BUCKET_done = true; }
  static __f_ECTOFUNTUS_GRIND_BONES_done = false;
  static get ECTOFUNTUS_GRIND_BONES() {
    if (!AnimationID.__f_ECTOFUNTUS_GRIND_BONES_done) { AnimationID.__f_ECTOFUNTUS_GRIND_BONES_done = true; AnimationID.__f_ECTOFUNTUS_GRIND_BONES = 1648; }
    return AnimationID.__f_ECTOFUNTUS_GRIND_BONES;
  }
  static set ECTOFUNTUS_GRIND_BONES(v) { AnimationID.__f_ECTOFUNTUS_GRIND_BONES = v; AnimationID.__f_ECTOFUNTUS_GRIND_BONES_done = true; }
  static __f_ECTOFUNTUS_INSERT_BONES_done = false;
  static get ECTOFUNTUS_INSERT_BONES() {
    if (!AnimationID.__f_ECTOFUNTUS_INSERT_BONES_done) { AnimationID.__f_ECTOFUNTUS_INSERT_BONES_done = true; AnimationID.__f_ECTOFUNTUS_INSERT_BONES = 1649; }
    return AnimationID.__f_ECTOFUNTUS_INSERT_BONES;
  }
  static set ECTOFUNTUS_INSERT_BONES(v) { AnimationID.__f_ECTOFUNTUS_INSERT_BONES = v; AnimationID.__f_ECTOFUNTUS_INSERT_BONES_done = true; }
  static __f_ECTOFUNTUS_EMPTY_BIN_done = false;
  static get ECTOFUNTUS_EMPTY_BIN() {
    if (!AnimationID.__f_ECTOFUNTUS_EMPTY_BIN_done) { AnimationID.__f_ECTOFUNTUS_EMPTY_BIN_done = true; AnimationID.__f_ECTOFUNTUS_EMPTY_BIN = 1650; }
    return AnimationID.__f_ECTOFUNTUS_EMPTY_BIN;
  }
  static set ECTOFUNTUS_EMPTY_BIN(v) { AnimationID.__f_ECTOFUNTUS_EMPTY_BIN = v; AnimationID.__f_ECTOFUNTUS_EMPTY_BIN_done = true; }
  static __f_TZTOK_JAD_MAGIC_ATTACK_done = false;
  static get TZTOK_JAD_MAGIC_ATTACK() {
    if (!AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK_done) { AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK_done = true; AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK = 2656; }
    return AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK;
  }
  static set TZTOK_JAD_MAGIC_ATTACK(v) { AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK = v; AnimationID.__f_TZTOK_JAD_MAGIC_ATTACK_done = true; }
  static __f_TZTOK_JAD_RANGE_ATTACK_done = false;
  static get TZTOK_JAD_RANGE_ATTACK() {
    if (!AnimationID.__f_TZTOK_JAD_RANGE_ATTACK_done) { AnimationID.__f_TZTOK_JAD_RANGE_ATTACK_done = true; AnimationID.__f_TZTOK_JAD_RANGE_ATTACK = 2652; }
    return AnimationID.__f_TZTOK_JAD_RANGE_ATTACK;
  }
  static set TZTOK_JAD_RANGE_ATTACK(v) { AnimationID.__f_TZTOK_JAD_RANGE_ATTACK = v; AnimationID.__f_TZTOK_JAD_RANGE_ATTACK_done = true; }
  static __f_CYCLOPS_ATTACK_done = false;
  static get CYCLOPS_ATTACK() {
    if (!AnimationID.__f_CYCLOPS_ATTACK_done) { AnimationID.__f_CYCLOPS_ATTACK_done = true; AnimationID.__f_CYCLOPS_ATTACK = 4652; }
    return AnimationID.__f_CYCLOPS_ATTACK;
  }
  static set CYCLOPS_ATTACK(v) { AnimationID.__f_CYCLOPS_ATTACK = v; AnimationID.__f_CYCLOPS_ATTACK_done = true; }
  static __f_HELLHOUND_DEFENCE_done = false;
  static get HELLHOUND_DEFENCE() {
    if (!AnimationID.__f_HELLHOUND_DEFENCE_done) { AnimationID.__f_HELLHOUND_DEFENCE_done = true; AnimationID.__f_HELLHOUND_DEFENCE = 6566; }
    return AnimationID.__f_HELLHOUND_DEFENCE;
  }
  static set HELLHOUND_DEFENCE(v) { AnimationID.__f_HELLHOUND_DEFENCE = v; AnimationID.__f_HELLHOUND_DEFENCE_done = true; }
  static __f_DUCK_BOBBING_done = false;
  static get DUCK_BOBBING() {
    if (!AnimationID.__f_DUCK_BOBBING_done) { AnimationID.__f_DUCK_BOBBING_done = true; AnimationID.__f_DUCK_BOBBING = 6818; }
    return AnimationID.__f_DUCK_BOBBING;
  }
  static set DUCK_BOBBING(v) { AnimationID.__f_DUCK_BOBBING = v; AnimationID.__f_DUCK_BOBBING_done = true; }
  static __f_FARMING_HARVEST_FRUIT_TREE_done = false;
  static get FARMING_HARVEST_FRUIT_TREE() {
    if (!AnimationID.__f_FARMING_HARVEST_FRUIT_TREE_done) { AnimationID.__f_FARMING_HARVEST_FRUIT_TREE_done = true; AnimationID.__f_FARMING_HARVEST_FRUIT_TREE = 2280; }
    return AnimationID.__f_FARMING_HARVEST_FRUIT_TREE;
  }
  static set FARMING_HARVEST_FRUIT_TREE(v) { AnimationID.__f_FARMING_HARVEST_FRUIT_TREE = v; AnimationID.__f_FARMING_HARVEST_FRUIT_TREE_done = true; }
  static __f_FARMING_HARVEST_BUSH_done = false;
  static get FARMING_HARVEST_BUSH() {
    if (!AnimationID.__f_FARMING_HARVEST_BUSH_done) { AnimationID.__f_FARMING_HARVEST_BUSH_done = true; AnimationID.__f_FARMING_HARVEST_BUSH = 2281; }
    return AnimationID.__f_FARMING_HARVEST_BUSH;
  }
  static set FARMING_HARVEST_BUSH(v) { AnimationID.__f_FARMING_HARVEST_BUSH = v; AnimationID.__f_FARMING_HARVEST_BUSH_done = true; }
  static __f_FARMING_HARVEST_HERB_done = false;
  static get FARMING_HARVEST_HERB() {
    if (!AnimationID.__f_FARMING_HARVEST_HERB_done) { AnimationID.__f_FARMING_HARVEST_HERB_done = true; AnimationID.__f_FARMING_HARVEST_HERB = 2282; }
    return AnimationID.__f_FARMING_HARVEST_HERB;
  }
  static set FARMING_HARVEST_HERB(v) { AnimationID.__f_FARMING_HARVEST_HERB = v; AnimationID.__f_FARMING_HARVEST_HERB_done = true; }
  static __f_FARMING_USE_COMPOST_done = false;
  static get FARMING_USE_COMPOST() {
    if (!AnimationID.__f_FARMING_USE_COMPOST_done) { AnimationID.__f_FARMING_USE_COMPOST_done = true; AnimationID.__f_FARMING_USE_COMPOST = 2283; }
    return AnimationID.__f_FARMING_USE_COMPOST;
  }
  static set FARMING_USE_COMPOST(v) { AnimationID.__f_FARMING_USE_COMPOST = v; AnimationID.__f_FARMING_USE_COMPOST_done = true; }
  static __f_FARMING_CURE_WITH_POTION_done = false;
  static get FARMING_CURE_WITH_POTION() {
    if (!AnimationID.__f_FARMING_CURE_WITH_POTION_done) { AnimationID.__f_FARMING_CURE_WITH_POTION_done = true; AnimationID.__f_FARMING_CURE_WITH_POTION = 2288; }
    return AnimationID.__f_FARMING_CURE_WITH_POTION;
  }
  static set FARMING_CURE_WITH_POTION(v) { AnimationID.__f_FARMING_CURE_WITH_POTION = v; AnimationID.__f_FARMING_CURE_WITH_POTION_done = true; }
  static __f_FARMING_PLANT_SEED_done = false;
  static get FARMING_PLANT_SEED() {
    if (!AnimationID.__f_FARMING_PLANT_SEED_done) { AnimationID.__f_FARMING_PLANT_SEED_done = true; AnimationID.__f_FARMING_PLANT_SEED = 2291; }
    return AnimationID.__f_FARMING_PLANT_SEED;
  }
  static set FARMING_PLANT_SEED(v) { AnimationID.__f_FARMING_PLANT_SEED = v; AnimationID.__f_FARMING_PLANT_SEED_done = true; }
  static __f_FARMING_HARVEST_FLOWER_done = false;
  static get FARMING_HARVEST_FLOWER() {
    if (!AnimationID.__f_FARMING_HARVEST_FLOWER_done) { AnimationID.__f_FARMING_HARVEST_FLOWER_done = true; AnimationID.__f_FARMING_HARVEST_FLOWER = 2292; }
    return AnimationID.__f_FARMING_HARVEST_FLOWER;
  }
  static set FARMING_HARVEST_FLOWER(v) { AnimationID.__f_FARMING_HARVEST_FLOWER = v; AnimationID.__f_FARMING_HARVEST_FLOWER_done = true; }
  static __f_FARMING_MIX_ULTRACOMPOST_done = false;
  static get FARMING_MIX_ULTRACOMPOST() {
    if (!AnimationID.__f_FARMING_MIX_ULTRACOMPOST_done) { AnimationID.__f_FARMING_MIX_ULTRACOMPOST_done = true; AnimationID.__f_FARMING_MIX_ULTRACOMPOST = 7699; }
    return AnimationID.__f_FARMING_MIX_ULTRACOMPOST;
  }
  static set FARMING_MIX_ULTRACOMPOST(v) { AnimationID.__f_FARMING_MIX_ULTRACOMPOST = v; AnimationID.__f_FARMING_MIX_ULTRACOMPOST_done = true; }
  static __f_FARMING_HARVEST_ALLOTMENT_done = false;
  static get FARMING_HARVEST_ALLOTMENT() {
    if (!AnimationID.__f_FARMING_HARVEST_ALLOTMENT_done) { AnimationID.__f_FARMING_HARVEST_ALLOTMENT_done = true; AnimationID.__f_FARMING_HARVEST_ALLOTMENT = 830; }
    return AnimationID.__f_FARMING_HARVEST_ALLOTMENT;
  }
  static set FARMING_HARVEST_ALLOTMENT(v) { AnimationID.__f_FARMING_HARVEST_ALLOTMENT = v; AnimationID.__f_FARMING_HARVEST_ALLOTMENT_done = true; }
  static __f_ENERGY_TRANSFER_VENGEANCE_OTHER_done = false;
  static get ENERGY_TRANSFER_VENGEANCE_OTHER() {
    if (!AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER_done) { AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER_done = true; AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER = 4411; }
    return AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER;
  }
  static set ENERGY_TRANSFER_VENGEANCE_OTHER(v) { AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER = v; AnimationID.__f_ENERGY_TRANSFER_VENGEANCE_OTHER_done = true; }
  static __f_MAGIC_LUNAR_SHARED_done = false;
  static get MAGIC_LUNAR_SHARED() {
    if (!AnimationID.__f_MAGIC_LUNAR_SHARED_done) { AnimationID.__f_MAGIC_LUNAR_SHARED_done = true; AnimationID.__f_MAGIC_LUNAR_SHARED = 4413; }
    return AnimationID.__f_MAGIC_LUNAR_SHARED;
  }
  static set MAGIC_LUNAR_SHARED(v) { AnimationID.__f_MAGIC_LUNAR_SHARED = v; AnimationID.__f_MAGIC_LUNAR_SHARED_done = true; }
  static __f_MAGIC_LUNAR_CURE_PLANT_done = false;
  static get MAGIC_LUNAR_CURE_PLANT() {
    if (!AnimationID.__f_MAGIC_LUNAR_CURE_PLANT_done) { AnimationID.__f_MAGIC_LUNAR_CURE_PLANT_done = true; AnimationID.__f_MAGIC_LUNAR_CURE_PLANT = 4432; }
    return AnimationID.__f_MAGIC_LUNAR_CURE_PLANT;
  }
  static set MAGIC_LUNAR_CURE_PLANT(v) { AnimationID.__f_MAGIC_LUNAR_CURE_PLANT = v; AnimationID.__f_MAGIC_LUNAR_CURE_PLANT_done = true; }
  static __f_MAGIC_LUNAR_PLANK_MAKE_done = false;
  static get MAGIC_LUNAR_PLANK_MAKE() {
    if (!AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE_done) { AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE_done = true; AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE = 6298; }
    return AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE;
  }
  static set MAGIC_LUNAR_PLANK_MAKE(v) { AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE = v; AnimationID.__f_MAGIC_LUNAR_PLANK_MAKE_done = true; }
  static __f_MAGIC_LUNAR_STRING_JEWELRY_done = false;
  static get MAGIC_LUNAR_STRING_JEWELRY() {
    if (!AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY_done) { AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY_done = true; AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY = 4412; }
    return AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY;
  }
  static set MAGIC_LUNAR_STRING_JEWELRY(v) { AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY = v; AnimationID.__f_MAGIC_LUNAR_STRING_JEWELRY_done = true; }
  static __f_MAGIC_ARCEUUS_RESURRECT_CROPS_done = false;
  static get MAGIC_ARCEUUS_RESURRECT_CROPS() {
    if (!AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS_done) { AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS_done = true; AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS = 7118; }
    return AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS;
  }
  static set MAGIC_ARCEUUS_RESURRECT_CROPS(v) { AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS = v; AnimationID.__f_MAGIC_ARCEUUS_RESURRECT_CROPS_done = true; }
  static __f_MAGIC_ARCEUUS_DEMONBANE_done = false;
  static get MAGIC_ARCEUUS_DEMONBANE() {
    if (!AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE_done) { AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE_done = true; AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE = 8977; }
    return AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE;
  }
  static set MAGIC_ARCEUUS_DEMONBANE(v) { AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE = v; AnimationID.__f_MAGIC_ARCEUUS_DEMONBANE_done = true; }
  static __f_CRAFTING_BATTLESTAVES_done = false;
  static get CRAFTING_BATTLESTAVES() {
    if (!AnimationID.__f_CRAFTING_BATTLESTAVES_done) { AnimationID.__f_CRAFTING_BATTLESTAVES_done = true; AnimationID.__f_CRAFTING_BATTLESTAVES = 7531; }
    return AnimationID.__f_CRAFTING_BATTLESTAVES;
  }
  static set CRAFTING_BATTLESTAVES(v) { AnimationID.__f_CRAFTING_BATTLESTAVES = v; AnimationID.__f_CRAFTING_BATTLESTAVES_done = true; }
  static __f_CAVE_KRAKEN_DEATH_done = false;
  static get CAVE_KRAKEN_DEATH() {
    if (!AnimationID.__f_CAVE_KRAKEN_DEATH_done) { AnimationID.__f_CAVE_KRAKEN_DEATH_done = true; AnimationID.__f_CAVE_KRAKEN_DEATH = 3993; }
    return AnimationID.__f_CAVE_KRAKEN_DEATH;
  }
  static set CAVE_KRAKEN_DEATH(v) { AnimationID.__f_CAVE_KRAKEN_DEATH = v; AnimationID.__f_CAVE_KRAKEN_DEATH_done = true; }
  static __f_WIZARD_DEATH_done = false;
  static get WIZARD_DEATH() {
    if (!AnimationID.__f_WIZARD_DEATH_done) { AnimationID.__f_WIZARD_DEATH_done = true; AnimationID.__f_WIZARD_DEATH = 2553; }
    return AnimationID.__f_WIZARD_DEATH;
  }
  static set WIZARD_DEATH(v) { AnimationID.__f_WIZARD_DEATH = v; AnimationID.__f_WIZARD_DEATH_done = true; }
  static __f_GARGOYLE_DEATH_done = false;
  static get GARGOYLE_DEATH() {
    if (!AnimationID.__f_GARGOYLE_DEATH_done) { AnimationID.__f_GARGOYLE_DEATH_done = true; AnimationID.__f_GARGOYLE_DEATH = 1520; }
    return AnimationID.__f_GARGOYLE_DEATH;
  }
  static set GARGOYLE_DEATH(v) { AnimationID.__f_GARGOYLE_DEATH = v; AnimationID.__f_GARGOYLE_DEATH_done = true; }
  static __f_MARBLE_GARGOYLE_DEATH_done = false;
  static get MARBLE_GARGOYLE_DEATH() {
    if (!AnimationID.__f_MARBLE_GARGOYLE_DEATH_done) { AnimationID.__f_MARBLE_GARGOYLE_DEATH_done = true; AnimationID.__f_MARBLE_GARGOYLE_DEATH = 7813; }
    return AnimationID.__f_MARBLE_GARGOYLE_DEATH;
  }
  static set MARBLE_GARGOYLE_DEATH(v) { AnimationID.__f_MARBLE_GARGOYLE_DEATH = v; AnimationID.__f_MARBLE_GARGOYLE_DEATH_done = true; }
  static __f_LIZARD_DEATH_done = false;
  static get LIZARD_DEATH() {
    if (!AnimationID.__f_LIZARD_DEATH_done) { AnimationID.__f_LIZARD_DEATH_done = true; AnimationID.__f_LIZARD_DEATH = 2778; }
    return AnimationID.__f_LIZARD_DEATH;
  }
  static set LIZARD_DEATH(v) { AnimationID.__f_LIZARD_DEATH = v; AnimationID.__f_LIZARD_DEATH_done = true; }
  static __f_ROCKSLUG_DEATH_done = false;
  static get ROCKSLUG_DEATH() {
    if (!AnimationID.__f_ROCKSLUG_DEATH_done) { AnimationID.__f_ROCKSLUG_DEATH_done = true; AnimationID.__f_ROCKSLUG_DEATH = 1568; }
    return AnimationID.__f_ROCKSLUG_DEATH;
  }
  static set ROCKSLUG_DEATH(v) { AnimationID.__f_ROCKSLUG_DEATH = v; AnimationID.__f_ROCKSLUG_DEATH_done = true; }
  static __f_ZYGOMITE_DEATH_done = false;
  static get ZYGOMITE_DEATH() {
    if (!AnimationID.__f_ZYGOMITE_DEATH_done) { AnimationID.__f_ZYGOMITE_DEATH_done = true; AnimationID.__f_ZYGOMITE_DEATH = 3327; }
    return AnimationID.__f_ZYGOMITE_DEATH;
  }
  static set ZYGOMITE_DEATH(v) { AnimationID.__f_ZYGOMITE_DEATH = v; AnimationID.__f_ZYGOMITE_DEATH_done = true; }
  static __f_IMP_DEATH_done = false;
  static get IMP_DEATH() {
    if (!AnimationID.__f_IMP_DEATH_done) { AnimationID.__f_IMP_DEATH_done = true; AnimationID.__f_IMP_DEATH = 172; }
    return AnimationID.__f_IMP_DEATH;
  }
  static set IMP_DEATH(v) { AnimationID.__f_IMP_DEATH = v; AnimationID.__f_IMP_DEATH_done = true; }
  static __f_CORP_DEATH_done = false;
  static get CORP_DEATH() {
    if (!AnimationID.__f_CORP_DEATH_done) { AnimationID.__f_CORP_DEATH_done = true; AnimationID.__f_CORP_DEATH = 1676; }
    return AnimationID.__f_CORP_DEATH;
  }
  static set CORP_DEATH(v) { AnimationID.__f_CORP_DEATH = v; AnimationID.__f_CORP_DEATH_done = true; }
  static __f_VERZIK_P2_BLUE_NYLO_EXPLOSION_done = false;
  static get VERZIK_P2_BLUE_NYLO_EXPLOSION() {
    if (!AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION_done) { AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION_done = true; AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION = 7992; }
    return AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION;
  }
  static set VERZIK_P2_BLUE_NYLO_EXPLOSION(v) { AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION = v; AnimationID.__f_VERZIK_P2_BLUE_NYLO_EXPLOSION_done = true; }
  static __f_VERZIK_P2_GREEN_NYLO_EXPLOSION_done = false;
  static get VERZIK_P2_GREEN_NYLO_EXPLOSION() {
    if (!AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION_done) { AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION_done = true; AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION = 8000; }
    return AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION;
  }
  static set VERZIK_P2_GREEN_NYLO_EXPLOSION(v) { AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION = v; AnimationID.__f_VERZIK_P2_GREEN_NYLO_EXPLOSION_done = true; }
  static __f_VERZIK_P2_WHITE_NYLO_EXPLOSION_done = false;
  static get VERZIK_P2_WHITE_NYLO_EXPLOSION() {
    if (!AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION_done) { AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION_done = true; AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION = 8006; }
    return AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION;
  }
  static set VERZIK_P2_WHITE_NYLO_EXPLOSION(v) { AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION = v; AnimationID.__f_VERZIK_P2_WHITE_NYLO_EXPLOSION_done = true; }
  static __f_VERZIK_P2_PURPLE_NYLO_EXPLOSION_done = false;
  static get VERZIK_P2_PURPLE_NYLO_EXPLOSION() {
    if (!AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION_done) { AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION_done = true; AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION = 8078; }
    return AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION;
  }
  static set VERZIK_P2_PURPLE_NYLO_EXPLOSION(v) { AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION = v; AnimationID.__f_VERZIK_P2_PURPLE_NYLO_EXPLOSION_done = true; }
  static __f_VERZIK_P2_RED_NYLO_EXPLOSION_done = false;
  static get VERZIK_P2_RED_NYLO_EXPLOSION() {
    if (!AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION_done) { AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION_done = true; AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION = 8097; }
    return AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION;
  }
  static set VERZIK_P2_RED_NYLO_EXPLOSION(v) { AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION = v; AnimationID.__f_VERZIK_P2_RED_NYLO_EXPLOSION_done = true; }
  static __f_INCENSE_BURNER_done = false;
  static get INCENSE_BURNER() {
    if (!AnimationID.__f_INCENSE_BURNER_done) { AnimationID.__f_INCENSE_BURNER_done = true; AnimationID.__f_INCENSE_BURNER = 3687; }
    return AnimationID.__f_INCENSE_BURNER;
  }
  static set INCENSE_BURNER(v) { AnimationID.__f_INCENSE_BURNER = v; AnimationID.__f_INCENSE_BURNER_done = true; }
  static __f_PORTAL_NEXUS_SPIN_done = false;
  static get PORTAL_NEXUS_SPIN() {
    if (!AnimationID.__f_PORTAL_NEXUS_SPIN_done) { AnimationID.__f_PORTAL_NEXUS_SPIN_done = true; AnimationID.__f_PORTAL_NEXUS_SPIN = 367; }
    return AnimationID.__f_PORTAL_NEXUS_SPIN;
  }
  static set PORTAL_NEXUS_SPIN(v) { AnimationID.__f_PORTAL_NEXUS_SPIN = v; AnimationID.__f_PORTAL_NEXUS_SPIN_done = true; }
  static __f_WYRM_IDLE_DORMANT_done = false;
  static get WYRM_IDLE_DORMANT() {
    if (!AnimationID.__f_WYRM_IDLE_DORMANT_done) { AnimationID.__f_WYRM_IDLE_DORMANT_done = true; AnimationID.__f_WYRM_IDLE_DORMANT = 8266; }
    return AnimationID.__f_WYRM_IDLE_DORMANT;
  }
  static set WYRM_IDLE_DORMANT(v) { AnimationID.__f_WYRM_IDLE_DORMANT = v; AnimationID.__f_WYRM_IDLE_DORMANT_done = true; }
  static __f_WYRM_IDLE_ACTIVE_done = false;
  static get WYRM_IDLE_ACTIVE() {
    if (!AnimationID.__f_WYRM_IDLE_ACTIVE_done) { AnimationID.__f_WYRM_IDLE_ACTIVE_done = true; AnimationID.__f_WYRM_IDLE_ACTIVE = 8267; }
    return AnimationID.__f_WYRM_IDLE_ACTIVE;
  }
  static set WYRM_IDLE_ACTIVE(v) { AnimationID.__f_WYRM_IDLE_ACTIVE = v; AnimationID.__f_WYRM_IDLE_ACTIVE_done = true; }
  static __f_WYRM_ATTACK_MELEE_done = false;
  static get WYRM_ATTACK_MELEE() {
    if (!AnimationID.__f_WYRM_ATTACK_MELEE_done) { AnimationID.__f_WYRM_ATTACK_MELEE_done = true; AnimationID.__f_WYRM_ATTACK_MELEE = 8270; }
    return AnimationID.__f_WYRM_ATTACK_MELEE;
  }
  static set WYRM_ATTACK_MELEE(v) { AnimationID.__f_WYRM_ATTACK_MELEE = v; AnimationID.__f_WYRM_ATTACK_MELEE_done = true; }
  static __f_WYRM_ATTACK_MAGE_done = false;
  static get WYRM_ATTACK_MAGE() {
    if (!AnimationID.__f_WYRM_ATTACK_MAGE_done) { AnimationID.__f_WYRM_ATTACK_MAGE_done = true; AnimationID.__f_WYRM_ATTACK_MAGE = 8271; }
    return AnimationID.__f_WYRM_ATTACK_MAGE;
  }
  static set WYRM_ATTACK_MAGE(v) { AnimationID.__f_WYRM_ATTACK_MAGE = v; AnimationID.__f_WYRM_ATTACK_MAGE_done = true; }
  static __f_TREE_SPIRIT_IDLE_done = false;
  static get TREE_SPIRIT_IDLE() {
    if (!AnimationID.__f_TREE_SPIRIT_IDLE_done) { AnimationID.__f_TREE_SPIRIT_IDLE_done = true; AnimationID.__f_TREE_SPIRIT_IDLE = 5530; }
    return AnimationID.__f_TREE_SPIRIT_IDLE;
  }
  static set TREE_SPIRIT_IDLE(v) { AnimationID.__f_TREE_SPIRIT_IDLE = v; AnimationID.__f_TREE_SPIRIT_IDLE_done = true; }
  static __f_TREE_SPIRIT_WALK_done = false;
  static get TREE_SPIRIT_WALK() {
    if (!AnimationID.__f_TREE_SPIRIT_WALK_done) { AnimationID.__f_TREE_SPIRIT_WALK_done = true; AnimationID.__f_TREE_SPIRIT_WALK = 5531; }
    return AnimationID.__f_TREE_SPIRIT_WALK;
  }
  static set TREE_SPIRIT_WALK(v) { AnimationID.__f_TREE_SPIRIT_WALK = v; AnimationID.__f_TREE_SPIRIT_WALK_done = true; }
  static __f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK_done = false;
  static get SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK() {
    if (!AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK_done) { AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK_done = true; AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK = 5583; }
    return AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK;
  }
  static set SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK(v) { AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK = v; AnimationID.__f_SIGN_HOLDING_ZOMBIE_PROTESTOR_WALK_done = true; }
  static __f_VIGGORAS_CHAINMACE_IDLE_done = false;
  static get VIGGORAS_CHAINMACE_IDLE() {
    if (!AnimationID.__f_VIGGORAS_CHAINMACE_IDLE_done) { AnimationID.__f_VIGGORAS_CHAINMACE_IDLE_done = true; AnimationID.__f_VIGGORAS_CHAINMACE_IDLE = 244; }
    return AnimationID.__f_VIGGORAS_CHAINMACE_IDLE;
  }
  static set VIGGORAS_CHAINMACE_IDLE(v) { AnimationID.__f_VIGGORAS_CHAINMACE_IDLE = v; AnimationID.__f_VIGGORAS_CHAINMACE_IDLE_done = true; }
  static __f_MLM_WATER_WHEEL_SPINNING_done = false;
  static get MLM_WATER_WHEEL_SPINNING() {
    if (!AnimationID.__f_MLM_WATER_WHEEL_SPINNING_done) { AnimationID.__f_MLM_WATER_WHEEL_SPINNING_done = true; AnimationID.__f_MLM_WATER_WHEEL_SPINNING = 1051; }
    return AnimationID.__f_MLM_WATER_WHEEL_SPINNING;
  }
  static set MLM_WATER_WHEEL_SPINNING(v) { AnimationID.__f_MLM_WATER_WHEEL_SPINNING = v; AnimationID.__f_MLM_WATER_WHEEL_SPINNING_done = true; }
  static __f_HARMONY_ISLAND_WINDMILL_SPINNING_done = false;
  static get HARMONY_ISLAND_WINDMILL_SPINNING() {
    if (!AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING_done) { AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING_done = true; AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING = 5857; }
    return AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING;
  }
  static set HARMONY_ISLAND_WINDMILL_SPINNING(v) { AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING = v; AnimationID.__f_HARMONY_ISLAND_WINDMILL_SPINNING_done = true; }
  static __f_GWENITH_WINDMILL_SPINNING_done = false;
  static get GWENITH_WINDMILL_SPINNING() {
    if (!AnimationID.__f_GWENITH_WINDMILL_SPINNING_done) { AnimationID.__f_GWENITH_WINDMILL_SPINNING_done = true; AnimationID.__f_GWENITH_WINDMILL_SPINNING = 6495; }
    return AnimationID.__f_GWENITH_WINDMILL_SPINNING;
  }
  static set GWENITH_WINDMILL_SPINNING(v) { AnimationID.__f_GWENITH_WINDMILL_SPINNING = v; AnimationID.__f_GWENITH_WINDMILL_SPINNING_done = true; }
  static __f_LITHKREN_GENERATOR_SPINNING_done = false;
  static get LITHKREN_GENERATOR_SPINNING() {
    if (!AnimationID.__f_LITHKREN_GENERATOR_SPINNING_done) { AnimationID.__f_LITHKREN_GENERATOR_SPINNING_done = true; AnimationID.__f_LITHKREN_GENERATOR_SPINNING = 7898; }
    return AnimationID.__f_LITHKREN_GENERATOR_SPINNING;
  }
  static set LITHKREN_GENERATOR_SPINNING(v) { AnimationID.__f_LITHKREN_GENERATOR_SPINNING = v; AnimationID.__f_LITHKREN_GENERATOR_SPINNING_done = true; }
  static __f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING_done = false;
  static get GIANTS_FOUNDRY_WATER_WHEEL_SPINNING() {
    if (!AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING_done) { AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING_done = true; AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING = 9450; }
    return AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING;
  }
  static set GIANTS_FOUNDRY_WATER_WHEEL_SPINNING(v) { AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING = v; AnimationID.__f_GIANTS_FOUNDRY_WATER_WHEEL_SPINNING_done = true; }
  static __f_HUEYCOATL_DEATH_done = false;
  static get HUEYCOATL_DEATH() {
    if (!AnimationID.__f_HUEYCOATL_DEATH_done) { AnimationID.__f_HUEYCOATL_DEATH_done = true; AnimationID.__f_HUEYCOATL_DEATH = 11679; }
    return AnimationID.__f_HUEYCOATL_DEATH;
  }
  static set HUEYCOATL_DEATH(v) { AnimationID.__f_HUEYCOATL_DEATH = v; AnimationID.__f_HUEYCOATL_DEATH_done = true; }
  static __f_SLAYER_TOWER_WATER_BUCKET_DRIP_done = false;
  static get SLAYER_TOWER_WATER_BUCKET_DRIP() {
    if (!AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP_done) { AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP_done = true; AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP = 3558; }
    return AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP;
  }
  static set SLAYER_TOWER_WATER_BUCKET_DRIP(v) { AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP = v; AnimationID.__f_SLAYER_TOWER_WATER_BUCKET_DRIP_done = true; }
  static __f_KEY_MASTER_IDLE_done = false;
  static get KEY_MASTER_IDLE() {
    if (!AnimationID.__f_KEY_MASTER_IDLE_done) { AnimationID.__f_KEY_MASTER_IDLE_done = true; AnimationID.__f_KEY_MASTER_IDLE = 4519; }
    return AnimationID.__f_KEY_MASTER_IDLE;
  }
  static set KEY_MASTER_IDLE(v) { AnimationID.__f_KEY_MASTER_IDLE = v; AnimationID.__f_KEY_MASTER_IDLE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (AnimationID.__clinitDone) return;
    AnimationID.__clinitDone = true;
  }

}

