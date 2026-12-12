import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class Varbits {
  static __f_TRANSPARENT_CHATBOX_done = false;
  static get TRANSPARENT_CHATBOX() {
    if (!Varbits.__f_TRANSPARENT_CHATBOX_done) { Varbits.__f_TRANSPARENT_CHATBOX_done = true; Varbits.__f_TRANSPARENT_CHATBOX = 4608; }
    return Varbits.__f_TRANSPARENT_CHATBOX;
  }
  static set TRANSPARENT_CHATBOX(v) { Varbits.__f_TRANSPARENT_CHATBOX = v; Varbits.__f_TRANSPARENT_CHATBOX_done = true; }
  static __f_RUN_SLOWED_DEPLETION_ACTIVE_done = false;
  static get RUN_SLOWED_DEPLETION_ACTIVE() {
    if (!Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE_done) { Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE_done = true; Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE = 25; }
    return Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE;
  }
  static set RUN_SLOWED_DEPLETION_ACTIVE(v) { Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE = v; Varbits.__f_RUN_SLOWED_DEPLETION_ACTIVE_done = true; }
  static __f_STAMINA_EFFECT_done = false;
  static get STAMINA_EFFECT() {
    if (!Varbits.__f_STAMINA_EFFECT_done) { Varbits.__f_STAMINA_EFFECT_done = true; Varbits.__f_STAMINA_EFFECT = 24; }
    return Varbits.__f_STAMINA_EFFECT;
  }
  static set STAMINA_EFFECT(v) { Varbits.__f_STAMINA_EFFECT = v; Varbits.__f_STAMINA_EFFECT_done = true; }
  static __f_ANTIFIRE_done = false;
  static get ANTIFIRE() {
    if (!Varbits.__f_ANTIFIRE_done) { Varbits.__f_ANTIFIRE_done = true; Varbits.__f_ANTIFIRE = 3981; }
    return Varbits.__f_ANTIFIRE;
  }
  static set ANTIFIRE(v) { Varbits.__f_ANTIFIRE = v; Varbits.__f_ANTIFIRE_done = true; }
  static __f_SUPER_ANTIFIRE_done = false;
  static get SUPER_ANTIFIRE() {
    if (!Varbits.__f_SUPER_ANTIFIRE_done) { Varbits.__f_SUPER_ANTIFIRE_done = true; Varbits.__f_SUPER_ANTIFIRE = 6101; }
    return Varbits.__f_SUPER_ANTIFIRE;
  }
  static set SUPER_ANTIFIRE(v) { Varbits.__f_SUPER_ANTIFIRE = v; Varbits.__f_SUPER_ANTIFIRE_done = true; }
  static __f_MAGIC_IMBUE_done = false;
  static get MAGIC_IMBUE() {
    if (!Varbits.__f_MAGIC_IMBUE_done) { Varbits.__f_MAGIC_IMBUE_done = true; Varbits.__f_MAGIC_IMBUE = 5438; }
    return Varbits.__f_MAGIC_IMBUE;
  }
  static set MAGIC_IMBUE(v) { Varbits.__f_MAGIC_IMBUE = v; Varbits.__f_MAGIC_IMBUE_done = true; }
  static __f_DIVINE_SUPER_ATTACK_done = false;
  static get DIVINE_SUPER_ATTACK() {
    if (!Varbits.__f_DIVINE_SUPER_ATTACK_done) { Varbits.__f_DIVINE_SUPER_ATTACK_done = true; Varbits.__f_DIVINE_SUPER_ATTACK = 8429; }
    return Varbits.__f_DIVINE_SUPER_ATTACK;
  }
  static set DIVINE_SUPER_ATTACK(v) { Varbits.__f_DIVINE_SUPER_ATTACK = v; Varbits.__f_DIVINE_SUPER_ATTACK_done = true; }
  static __f_DIVINE_SUPER_STRENGTH_done = false;
  static get DIVINE_SUPER_STRENGTH() {
    if (!Varbits.__f_DIVINE_SUPER_STRENGTH_done) { Varbits.__f_DIVINE_SUPER_STRENGTH_done = true; Varbits.__f_DIVINE_SUPER_STRENGTH = 8430; }
    return Varbits.__f_DIVINE_SUPER_STRENGTH;
  }
  static set DIVINE_SUPER_STRENGTH(v) { Varbits.__f_DIVINE_SUPER_STRENGTH = v; Varbits.__f_DIVINE_SUPER_STRENGTH_done = true; }
  static __f_DIVINE_SUPER_DEFENCE_done = false;
  static get DIVINE_SUPER_DEFENCE() {
    if (!Varbits.__f_DIVINE_SUPER_DEFENCE_done) { Varbits.__f_DIVINE_SUPER_DEFENCE_done = true; Varbits.__f_DIVINE_SUPER_DEFENCE = 8431; }
    return Varbits.__f_DIVINE_SUPER_DEFENCE;
  }
  static set DIVINE_SUPER_DEFENCE(v) { Varbits.__f_DIVINE_SUPER_DEFENCE = v; Varbits.__f_DIVINE_SUPER_DEFENCE_done = true; }
  static __f_DIVINE_RANGING_done = false;
  static get DIVINE_RANGING() {
    if (!Varbits.__f_DIVINE_RANGING_done) { Varbits.__f_DIVINE_RANGING_done = true; Varbits.__f_DIVINE_RANGING = 8432; }
    return Varbits.__f_DIVINE_RANGING;
  }
  static set DIVINE_RANGING(v) { Varbits.__f_DIVINE_RANGING = v; Varbits.__f_DIVINE_RANGING_done = true; }
  static __f_DIVINE_MAGIC_done = false;
  static get DIVINE_MAGIC() {
    if (!Varbits.__f_DIVINE_MAGIC_done) { Varbits.__f_DIVINE_MAGIC_done = true; Varbits.__f_DIVINE_MAGIC = 8433; }
    return Varbits.__f_DIVINE_MAGIC;
  }
  static set DIVINE_MAGIC(v) { Varbits.__f_DIVINE_MAGIC = v; Varbits.__f_DIVINE_MAGIC_done = true; }
  static __f_DIVINE_SUPER_COMBAT_done = false;
  static get DIVINE_SUPER_COMBAT() {
    if (!Varbits.__f_DIVINE_SUPER_COMBAT_done) { Varbits.__f_DIVINE_SUPER_COMBAT_done = true; Varbits.__f_DIVINE_SUPER_COMBAT = 13663; }
    return Varbits.__f_DIVINE_SUPER_COMBAT;
  }
  static set DIVINE_SUPER_COMBAT(v) { Varbits.__f_DIVINE_SUPER_COMBAT = v; Varbits.__f_DIVINE_SUPER_COMBAT_done = true; }
  static __f_DIVINE_BASTION_done = false;
  static get DIVINE_BASTION() {
    if (!Varbits.__f_DIVINE_BASTION_done) { Varbits.__f_DIVINE_BASTION_done = true; Varbits.__f_DIVINE_BASTION = 13664; }
    return Varbits.__f_DIVINE_BASTION;
  }
  static set DIVINE_BASTION(v) { Varbits.__f_DIVINE_BASTION = v; Varbits.__f_DIVINE_BASTION_done = true; }
  static __f_DIVINE_BATTLEMAGE_done = false;
  static get DIVINE_BATTLEMAGE() {
    if (!Varbits.__f_DIVINE_BATTLEMAGE_done) { Varbits.__f_DIVINE_BATTLEMAGE_done = true; Varbits.__f_DIVINE_BATTLEMAGE = 13665; }
    return Varbits.__f_DIVINE_BATTLEMAGE;
  }
  static set DIVINE_BATTLEMAGE(v) { Varbits.__f_DIVINE_BATTLEMAGE = v; Varbits.__f_DIVINE_BATTLEMAGE_done = true; }
  static __f_MOONLIGHT_POTION_done = false;
  static get MOONLIGHT_POTION() {
    if (!Varbits.__f_MOONLIGHT_POTION_done) { Varbits.__f_MOONLIGHT_POTION_done = true; Varbits.__f_MOONLIGHT_POTION = 10029; }
    return Varbits.__f_MOONLIGHT_POTION;
  }
  static set MOONLIGHT_POTION(v) { Varbits.__f_MOONLIGHT_POTION = v; Varbits.__f_MOONLIGHT_POTION_done = true; }
  static __f_RING_OF_ENDURANCE_EFFECT_done = false;
  static get RING_OF_ENDURANCE_EFFECT() {
    if (!Varbits.__f_RING_OF_ENDURANCE_EFFECT_done) { Varbits.__f_RING_OF_ENDURANCE_EFFECT_done = true; Varbits.__f_RING_OF_ENDURANCE_EFFECT = 10385; }
    return Varbits.__f_RING_OF_ENDURANCE_EFFECT;
  }
  static set RING_OF_ENDURANCE_EFFECT(v) { Varbits.__f_RING_OF_ENDURANCE_EFFECT = v; Varbits.__f_RING_OF_ENDURANCE_EFFECT_done = true; }
  static __f_CHAT_SCROLLBAR_ON_LEFT_done = false;
  static get CHAT_SCROLLBAR_ON_LEFT() {
    if (!Varbits.__f_CHAT_SCROLLBAR_ON_LEFT_done) { Varbits.__f_CHAT_SCROLLBAR_ON_LEFT_done = true; Varbits.__f_CHAT_SCROLLBAR_ON_LEFT = 6374; }
    return Varbits.__f_CHAT_SCROLLBAR_ON_LEFT;
  }
  static set CHAT_SCROLLBAR_ON_LEFT(v) { Varbits.__f_CHAT_SCROLLBAR_ON_LEFT = v; Varbits.__f_CHAT_SCROLLBAR_ON_LEFT_done = true; }
  static __f_ESSENCE_POUCH_SMALL_AMOUNT_done = false;
  static get ESSENCE_POUCH_SMALL_AMOUNT() {
    if (!Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT_done) { Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT_done = true; Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT = 603; }
    return Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT;
  }
  static set ESSENCE_POUCH_SMALL_AMOUNT(v) { Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT = v; Varbits.__f_ESSENCE_POUCH_SMALL_AMOUNT_done = true; }
  static __f_ESSENCE_POUCH_MEDIUM_AMOUNT_done = false;
  static get ESSENCE_POUCH_MEDIUM_AMOUNT() {
    if (!Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT_done) { Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT_done = true; Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT = 604; }
    return Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT;
  }
  static set ESSENCE_POUCH_MEDIUM_AMOUNT(v) { Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT = v; Varbits.__f_ESSENCE_POUCH_MEDIUM_AMOUNT_done = true; }
  static __f_ESSENCE_POUCH_LARGE_AMOUNT_done = false;
  static get ESSENCE_POUCH_LARGE_AMOUNT() {
    if (!Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT_done) { Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT_done = true; Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT = 605; }
    return Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT;
  }
  static set ESSENCE_POUCH_LARGE_AMOUNT(v) { Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT = v; Varbits.__f_ESSENCE_POUCH_LARGE_AMOUNT_done = true; }
  static __f_ESSENCE_POUCH_GIANT_AMOUNT_done = false;
  static get ESSENCE_POUCH_GIANT_AMOUNT() {
    if (!Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT_done) { Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT_done = true; Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT = 606; }
    return Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT;
  }
  static set ESSENCE_POUCH_GIANT_AMOUNT(v) { Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT = v; Varbits.__f_ESSENCE_POUCH_GIANT_AMOUNT_done = true; }
  static __f_ESSENCE_POUCH_COLOSSAL_AMOUNT_done = false;
  static get ESSENCE_POUCH_COLOSSAL_AMOUNT() {
    if (!Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT_done) { Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT_done = true; Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT = 13682; }
    return Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT;
  }
  static set ESSENCE_POUCH_COLOSSAL_AMOUNT(v) { Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT = v; Varbits.__f_ESSENCE_POUCH_COLOSSAL_AMOUNT_done = true; }
  static __f_ESSENCE_POUCH_COLOSSAL_DEGRADE_done = false;
  static get ESSENCE_POUCH_COLOSSAL_DEGRADE() {
    if (!Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE_done) { Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE_done = true; Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE = 13683; }
    return Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE;
  }
  static set ESSENCE_POUCH_COLOSSAL_DEGRADE(v) { Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE = v; Varbits.__f_ESSENCE_POUCH_COLOSSAL_DEGRADE_done = true; }
  static __f_RUNE_POUCH_RUNE1_done = false;
  static get RUNE_POUCH_RUNE1() {
    if (!Varbits.__f_RUNE_POUCH_RUNE1_done) { Varbits.__f_RUNE_POUCH_RUNE1_done = true; Varbits.__f_RUNE_POUCH_RUNE1 = 29; }
    return Varbits.__f_RUNE_POUCH_RUNE1;
  }
  static set RUNE_POUCH_RUNE1(v) { Varbits.__f_RUNE_POUCH_RUNE1 = v; Varbits.__f_RUNE_POUCH_RUNE1_done = true; }
  static __f_RUNE_POUCH_RUNE2_done = false;
  static get RUNE_POUCH_RUNE2() {
    if (!Varbits.__f_RUNE_POUCH_RUNE2_done) { Varbits.__f_RUNE_POUCH_RUNE2_done = true; Varbits.__f_RUNE_POUCH_RUNE2 = 1622; }
    return Varbits.__f_RUNE_POUCH_RUNE2;
  }
  static set RUNE_POUCH_RUNE2(v) { Varbits.__f_RUNE_POUCH_RUNE2 = v; Varbits.__f_RUNE_POUCH_RUNE2_done = true; }
  static __f_RUNE_POUCH_RUNE3_done = false;
  static get RUNE_POUCH_RUNE3() {
    if (!Varbits.__f_RUNE_POUCH_RUNE3_done) { Varbits.__f_RUNE_POUCH_RUNE3_done = true; Varbits.__f_RUNE_POUCH_RUNE3 = 1623; }
    return Varbits.__f_RUNE_POUCH_RUNE3;
  }
  static set RUNE_POUCH_RUNE3(v) { Varbits.__f_RUNE_POUCH_RUNE3 = v; Varbits.__f_RUNE_POUCH_RUNE3_done = true; }
  static __f_RUNE_POUCH_RUNE4_done = false;
  static get RUNE_POUCH_RUNE4() {
    if (!Varbits.__f_RUNE_POUCH_RUNE4_done) { Varbits.__f_RUNE_POUCH_RUNE4_done = true; Varbits.__f_RUNE_POUCH_RUNE4 = 14285; }
    return Varbits.__f_RUNE_POUCH_RUNE4;
  }
  static set RUNE_POUCH_RUNE4(v) { Varbits.__f_RUNE_POUCH_RUNE4 = v; Varbits.__f_RUNE_POUCH_RUNE4_done = true; }
  static __f_RUNE_POUCH_RUNE5_done = false;
  static get RUNE_POUCH_RUNE5() {
    if (!Varbits.__f_RUNE_POUCH_RUNE5_done) { Varbits.__f_RUNE_POUCH_RUNE5_done = true; Varbits.__f_RUNE_POUCH_RUNE5 = 15373; }
    return Varbits.__f_RUNE_POUCH_RUNE5;
  }
  static set RUNE_POUCH_RUNE5(v) { Varbits.__f_RUNE_POUCH_RUNE5 = v; Varbits.__f_RUNE_POUCH_RUNE5_done = true; }
  static __f_RUNE_POUCH_RUNE6_done = false;
  static get RUNE_POUCH_RUNE6() {
    if (!Varbits.__f_RUNE_POUCH_RUNE6_done) { Varbits.__f_RUNE_POUCH_RUNE6_done = true; Varbits.__f_RUNE_POUCH_RUNE6 = 15374; }
    return Varbits.__f_RUNE_POUCH_RUNE6;
  }
  static set RUNE_POUCH_RUNE6(v) { Varbits.__f_RUNE_POUCH_RUNE6 = v; Varbits.__f_RUNE_POUCH_RUNE6_done = true; }
  static __f_RUNE_POUCH_AMOUNT1_done = false;
  static get RUNE_POUCH_AMOUNT1() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT1_done) { Varbits.__f_RUNE_POUCH_AMOUNT1_done = true; Varbits.__f_RUNE_POUCH_AMOUNT1 = 1624; }
    return Varbits.__f_RUNE_POUCH_AMOUNT1;
  }
  static set RUNE_POUCH_AMOUNT1(v) { Varbits.__f_RUNE_POUCH_AMOUNT1 = v; Varbits.__f_RUNE_POUCH_AMOUNT1_done = true; }
  static __f_RUNE_POUCH_AMOUNT2_done = false;
  static get RUNE_POUCH_AMOUNT2() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT2_done) { Varbits.__f_RUNE_POUCH_AMOUNT2_done = true; Varbits.__f_RUNE_POUCH_AMOUNT2 = 1625; }
    return Varbits.__f_RUNE_POUCH_AMOUNT2;
  }
  static set RUNE_POUCH_AMOUNT2(v) { Varbits.__f_RUNE_POUCH_AMOUNT2 = v; Varbits.__f_RUNE_POUCH_AMOUNT2_done = true; }
  static __f_RUNE_POUCH_AMOUNT3_done = false;
  static get RUNE_POUCH_AMOUNT3() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT3_done) { Varbits.__f_RUNE_POUCH_AMOUNT3_done = true; Varbits.__f_RUNE_POUCH_AMOUNT3 = 1626; }
    return Varbits.__f_RUNE_POUCH_AMOUNT3;
  }
  static set RUNE_POUCH_AMOUNT3(v) { Varbits.__f_RUNE_POUCH_AMOUNT3 = v; Varbits.__f_RUNE_POUCH_AMOUNT3_done = true; }
  static __f_RUNE_POUCH_AMOUNT4_done = false;
  static get RUNE_POUCH_AMOUNT4() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT4_done) { Varbits.__f_RUNE_POUCH_AMOUNT4_done = true; Varbits.__f_RUNE_POUCH_AMOUNT4 = 14286; }
    return Varbits.__f_RUNE_POUCH_AMOUNT4;
  }
  static set RUNE_POUCH_AMOUNT4(v) { Varbits.__f_RUNE_POUCH_AMOUNT4 = v; Varbits.__f_RUNE_POUCH_AMOUNT4_done = true; }
  static __f_RUNE_POUCH_AMOUNT5_done = false;
  static get RUNE_POUCH_AMOUNT5() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT5_done) { Varbits.__f_RUNE_POUCH_AMOUNT5_done = true; Varbits.__f_RUNE_POUCH_AMOUNT5 = 15375; }
    return Varbits.__f_RUNE_POUCH_AMOUNT5;
  }
  static set RUNE_POUCH_AMOUNT5(v) { Varbits.__f_RUNE_POUCH_AMOUNT5 = v; Varbits.__f_RUNE_POUCH_AMOUNT5_done = true; }
  static __f_RUNE_POUCH_AMOUNT6_done = false;
  static get RUNE_POUCH_AMOUNT6() {
    if (!Varbits.__f_RUNE_POUCH_AMOUNT6_done) { Varbits.__f_RUNE_POUCH_AMOUNT6_done = true; Varbits.__f_RUNE_POUCH_AMOUNT6 = 15376; }
    return Varbits.__f_RUNE_POUCH_AMOUNT6;
  }
  static set RUNE_POUCH_AMOUNT6(v) { Varbits.__f_RUNE_POUCH_AMOUNT6 = v; Varbits.__f_RUNE_POUCH_AMOUNT6_done = true; }
  static __f_PRAYER_DEADEYE_UNLOCKED_done = false;
  static get PRAYER_DEADEYE_UNLOCKED() {
    if (!Varbits.__f_PRAYER_DEADEYE_UNLOCKED_done) { Varbits.__f_PRAYER_DEADEYE_UNLOCKED_done = true; Varbits.__f_PRAYER_DEADEYE_UNLOCKED = 16097; }
    return Varbits.__f_PRAYER_DEADEYE_UNLOCKED;
  }
  static set PRAYER_DEADEYE_UNLOCKED(v) { Varbits.__f_PRAYER_DEADEYE_UNLOCKED = v; Varbits.__f_PRAYER_DEADEYE_UNLOCKED_done = true; }
  static __f_PRAYER_MYSTIC_VIGOUR_UNLOCKED_done = false;
  static get PRAYER_MYSTIC_VIGOUR_UNLOCKED() {
    if (!Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED_done) { Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED_done = true; Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED = 16098; }
    return Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED;
  }
  static set PRAYER_MYSTIC_VIGOUR_UNLOCKED(v) { Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED = v; Varbits.__f_PRAYER_MYSTIC_VIGOUR_UNLOCKED_done = true; }
  static __f_QUICK_PRAYER_done = false;
  static get QUICK_PRAYER() {
    if (!Varbits.__f_QUICK_PRAYER_done) { Varbits.__f_QUICK_PRAYER_done = true; Varbits.__f_QUICK_PRAYER = 4103; }
    return Varbits.__f_QUICK_PRAYER;
  }
  static set QUICK_PRAYER(v) { Varbits.__f_QUICK_PRAYER = v; Varbits.__f_QUICK_PRAYER_done = true; }
  static __f_PRAYER_THICK_SKIN_done = false;
  static get PRAYER_THICK_SKIN() {
    if (!Varbits.__f_PRAYER_THICK_SKIN_done) { Varbits.__f_PRAYER_THICK_SKIN_done = true; Varbits.__f_PRAYER_THICK_SKIN = 4104; }
    return Varbits.__f_PRAYER_THICK_SKIN;
  }
  static set PRAYER_THICK_SKIN(v) { Varbits.__f_PRAYER_THICK_SKIN = v; Varbits.__f_PRAYER_THICK_SKIN_done = true; }
  static __f_PRAYER_BURST_OF_STRENGTH_done = false;
  static get PRAYER_BURST_OF_STRENGTH() {
    if (!Varbits.__f_PRAYER_BURST_OF_STRENGTH_done) { Varbits.__f_PRAYER_BURST_OF_STRENGTH_done = true; Varbits.__f_PRAYER_BURST_OF_STRENGTH = 4105; }
    return Varbits.__f_PRAYER_BURST_OF_STRENGTH;
  }
  static set PRAYER_BURST_OF_STRENGTH(v) { Varbits.__f_PRAYER_BURST_OF_STRENGTH = v; Varbits.__f_PRAYER_BURST_OF_STRENGTH_done = true; }
  static __f_PRAYER_CLARITY_OF_THOUGHT_done = false;
  static get PRAYER_CLARITY_OF_THOUGHT() {
    if (!Varbits.__f_PRAYER_CLARITY_OF_THOUGHT_done) { Varbits.__f_PRAYER_CLARITY_OF_THOUGHT_done = true; Varbits.__f_PRAYER_CLARITY_OF_THOUGHT = 4106; }
    return Varbits.__f_PRAYER_CLARITY_OF_THOUGHT;
  }
  static set PRAYER_CLARITY_OF_THOUGHT(v) { Varbits.__f_PRAYER_CLARITY_OF_THOUGHT = v; Varbits.__f_PRAYER_CLARITY_OF_THOUGHT_done = true; }
  static __f_PRAYER_SHARP_EYE_done = false;
  static get PRAYER_SHARP_EYE() {
    if (!Varbits.__f_PRAYER_SHARP_EYE_done) { Varbits.__f_PRAYER_SHARP_EYE_done = true; Varbits.__f_PRAYER_SHARP_EYE = 4122; }
    return Varbits.__f_PRAYER_SHARP_EYE;
  }
  static set PRAYER_SHARP_EYE(v) { Varbits.__f_PRAYER_SHARP_EYE = v; Varbits.__f_PRAYER_SHARP_EYE_done = true; }
  static __f_PRAYER_MYSTIC_WILL_done = false;
  static get PRAYER_MYSTIC_WILL() {
    if (!Varbits.__f_PRAYER_MYSTIC_WILL_done) { Varbits.__f_PRAYER_MYSTIC_WILL_done = true; Varbits.__f_PRAYER_MYSTIC_WILL = 4123; }
    return Varbits.__f_PRAYER_MYSTIC_WILL;
  }
  static set PRAYER_MYSTIC_WILL(v) { Varbits.__f_PRAYER_MYSTIC_WILL = v; Varbits.__f_PRAYER_MYSTIC_WILL_done = true; }
  static __f_PRAYER_ROCK_SKIN_done = false;
  static get PRAYER_ROCK_SKIN() {
    if (!Varbits.__f_PRAYER_ROCK_SKIN_done) { Varbits.__f_PRAYER_ROCK_SKIN_done = true; Varbits.__f_PRAYER_ROCK_SKIN = 4107; }
    return Varbits.__f_PRAYER_ROCK_SKIN;
  }
  static set PRAYER_ROCK_SKIN(v) { Varbits.__f_PRAYER_ROCK_SKIN = v; Varbits.__f_PRAYER_ROCK_SKIN_done = true; }
  static __f_PRAYER_SUPERHUMAN_STRENGTH_done = false;
  static get PRAYER_SUPERHUMAN_STRENGTH() {
    if (!Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH_done) { Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH_done = true; Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH = 4108; }
    return Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH;
  }
  static set PRAYER_SUPERHUMAN_STRENGTH(v) { Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH = v; Varbits.__f_PRAYER_SUPERHUMAN_STRENGTH_done = true; }
  static __f_PRAYER_IMPROVED_REFLEXES_done = false;
  static get PRAYER_IMPROVED_REFLEXES() {
    if (!Varbits.__f_PRAYER_IMPROVED_REFLEXES_done) { Varbits.__f_PRAYER_IMPROVED_REFLEXES_done = true; Varbits.__f_PRAYER_IMPROVED_REFLEXES = 4109; }
    return Varbits.__f_PRAYER_IMPROVED_REFLEXES;
  }
  static set PRAYER_IMPROVED_REFLEXES(v) { Varbits.__f_PRAYER_IMPROVED_REFLEXES = v; Varbits.__f_PRAYER_IMPROVED_REFLEXES_done = true; }
  static __f_PRAYER_RAPID_RESTORE_done = false;
  static get PRAYER_RAPID_RESTORE() {
    if (!Varbits.__f_PRAYER_RAPID_RESTORE_done) { Varbits.__f_PRAYER_RAPID_RESTORE_done = true; Varbits.__f_PRAYER_RAPID_RESTORE = 4110; }
    return Varbits.__f_PRAYER_RAPID_RESTORE;
  }
  static set PRAYER_RAPID_RESTORE(v) { Varbits.__f_PRAYER_RAPID_RESTORE = v; Varbits.__f_PRAYER_RAPID_RESTORE_done = true; }
  static __f_PRAYER_RAPID_HEAL_done = false;
  static get PRAYER_RAPID_HEAL() {
    if (!Varbits.__f_PRAYER_RAPID_HEAL_done) { Varbits.__f_PRAYER_RAPID_HEAL_done = true; Varbits.__f_PRAYER_RAPID_HEAL = 4111; }
    return Varbits.__f_PRAYER_RAPID_HEAL;
  }
  static set PRAYER_RAPID_HEAL(v) { Varbits.__f_PRAYER_RAPID_HEAL = v; Varbits.__f_PRAYER_RAPID_HEAL_done = true; }
  static __f_PRAYER_PROTECT_ITEM_done = false;
  static get PRAYER_PROTECT_ITEM() {
    if (!Varbits.__f_PRAYER_PROTECT_ITEM_done) { Varbits.__f_PRAYER_PROTECT_ITEM_done = true; Varbits.__f_PRAYER_PROTECT_ITEM = 4112; }
    return Varbits.__f_PRAYER_PROTECT_ITEM;
  }
  static set PRAYER_PROTECT_ITEM(v) { Varbits.__f_PRAYER_PROTECT_ITEM = v; Varbits.__f_PRAYER_PROTECT_ITEM_done = true; }
  static __f_PRAYER_HAWK_EYE_done = false;
  static get PRAYER_HAWK_EYE() {
    if (!Varbits.__f_PRAYER_HAWK_EYE_done) { Varbits.__f_PRAYER_HAWK_EYE_done = true; Varbits.__f_PRAYER_HAWK_EYE = 4124; }
    return Varbits.__f_PRAYER_HAWK_EYE;
  }
  static set PRAYER_HAWK_EYE(v) { Varbits.__f_PRAYER_HAWK_EYE = v; Varbits.__f_PRAYER_HAWK_EYE_done = true; }
  static __f_PRAYER_MYSTIC_LORE_done = false;
  static get PRAYER_MYSTIC_LORE() {
    if (!Varbits.__f_PRAYER_MYSTIC_LORE_done) { Varbits.__f_PRAYER_MYSTIC_LORE_done = true; Varbits.__f_PRAYER_MYSTIC_LORE = 4125; }
    return Varbits.__f_PRAYER_MYSTIC_LORE;
  }
  static set PRAYER_MYSTIC_LORE(v) { Varbits.__f_PRAYER_MYSTIC_LORE = v; Varbits.__f_PRAYER_MYSTIC_LORE_done = true; }
  static __f_PRAYER_STEEL_SKIN_done = false;
  static get PRAYER_STEEL_SKIN() {
    if (!Varbits.__f_PRAYER_STEEL_SKIN_done) { Varbits.__f_PRAYER_STEEL_SKIN_done = true; Varbits.__f_PRAYER_STEEL_SKIN = 4113; }
    return Varbits.__f_PRAYER_STEEL_SKIN;
  }
  static set PRAYER_STEEL_SKIN(v) { Varbits.__f_PRAYER_STEEL_SKIN = v; Varbits.__f_PRAYER_STEEL_SKIN_done = true; }
  static __f_PRAYER_ULTIMATE_STRENGTH_done = false;
  static get PRAYER_ULTIMATE_STRENGTH() {
    if (!Varbits.__f_PRAYER_ULTIMATE_STRENGTH_done) { Varbits.__f_PRAYER_ULTIMATE_STRENGTH_done = true; Varbits.__f_PRAYER_ULTIMATE_STRENGTH = 4114; }
    return Varbits.__f_PRAYER_ULTIMATE_STRENGTH;
  }
  static set PRAYER_ULTIMATE_STRENGTH(v) { Varbits.__f_PRAYER_ULTIMATE_STRENGTH = v; Varbits.__f_PRAYER_ULTIMATE_STRENGTH_done = true; }
  static __f_PRAYER_INCREDIBLE_REFLEXES_done = false;
  static get PRAYER_INCREDIBLE_REFLEXES() {
    if (!Varbits.__f_PRAYER_INCREDIBLE_REFLEXES_done) { Varbits.__f_PRAYER_INCREDIBLE_REFLEXES_done = true; Varbits.__f_PRAYER_INCREDIBLE_REFLEXES = 4115; }
    return Varbits.__f_PRAYER_INCREDIBLE_REFLEXES;
  }
  static set PRAYER_INCREDIBLE_REFLEXES(v) { Varbits.__f_PRAYER_INCREDIBLE_REFLEXES = v; Varbits.__f_PRAYER_INCREDIBLE_REFLEXES_done = true; }
  static __f_PRAYER_PROTECT_FROM_MAGIC_done = false;
  static get PRAYER_PROTECT_FROM_MAGIC() {
    if (!Varbits.__f_PRAYER_PROTECT_FROM_MAGIC_done) { Varbits.__f_PRAYER_PROTECT_FROM_MAGIC_done = true; Varbits.__f_PRAYER_PROTECT_FROM_MAGIC = 4116; }
    return Varbits.__f_PRAYER_PROTECT_FROM_MAGIC;
  }
  static set PRAYER_PROTECT_FROM_MAGIC(v) { Varbits.__f_PRAYER_PROTECT_FROM_MAGIC = v; Varbits.__f_PRAYER_PROTECT_FROM_MAGIC_done = true; }
  static __f_PRAYER_PROTECT_FROM_MISSILES_done = false;
  static get PRAYER_PROTECT_FROM_MISSILES() {
    if (!Varbits.__f_PRAYER_PROTECT_FROM_MISSILES_done) { Varbits.__f_PRAYER_PROTECT_FROM_MISSILES_done = true; Varbits.__f_PRAYER_PROTECT_FROM_MISSILES = 4117; }
    return Varbits.__f_PRAYER_PROTECT_FROM_MISSILES;
  }
  static set PRAYER_PROTECT_FROM_MISSILES(v) { Varbits.__f_PRAYER_PROTECT_FROM_MISSILES = v; Varbits.__f_PRAYER_PROTECT_FROM_MISSILES_done = true; }
  static __f_PRAYER_PROTECT_FROM_MELEE_done = false;
  static get PRAYER_PROTECT_FROM_MELEE() {
    if (!Varbits.__f_PRAYER_PROTECT_FROM_MELEE_done) { Varbits.__f_PRAYER_PROTECT_FROM_MELEE_done = true; Varbits.__f_PRAYER_PROTECT_FROM_MELEE = 4118; }
    return Varbits.__f_PRAYER_PROTECT_FROM_MELEE;
  }
  static set PRAYER_PROTECT_FROM_MELEE(v) { Varbits.__f_PRAYER_PROTECT_FROM_MELEE = v; Varbits.__f_PRAYER_PROTECT_FROM_MELEE_done = true; }
  static __f_PRAYER_EAGLE_EYE_done = false;
  static get PRAYER_EAGLE_EYE() {
    if (!Varbits.__f_PRAYER_EAGLE_EYE_done) { Varbits.__f_PRAYER_EAGLE_EYE_done = true; Varbits.__f_PRAYER_EAGLE_EYE = 4126; }
    return Varbits.__f_PRAYER_EAGLE_EYE;
  }
  static set PRAYER_EAGLE_EYE(v) { Varbits.__f_PRAYER_EAGLE_EYE = v; Varbits.__f_PRAYER_EAGLE_EYE_done = true; }
  static __f_PRAYER_MYSTIC_MIGHT_done = false;
  static get PRAYER_MYSTIC_MIGHT() {
    if (!Varbits.__f_PRAYER_MYSTIC_MIGHT_done) { Varbits.__f_PRAYER_MYSTIC_MIGHT_done = true; Varbits.__f_PRAYER_MYSTIC_MIGHT = 4127; }
    return Varbits.__f_PRAYER_MYSTIC_MIGHT;
  }
  static set PRAYER_MYSTIC_MIGHT(v) { Varbits.__f_PRAYER_MYSTIC_MIGHT = v; Varbits.__f_PRAYER_MYSTIC_MIGHT_done = true; }
  static __f_PRAYER_RETRIBUTION_done = false;
  static get PRAYER_RETRIBUTION() {
    if (!Varbits.__f_PRAYER_RETRIBUTION_done) { Varbits.__f_PRAYER_RETRIBUTION_done = true; Varbits.__f_PRAYER_RETRIBUTION = 4119; }
    return Varbits.__f_PRAYER_RETRIBUTION;
  }
  static set PRAYER_RETRIBUTION(v) { Varbits.__f_PRAYER_RETRIBUTION = v; Varbits.__f_PRAYER_RETRIBUTION_done = true; }
  static __f_PRAYER_REDEMPTION_done = false;
  static get PRAYER_REDEMPTION() {
    if (!Varbits.__f_PRAYER_REDEMPTION_done) { Varbits.__f_PRAYER_REDEMPTION_done = true; Varbits.__f_PRAYER_REDEMPTION = 4120; }
    return Varbits.__f_PRAYER_REDEMPTION;
  }
  static set PRAYER_REDEMPTION(v) { Varbits.__f_PRAYER_REDEMPTION = v; Varbits.__f_PRAYER_REDEMPTION_done = true; }
  static __f_PRAYER_SMITE_done = false;
  static get PRAYER_SMITE() {
    if (!Varbits.__f_PRAYER_SMITE_done) { Varbits.__f_PRAYER_SMITE_done = true; Varbits.__f_PRAYER_SMITE = 4121; }
    return Varbits.__f_PRAYER_SMITE;
  }
  static set PRAYER_SMITE(v) { Varbits.__f_PRAYER_SMITE = v; Varbits.__f_PRAYER_SMITE_done = true; }
  static __f_PRAYER_CHIVALRY_done = false;
  static get PRAYER_CHIVALRY() {
    if (!Varbits.__f_PRAYER_CHIVALRY_done) { Varbits.__f_PRAYER_CHIVALRY_done = true; Varbits.__f_PRAYER_CHIVALRY = 4128; }
    return Varbits.__f_PRAYER_CHIVALRY;
  }
  static set PRAYER_CHIVALRY(v) { Varbits.__f_PRAYER_CHIVALRY = v; Varbits.__f_PRAYER_CHIVALRY_done = true; }
  static __f_PRAYER_PIETY_done = false;
  static get PRAYER_PIETY() {
    if (!Varbits.__f_PRAYER_PIETY_done) { Varbits.__f_PRAYER_PIETY_done = true; Varbits.__f_PRAYER_PIETY = 4129; }
    return Varbits.__f_PRAYER_PIETY;
  }
  static set PRAYER_PIETY(v) { Varbits.__f_PRAYER_PIETY = v; Varbits.__f_PRAYER_PIETY_done = true; }
  static __f_PRAYER_PRESERVE_done = false;
  static get PRAYER_PRESERVE() {
    if (!Varbits.__f_PRAYER_PRESERVE_done) { Varbits.__f_PRAYER_PRESERVE_done = true; Varbits.__f_PRAYER_PRESERVE = 5466; }
    return Varbits.__f_PRAYER_PRESERVE;
  }
  static set PRAYER_PRESERVE(v) { Varbits.__f_PRAYER_PRESERVE = v; Varbits.__f_PRAYER_PRESERVE_done = true; }
  static __f_PRAYER_RIGOUR_done = false;
  static get PRAYER_RIGOUR() {
    if (!Varbits.__f_PRAYER_RIGOUR_done) { Varbits.__f_PRAYER_RIGOUR_done = true; Varbits.__f_PRAYER_RIGOUR = 5464; }
    return Varbits.__f_PRAYER_RIGOUR;
  }
  static set PRAYER_RIGOUR(v) { Varbits.__f_PRAYER_RIGOUR = v; Varbits.__f_PRAYER_RIGOUR_done = true; }
  static __f_PRAYER_AUGURY_done = false;
  static get PRAYER_AUGURY() {
    if (!Varbits.__f_PRAYER_AUGURY_done) { Varbits.__f_PRAYER_AUGURY_done = true; Varbits.__f_PRAYER_AUGURY = 5465; }
    return Varbits.__f_PRAYER_AUGURY;
  }
  static set PRAYER_AUGURY(v) { Varbits.__f_PRAYER_AUGURY = v; Varbits.__f_PRAYER_AUGURY_done = true; }
  static __f_PRAYER_DEADEYE_done = false;
  static get PRAYER_DEADEYE() {
    if (!Varbits.__f_PRAYER_DEADEYE_done) { Varbits.__f_PRAYER_DEADEYE_done = true; Varbits.__f_PRAYER_DEADEYE = 16090; }
    return Varbits.__f_PRAYER_DEADEYE;
  }
  static set PRAYER_DEADEYE(v) { Varbits.__f_PRAYER_DEADEYE = v; Varbits.__f_PRAYER_DEADEYE_done = true; }
  static __f_PRAYER_MYSTIC_VIGOUR_done = false;
  static get PRAYER_MYSTIC_VIGOUR() {
    if (!Varbits.__f_PRAYER_MYSTIC_VIGOUR_done) { Varbits.__f_PRAYER_MYSTIC_VIGOUR_done = true; Varbits.__f_PRAYER_MYSTIC_VIGOUR = 16091; }
    return Varbits.__f_PRAYER_MYSTIC_VIGOUR;
  }
  static set PRAYER_MYSTIC_VIGOUR(v) { Varbits.__f_PRAYER_MYSTIC_VIGOUR = v; Varbits.__f_PRAYER_MYSTIC_VIGOUR_done = true; }
  static __f_PRAYER_RP_REJUVENATION_done = false;
  static get PRAYER_RP_REJUVENATION() {
    if (!Varbits.__f_PRAYER_RP_REJUVENATION_done) { Varbits.__f_PRAYER_RP_REJUVENATION_done = true; Varbits.__f_PRAYER_RP_REJUVENATION = 14840; }
    return Varbits.__f_PRAYER_RP_REJUVENATION;
  }
  static set PRAYER_RP_REJUVENATION(v) { Varbits.__f_PRAYER_RP_REJUVENATION = v; Varbits.__f_PRAYER_RP_REJUVENATION_done = true; }
  static __f_PRAYER_RP_ANCIENT_STRENGTH_done = false;
  static get PRAYER_RP_ANCIENT_STRENGTH() {
    if (!Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH_done) { Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH_done = true; Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH = 14829; }
    return Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH;
  }
  static set PRAYER_RP_ANCIENT_STRENGTH(v) { Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH = v; Varbits.__f_PRAYER_RP_ANCIENT_STRENGTH_done = true; }
  static __f_PRAYER_RP_ANCIENT_SIGHT_done = false;
  static get PRAYER_RP_ANCIENT_SIGHT() {
    if (!Varbits.__f_PRAYER_RP_ANCIENT_SIGHT_done) { Varbits.__f_PRAYER_RP_ANCIENT_SIGHT_done = true; Varbits.__f_PRAYER_RP_ANCIENT_SIGHT = 14830; }
    return Varbits.__f_PRAYER_RP_ANCIENT_SIGHT;
  }
  static set PRAYER_RP_ANCIENT_SIGHT(v) { Varbits.__f_PRAYER_RP_ANCIENT_SIGHT = v; Varbits.__f_PRAYER_RP_ANCIENT_SIGHT_done = true; }
  static __f_PRAYER_RP_ANCIENT_WILL_done = false;
  static get PRAYER_RP_ANCIENT_WILL() {
    if (!Varbits.__f_PRAYER_RP_ANCIENT_WILL_done) { Varbits.__f_PRAYER_RP_ANCIENT_WILL_done = true; Varbits.__f_PRAYER_RP_ANCIENT_WILL = 14831; }
    return Varbits.__f_PRAYER_RP_ANCIENT_WILL;
  }
  static set PRAYER_RP_ANCIENT_WILL(v) { Varbits.__f_PRAYER_RP_ANCIENT_WILL = v; Varbits.__f_PRAYER_RP_ANCIENT_WILL_done = true; }
  static __f_PRAYER_RP_PROTECT_ITEM_done = false;
  static get PRAYER_RP_PROTECT_ITEM() {
    if (!Varbits.__f_PRAYER_RP_PROTECT_ITEM_done) { Varbits.__f_PRAYER_RP_PROTECT_ITEM_done = true; Varbits.__f_PRAYER_RP_PROTECT_ITEM = 14966; }
    return Varbits.__f_PRAYER_RP_PROTECT_ITEM;
  }
  static set PRAYER_RP_PROTECT_ITEM(v) { Varbits.__f_PRAYER_RP_PROTECT_ITEM = v; Varbits.__f_PRAYER_RP_PROTECT_ITEM_done = true; }
  static __f_PRAYER_RP_RUINOUS_GRACE_done = false;
  static get PRAYER_RP_RUINOUS_GRACE() {
    if (!Varbits.__f_PRAYER_RP_RUINOUS_GRACE_done) { Varbits.__f_PRAYER_RP_RUINOUS_GRACE_done = true; Varbits.__f_PRAYER_RP_RUINOUS_GRACE = 14841; }
    return Varbits.__f_PRAYER_RP_RUINOUS_GRACE;
  }
  static set PRAYER_RP_RUINOUS_GRACE(v) { Varbits.__f_PRAYER_RP_RUINOUS_GRACE = v; Varbits.__f_PRAYER_RP_RUINOUS_GRACE_done = true; }
  static __f_PRAYER_RP_DAMPEN_MAGIC_done = false;
  static get PRAYER_RP_DAMPEN_MAGIC() {
    if (!Varbits.__f_PRAYER_RP_DAMPEN_MAGIC_done) { Varbits.__f_PRAYER_RP_DAMPEN_MAGIC_done = true; Varbits.__f_PRAYER_RP_DAMPEN_MAGIC = 14964; }
    return Varbits.__f_PRAYER_RP_DAMPEN_MAGIC;
  }
  static set PRAYER_RP_DAMPEN_MAGIC(v) { Varbits.__f_PRAYER_RP_DAMPEN_MAGIC = v; Varbits.__f_PRAYER_RP_DAMPEN_MAGIC_done = true; }
  static __f_PRAYER_RP_DAMPEN_RANGED_done = false;
  static get PRAYER_RP_DAMPEN_RANGED() {
    if (!Varbits.__f_PRAYER_RP_DAMPEN_RANGED_done) { Varbits.__f_PRAYER_RP_DAMPEN_RANGED_done = true; Varbits.__f_PRAYER_RP_DAMPEN_RANGED = 14963; }
    return Varbits.__f_PRAYER_RP_DAMPEN_RANGED;
  }
  static set PRAYER_RP_DAMPEN_RANGED(v) { Varbits.__f_PRAYER_RP_DAMPEN_RANGED = v; Varbits.__f_PRAYER_RP_DAMPEN_RANGED_done = true; }
  static __f_PRAYER_RP_DAMPEN_MELEE_done = false;
  static get PRAYER_RP_DAMPEN_MELEE() {
    if (!Varbits.__f_PRAYER_RP_DAMPEN_MELEE_done) { Varbits.__f_PRAYER_RP_DAMPEN_MELEE_done = true; Varbits.__f_PRAYER_RP_DAMPEN_MELEE = 14962; }
    return Varbits.__f_PRAYER_RP_DAMPEN_MELEE;
  }
  static set PRAYER_RP_DAMPEN_MELEE(v) { Varbits.__f_PRAYER_RP_DAMPEN_MELEE = v; Varbits.__f_PRAYER_RP_DAMPEN_MELEE_done = true; }
  static __f_PRAYER_RP_TRINITAS_done = false;
  static get PRAYER_RP_TRINITAS() {
    if (!Varbits.__f_PRAYER_RP_TRINITAS_done) { Varbits.__f_PRAYER_RP_TRINITAS_done = true; Varbits.__f_PRAYER_RP_TRINITAS = 14832; }
    return Varbits.__f_PRAYER_RP_TRINITAS;
  }
  static set PRAYER_RP_TRINITAS(v) { Varbits.__f_PRAYER_RP_TRINITAS = v; Varbits.__f_PRAYER_RP_TRINITAS_done = true; }
  static __f_PRAYER_RP_BERSERKER_done = false;
  static get PRAYER_RP_BERSERKER() {
    if (!Varbits.__f_PRAYER_RP_BERSERKER_done) { Varbits.__f_PRAYER_RP_BERSERKER_done = true; Varbits.__f_PRAYER_RP_BERSERKER = 14844; }
    return Varbits.__f_PRAYER_RP_BERSERKER;
  }
  static set PRAYER_RP_BERSERKER(v) { Varbits.__f_PRAYER_RP_BERSERKER = v; Varbits.__f_PRAYER_RP_BERSERKER_done = true; }
  static __f_PRAYER_RP_PURGE_done = false;
  static get PRAYER_RP_PURGE() {
    if (!Varbits.__f_PRAYER_RP_PURGE_done) { Varbits.__f_PRAYER_RP_PURGE_done = true; Varbits.__f_PRAYER_RP_PURGE = 14839; }
    return Varbits.__f_PRAYER_RP_PURGE;
  }
  static set PRAYER_RP_PURGE(v) { Varbits.__f_PRAYER_RP_PURGE = v; Varbits.__f_PRAYER_RP_PURGE_done = true; }
  static __f_PRAYER_RP_METABOLISE_done = false;
  static get PRAYER_RP_METABOLISE() {
    if (!Varbits.__f_PRAYER_RP_METABOLISE_done) { Varbits.__f_PRAYER_RP_METABOLISE_done = true; Varbits.__f_PRAYER_RP_METABOLISE = 14843; }
    return Varbits.__f_PRAYER_RP_METABOLISE;
  }
  static set PRAYER_RP_METABOLISE(v) { Varbits.__f_PRAYER_RP_METABOLISE = v; Varbits.__f_PRAYER_RP_METABOLISE_done = true; }
  static __f_PRAYER_RP_REBUKE_done = false;
  static get PRAYER_RP_REBUKE() {
    if (!Varbits.__f_PRAYER_RP_REBUKE_done) { Varbits.__f_PRAYER_RP_REBUKE_done = true; Varbits.__f_PRAYER_RP_REBUKE = 14850; }
    return Varbits.__f_PRAYER_RP_REBUKE;
  }
  static set PRAYER_RP_REBUKE(v) { Varbits.__f_PRAYER_RP_REBUKE = v; Varbits.__f_PRAYER_RP_REBUKE_done = true; }
  static __f_PRAYER_RP_VINDICATION_done = false;
  static get PRAYER_RP_VINDICATION() {
    if (!Varbits.__f_PRAYER_RP_VINDICATION_done) { Varbits.__f_PRAYER_RP_VINDICATION_done = true; Varbits.__f_PRAYER_RP_VINDICATION = 14851; }
    return Varbits.__f_PRAYER_RP_VINDICATION;
  }
  static set PRAYER_RP_VINDICATION(v) { Varbits.__f_PRAYER_RP_VINDICATION = v; Varbits.__f_PRAYER_RP_VINDICATION_done = true; }
  static __f_PRAYER_RP_DECIMATE_done = false;
  static get PRAYER_RP_DECIMATE() {
    if (!Varbits.__f_PRAYER_RP_DECIMATE_done) { Varbits.__f_PRAYER_RP_DECIMATE_done = true; Varbits.__f_PRAYER_RP_DECIMATE = 14833; }
    return Varbits.__f_PRAYER_RP_DECIMATE;
  }
  static set PRAYER_RP_DECIMATE(v) { Varbits.__f_PRAYER_RP_DECIMATE = v; Varbits.__f_PRAYER_RP_DECIMATE_done = true; }
  static __f_PRAYER_RP_ANNIHILATE_done = false;
  static get PRAYER_RP_ANNIHILATE() {
    if (!Varbits.__f_PRAYER_RP_ANNIHILATE_done) { Varbits.__f_PRAYER_RP_ANNIHILATE_done = true; Varbits.__f_PRAYER_RP_ANNIHILATE = 14834; }
    return Varbits.__f_PRAYER_RP_ANNIHILATE;
  }
  static set PRAYER_RP_ANNIHILATE(v) { Varbits.__f_PRAYER_RP_ANNIHILATE = v; Varbits.__f_PRAYER_RP_ANNIHILATE_done = true; }
  static __f_PRAYER_RP_VAPORISE_done = false;
  static get PRAYER_RP_VAPORISE() {
    if (!Varbits.__f_PRAYER_RP_VAPORISE_done) { Varbits.__f_PRAYER_RP_VAPORISE_done = true; Varbits.__f_PRAYER_RP_VAPORISE = 14835; }
    return Varbits.__f_PRAYER_RP_VAPORISE;
  }
  static set PRAYER_RP_VAPORISE(v) { Varbits.__f_PRAYER_RP_VAPORISE = v; Varbits.__f_PRAYER_RP_VAPORISE_done = true; }
  static __f_PRAYER_RP_FUMUS_VOW_done = false;
  static get PRAYER_RP_FUMUS_VOW() {
    if (!Varbits.__f_PRAYER_RP_FUMUS_VOW_done) { Varbits.__f_PRAYER_RP_FUMUS_VOW_done = true; Varbits.__f_PRAYER_RP_FUMUS_VOW = 14845; }
    return Varbits.__f_PRAYER_RP_FUMUS_VOW;
  }
  static set PRAYER_RP_FUMUS_VOW(v) { Varbits.__f_PRAYER_RP_FUMUS_VOW = v; Varbits.__f_PRAYER_RP_FUMUS_VOW_done = true; }
  static __f_PRAYER_RP_UMBRA_VOW_done = false;
  static get PRAYER_RP_UMBRA_VOW() {
    if (!Varbits.__f_PRAYER_RP_UMBRA_VOW_done) { Varbits.__f_PRAYER_RP_UMBRA_VOW_done = true; Varbits.__f_PRAYER_RP_UMBRA_VOW = 14847; }
    return Varbits.__f_PRAYER_RP_UMBRA_VOW;
  }
  static set PRAYER_RP_UMBRA_VOW(v) { Varbits.__f_PRAYER_RP_UMBRA_VOW = v; Varbits.__f_PRAYER_RP_UMBRA_VOW_done = true; }
  static __f_PRAYER_RP_CRUORS_VOW_done = false;
  static get PRAYER_RP_CRUORS_VOW() {
    if (!Varbits.__f_PRAYER_RP_CRUORS_VOW_done) { Varbits.__f_PRAYER_RP_CRUORS_VOW_done = true; Varbits.__f_PRAYER_RP_CRUORS_VOW = 14846; }
    return Varbits.__f_PRAYER_RP_CRUORS_VOW;
  }
  static set PRAYER_RP_CRUORS_VOW(v) { Varbits.__f_PRAYER_RP_CRUORS_VOW = v; Varbits.__f_PRAYER_RP_CRUORS_VOW_done = true; }
  static __f_PRAYER_RP_GLACIES_VOW_done = false;
  static get PRAYER_RP_GLACIES_VOW() {
    if (!Varbits.__f_PRAYER_RP_GLACIES_VOW_done) { Varbits.__f_PRAYER_RP_GLACIES_VOW_done = true; Varbits.__f_PRAYER_RP_GLACIES_VOW = 14848; }
    return Varbits.__f_PRAYER_RP_GLACIES_VOW;
  }
  static set PRAYER_RP_GLACIES_VOW(v) { Varbits.__f_PRAYER_RP_GLACIES_VOW = v; Varbits.__f_PRAYER_RP_GLACIES_VOW_done = true; }
  static __f_PRAYER_RP_WRATH_done = false;
  static get PRAYER_RP_WRATH() {
    if (!Varbits.__f_PRAYER_RP_WRATH_done) { Varbits.__f_PRAYER_RP_WRATH_done = true; Varbits.__f_PRAYER_RP_WRATH = 14842; }
    return Varbits.__f_PRAYER_RP_WRATH;
  }
  static set PRAYER_RP_WRATH(v) { Varbits.__f_PRAYER_RP_WRATH = v; Varbits.__f_PRAYER_RP_WRATH_done = true; }
  static __f_PRAYER_RP_INTENSIFY_done = false;
  static get PRAYER_RP_INTENSIFY() {
    if (!Varbits.__f_PRAYER_RP_INTENSIFY_done) { Varbits.__f_PRAYER_RP_INTENSIFY_done = true; Varbits.__f_PRAYER_RP_INTENSIFY = 14965; }
    return Varbits.__f_PRAYER_RP_INTENSIFY;
  }
  static set PRAYER_RP_INTENSIFY(v) { Varbits.__f_PRAYER_RP_INTENSIFY = v; Varbits.__f_PRAYER_RP_INTENSIFY_done = true; }
  static __f_DIARY_ARDOUGNE_EASY_done = false;
  static get DIARY_ARDOUGNE_EASY() {
    if (!Varbits.__f_DIARY_ARDOUGNE_EASY_done) { Varbits.__f_DIARY_ARDOUGNE_EASY_done = true; Varbits.__f_DIARY_ARDOUGNE_EASY = 4458; }
    return Varbits.__f_DIARY_ARDOUGNE_EASY;
  }
  static set DIARY_ARDOUGNE_EASY(v) { Varbits.__f_DIARY_ARDOUGNE_EASY = v; Varbits.__f_DIARY_ARDOUGNE_EASY_done = true; }
  static __f_DIARY_ARDOUGNE_MEDIUM_done = false;
  static get DIARY_ARDOUGNE_MEDIUM() {
    if (!Varbits.__f_DIARY_ARDOUGNE_MEDIUM_done) { Varbits.__f_DIARY_ARDOUGNE_MEDIUM_done = true; Varbits.__f_DIARY_ARDOUGNE_MEDIUM = 4459; }
    return Varbits.__f_DIARY_ARDOUGNE_MEDIUM;
  }
  static set DIARY_ARDOUGNE_MEDIUM(v) { Varbits.__f_DIARY_ARDOUGNE_MEDIUM = v; Varbits.__f_DIARY_ARDOUGNE_MEDIUM_done = true; }
  static __f_DIARY_ARDOUGNE_HARD_done = false;
  static get DIARY_ARDOUGNE_HARD() {
    if (!Varbits.__f_DIARY_ARDOUGNE_HARD_done) { Varbits.__f_DIARY_ARDOUGNE_HARD_done = true; Varbits.__f_DIARY_ARDOUGNE_HARD = 4460; }
    return Varbits.__f_DIARY_ARDOUGNE_HARD;
  }
  static set DIARY_ARDOUGNE_HARD(v) { Varbits.__f_DIARY_ARDOUGNE_HARD = v; Varbits.__f_DIARY_ARDOUGNE_HARD_done = true; }
  static __f_DIARY_ARDOUGNE_ELITE_done = false;
  static get DIARY_ARDOUGNE_ELITE() {
    if (!Varbits.__f_DIARY_ARDOUGNE_ELITE_done) { Varbits.__f_DIARY_ARDOUGNE_ELITE_done = true; Varbits.__f_DIARY_ARDOUGNE_ELITE = 4461; }
    return Varbits.__f_DIARY_ARDOUGNE_ELITE;
  }
  static set DIARY_ARDOUGNE_ELITE(v) { Varbits.__f_DIARY_ARDOUGNE_ELITE = v; Varbits.__f_DIARY_ARDOUGNE_ELITE_done = true; }
  static __f_DIARY_DESERT_EASY_done = false;
  static get DIARY_DESERT_EASY() {
    if (!Varbits.__f_DIARY_DESERT_EASY_done) { Varbits.__f_DIARY_DESERT_EASY_done = true; Varbits.__f_DIARY_DESERT_EASY = 4483; }
    return Varbits.__f_DIARY_DESERT_EASY;
  }
  static set DIARY_DESERT_EASY(v) { Varbits.__f_DIARY_DESERT_EASY = v; Varbits.__f_DIARY_DESERT_EASY_done = true; }
  static __f_DIARY_DESERT_MEDIUM_done = false;
  static get DIARY_DESERT_MEDIUM() {
    if (!Varbits.__f_DIARY_DESERT_MEDIUM_done) { Varbits.__f_DIARY_DESERT_MEDIUM_done = true; Varbits.__f_DIARY_DESERT_MEDIUM = 4484; }
    return Varbits.__f_DIARY_DESERT_MEDIUM;
  }
  static set DIARY_DESERT_MEDIUM(v) { Varbits.__f_DIARY_DESERT_MEDIUM = v; Varbits.__f_DIARY_DESERT_MEDIUM_done = true; }
  static __f_DIARY_DESERT_HARD_done = false;
  static get DIARY_DESERT_HARD() {
    if (!Varbits.__f_DIARY_DESERT_HARD_done) { Varbits.__f_DIARY_DESERT_HARD_done = true; Varbits.__f_DIARY_DESERT_HARD = 4485; }
    return Varbits.__f_DIARY_DESERT_HARD;
  }
  static set DIARY_DESERT_HARD(v) { Varbits.__f_DIARY_DESERT_HARD = v; Varbits.__f_DIARY_DESERT_HARD_done = true; }
  static __f_DIARY_DESERT_ELITE_done = false;
  static get DIARY_DESERT_ELITE() {
    if (!Varbits.__f_DIARY_DESERT_ELITE_done) { Varbits.__f_DIARY_DESERT_ELITE_done = true; Varbits.__f_DIARY_DESERT_ELITE = 4486; }
    return Varbits.__f_DIARY_DESERT_ELITE;
  }
  static set DIARY_DESERT_ELITE(v) { Varbits.__f_DIARY_DESERT_ELITE = v; Varbits.__f_DIARY_DESERT_ELITE_done = true; }
  static __f_DIARY_FALADOR_EASY_done = false;
  static get DIARY_FALADOR_EASY() {
    if (!Varbits.__f_DIARY_FALADOR_EASY_done) { Varbits.__f_DIARY_FALADOR_EASY_done = true; Varbits.__f_DIARY_FALADOR_EASY = 4462; }
    return Varbits.__f_DIARY_FALADOR_EASY;
  }
  static set DIARY_FALADOR_EASY(v) { Varbits.__f_DIARY_FALADOR_EASY = v; Varbits.__f_DIARY_FALADOR_EASY_done = true; }
  static __f_DIARY_FALADOR_MEDIUM_done = false;
  static get DIARY_FALADOR_MEDIUM() {
    if (!Varbits.__f_DIARY_FALADOR_MEDIUM_done) { Varbits.__f_DIARY_FALADOR_MEDIUM_done = true; Varbits.__f_DIARY_FALADOR_MEDIUM = 4463; }
    return Varbits.__f_DIARY_FALADOR_MEDIUM;
  }
  static set DIARY_FALADOR_MEDIUM(v) { Varbits.__f_DIARY_FALADOR_MEDIUM = v; Varbits.__f_DIARY_FALADOR_MEDIUM_done = true; }
  static __f_DIARY_FALADOR_HARD_done = false;
  static get DIARY_FALADOR_HARD() {
    if (!Varbits.__f_DIARY_FALADOR_HARD_done) { Varbits.__f_DIARY_FALADOR_HARD_done = true; Varbits.__f_DIARY_FALADOR_HARD = 4464; }
    return Varbits.__f_DIARY_FALADOR_HARD;
  }
  static set DIARY_FALADOR_HARD(v) { Varbits.__f_DIARY_FALADOR_HARD = v; Varbits.__f_DIARY_FALADOR_HARD_done = true; }
  static __f_DIARY_FALADOR_ELITE_done = false;
  static get DIARY_FALADOR_ELITE() {
    if (!Varbits.__f_DIARY_FALADOR_ELITE_done) { Varbits.__f_DIARY_FALADOR_ELITE_done = true; Varbits.__f_DIARY_FALADOR_ELITE = 4465; }
    return Varbits.__f_DIARY_FALADOR_ELITE;
  }
  static set DIARY_FALADOR_ELITE(v) { Varbits.__f_DIARY_FALADOR_ELITE = v; Varbits.__f_DIARY_FALADOR_ELITE_done = true; }
  static __f_DIARY_FREMENNIK_EASY_done = false;
  static get DIARY_FREMENNIK_EASY() {
    if (!Varbits.__f_DIARY_FREMENNIK_EASY_done) { Varbits.__f_DIARY_FREMENNIK_EASY_done = true; Varbits.__f_DIARY_FREMENNIK_EASY = 4491; }
    return Varbits.__f_DIARY_FREMENNIK_EASY;
  }
  static set DIARY_FREMENNIK_EASY(v) { Varbits.__f_DIARY_FREMENNIK_EASY = v; Varbits.__f_DIARY_FREMENNIK_EASY_done = true; }
  static __f_DIARY_FREMENNIK_MEDIUM_done = false;
  static get DIARY_FREMENNIK_MEDIUM() {
    if (!Varbits.__f_DIARY_FREMENNIK_MEDIUM_done) { Varbits.__f_DIARY_FREMENNIK_MEDIUM_done = true; Varbits.__f_DIARY_FREMENNIK_MEDIUM = 4492; }
    return Varbits.__f_DIARY_FREMENNIK_MEDIUM;
  }
  static set DIARY_FREMENNIK_MEDIUM(v) { Varbits.__f_DIARY_FREMENNIK_MEDIUM = v; Varbits.__f_DIARY_FREMENNIK_MEDIUM_done = true; }
  static __f_DIARY_FREMENNIK_HARD_done = false;
  static get DIARY_FREMENNIK_HARD() {
    if (!Varbits.__f_DIARY_FREMENNIK_HARD_done) { Varbits.__f_DIARY_FREMENNIK_HARD_done = true; Varbits.__f_DIARY_FREMENNIK_HARD = 4493; }
    return Varbits.__f_DIARY_FREMENNIK_HARD;
  }
  static set DIARY_FREMENNIK_HARD(v) { Varbits.__f_DIARY_FREMENNIK_HARD = v; Varbits.__f_DIARY_FREMENNIK_HARD_done = true; }
  static __f_DIARY_FREMENNIK_ELITE_done = false;
  static get DIARY_FREMENNIK_ELITE() {
    if (!Varbits.__f_DIARY_FREMENNIK_ELITE_done) { Varbits.__f_DIARY_FREMENNIK_ELITE_done = true; Varbits.__f_DIARY_FREMENNIK_ELITE = 4494; }
    return Varbits.__f_DIARY_FREMENNIK_ELITE;
  }
  static set DIARY_FREMENNIK_ELITE(v) { Varbits.__f_DIARY_FREMENNIK_ELITE = v; Varbits.__f_DIARY_FREMENNIK_ELITE_done = true; }
  static __f_DIARY_KANDARIN_EASY_done = false;
  static get DIARY_KANDARIN_EASY() {
    if (!Varbits.__f_DIARY_KANDARIN_EASY_done) { Varbits.__f_DIARY_KANDARIN_EASY_done = true; Varbits.__f_DIARY_KANDARIN_EASY = 4475; }
    return Varbits.__f_DIARY_KANDARIN_EASY;
  }
  static set DIARY_KANDARIN_EASY(v) { Varbits.__f_DIARY_KANDARIN_EASY = v; Varbits.__f_DIARY_KANDARIN_EASY_done = true; }
  static __f_DIARY_KANDARIN_MEDIUM_done = false;
  static get DIARY_KANDARIN_MEDIUM() {
    if (!Varbits.__f_DIARY_KANDARIN_MEDIUM_done) { Varbits.__f_DIARY_KANDARIN_MEDIUM_done = true; Varbits.__f_DIARY_KANDARIN_MEDIUM = 4476; }
    return Varbits.__f_DIARY_KANDARIN_MEDIUM;
  }
  static set DIARY_KANDARIN_MEDIUM(v) { Varbits.__f_DIARY_KANDARIN_MEDIUM = v; Varbits.__f_DIARY_KANDARIN_MEDIUM_done = true; }
  static __f_DIARY_KANDARIN_HARD_done = false;
  static get DIARY_KANDARIN_HARD() {
    if (!Varbits.__f_DIARY_KANDARIN_HARD_done) { Varbits.__f_DIARY_KANDARIN_HARD_done = true; Varbits.__f_DIARY_KANDARIN_HARD = 4477; }
    return Varbits.__f_DIARY_KANDARIN_HARD;
  }
  static set DIARY_KANDARIN_HARD(v) { Varbits.__f_DIARY_KANDARIN_HARD = v; Varbits.__f_DIARY_KANDARIN_HARD_done = true; }
  static __f_DIARY_KANDARIN_ELITE_done = false;
  static get DIARY_KANDARIN_ELITE() {
    if (!Varbits.__f_DIARY_KANDARIN_ELITE_done) { Varbits.__f_DIARY_KANDARIN_ELITE_done = true; Varbits.__f_DIARY_KANDARIN_ELITE = 4478; }
    return Varbits.__f_DIARY_KANDARIN_ELITE;
  }
  static set DIARY_KANDARIN_ELITE(v) { Varbits.__f_DIARY_KANDARIN_ELITE = v; Varbits.__f_DIARY_KANDARIN_ELITE_done = true; }
  static __f_DIARY_KARAMJA_EASY_done = false;
  static get DIARY_KARAMJA_EASY() {
    if (!Varbits.__f_DIARY_KARAMJA_EASY_done) { Varbits.__f_DIARY_KARAMJA_EASY_done = true; Varbits.__f_DIARY_KARAMJA_EASY = 3578; }
    return Varbits.__f_DIARY_KARAMJA_EASY;
  }
  static set DIARY_KARAMJA_EASY(v) { Varbits.__f_DIARY_KARAMJA_EASY = v; Varbits.__f_DIARY_KARAMJA_EASY_done = true; }
  static __f_DIARY_KARAMJA_MEDIUM_done = false;
  static get DIARY_KARAMJA_MEDIUM() {
    if (!Varbits.__f_DIARY_KARAMJA_MEDIUM_done) { Varbits.__f_DIARY_KARAMJA_MEDIUM_done = true; Varbits.__f_DIARY_KARAMJA_MEDIUM = 3599; }
    return Varbits.__f_DIARY_KARAMJA_MEDIUM;
  }
  static set DIARY_KARAMJA_MEDIUM(v) { Varbits.__f_DIARY_KARAMJA_MEDIUM = v; Varbits.__f_DIARY_KARAMJA_MEDIUM_done = true; }
  static __f_DIARY_KARAMJA_HARD_done = false;
  static get DIARY_KARAMJA_HARD() {
    if (!Varbits.__f_DIARY_KARAMJA_HARD_done) { Varbits.__f_DIARY_KARAMJA_HARD_done = true; Varbits.__f_DIARY_KARAMJA_HARD = 3611; }
    return Varbits.__f_DIARY_KARAMJA_HARD;
  }
  static set DIARY_KARAMJA_HARD(v) { Varbits.__f_DIARY_KARAMJA_HARD = v; Varbits.__f_DIARY_KARAMJA_HARD_done = true; }
  static __f_DIARY_KARAMJA_ELITE_done = false;
  static get DIARY_KARAMJA_ELITE() {
    if (!Varbits.__f_DIARY_KARAMJA_ELITE_done) { Varbits.__f_DIARY_KARAMJA_ELITE_done = true; Varbits.__f_DIARY_KARAMJA_ELITE = 4566; }
    return Varbits.__f_DIARY_KARAMJA_ELITE;
  }
  static set DIARY_KARAMJA_ELITE(v) { Varbits.__f_DIARY_KARAMJA_ELITE = v; Varbits.__f_DIARY_KARAMJA_ELITE_done = true; }
  static __f_DIARY_KOUREND_EASY_done = false;
  static get DIARY_KOUREND_EASY() {
    if (!Varbits.__f_DIARY_KOUREND_EASY_done) { Varbits.__f_DIARY_KOUREND_EASY_done = true; Varbits.__f_DIARY_KOUREND_EASY = 7925; }
    return Varbits.__f_DIARY_KOUREND_EASY;
  }
  static set DIARY_KOUREND_EASY(v) { Varbits.__f_DIARY_KOUREND_EASY = v; Varbits.__f_DIARY_KOUREND_EASY_done = true; }
  static __f_DIARY_KOUREND_MEDIUM_done = false;
  static get DIARY_KOUREND_MEDIUM() {
    if (!Varbits.__f_DIARY_KOUREND_MEDIUM_done) { Varbits.__f_DIARY_KOUREND_MEDIUM_done = true; Varbits.__f_DIARY_KOUREND_MEDIUM = 7926; }
    return Varbits.__f_DIARY_KOUREND_MEDIUM;
  }
  static set DIARY_KOUREND_MEDIUM(v) { Varbits.__f_DIARY_KOUREND_MEDIUM = v; Varbits.__f_DIARY_KOUREND_MEDIUM_done = true; }
  static __f_DIARY_KOUREND_HARD_done = false;
  static get DIARY_KOUREND_HARD() {
    if (!Varbits.__f_DIARY_KOUREND_HARD_done) { Varbits.__f_DIARY_KOUREND_HARD_done = true; Varbits.__f_DIARY_KOUREND_HARD = 7927; }
    return Varbits.__f_DIARY_KOUREND_HARD;
  }
  static set DIARY_KOUREND_HARD(v) { Varbits.__f_DIARY_KOUREND_HARD = v; Varbits.__f_DIARY_KOUREND_HARD_done = true; }
  static __f_DIARY_KOUREND_ELITE_done = false;
  static get DIARY_KOUREND_ELITE() {
    if (!Varbits.__f_DIARY_KOUREND_ELITE_done) { Varbits.__f_DIARY_KOUREND_ELITE_done = true; Varbits.__f_DIARY_KOUREND_ELITE = 7928; }
    return Varbits.__f_DIARY_KOUREND_ELITE;
  }
  static set DIARY_KOUREND_ELITE(v) { Varbits.__f_DIARY_KOUREND_ELITE = v; Varbits.__f_DIARY_KOUREND_ELITE_done = true; }
  static __f_DIARY_LUMBRIDGE_EASY_done = false;
  static get DIARY_LUMBRIDGE_EASY() {
    if (!Varbits.__f_DIARY_LUMBRIDGE_EASY_done) { Varbits.__f_DIARY_LUMBRIDGE_EASY_done = true; Varbits.__f_DIARY_LUMBRIDGE_EASY = 4495; }
    return Varbits.__f_DIARY_LUMBRIDGE_EASY;
  }
  static set DIARY_LUMBRIDGE_EASY(v) { Varbits.__f_DIARY_LUMBRIDGE_EASY = v; Varbits.__f_DIARY_LUMBRIDGE_EASY_done = true; }
  static __f_DIARY_LUMBRIDGE_MEDIUM_done = false;
  static get DIARY_LUMBRIDGE_MEDIUM() {
    if (!Varbits.__f_DIARY_LUMBRIDGE_MEDIUM_done) { Varbits.__f_DIARY_LUMBRIDGE_MEDIUM_done = true; Varbits.__f_DIARY_LUMBRIDGE_MEDIUM = 4496; }
    return Varbits.__f_DIARY_LUMBRIDGE_MEDIUM;
  }
  static set DIARY_LUMBRIDGE_MEDIUM(v) { Varbits.__f_DIARY_LUMBRIDGE_MEDIUM = v; Varbits.__f_DIARY_LUMBRIDGE_MEDIUM_done = true; }
  static __f_DIARY_LUMBRIDGE_HARD_done = false;
  static get DIARY_LUMBRIDGE_HARD() {
    if (!Varbits.__f_DIARY_LUMBRIDGE_HARD_done) { Varbits.__f_DIARY_LUMBRIDGE_HARD_done = true; Varbits.__f_DIARY_LUMBRIDGE_HARD = 4497; }
    return Varbits.__f_DIARY_LUMBRIDGE_HARD;
  }
  static set DIARY_LUMBRIDGE_HARD(v) { Varbits.__f_DIARY_LUMBRIDGE_HARD = v; Varbits.__f_DIARY_LUMBRIDGE_HARD_done = true; }
  static __f_DIARY_LUMBRIDGE_ELITE_done = false;
  static get DIARY_LUMBRIDGE_ELITE() {
    if (!Varbits.__f_DIARY_LUMBRIDGE_ELITE_done) { Varbits.__f_DIARY_LUMBRIDGE_ELITE_done = true; Varbits.__f_DIARY_LUMBRIDGE_ELITE = 4498; }
    return Varbits.__f_DIARY_LUMBRIDGE_ELITE;
  }
  static set DIARY_LUMBRIDGE_ELITE(v) { Varbits.__f_DIARY_LUMBRIDGE_ELITE = v; Varbits.__f_DIARY_LUMBRIDGE_ELITE_done = true; }
  static __f_DIARY_MORYTANIA_EASY_done = false;
  static get DIARY_MORYTANIA_EASY() {
    if (!Varbits.__f_DIARY_MORYTANIA_EASY_done) { Varbits.__f_DIARY_MORYTANIA_EASY_done = true; Varbits.__f_DIARY_MORYTANIA_EASY = 4487; }
    return Varbits.__f_DIARY_MORYTANIA_EASY;
  }
  static set DIARY_MORYTANIA_EASY(v) { Varbits.__f_DIARY_MORYTANIA_EASY = v; Varbits.__f_DIARY_MORYTANIA_EASY_done = true; }
  static __f_DIARY_MORYTANIA_MEDIUM_done = false;
  static get DIARY_MORYTANIA_MEDIUM() {
    if (!Varbits.__f_DIARY_MORYTANIA_MEDIUM_done) { Varbits.__f_DIARY_MORYTANIA_MEDIUM_done = true; Varbits.__f_DIARY_MORYTANIA_MEDIUM = 4488; }
    return Varbits.__f_DIARY_MORYTANIA_MEDIUM;
  }
  static set DIARY_MORYTANIA_MEDIUM(v) { Varbits.__f_DIARY_MORYTANIA_MEDIUM = v; Varbits.__f_DIARY_MORYTANIA_MEDIUM_done = true; }
  static __f_DIARY_MORYTANIA_HARD_done = false;
  static get DIARY_MORYTANIA_HARD() {
    if (!Varbits.__f_DIARY_MORYTANIA_HARD_done) { Varbits.__f_DIARY_MORYTANIA_HARD_done = true; Varbits.__f_DIARY_MORYTANIA_HARD = 4489; }
    return Varbits.__f_DIARY_MORYTANIA_HARD;
  }
  static set DIARY_MORYTANIA_HARD(v) { Varbits.__f_DIARY_MORYTANIA_HARD = v; Varbits.__f_DIARY_MORYTANIA_HARD_done = true; }
  static __f_DIARY_MORYTANIA_ELITE_done = false;
  static get DIARY_MORYTANIA_ELITE() {
    if (!Varbits.__f_DIARY_MORYTANIA_ELITE_done) { Varbits.__f_DIARY_MORYTANIA_ELITE_done = true; Varbits.__f_DIARY_MORYTANIA_ELITE = 4490; }
    return Varbits.__f_DIARY_MORYTANIA_ELITE;
  }
  static set DIARY_MORYTANIA_ELITE(v) { Varbits.__f_DIARY_MORYTANIA_ELITE = v; Varbits.__f_DIARY_MORYTANIA_ELITE_done = true; }
  static __f_DIARY_VARROCK_EASY_done = false;
  static get DIARY_VARROCK_EASY() {
    if (!Varbits.__f_DIARY_VARROCK_EASY_done) { Varbits.__f_DIARY_VARROCK_EASY_done = true; Varbits.__f_DIARY_VARROCK_EASY = 4479; }
    return Varbits.__f_DIARY_VARROCK_EASY;
  }
  static set DIARY_VARROCK_EASY(v) { Varbits.__f_DIARY_VARROCK_EASY = v; Varbits.__f_DIARY_VARROCK_EASY_done = true; }
  static __f_DIARY_VARROCK_MEDIUM_done = false;
  static get DIARY_VARROCK_MEDIUM() {
    if (!Varbits.__f_DIARY_VARROCK_MEDIUM_done) { Varbits.__f_DIARY_VARROCK_MEDIUM_done = true; Varbits.__f_DIARY_VARROCK_MEDIUM = 4480; }
    return Varbits.__f_DIARY_VARROCK_MEDIUM;
  }
  static set DIARY_VARROCK_MEDIUM(v) { Varbits.__f_DIARY_VARROCK_MEDIUM = v; Varbits.__f_DIARY_VARROCK_MEDIUM_done = true; }
  static __f_DIARY_VARROCK_HARD_done = false;
  static get DIARY_VARROCK_HARD() {
    if (!Varbits.__f_DIARY_VARROCK_HARD_done) { Varbits.__f_DIARY_VARROCK_HARD_done = true; Varbits.__f_DIARY_VARROCK_HARD = 4481; }
    return Varbits.__f_DIARY_VARROCK_HARD;
  }
  static set DIARY_VARROCK_HARD(v) { Varbits.__f_DIARY_VARROCK_HARD = v; Varbits.__f_DIARY_VARROCK_HARD_done = true; }
  static __f_DIARY_VARROCK_ELITE_done = false;
  static get DIARY_VARROCK_ELITE() {
    if (!Varbits.__f_DIARY_VARROCK_ELITE_done) { Varbits.__f_DIARY_VARROCK_ELITE_done = true; Varbits.__f_DIARY_VARROCK_ELITE = 4482; }
    return Varbits.__f_DIARY_VARROCK_ELITE;
  }
  static set DIARY_VARROCK_ELITE(v) { Varbits.__f_DIARY_VARROCK_ELITE = v; Varbits.__f_DIARY_VARROCK_ELITE_done = true; }
  static __f_DIARY_WESTERN_EASY_done = false;
  static get DIARY_WESTERN_EASY() {
    if (!Varbits.__f_DIARY_WESTERN_EASY_done) { Varbits.__f_DIARY_WESTERN_EASY_done = true; Varbits.__f_DIARY_WESTERN_EASY = 4471; }
    return Varbits.__f_DIARY_WESTERN_EASY;
  }
  static set DIARY_WESTERN_EASY(v) { Varbits.__f_DIARY_WESTERN_EASY = v; Varbits.__f_DIARY_WESTERN_EASY_done = true; }
  static __f_DIARY_WESTERN_MEDIUM_done = false;
  static get DIARY_WESTERN_MEDIUM() {
    if (!Varbits.__f_DIARY_WESTERN_MEDIUM_done) { Varbits.__f_DIARY_WESTERN_MEDIUM_done = true; Varbits.__f_DIARY_WESTERN_MEDIUM = 4472; }
    return Varbits.__f_DIARY_WESTERN_MEDIUM;
  }
  static set DIARY_WESTERN_MEDIUM(v) { Varbits.__f_DIARY_WESTERN_MEDIUM = v; Varbits.__f_DIARY_WESTERN_MEDIUM_done = true; }
  static __f_DIARY_WESTERN_HARD_done = false;
  static get DIARY_WESTERN_HARD() {
    if (!Varbits.__f_DIARY_WESTERN_HARD_done) { Varbits.__f_DIARY_WESTERN_HARD_done = true; Varbits.__f_DIARY_WESTERN_HARD = 4473; }
    return Varbits.__f_DIARY_WESTERN_HARD;
  }
  static set DIARY_WESTERN_HARD(v) { Varbits.__f_DIARY_WESTERN_HARD = v; Varbits.__f_DIARY_WESTERN_HARD_done = true; }
  static __f_DIARY_WESTERN_ELITE_done = false;
  static get DIARY_WESTERN_ELITE() {
    if (!Varbits.__f_DIARY_WESTERN_ELITE_done) { Varbits.__f_DIARY_WESTERN_ELITE_done = true; Varbits.__f_DIARY_WESTERN_ELITE = 4474; }
    return Varbits.__f_DIARY_WESTERN_ELITE;
  }
  static set DIARY_WESTERN_ELITE(v) { Varbits.__f_DIARY_WESTERN_ELITE = v; Varbits.__f_DIARY_WESTERN_ELITE_done = true; }
  static __f_DIARY_WILDERNESS_EASY_done = false;
  static get DIARY_WILDERNESS_EASY() {
    if (!Varbits.__f_DIARY_WILDERNESS_EASY_done) { Varbits.__f_DIARY_WILDERNESS_EASY_done = true; Varbits.__f_DIARY_WILDERNESS_EASY = 4466; }
    return Varbits.__f_DIARY_WILDERNESS_EASY;
  }
  static set DIARY_WILDERNESS_EASY(v) { Varbits.__f_DIARY_WILDERNESS_EASY = v; Varbits.__f_DIARY_WILDERNESS_EASY_done = true; }
  static __f_DIARY_WILDERNESS_MEDIUM_done = false;
  static get DIARY_WILDERNESS_MEDIUM() {
    if (!Varbits.__f_DIARY_WILDERNESS_MEDIUM_done) { Varbits.__f_DIARY_WILDERNESS_MEDIUM_done = true; Varbits.__f_DIARY_WILDERNESS_MEDIUM = 4467; }
    return Varbits.__f_DIARY_WILDERNESS_MEDIUM;
  }
  static set DIARY_WILDERNESS_MEDIUM(v) { Varbits.__f_DIARY_WILDERNESS_MEDIUM = v; Varbits.__f_DIARY_WILDERNESS_MEDIUM_done = true; }
  static __f_DIARY_WILDERNESS_HARD_done = false;
  static get DIARY_WILDERNESS_HARD() {
    if (!Varbits.__f_DIARY_WILDERNESS_HARD_done) { Varbits.__f_DIARY_WILDERNESS_HARD_done = true; Varbits.__f_DIARY_WILDERNESS_HARD = 4468; }
    return Varbits.__f_DIARY_WILDERNESS_HARD;
  }
  static set DIARY_WILDERNESS_HARD(v) { Varbits.__f_DIARY_WILDERNESS_HARD = v; Varbits.__f_DIARY_WILDERNESS_HARD_done = true; }
  static __f_DIARY_WILDERNESS_ELITE_done = false;
  static get DIARY_WILDERNESS_ELITE() {
    if (!Varbits.__f_DIARY_WILDERNESS_ELITE_done) { Varbits.__f_DIARY_WILDERNESS_ELITE_done = true; Varbits.__f_DIARY_WILDERNESS_ELITE = 4469; }
    return Varbits.__f_DIARY_WILDERNESS_ELITE;
  }
  static set DIARY_WILDERNESS_ELITE(v) { Varbits.__f_DIARY_WILDERNESS_ELITE = v; Varbits.__f_DIARY_WILDERNESS_ELITE_done = true; }
  static __f_KOUREND_FAVOR_ARCEUUS_done = false;
  static get KOUREND_FAVOR_ARCEUUS() {
    if (!Varbits.__f_KOUREND_FAVOR_ARCEUUS_done) { Varbits.__f_KOUREND_FAVOR_ARCEUUS_done = true; Varbits.__f_KOUREND_FAVOR_ARCEUUS = 4896; }
    return Varbits.__f_KOUREND_FAVOR_ARCEUUS;
  }
  static set KOUREND_FAVOR_ARCEUUS(v) { Varbits.__f_KOUREND_FAVOR_ARCEUUS = v; Varbits.__f_KOUREND_FAVOR_ARCEUUS_done = true; }
  static __f_KOUREND_FAVOR_HOSIDIUS_done = false;
  static get KOUREND_FAVOR_HOSIDIUS() {
    if (!Varbits.__f_KOUREND_FAVOR_HOSIDIUS_done) { Varbits.__f_KOUREND_FAVOR_HOSIDIUS_done = true; Varbits.__f_KOUREND_FAVOR_HOSIDIUS = 4895; }
    return Varbits.__f_KOUREND_FAVOR_HOSIDIUS;
  }
  static set KOUREND_FAVOR_HOSIDIUS(v) { Varbits.__f_KOUREND_FAVOR_HOSIDIUS = v; Varbits.__f_KOUREND_FAVOR_HOSIDIUS_done = true; }
  static __f_KOUREND_FAVOR_LOVAKENGJ_done = false;
  static get KOUREND_FAVOR_LOVAKENGJ() {
    if (!Varbits.__f_KOUREND_FAVOR_LOVAKENGJ_done) { Varbits.__f_KOUREND_FAVOR_LOVAKENGJ_done = true; Varbits.__f_KOUREND_FAVOR_LOVAKENGJ = 4898; }
    return Varbits.__f_KOUREND_FAVOR_LOVAKENGJ;
  }
  static set KOUREND_FAVOR_LOVAKENGJ(v) { Varbits.__f_KOUREND_FAVOR_LOVAKENGJ = v; Varbits.__f_KOUREND_FAVOR_LOVAKENGJ_done = true; }
  static __f_KOUREND_FAVOR_PISCARILIUS_done = false;
  static get KOUREND_FAVOR_PISCARILIUS() {
    if (!Varbits.__f_KOUREND_FAVOR_PISCARILIUS_done) { Varbits.__f_KOUREND_FAVOR_PISCARILIUS_done = true; Varbits.__f_KOUREND_FAVOR_PISCARILIUS = 4899; }
    return Varbits.__f_KOUREND_FAVOR_PISCARILIUS;
  }
  static set KOUREND_FAVOR_PISCARILIUS(v) { Varbits.__f_KOUREND_FAVOR_PISCARILIUS = v; Varbits.__f_KOUREND_FAVOR_PISCARILIUS_done = true; }
  static __f_KOUREND_FAVOR_SHAYZIEN_done = false;
  static get KOUREND_FAVOR_SHAYZIEN() {
    if (!Varbits.__f_KOUREND_FAVOR_SHAYZIEN_done) { Varbits.__f_KOUREND_FAVOR_SHAYZIEN_done = true; Varbits.__f_KOUREND_FAVOR_SHAYZIEN = 4894; }
    return Varbits.__f_KOUREND_FAVOR_SHAYZIEN;
  }
  static set KOUREND_FAVOR_SHAYZIEN(v) { Varbits.__f_KOUREND_FAVOR_SHAYZIEN = v; Varbits.__f_KOUREND_FAVOR_SHAYZIEN_done = true; }
  static __f_EQUIPPED_WEAPON_TYPE_done = false;
  static get EQUIPPED_WEAPON_TYPE() {
    if (!Varbits.__f_EQUIPPED_WEAPON_TYPE_done) { Varbits.__f_EQUIPPED_WEAPON_TYPE_done = true; Varbits.__f_EQUIPPED_WEAPON_TYPE = 357; }
    return Varbits.__f_EQUIPPED_WEAPON_TYPE;
  }
  static set EQUIPPED_WEAPON_TYPE(v) { Varbits.__f_EQUIPPED_WEAPON_TYPE = v; Varbits.__f_EQUIPPED_WEAPON_TYPE_done = true; }
  static __f_DEFENSIVE_CASTING_MODE_done = false;
  static get DEFENSIVE_CASTING_MODE() {
    if (!Varbits.__f_DEFENSIVE_CASTING_MODE_done) { Varbits.__f_DEFENSIVE_CASTING_MODE_done = true; Varbits.__f_DEFENSIVE_CASTING_MODE = 2668; }
    return Varbits.__f_DEFENSIVE_CASTING_MODE;
  }
  static set DEFENSIVE_CASTING_MODE(v) { Varbits.__f_DEFENSIVE_CASTING_MODE = v; Varbits.__f_DEFENSIVE_CASTING_MODE_done = true; }
  static __f_SIDE_PANELS_done = false;
  static get SIDE_PANELS() {
    if (!Varbits.__f_SIDE_PANELS_done) { Varbits.__f_SIDE_PANELS_done = true; Varbits.__f_SIDE_PANELS = 4607; }
    return Varbits.__f_SIDE_PANELS;
  }
  static set SIDE_PANELS(v) { Varbits.__f_SIDE_PANELS = v; Varbits.__f_SIDE_PANELS_done = true; }
  static __f_HB_TRAIL_31303_done = false;
  static get HB_TRAIL_31303() {
    if (!Varbits.__f_HB_TRAIL_31303_done) { Varbits.__f_HB_TRAIL_31303_done = true; Varbits.__f_HB_TRAIL_31303 = 5737; }
    return Varbits.__f_HB_TRAIL_31303;
  }
  static set HB_TRAIL_31303(v) { Varbits.__f_HB_TRAIL_31303 = v; Varbits.__f_HB_TRAIL_31303_done = true; }
  static __f_HB_TRAIL_31306_done = false;
  static get HB_TRAIL_31306() {
    if (!Varbits.__f_HB_TRAIL_31306_done) { Varbits.__f_HB_TRAIL_31306_done = true; Varbits.__f_HB_TRAIL_31306 = 5738; }
    return Varbits.__f_HB_TRAIL_31306;
  }
  static set HB_TRAIL_31306(v) { Varbits.__f_HB_TRAIL_31306 = v; Varbits.__f_HB_TRAIL_31306_done = true; }
  static __f_HB_TRAIL_31309_done = false;
  static get HB_TRAIL_31309() {
    if (!Varbits.__f_HB_TRAIL_31309_done) { Varbits.__f_HB_TRAIL_31309_done = true; Varbits.__f_HB_TRAIL_31309 = 5739; }
    return Varbits.__f_HB_TRAIL_31309;
  }
  static set HB_TRAIL_31309(v) { Varbits.__f_HB_TRAIL_31309 = v; Varbits.__f_HB_TRAIL_31309_done = true; }
  static __f_HB_TRAIL_31312_done = false;
  static get HB_TRAIL_31312() {
    if (!Varbits.__f_HB_TRAIL_31312_done) { Varbits.__f_HB_TRAIL_31312_done = true; Varbits.__f_HB_TRAIL_31312 = 5740; }
    return Varbits.__f_HB_TRAIL_31312;
  }
  static set HB_TRAIL_31312(v) { Varbits.__f_HB_TRAIL_31312 = v; Varbits.__f_HB_TRAIL_31312_done = true; }
  static __f_HB_TRAIL_31315_done = false;
  static get HB_TRAIL_31315() {
    if (!Varbits.__f_HB_TRAIL_31315_done) { Varbits.__f_HB_TRAIL_31315_done = true; Varbits.__f_HB_TRAIL_31315 = 5741; }
    return Varbits.__f_HB_TRAIL_31315;
  }
  static set HB_TRAIL_31315(v) { Varbits.__f_HB_TRAIL_31315 = v; Varbits.__f_HB_TRAIL_31315_done = true; }
  static __f_HB_TRAIL_31318_done = false;
  static get HB_TRAIL_31318() {
    if (!Varbits.__f_HB_TRAIL_31318_done) { Varbits.__f_HB_TRAIL_31318_done = true; Varbits.__f_HB_TRAIL_31318 = 5742; }
    return Varbits.__f_HB_TRAIL_31318;
  }
  static set HB_TRAIL_31318(v) { Varbits.__f_HB_TRAIL_31318 = v; Varbits.__f_HB_TRAIL_31318_done = true; }
  static __f_HB_TRAIL_31321_done = false;
  static get HB_TRAIL_31321() {
    if (!Varbits.__f_HB_TRAIL_31321_done) { Varbits.__f_HB_TRAIL_31321_done = true; Varbits.__f_HB_TRAIL_31321 = 5743; }
    return Varbits.__f_HB_TRAIL_31321;
  }
  static set HB_TRAIL_31321(v) { Varbits.__f_HB_TRAIL_31321 = v; Varbits.__f_HB_TRAIL_31321_done = true; }
  static __f_HB_TRAIL_31324_done = false;
  static get HB_TRAIL_31324() {
    if (!Varbits.__f_HB_TRAIL_31324_done) { Varbits.__f_HB_TRAIL_31324_done = true; Varbits.__f_HB_TRAIL_31324 = 5744; }
    return Varbits.__f_HB_TRAIL_31324;
  }
  static set HB_TRAIL_31324(v) { Varbits.__f_HB_TRAIL_31324 = v; Varbits.__f_HB_TRAIL_31324_done = true; }
  static __f_HB_TRAIL_31327_done = false;
  static get HB_TRAIL_31327() {
    if (!Varbits.__f_HB_TRAIL_31327_done) { Varbits.__f_HB_TRAIL_31327_done = true; Varbits.__f_HB_TRAIL_31327 = 5745; }
    return Varbits.__f_HB_TRAIL_31327;
  }
  static set HB_TRAIL_31327(v) { Varbits.__f_HB_TRAIL_31327 = v; Varbits.__f_HB_TRAIL_31327_done = true; }
  static __f_HB_TRAIL_31330_done = false;
  static get HB_TRAIL_31330() {
    if (!Varbits.__f_HB_TRAIL_31330_done) { Varbits.__f_HB_TRAIL_31330_done = true; Varbits.__f_HB_TRAIL_31330 = 5746; }
    return Varbits.__f_HB_TRAIL_31330;
  }
  static set HB_TRAIL_31330(v) { Varbits.__f_HB_TRAIL_31330 = v; Varbits.__f_HB_TRAIL_31330_done = true; }
  static __f_HB_TRAIL_31333_done = false;
  static get HB_TRAIL_31333() {
    if (!Varbits.__f_HB_TRAIL_31333_done) { Varbits.__f_HB_TRAIL_31333_done = true; Varbits.__f_HB_TRAIL_31333 = 5768; }
    return Varbits.__f_HB_TRAIL_31333;
  }
  static set HB_TRAIL_31333(v) { Varbits.__f_HB_TRAIL_31333 = v; Varbits.__f_HB_TRAIL_31333_done = true; }
  static __f_HB_TRAIL_31336_done = false;
  static get HB_TRAIL_31336() {
    if (!Varbits.__f_HB_TRAIL_31336_done) { Varbits.__f_HB_TRAIL_31336_done = true; Varbits.__f_HB_TRAIL_31336 = 5769; }
    return Varbits.__f_HB_TRAIL_31336;
  }
  static set HB_TRAIL_31336(v) { Varbits.__f_HB_TRAIL_31336 = v; Varbits.__f_HB_TRAIL_31336_done = true; }
  static __f_HB_TRAIL_31339_done = false;
  static get HB_TRAIL_31339() {
    if (!Varbits.__f_HB_TRAIL_31339_done) { Varbits.__f_HB_TRAIL_31339_done = true; Varbits.__f_HB_TRAIL_31339 = 5770; }
    return Varbits.__f_HB_TRAIL_31339;
  }
  static set HB_TRAIL_31339(v) { Varbits.__f_HB_TRAIL_31339 = v; Varbits.__f_HB_TRAIL_31339_done = true; }
  static __f_HB_TRAIL_31342_done = false;
  static get HB_TRAIL_31342() {
    if (!Varbits.__f_HB_TRAIL_31342_done) { Varbits.__f_HB_TRAIL_31342_done = true; Varbits.__f_HB_TRAIL_31342 = 5771; }
    return Varbits.__f_HB_TRAIL_31342;
  }
  static set HB_TRAIL_31342(v) { Varbits.__f_HB_TRAIL_31342 = v; Varbits.__f_HB_TRAIL_31342_done = true; }
  static __f_HB_TRAIL_31345_done = false;
  static get HB_TRAIL_31345() {
    if (!Varbits.__f_HB_TRAIL_31345_done) { Varbits.__f_HB_TRAIL_31345_done = true; Varbits.__f_HB_TRAIL_31345 = 5772; }
    return Varbits.__f_HB_TRAIL_31345;
  }
  static set HB_TRAIL_31345(v) { Varbits.__f_HB_TRAIL_31345 = v; Varbits.__f_HB_TRAIL_31345_done = true; }
  static __f_HB_TRAIL_31348_done = false;
  static get HB_TRAIL_31348() {
    if (!Varbits.__f_HB_TRAIL_31348_done) { Varbits.__f_HB_TRAIL_31348_done = true; Varbits.__f_HB_TRAIL_31348 = 5773; }
    return Varbits.__f_HB_TRAIL_31348;
  }
  static set HB_TRAIL_31348(v) { Varbits.__f_HB_TRAIL_31348 = v; Varbits.__f_HB_TRAIL_31348_done = true; }
  static __f_HB_TRAIL_31351_done = false;
  static get HB_TRAIL_31351() {
    if (!Varbits.__f_HB_TRAIL_31351_done) { Varbits.__f_HB_TRAIL_31351_done = true; Varbits.__f_HB_TRAIL_31351 = 5774; }
    return Varbits.__f_HB_TRAIL_31351;
  }
  static set HB_TRAIL_31351(v) { Varbits.__f_HB_TRAIL_31351 = v; Varbits.__f_HB_TRAIL_31351_done = true; }
  static __f_HB_TRAIL_31354_done = false;
  static get HB_TRAIL_31354() {
    if (!Varbits.__f_HB_TRAIL_31354_done) { Varbits.__f_HB_TRAIL_31354_done = true; Varbits.__f_HB_TRAIL_31354 = 5775; }
    return Varbits.__f_HB_TRAIL_31354;
  }
  static set HB_TRAIL_31354(v) { Varbits.__f_HB_TRAIL_31354 = v; Varbits.__f_HB_TRAIL_31354_done = true; }
  static __f_HB_TRAIL_31357_done = false;
  static get HB_TRAIL_31357() {
    if (!Varbits.__f_HB_TRAIL_31357_done) { Varbits.__f_HB_TRAIL_31357_done = true; Varbits.__f_HB_TRAIL_31357 = 5776; }
    return Varbits.__f_HB_TRAIL_31357;
  }
  static set HB_TRAIL_31357(v) { Varbits.__f_HB_TRAIL_31357 = v; Varbits.__f_HB_TRAIL_31357_done = true; }
  static __f_HB_TRAIL_31360_done = false;
  static get HB_TRAIL_31360() {
    if (!Varbits.__f_HB_TRAIL_31360_done) { Varbits.__f_HB_TRAIL_31360_done = true; Varbits.__f_HB_TRAIL_31360 = 5777; }
    return Varbits.__f_HB_TRAIL_31360;
  }
  static set HB_TRAIL_31360(v) { Varbits.__f_HB_TRAIL_31360 = v; Varbits.__f_HB_TRAIL_31360_done = true; }
  static __f_HB_TRAIL_31363_done = false;
  static get HB_TRAIL_31363() {
    if (!Varbits.__f_HB_TRAIL_31363_done) { Varbits.__f_HB_TRAIL_31363_done = true; Varbits.__f_HB_TRAIL_31363 = 5747; }
    return Varbits.__f_HB_TRAIL_31363;
  }
  static set HB_TRAIL_31363(v) { Varbits.__f_HB_TRAIL_31363 = v; Varbits.__f_HB_TRAIL_31363_done = true; }
  static __f_HB_TRAIL_31366_done = false;
  static get HB_TRAIL_31366() {
    if (!Varbits.__f_HB_TRAIL_31366_done) { Varbits.__f_HB_TRAIL_31366_done = true; Varbits.__f_HB_TRAIL_31366 = 5748; }
    return Varbits.__f_HB_TRAIL_31366;
  }
  static set HB_TRAIL_31366(v) { Varbits.__f_HB_TRAIL_31366 = v; Varbits.__f_HB_TRAIL_31366_done = true; }
  static __f_HB_TRAIL_31369_done = false;
  static get HB_TRAIL_31369() {
    if (!Varbits.__f_HB_TRAIL_31369_done) { Varbits.__f_HB_TRAIL_31369_done = true; Varbits.__f_HB_TRAIL_31369 = 5749; }
    return Varbits.__f_HB_TRAIL_31369;
  }
  static set HB_TRAIL_31369(v) { Varbits.__f_HB_TRAIL_31369 = v; Varbits.__f_HB_TRAIL_31369_done = true; }
  static __f_HB_TRAIL_31372_done = false;
  static get HB_TRAIL_31372() {
    if (!Varbits.__f_HB_TRAIL_31372_done) { Varbits.__f_HB_TRAIL_31372_done = true; Varbits.__f_HB_TRAIL_31372 = 5750; }
    return Varbits.__f_HB_TRAIL_31372;
  }
  static set HB_TRAIL_31372(v) { Varbits.__f_HB_TRAIL_31372 = v; Varbits.__f_HB_TRAIL_31372_done = true; }
  static __f_HB_FINISH_done = false;
  static get HB_FINISH() {
    if (!Varbits.__f_HB_FINISH_done) { Varbits.__f_HB_FINISH_done = true; Varbits.__f_HB_FINISH = 5766; }
    return Varbits.__f_HB_FINISH;
  }
  static set HB_FINISH(v) { Varbits.__f_HB_FINISH = v; Varbits.__f_HB_FINISH_done = true; }
  static __f_HB_STARTED_done = false;
  static get HB_STARTED() {
    if (!Varbits.__f_HB_STARTED_done) { Varbits.__f_HB_STARTED_done = true; Varbits.__f_HB_STARTED = 5767; }
    return Varbits.__f_HB_STARTED;
  }
  static set HB_STARTED(v) { Varbits.__f_HB_STARTED = v; Varbits.__f_HB_STARTED_done = true; }
  static __f_IN_GAME_BA_done = false;
  static get IN_GAME_BA() {
    if (!Varbits.__f_IN_GAME_BA_done) { Varbits.__f_IN_GAME_BA_done = true; Varbits.__f_IN_GAME_BA = 3923; }
    return Varbits.__f_IN_GAME_BA;
  }
  static set IN_GAME_BA(v) { Varbits.__f_IN_GAME_BA = v; Varbits.__f_IN_GAME_BA_done = true; }
  static __f_BA_GC_done = false;
  static get BA_GC() {
    if (!Varbits.__f_BA_GC_done) { Varbits.__f_BA_GC_done = true; Varbits.__f_BA_GC = 4768; }
    return Varbits.__f_BA_GC;
  }
  static set BA_GC(v) { Varbits.__f_BA_GC = v; Varbits.__f_BA_GC_done = true; }
  static __f_IN_WILDERNESS_done = false;
  static get IN_WILDERNESS() {
    if (!Varbits.__f_IN_WILDERNESS_done) { Varbits.__f_IN_WILDERNESS_done = true; Varbits.__f_IN_WILDERNESS = 5963; }
    return Varbits.__f_IN_WILDERNESS;
  }
  static set IN_WILDERNESS(v) { Varbits.__f_IN_WILDERNESS = v; Varbits.__f_IN_WILDERNESS_done = true; }
  static __f_FISHING_TRAWLER_ACTIVITY_done = false;
  static get FISHING_TRAWLER_ACTIVITY() {
    if (!Varbits.__f_FISHING_TRAWLER_ACTIVITY_done) { Varbits.__f_FISHING_TRAWLER_ACTIVITY_done = true; Varbits.__f_FISHING_TRAWLER_ACTIVITY = 3377; }
    return Varbits.__f_FISHING_TRAWLER_ACTIVITY;
  }
  static set FISHING_TRAWLER_ACTIVITY(v) { Varbits.__f_FISHING_TRAWLER_ACTIVITY = v; Varbits.__f_FISHING_TRAWLER_ACTIVITY_done = true; }
  static __f_BAR_DISPENSER_done = false;
  static get BAR_DISPENSER() {
    if (!Varbits.__f_BAR_DISPENSER_done) { Varbits.__f_BAR_DISPENSER_done = true; Varbits.__f_BAR_DISPENSER = 936; }
    return Varbits.__f_BAR_DISPENSER;
  }
  static set BAR_DISPENSER(v) { Varbits.__f_BAR_DISPENSER = v; Varbits.__f_BAR_DISPENSER_done = true; }
  static __f_SACK_NUMBER_done = false;
  static get SACK_NUMBER() {
    if (!Varbits.__f_SACK_NUMBER_done) { Varbits.__f_SACK_NUMBER_done = true; Varbits.__f_SACK_NUMBER = 5558; }
    return Varbits.__f_SACK_NUMBER;
  }
  static set SACK_NUMBER(v) { Varbits.__f_SACK_NUMBER = v; Varbits.__f_SACK_NUMBER_done = true; }
  static __f_SACK_UPGRADED_done = false;
  static get SACK_UPGRADED() {
    if (!Varbits.__f_SACK_UPGRADED_done) { Varbits.__f_SACK_UPGRADED_done = true; Varbits.__f_SACK_UPGRADED = 5556; }
    return Varbits.__f_SACK_UPGRADED;
  }
  static set SACK_UPGRADED(v) { Varbits.__f_SACK_UPGRADED = v; Varbits.__f_SACK_UPGRADED_done = true; }
  static __f_EXPERIENCE_TRACKER_POSITION_done = false;
  static get EXPERIENCE_TRACKER_POSITION() {
    if (!Varbits.__f_EXPERIENCE_TRACKER_POSITION_done) { Varbits.__f_EXPERIENCE_TRACKER_POSITION_done = true; Varbits.__f_EXPERIENCE_TRACKER_POSITION = 4692; }
    return Varbits.__f_EXPERIENCE_TRACKER_POSITION;
  }
  static set EXPERIENCE_TRACKER_POSITION(v) { Varbits.__f_EXPERIENCE_TRACKER_POSITION = v; Varbits.__f_EXPERIENCE_TRACKER_POSITION_done = true; }
  static __f_EXPERIENCE_TRACKER_COUNTER_done = false;
  static get EXPERIENCE_TRACKER_COUNTER() {
    if (!Varbits.__f_EXPERIENCE_TRACKER_COUNTER_done) { Varbits.__f_EXPERIENCE_TRACKER_COUNTER_done = true; Varbits.__f_EXPERIENCE_TRACKER_COUNTER = 4697; }
    return Varbits.__f_EXPERIENCE_TRACKER_COUNTER;
  }
  static set EXPERIENCE_TRACKER_COUNTER(v) { Varbits.__f_EXPERIENCE_TRACKER_COUNTER = v; Varbits.__f_EXPERIENCE_TRACKER_COUNTER_done = true; }
  static __f_EXPERIENCE_TRACKER_PROGRESS_BAR_done = false;
  static get EXPERIENCE_TRACKER_PROGRESS_BAR() {
    if (!Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR_done) { Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR_done = true; Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR = 4698; }
    return Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR;
  }
  static set EXPERIENCE_TRACKER_PROGRESS_BAR(v) { Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR = v; Varbits.__f_EXPERIENCE_TRACKER_PROGRESS_BAR_done = true; }
  static __f_EXPERIENCE_DROP_COLOR_done = false;
  static get EXPERIENCE_DROP_COLOR() {
    if (!Varbits.__f_EXPERIENCE_DROP_COLOR_done) { Varbits.__f_EXPERIENCE_DROP_COLOR_done = true; Varbits.__f_EXPERIENCE_DROP_COLOR = 4695; }
    return Varbits.__f_EXPERIENCE_DROP_COLOR;
  }
  static set EXPERIENCE_DROP_COLOR(v) { Varbits.__f_EXPERIENCE_DROP_COLOR = v; Varbits.__f_EXPERIENCE_DROP_COLOR_done = true; }
  static __f_TITHE_FARM_SACK_AMOUNT_done = false;
  static get TITHE_FARM_SACK_AMOUNT() {
    if (!Varbits.__f_TITHE_FARM_SACK_AMOUNT_done) { Varbits.__f_TITHE_FARM_SACK_AMOUNT_done = true; Varbits.__f_TITHE_FARM_SACK_AMOUNT = 4900; }
    return Varbits.__f_TITHE_FARM_SACK_AMOUNT;
  }
  static set TITHE_FARM_SACK_AMOUNT(v) { Varbits.__f_TITHE_FARM_SACK_AMOUNT = v; Varbits.__f_TITHE_FARM_SACK_AMOUNT_done = true; }
  static __f_TITHE_FARM_SACK_ICON_done = false;
  static get TITHE_FARM_SACK_ICON() {
    if (!Varbits.__f_TITHE_FARM_SACK_ICON_done) { Varbits.__f_TITHE_FARM_SACK_ICON_done = true; Varbits.__f_TITHE_FARM_SACK_ICON = 5370; }
    return Varbits.__f_TITHE_FARM_SACK_ICON;
  }
  static set TITHE_FARM_SACK_ICON(v) { Varbits.__f_TITHE_FARM_SACK_ICON = v; Varbits.__f_TITHE_FARM_SACK_ICON_done = true; }
  static __f_TITHE_FARM_POINTS_done = false;
  static get TITHE_FARM_POINTS() {
    if (!Varbits.__f_TITHE_FARM_POINTS_done) { Varbits.__f_TITHE_FARM_POINTS_done = true; Varbits.__f_TITHE_FARM_POINTS = 4893; }
    return Varbits.__f_TITHE_FARM_POINTS;
  }
  static set TITHE_FARM_POINTS(v) { Varbits.__f_TITHE_FARM_POINTS = v; Varbits.__f_TITHE_FARM_POINTS_done = true; }
  static __f_BLAST_MINE_COAL_done = false;
  static get BLAST_MINE_COAL() {
    if (!Varbits.__f_BLAST_MINE_COAL_done) { Varbits.__f_BLAST_MINE_COAL_done = true; Varbits.__f_BLAST_MINE_COAL = 10698; }
    return Varbits.__f_BLAST_MINE_COAL;
  }
  static set BLAST_MINE_COAL(v) { Varbits.__f_BLAST_MINE_COAL = v; Varbits.__f_BLAST_MINE_COAL_done = true; }
  static __f_BLAST_MINE_GOLD_done = false;
  static get BLAST_MINE_GOLD() {
    if (!Varbits.__f_BLAST_MINE_GOLD_done) { Varbits.__f_BLAST_MINE_GOLD_done = true; Varbits.__f_BLAST_MINE_GOLD = 10699; }
    return Varbits.__f_BLAST_MINE_GOLD;
  }
  static set BLAST_MINE_GOLD(v) { Varbits.__f_BLAST_MINE_GOLD = v; Varbits.__f_BLAST_MINE_GOLD_done = true; }
  static __f_BLAST_MINE_MITHRIL_done = false;
  static get BLAST_MINE_MITHRIL() {
    if (!Varbits.__f_BLAST_MINE_MITHRIL_done) { Varbits.__f_BLAST_MINE_MITHRIL_done = true; Varbits.__f_BLAST_MINE_MITHRIL = 10700; }
    return Varbits.__f_BLAST_MINE_MITHRIL;
  }
  static set BLAST_MINE_MITHRIL(v) { Varbits.__f_BLAST_MINE_MITHRIL = v; Varbits.__f_BLAST_MINE_MITHRIL_done = true; }
  static __f_BLAST_MINE_ADAMANTITE_done = false;
  static get BLAST_MINE_ADAMANTITE() {
    if (!Varbits.__f_BLAST_MINE_ADAMANTITE_done) { Varbits.__f_BLAST_MINE_ADAMANTITE_done = true; Varbits.__f_BLAST_MINE_ADAMANTITE = 10701; }
    return Varbits.__f_BLAST_MINE_ADAMANTITE;
  }
  static set BLAST_MINE_ADAMANTITE(v) { Varbits.__f_BLAST_MINE_ADAMANTITE = v; Varbits.__f_BLAST_MINE_ADAMANTITE_done = true; }
  static __f_BLAST_MINE_RUNITE_done = false;
  static get BLAST_MINE_RUNITE() {
    if (!Varbits.__f_BLAST_MINE_RUNITE_done) { Varbits.__f_BLAST_MINE_RUNITE_done = true; Varbits.__f_BLAST_MINE_RUNITE = 10702; }
    return Varbits.__f_BLAST_MINE_RUNITE;
  }
  static set BLAST_MINE_RUNITE(v) { Varbits.__f_BLAST_MINE_RUNITE = v; Varbits.__f_BLAST_MINE_RUNITE_done = true; }
  static __f_IN_RAID_done = false;
  static get IN_RAID() {
    if (!Varbits.__f_IN_RAID_done) { Varbits.__f_IN_RAID_done = true; Varbits.__f_IN_RAID = 5432; }
    return Varbits.__f_IN_RAID;
  }
  static set IN_RAID(v) { Varbits.__f_IN_RAID = v; Varbits.__f_IN_RAID_done = true; }
  static __f_TOTAL_POINTS_done = false;
  static get TOTAL_POINTS() {
    if (!Varbits.__f_TOTAL_POINTS_done) { Varbits.__f_TOTAL_POINTS_done = true; Varbits.__f_TOTAL_POINTS = 5431; }
    return Varbits.__f_TOTAL_POINTS;
  }
  static set TOTAL_POINTS(v) { Varbits.__f_TOTAL_POINTS = v; Varbits.__f_TOTAL_POINTS_done = true; }
  static __f_RAID_STATE_done = false;
  static get RAID_STATE() {
    if (!Varbits.__f_RAID_STATE_done) { Varbits.__f_RAID_STATE_done = true; Varbits.__f_RAID_STATE = 5425; }
    return Varbits.__f_RAID_STATE;
  }
  static set RAID_STATE(v) { Varbits.__f_RAID_STATE = v; Varbits.__f_RAID_STATE_done = true; }
  static __f_FIRE_PIT_GIANT_MOLE_done = false;
  static get FIRE_PIT_GIANT_MOLE() {
    if (!Varbits.__f_FIRE_PIT_GIANT_MOLE_done) { Varbits.__f_FIRE_PIT_GIANT_MOLE_done = true; Varbits.__f_FIRE_PIT_GIANT_MOLE = 6532; }
    return Varbits.__f_FIRE_PIT_GIANT_MOLE;
  }
  static set FIRE_PIT_GIANT_MOLE(v) { Varbits.__f_FIRE_PIT_GIANT_MOLE = v; Varbits.__f_FIRE_PIT_GIANT_MOLE_done = true; }
  static __f_FIRE_PIT_LUMBRIDGE_SWAMP_done = false;
  static get FIRE_PIT_LUMBRIDGE_SWAMP() {
    if (!Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP_done) { Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP_done = true; Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP = 6533; }
    return Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP;
  }
  static set FIRE_PIT_LUMBRIDGE_SWAMP(v) { Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP = v; Varbits.__f_FIRE_PIT_LUMBRIDGE_SWAMP_done = true; }
  static __f_FIRE_PIT_MOS_LE_HARMLESS_done = false;
  static get FIRE_PIT_MOS_LE_HARMLESS() {
    if (!Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS_done) { Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS_done = true; Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS = 6534; }
    return Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS;
  }
  static set FIRE_PIT_MOS_LE_HARMLESS(v) { Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS = v; Varbits.__f_FIRE_PIT_MOS_LE_HARMLESS_done = true; }
  static __f_THEATRE_OF_BLOOD_done = false;
  static get THEATRE_OF_BLOOD() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_done) { Varbits.__f_THEATRE_OF_BLOOD_done = true; Varbits.__f_THEATRE_OF_BLOOD = 6440; }
    return Varbits.__f_THEATRE_OF_BLOOD;
  }
  static set THEATRE_OF_BLOOD(v) { Varbits.__f_THEATRE_OF_BLOOD = v; Varbits.__f_THEATRE_OF_BLOOD_done = true; }
  static __f_THEATRE_OF_BLOOD_ORB1_done = false;
  static get THEATRE_OF_BLOOD_ORB1() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_ORB1_done) { Varbits.__f_THEATRE_OF_BLOOD_ORB1_done = true; Varbits.__f_THEATRE_OF_BLOOD_ORB1 = 6442; }
    return Varbits.__f_THEATRE_OF_BLOOD_ORB1;
  }
  static set THEATRE_OF_BLOOD_ORB1(v) { Varbits.__f_THEATRE_OF_BLOOD_ORB1 = v; Varbits.__f_THEATRE_OF_BLOOD_ORB1_done = true; }
  static __f_THEATRE_OF_BLOOD_ORB2_done = false;
  static get THEATRE_OF_BLOOD_ORB2() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_ORB2_done) { Varbits.__f_THEATRE_OF_BLOOD_ORB2_done = true; Varbits.__f_THEATRE_OF_BLOOD_ORB2 = 6443; }
    return Varbits.__f_THEATRE_OF_BLOOD_ORB2;
  }
  static set THEATRE_OF_BLOOD_ORB2(v) { Varbits.__f_THEATRE_OF_BLOOD_ORB2 = v; Varbits.__f_THEATRE_OF_BLOOD_ORB2_done = true; }
  static __f_THEATRE_OF_BLOOD_ORB3_done = false;
  static get THEATRE_OF_BLOOD_ORB3() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_ORB3_done) { Varbits.__f_THEATRE_OF_BLOOD_ORB3_done = true; Varbits.__f_THEATRE_OF_BLOOD_ORB3 = 6444; }
    return Varbits.__f_THEATRE_OF_BLOOD_ORB3;
  }
  static set THEATRE_OF_BLOOD_ORB3(v) { Varbits.__f_THEATRE_OF_BLOOD_ORB3 = v; Varbits.__f_THEATRE_OF_BLOOD_ORB3_done = true; }
  static __f_THEATRE_OF_BLOOD_ORB4_done = false;
  static get THEATRE_OF_BLOOD_ORB4() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_ORB4_done) { Varbits.__f_THEATRE_OF_BLOOD_ORB4_done = true; Varbits.__f_THEATRE_OF_BLOOD_ORB4 = 6445; }
    return Varbits.__f_THEATRE_OF_BLOOD_ORB4;
  }
  static set THEATRE_OF_BLOOD_ORB4(v) { Varbits.__f_THEATRE_OF_BLOOD_ORB4 = v; Varbits.__f_THEATRE_OF_BLOOD_ORB4_done = true; }
  static __f_THEATRE_OF_BLOOD_ORB5_done = false;
  static get THEATRE_OF_BLOOD_ORB5() {
    if (!Varbits.__f_THEATRE_OF_BLOOD_ORB5_done) { Varbits.__f_THEATRE_OF_BLOOD_ORB5_done = true; Varbits.__f_THEATRE_OF_BLOOD_ORB5 = 6446; }
    return Varbits.__f_THEATRE_OF_BLOOD_ORB5;
  }
  static set THEATRE_OF_BLOOD_ORB5(v) { Varbits.__f_THEATRE_OF_BLOOD_ORB5 = v; Varbits.__f_THEATRE_OF_BLOOD_ORB5_done = true; }
  static __f_NMZ_ABSORPTION_done = false;
  static get NMZ_ABSORPTION() {
    if (!Varbits.__f_NMZ_ABSORPTION_done) { Varbits.__f_NMZ_ABSORPTION_done = true; Varbits.__f_NMZ_ABSORPTION = 3956; }
    return Varbits.__f_NMZ_ABSORPTION;
  }
  static set NMZ_ABSORPTION(v) { Varbits.__f_NMZ_ABSORPTION = v; Varbits.__f_NMZ_ABSORPTION_done = true; }
  static __f_NMZ_POINTS_done = false;
  static get NMZ_POINTS() {
    if (!Varbits.__f_NMZ_POINTS_done) { Varbits.__f_NMZ_POINTS_done = true; Varbits.__f_NMZ_POINTS = 3949; }
    return Varbits.__f_NMZ_POINTS;
  }
  static set NMZ_POINTS(v) { Varbits.__f_NMZ_POINTS = v; Varbits.__f_NMZ_POINTS_done = true; }
  static __f_BLAST_FURNACE_COPPER_ORE_done = false;
  static get BLAST_FURNACE_COPPER_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_COPPER_ORE_done) { Varbits.__f_BLAST_FURNACE_COPPER_ORE_done = true; Varbits.__f_BLAST_FURNACE_COPPER_ORE = 959; }
    return Varbits.__f_BLAST_FURNACE_COPPER_ORE;
  }
  static set BLAST_FURNACE_COPPER_ORE(v) { Varbits.__f_BLAST_FURNACE_COPPER_ORE = v; Varbits.__f_BLAST_FURNACE_COPPER_ORE_done = true; }
  static __f_BLAST_FURNACE_TIN_ORE_done = false;
  static get BLAST_FURNACE_TIN_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_TIN_ORE_done) { Varbits.__f_BLAST_FURNACE_TIN_ORE_done = true; Varbits.__f_BLAST_FURNACE_TIN_ORE = 950; }
    return Varbits.__f_BLAST_FURNACE_TIN_ORE;
  }
  static set BLAST_FURNACE_TIN_ORE(v) { Varbits.__f_BLAST_FURNACE_TIN_ORE = v; Varbits.__f_BLAST_FURNACE_TIN_ORE_done = true; }
  static __f_BLAST_FURNACE_IRON_ORE_done = false;
  static get BLAST_FURNACE_IRON_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_IRON_ORE_done) { Varbits.__f_BLAST_FURNACE_IRON_ORE_done = true; Varbits.__f_BLAST_FURNACE_IRON_ORE = 951; }
    return Varbits.__f_BLAST_FURNACE_IRON_ORE;
  }
  static set BLAST_FURNACE_IRON_ORE(v) { Varbits.__f_BLAST_FURNACE_IRON_ORE = v; Varbits.__f_BLAST_FURNACE_IRON_ORE_done = true; }
  static __f_BLAST_FURNACE_COAL_done = false;
  static get BLAST_FURNACE_COAL() {
    if (!Varbits.__f_BLAST_FURNACE_COAL_done) { Varbits.__f_BLAST_FURNACE_COAL_done = true; Varbits.__f_BLAST_FURNACE_COAL = 949; }
    return Varbits.__f_BLAST_FURNACE_COAL;
  }
  static set BLAST_FURNACE_COAL(v) { Varbits.__f_BLAST_FURNACE_COAL = v; Varbits.__f_BLAST_FURNACE_COAL_done = true; }
  static __f_BLAST_FURNACE_MITHRIL_ORE_done = false;
  static get BLAST_FURNACE_MITHRIL_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_MITHRIL_ORE_done) { Varbits.__f_BLAST_FURNACE_MITHRIL_ORE_done = true; Varbits.__f_BLAST_FURNACE_MITHRIL_ORE = 952; }
    return Varbits.__f_BLAST_FURNACE_MITHRIL_ORE;
  }
  static set BLAST_FURNACE_MITHRIL_ORE(v) { Varbits.__f_BLAST_FURNACE_MITHRIL_ORE = v; Varbits.__f_BLAST_FURNACE_MITHRIL_ORE_done = true; }
  static __f_BLAST_FURNACE_ADAMANTITE_ORE_done = false;
  static get BLAST_FURNACE_ADAMANTITE_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE_done) { Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE_done = true; Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE = 953; }
    return Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE;
  }
  static set BLAST_FURNACE_ADAMANTITE_ORE(v) { Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE = v; Varbits.__f_BLAST_FURNACE_ADAMANTITE_ORE_done = true; }
  static __f_BLAST_FURNACE_RUNITE_ORE_done = false;
  static get BLAST_FURNACE_RUNITE_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_RUNITE_ORE_done) { Varbits.__f_BLAST_FURNACE_RUNITE_ORE_done = true; Varbits.__f_BLAST_FURNACE_RUNITE_ORE = 954; }
    return Varbits.__f_BLAST_FURNACE_RUNITE_ORE;
  }
  static set BLAST_FURNACE_RUNITE_ORE(v) { Varbits.__f_BLAST_FURNACE_RUNITE_ORE = v; Varbits.__f_BLAST_FURNACE_RUNITE_ORE_done = true; }
  static __f_BLAST_FURNACE_SILVER_ORE_done = false;
  static get BLAST_FURNACE_SILVER_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_SILVER_ORE_done) { Varbits.__f_BLAST_FURNACE_SILVER_ORE_done = true; Varbits.__f_BLAST_FURNACE_SILVER_ORE = 956; }
    return Varbits.__f_BLAST_FURNACE_SILVER_ORE;
  }
  static set BLAST_FURNACE_SILVER_ORE(v) { Varbits.__f_BLAST_FURNACE_SILVER_ORE = v; Varbits.__f_BLAST_FURNACE_SILVER_ORE_done = true; }
  static __f_BLAST_FURNACE_GOLD_ORE_done = false;
  static get BLAST_FURNACE_GOLD_ORE() {
    if (!Varbits.__f_BLAST_FURNACE_GOLD_ORE_done) { Varbits.__f_BLAST_FURNACE_GOLD_ORE_done = true; Varbits.__f_BLAST_FURNACE_GOLD_ORE = 955; }
    return Varbits.__f_BLAST_FURNACE_GOLD_ORE;
  }
  static set BLAST_FURNACE_GOLD_ORE(v) { Varbits.__f_BLAST_FURNACE_GOLD_ORE = v; Varbits.__f_BLAST_FURNACE_GOLD_ORE_done = true; }
  static __f_BLAST_FURNACE_BRONZE_BAR_done = false;
  static get BLAST_FURNACE_BRONZE_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_BRONZE_BAR_done) { Varbits.__f_BLAST_FURNACE_BRONZE_BAR_done = true; Varbits.__f_BLAST_FURNACE_BRONZE_BAR = 941; }
    return Varbits.__f_BLAST_FURNACE_BRONZE_BAR;
  }
  static set BLAST_FURNACE_BRONZE_BAR(v) { Varbits.__f_BLAST_FURNACE_BRONZE_BAR = v; Varbits.__f_BLAST_FURNACE_BRONZE_BAR_done = true; }
  static __f_BLAST_FURNACE_IRON_BAR_done = false;
  static get BLAST_FURNACE_IRON_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_IRON_BAR_done) { Varbits.__f_BLAST_FURNACE_IRON_BAR_done = true; Varbits.__f_BLAST_FURNACE_IRON_BAR = 942; }
    return Varbits.__f_BLAST_FURNACE_IRON_BAR;
  }
  static set BLAST_FURNACE_IRON_BAR(v) { Varbits.__f_BLAST_FURNACE_IRON_BAR = v; Varbits.__f_BLAST_FURNACE_IRON_BAR_done = true; }
  static __f_BLAST_FURNACE_STEEL_BAR_done = false;
  static get BLAST_FURNACE_STEEL_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_STEEL_BAR_done) { Varbits.__f_BLAST_FURNACE_STEEL_BAR_done = true; Varbits.__f_BLAST_FURNACE_STEEL_BAR = 943; }
    return Varbits.__f_BLAST_FURNACE_STEEL_BAR;
  }
  static set BLAST_FURNACE_STEEL_BAR(v) { Varbits.__f_BLAST_FURNACE_STEEL_BAR = v; Varbits.__f_BLAST_FURNACE_STEEL_BAR_done = true; }
  static __f_BLAST_FURNACE_MITHRIL_BAR_done = false;
  static get BLAST_FURNACE_MITHRIL_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_MITHRIL_BAR_done) { Varbits.__f_BLAST_FURNACE_MITHRIL_BAR_done = true; Varbits.__f_BLAST_FURNACE_MITHRIL_BAR = 944; }
    return Varbits.__f_BLAST_FURNACE_MITHRIL_BAR;
  }
  static set BLAST_FURNACE_MITHRIL_BAR(v) { Varbits.__f_BLAST_FURNACE_MITHRIL_BAR = v; Varbits.__f_BLAST_FURNACE_MITHRIL_BAR_done = true; }
  static __f_BLAST_FURNACE_ADAMANTITE_BAR_done = false;
  static get BLAST_FURNACE_ADAMANTITE_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR_done) { Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR_done = true; Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR = 945; }
    return Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR;
  }
  static set BLAST_FURNACE_ADAMANTITE_BAR(v) { Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR = v; Varbits.__f_BLAST_FURNACE_ADAMANTITE_BAR_done = true; }
  static __f_BLAST_FURNACE_RUNITE_BAR_done = false;
  static get BLAST_FURNACE_RUNITE_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_RUNITE_BAR_done) { Varbits.__f_BLAST_FURNACE_RUNITE_BAR_done = true; Varbits.__f_BLAST_FURNACE_RUNITE_BAR = 946; }
    return Varbits.__f_BLAST_FURNACE_RUNITE_BAR;
  }
  static set BLAST_FURNACE_RUNITE_BAR(v) { Varbits.__f_BLAST_FURNACE_RUNITE_BAR = v; Varbits.__f_BLAST_FURNACE_RUNITE_BAR_done = true; }
  static __f_BLAST_FURNACE_SILVER_BAR_done = false;
  static get BLAST_FURNACE_SILVER_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_SILVER_BAR_done) { Varbits.__f_BLAST_FURNACE_SILVER_BAR_done = true; Varbits.__f_BLAST_FURNACE_SILVER_BAR = 948; }
    return Varbits.__f_BLAST_FURNACE_SILVER_BAR;
  }
  static set BLAST_FURNACE_SILVER_BAR(v) { Varbits.__f_BLAST_FURNACE_SILVER_BAR = v; Varbits.__f_BLAST_FURNACE_SILVER_BAR_done = true; }
  static __f_BLAST_FURNACE_GOLD_BAR_done = false;
  static get BLAST_FURNACE_GOLD_BAR() {
    if (!Varbits.__f_BLAST_FURNACE_GOLD_BAR_done) { Varbits.__f_BLAST_FURNACE_GOLD_BAR_done = true; Varbits.__f_BLAST_FURNACE_GOLD_BAR = 947; }
    return Varbits.__f_BLAST_FURNACE_GOLD_BAR;
  }
  static set BLAST_FURNACE_GOLD_BAR(v) { Varbits.__f_BLAST_FURNACE_GOLD_BAR = v; Varbits.__f_BLAST_FURNACE_GOLD_BAR_done = true; }
  static __f_BLAST_FURNACE_COFFER_done = false;
  static get BLAST_FURNACE_COFFER() {
    if (!Varbits.__f_BLAST_FURNACE_COFFER_done) { Varbits.__f_BLAST_FURNACE_COFFER_done = true; Varbits.__f_BLAST_FURNACE_COFFER = 5357; }
    return Varbits.__f_BLAST_FURNACE_COFFER;
  }
  static set BLAST_FURNACE_COFFER(v) { Varbits.__f_BLAST_FURNACE_COFFER = v; Varbits.__f_BLAST_FURNACE_COFFER_done = true; }
  static __f_PYRAMID_PLUNDER_ROOM_LOCATION_done = false;
  static get PYRAMID_PLUNDER_ROOM_LOCATION() {
    if (!Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION_done) { Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION_done = true; Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION = 2365; }
    return Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION;
  }
  static set PYRAMID_PLUNDER_ROOM_LOCATION(v) { Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION = v; Varbits.__f_PYRAMID_PLUNDER_ROOM_LOCATION_done = true; }
  static __f_PYRAMID_PLUNDER_TIMER_done = false;
  static get PYRAMID_PLUNDER_TIMER() {
    if (!Varbits.__f_PYRAMID_PLUNDER_TIMER_done) { Varbits.__f_PYRAMID_PLUNDER_TIMER_done = true; Varbits.__f_PYRAMID_PLUNDER_TIMER = 2375; }
    return Varbits.__f_PYRAMID_PLUNDER_TIMER;
  }
  static set PYRAMID_PLUNDER_TIMER(v) { Varbits.__f_PYRAMID_PLUNDER_TIMER = v; Varbits.__f_PYRAMID_PLUNDER_TIMER_done = true; }
  static __f_PYRAMID_PLUNDER_THIEVING_LEVEL_done = false;
  static get PYRAMID_PLUNDER_THIEVING_LEVEL() {
    if (!Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL_done) { Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL_done = true; Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL = 2376; }
    return Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL;
  }
  static set PYRAMID_PLUNDER_THIEVING_LEVEL(v) { Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL = v; Varbits.__f_PYRAMID_PLUNDER_THIEVING_LEVEL_done = true; }
  static __f_PYRAMID_PLUNDER_ROOM_done = false;
  static get PYRAMID_PLUNDER_ROOM() {
    if (!Varbits.__f_PYRAMID_PLUNDER_ROOM_done) { Varbits.__f_PYRAMID_PLUNDER_ROOM_done = true; Varbits.__f_PYRAMID_PLUNDER_ROOM = 2377; }
    return Varbits.__f_PYRAMID_PLUNDER_ROOM;
  }
  static set PYRAMID_PLUNDER_ROOM(v) { Varbits.__f_PYRAMID_PLUNDER_ROOM = v; Varbits.__f_PYRAMID_PLUNDER_ROOM_done = true; }
  static __f_BARROWS_KILLED_AHRIM_done = false;
  static get BARROWS_KILLED_AHRIM() {
    if (!Varbits.__f_BARROWS_KILLED_AHRIM_done) { Varbits.__f_BARROWS_KILLED_AHRIM_done = true; Varbits.__f_BARROWS_KILLED_AHRIM = 457; }
    return Varbits.__f_BARROWS_KILLED_AHRIM;
  }
  static set BARROWS_KILLED_AHRIM(v) { Varbits.__f_BARROWS_KILLED_AHRIM = v; Varbits.__f_BARROWS_KILLED_AHRIM_done = true; }
  static __f_BARROWS_KILLED_DHAROK_done = false;
  static get BARROWS_KILLED_DHAROK() {
    if (!Varbits.__f_BARROWS_KILLED_DHAROK_done) { Varbits.__f_BARROWS_KILLED_DHAROK_done = true; Varbits.__f_BARROWS_KILLED_DHAROK = 458; }
    return Varbits.__f_BARROWS_KILLED_DHAROK;
  }
  static set BARROWS_KILLED_DHAROK(v) { Varbits.__f_BARROWS_KILLED_DHAROK = v; Varbits.__f_BARROWS_KILLED_DHAROK_done = true; }
  static __f_BARROWS_KILLED_GUTHAN_done = false;
  static get BARROWS_KILLED_GUTHAN() {
    if (!Varbits.__f_BARROWS_KILLED_GUTHAN_done) { Varbits.__f_BARROWS_KILLED_GUTHAN_done = true; Varbits.__f_BARROWS_KILLED_GUTHAN = 459; }
    return Varbits.__f_BARROWS_KILLED_GUTHAN;
  }
  static set BARROWS_KILLED_GUTHAN(v) { Varbits.__f_BARROWS_KILLED_GUTHAN = v; Varbits.__f_BARROWS_KILLED_GUTHAN_done = true; }
  static __f_BARROWS_KILLED_KARIL_done = false;
  static get BARROWS_KILLED_KARIL() {
    if (!Varbits.__f_BARROWS_KILLED_KARIL_done) { Varbits.__f_BARROWS_KILLED_KARIL_done = true; Varbits.__f_BARROWS_KILLED_KARIL = 460; }
    return Varbits.__f_BARROWS_KILLED_KARIL;
  }
  static set BARROWS_KILLED_KARIL(v) { Varbits.__f_BARROWS_KILLED_KARIL = v; Varbits.__f_BARROWS_KILLED_KARIL_done = true; }
  static __f_BARROWS_KILLED_TORAG_done = false;
  static get BARROWS_KILLED_TORAG() {
    if (!Varbits.__f_BARROWS_KILLED_TORAG_done) { Varbits.__f_BARROWS_KILLED_TORAG_done = true; Varbits.__f_BARROWS_KILLED_TORAG = 461; }
    return Varbits.__f_BARROWS_KILLED_TORAG;
  }
  static set BARROWS_KILLED_TORAG(v) { Varbits.__f_BARROWS_KILLED_TORAG = v; Varbits.__f_BARROWS_KILLED_TORAG_done = true; }
  static __f_BARROWS_KILLED_VERAC_done = false;
  static get BARROWS_KILLED_VERAC() {
    if (!Varbits.__f_BARROWS_KILLED_VERAC_done) { Varbits.__f_BARROWS_KILLED_VERAC_done = true; Varbits.__f_BARROWS_KILLED_VERAC = 462; }
    return Varbits.__f_BARROWS_KILLED_VERAC;
  }
  static set BARROWS_KILLED_VERAC(v) { Varbits.__f_BARROWS_KILLED_VERAC = v; Varbits.__f_BARROWS_KILLED_VERAC_done = true; }
  static __f_BARROWS_REWARD_POTENTIAL_done = false;
  static get BARROWS_REWARD_POTENTIAL() {
    if (!Varbits.__f_BARROWS_REWARD_POTENTIAL_done) { Varbits.__f_BARROWS_REWARD_POTENTIAL_done = true; Varbits.__f_BARROWS_REWARD_POTENTIAL = 463; }
    return Varbits.__f_BARROWS_REWARD_POTENTIAL;
  }
  static set BARROWS_REWARD_POTENTIAL(v) { Varbits.__f_BARROWS_REWARD_POTENTIAL = v; Varbits.__f_BARROWS_REWARD_POTENTIAL_done = true; }
  static __f_BARROWS_NPCS_SLAIN_done = false;
  static get BARROWS_NPCS_SLAIN() {
    if (!Varbits.__f_BARROWS_NPCS_SLAIN_done) { Varbits.__f_BARROWS_NPCS_SLAIN_done = true; Varbits.__f_BARROWS_NPCS_SLAIN = 464; }
    return Varbits.__f_BARROWS_NPCS_SLAIN;
  }
  static set BARROWS_NPCS_SLAIN(v) { Varbits.__f_BARROWS_NPCS_SLAIN = v; Varbits.__f_BARROWS_NPCS_SLAIN_done = true; }
  static __f_SPICY_STEW_RED_SPICES_done = false;
  static get SPICY_STEW_RED_SPICES() {
    if (!Varbits.__f_SPICY_STEW_RED_SPICES_done) { Varbits.__f_SPICY_STEW_RED_SPICES_done = true; Varbits.__f_SPICY_STEW_RED_SPICES = 1879; }
    return Varbits.__f_SPICY_STEW_RED_SPICES;
  }
  static set SPICY_STEW_RED_SPICES(v) { Varbits.__f_SPICY_STEW_RED_SPICES = v; Varbits.__f_SPICY_STEW_RED_SPICES_done = true; }
  static __f_SPICY_STEW_YELLOW_SPICES_done = false;
  static get SPICY_STEW_YELLOW_SPICES() {
    if (!Varbits.__f_SPICY_STEW_YELLOW_SPICES_done) { Varbits.__f_SPICY_STEW_YELLOW_SPICES_done = true; Varbits.__f_SPICY_STEW_YELLOW_SPICES = 1880; }
    return Varbits.__f_SPICY_STEW_YELLOW_SPICES;
  }
  static set SPICY_STEW_YELLOW_SPICES(v) { Varbits.__f_SPICY_STEW_YELLOW_SPICES = v; Varbits.__f_SPICY_STEW_YELLOW_SPICES_done = true; }
  static __f_SPICY_STEW_BROWN_SPICES_done = false;
  static get SPICY_STEW_BROWN_SPICES() {
    if (!Varbits.__f_SPICY_STEW_BROWN_SPICES_done) { Varbits.__f_SPICY_STEW_BROWN_SPICES_done = true; Varbits.__f_SPICY_STEW_BROWN_SPICES = 1881; }
    return Varbits.__f_SPICY_STEW_BROWN_SPICES;
  }
  static set SPICY_STEW_BROWN_SPICES(v) { Varbits.__f_SPICY_STEW_BROWN_SPICES = v; Varbits.__f_SPICY_STEW_BROWN_SPICES_done = true; }
  static __f_SPICY_STEW_ORANGE_SPICES_done = false;
  static get SPICY_STEW_ORANGE_SPICES() {
    if (!Varbits.__f_SPICY_STEW_ORANGE_SPICES_done) { Varbits.__f_SPICY_STEW_ORANGE_SPICES_done = true; Varbits.__f_SPICY_STEW_ORANGE_SPICES = 1882; }
    return Varbits.__f_SPICY_STEW_ORANGE_SPICES;
  }
  static set SPICY_STEW_ORANGE_SPICES(v) { Varbits.__f_SPICY_STEW_ORANGE_SPICES = v; Varbits.__f_SPICY_STEW_ORANGE_SPICES_done = true; }
  static __f_MULTICOMBAT_AREA_done = false;
  static get MULTICOMBAT_AREA() {
    if (!Varbits.__f_MULTICOMBAT_AREA_done) { Varbits.__f_MULTICOMBAT_AREA_done = true; Varbits.__f_MULTICOMBAT_AREA = 4605; }
    return Varbits.__f_MULTICOMBAT_AREA;
  }
  static set MULTICOMBAT_AREA(v) { Varbits.__f_MULTICOMBAT_AREA = v; Varbits.__f_MULTICOMBAT_AREA_done = true; }
  static __f_KINGDOM_APPROVAL_done = false;
  static get KINGDOM_APPROVAL() {
    if (!Varbits.__f_KINGDOM_APPROVAL_done) { Varbits.__f_KINGDOM_APPROVAL_done = true; Varbits.__f_KINGDOM_APPROVAL = 72; }
    return Varbits.__f_KINGDOM_APPROVAL;
  }
  static set KINGDOM_APPROVAL(v) { Varbits.__f_KINGDOM_APPROVAL = v; Varbits.__f_KINGDOM_APPROVAL_done = true; }
  static __f_KINGDOM_COFFER_done = false;
  static get KINGDOM_COFFER() {
    if (!Varbits.__f_KINGDOM_COFFER_done) { Varbits.__f_KINGDOM_COFFER_done = true; Varbits.__f_KINGDOM_COFFER = 74; }
    return Varbits.__f_KINGDOM_COFFER;
  }
  static set KINGDOM_COFFER(v) { Varbits.__f_KINGDOM_COFFER = v; Varbits.__f_KINGDOM_COFFER_done = true; }
  static __f_QUEST_THE_HAND_IN_THE_SAND_done = false;
  static get QUEST_THE_HAND_IN_THE_SAND() {
    if (!Varbits.__f_QUEST_THE_HAND_IN_THE_SAND_done) { Varbits.__f_QUEST_THE_HAND_IN_THE_SAND_done = true; Varbits.__f_QUEST_THE_HAND_IN_THE_SAND = 1527; }
    return Varbits.__f_QUEST_THE_HAND_IN_THE_SAND;
  }
  static set QUEST_THE_HAND_IN_THE_SAND(v) { Varbits.__f_QUEST_THE_HAND_IN_THE_SAND = v; Varbits.__f_QUEST_THE_HAND_IN_THE_SAND_done = true; }
  static __f_QUEST_DS2_done = false;
  static get QUEST_DS2() {
    if (!Varbits.__f_QUEST_DS2_done) { Varbits.__f_QUEST_DS2_done = true; Varbits.__f_QUEST_DS2 = 6104; }
    return Varbits.__f_QUEST_DS2;
  }
  static set QUEST_DS2(v) { Varbits.__f_QUEST_DS2 = v; Varbits.__f_QUEST_DS2_done = true; }
  static __f_DAILY_HERB_BOXES_COLLECTED_done = false;
  static get DAILY_HERB_BOXES_COLLECTED() {
    if (!Varbits.__f_DAILY_HERB_BOXES_COLLECTED_done) { Varbits.__f_DAILY_HERB_BOXES_COLLECTED_done = true; Varbits.__f_DAILY_HERB_BOXES_COLLECTED = 3961; }
    return Varbits.__f_DAILY_HERB_BOXES_COLLECTED;
  }
  static set DAILY_HERB_BOXES_COLLECTED(v) { Varbits.__f_DAILY_HERB_BOXES_COLLECTED = v; Varbits.__f_DAILY_HERB_BOXES_COLLECTED_done = true; }
  static __f_DAILY_STAVES_COLLECTED_done = false;
  static get DAILY_STAVES_COLLECTED() {
    if (!Varbits.__f_DAILY_STAVES_COLLECTED_done) { Varbits.__f_DAILY_STAVES_COLLECTED_done = true; Varbits.__f_DAILY_STAVES_COLLECTED = 4539; }
    return Varbits.__f_DAILY_STAVES_COLLECTED;
  }
  static set DAILY_STAVES_COLLECTED(v) { Varbits.__f_DAILY_STAVES_COLLECTED = v; Varbits.__f_DAILY_STAVES_COLLECTED_done = true; }
  static __f_DAILY_ESSENCE_COLLECTED_done = false;
  static get DAILY_ESSENCE_COLLECTED() {
    if (!Varbits.__f_DAILY_ESSENCE_COLLECTED_done) { Varbits.__f_DAILY_ESSENCE_COLLECTED_done = true; Varbits.__f_DAILY_ESSENCE_COLLECTED = 4547; }
    return Varbits.__f_DAILY_ESSENCE_COLLECTED;
  }
  static set DAILY_ESSENCE_COLLECTED(v) { Varbits.__f_DAILY_ESSENCE_COLLECTED = v; Varbits.__f_DAILY_ESSENCE_COLLECTED_done = true; }
  static __f_DAILY_RUNES_COLLECTED_done = false;
  static get DAILY_RUNES_COLLECTED() {
    if (!Varbits.__f_DAILY_RUNES_COLLECTED_done) { Varbits.__f_DAILY_RUNES_COLLECTED_done = true; Varbits.__f_DAILY_RUNES_COLLECTED = 4540; }
    return Varbits.__f_DAILY_RUNES_COLLECTED;
  }
  static set DAILY_RUNES_COLLECTED(v) { Varbits.__f_DAILY_RUNES_COLLECTED = v; Varbits.__f_DAILY_RUNES_COLLECTED_done = true; }
  static __f_DAILY_SAND_COLLECTED_done = false;
  static get DAILY_SAND_COLLECTED() {
    if (!Varbits.__f_DAILY_SAND_COLLECTED_done) { Varbits.__f_DAILY_SAND_COLLECTED_done = true; Varbits.__f_DAILY_SAND_COLLECTED = 4549; }
    return Varbits.__f_DAILY_SAND_COLLECTED;
  }
  static set DAILY_SAND_COLLECTED(v) { Varbits.__f_DAILY_SAND_COLLECTED = v; Varbits.__f_DAILY_SAND_COLLECTED_done = true; }
  static __f_DAILY_FLAX_STATE_done = false;
  static get DAILY_FLAX_STATE() {
    if (!Varbits.__f_DAILY_FLAX_STATE_done) { Varbits.__f_DAILY_FLAX_STATE_done = true; Varbits.__f_DAILY_FLAX_STATE = 4559; }
    return Varbits.__f_DAILY_FLAX_STATE;
  }
  static set DAILY_FLAX_STATE(v) { Varbits.__f_DAILY_FLAX_STATE = v; Varbits.__f_DAILY_FLAX_STATE_done = true; }
  static __f_DAILY_ARROWS_STATE_done = false;
  static get DAILY_ARROWS_STATE() {
    if (!Varbits.__f_DAILY_ARROWS_STATE_done) { Varbits.__f_DAILY_ARROWS_STATE_done = true; Varbits.__f_DAILY_ARROWS_STATE = 4563; }
    return Varbits.__f_DAILY_ARROWS_STATE;
  }
  static set DAILY_ARROWS_STATE(v) { Varbits.__f_DAILY_ARROWS_STATE = v; Varbits.__f_DAILY_ARROWS_STATE_done = true; }
  static __f_DAILY_BONEMEAL_STATE_done = false;
  static get DAILY_BONEMEAL_STATE() {
    if (!Varbits.__f_DAILY_BONEMEAL_STATE_done) { Varbits.__f_DAILY_BONEMEAL_STATE_done = true; Varbits.__f_DAILY_BONEMEAL_STATE = 4543; }
    return Varbits.__f_DAILY_BONEMEAL_STATE;
  }
  static set DAILY_BONEMEAL_STATE(v) { Varbits.__f_DAILY_BONEMEAL_STATE = v; Varbits.__f_DAILY_BONEMEAL_STATE_done = true; }
  static __f_DAILY_DYNAMITE_COLLECTED_done = false;
  static get DAILY_DYNAMITE_COLLECTED() {
    if (!Varbits.__f_DAILY_DYNAMITE_COLLECTED_done) { Varbits.__f_DAILY_DYNAMITE_COLLECTED_done = true; Varbits.__f_DAILY_DYNAMITE_COLLECTED = 7939; }
    return Varbits.__f_DAILY_DYNAMITE_COLLECTED;
  }
  static set DAILY_DYNAMITE_COLLECTED(v) { Varbits.__f_DAILY_DYNAMITE_COLLECTED = v; Varbits.__f_DAILY_DYNAMITE_COLLECTED_done = true; }
  static __f_FAIR_RING_LAST_DESTINATION_done = false;
  static get FAIR_RING_LAST_DESTINATION() {
    if (!Varbits.__f_FAIR_RING_LAST_DESTINATION_done) { Varbits.__f_FAIR_RING_LAST_DESTINATION_done = true; Varbits.__f_FAIR_RING_LAST_DESTINATION = 5374; }
    return Varbits.__f_FAIR_RING_LAST_DESTINATION;
  }
  static set FAIR_RING_LAST_DESTINATION(v) { Varbits.__f_FAIR_RING_LAST_DESTINATION = v; Varbits.__f_FAIR_RING_LAST_DESTINATION_done = true; }
  static __f_FAIRY_RING_DIAL_ADCB_done = false;
  static get FAIRY_RING_DIAL_ADCB() {
    if (!Varbits.__f_FAIRY_RING_DIAL_ADCB_done) { Varbits.__f_FAIRY_RING_DIAL_ADCB_done = true; Varbits.__f_FAIRY_RING_DIAL_ADCB = 3985; }
    return Varbits.__f_FAIRY_RING_DIAL_ADCB;
  }
  static set FAIRY_RING_DIAL_ADCB(v) { Varbits.__f_FAIRY_RING_DIAL_ADCB = v; Varbits.__f_FAIRY_RING_DIAL_ADCB_done = true; }
  static __f_FAIRY_RIGH_DIAL_ILJK_done = false;
  static get FAIRY_RIGH_DIAL_ILJK() {
    if (!Varbits.__f_FAIRY_RIGH_DIAL_ILJK_done) { Varbits.__f_FAIRY_RIGH_DIAL_ILJK_done = true; Varbits.__f_FAIRY_RIGH_DIAL_ILJK = 3986; }
    return Varbits.__f_FAIRY_RIGH_DIAL_ILJK;
  }
  static set FAIRY_RIGH_DIAL_ILJK(v) { Varbits.__f_FAIRY_RIGH_DIAL_ILJK = v; Varbits.__f_FAIRY_RIGH_DIAL_ILJK_done = true; }
  static __f_FAIRY_RING_DIAL_PSRQ_done = false;
  static get FAIRY_RING_DIAL_PSRQ() {
    if (!Varbits.__f_FAIRY_RING_DIAL_PSRQ_done) { Varbits.__f_FAIRY_RING_DIAL_PSRQ_done = true; Varbits.__f_FAIRY_RING_DIAL_PSRQ = 3987; }
    return Varbits.__f_FAIRY_RING_DIAL_PSRQ;
  }
  static set FAIRY_RING_DIAL_PSRQ(v) { Varbits.__f_FAIRY_RING_DIAL_PSRQ = v; Varbits.__f_FAIRY_RING_DIAL_PSRQ_done = true; }
  static __f_FARMING_4771_done = false;
  static get FARMING_4771() {
    if (!Varbits.__f_FARMING_4771_done) { Varbits.__f_FARMING_4771_done = true; Varbits.__f_FARMING_4771 = 4771; }
    return Varbits.__f_FARMING_4771;
  }
  static set FARMING_4771(v) { Varbits.__f_FARMING_4771 = v; Varbits.__f_FARMING_4771_done = true; }
  static __f_FARMING_4772_done = false;
  static get FARMING_4772() {
    if (!Varbits.__f_FARMING_4772_done) { Varbits.__f_FARMING_4772_done = true; Varbits.__f_FARMING_4772 = 4772; }
    return Varbits.__f_FARMING_4772;
  }
  static set FARMING_4772(v) { Varbits.__f_FARMING_4772 = v; Varbits.__f_FARMING_4772_done = true; }
  static __f_FARMING_4773_done = false;
  static get FARMING_4773() {
    if (!Varbits.__f_FARMING_4773_done) { Varbits.__f_FARMING_4773_done = true; Varbits.__f_FARMING_4773 = 4773; }
    return Varbits.__f_FARMING_4773;
  }
  static set FARMING_4773(v) { Varbits.__f_FARMING_4773 = v; Varbits.__f_FARMING_4773_done = true; }
  static __f_FARMING_4774_done = false;
  static get FARMING_4774() {
    if (!Varbits.__f_FARMING_4774_done) { Varbits.__f_FARMING_4774_done = true; Varbits.__f_FARMING_4774 = 4774; }
    return Varbits.__f_FARMING_4774;
  }
  static set FARMING_4774(v) { Varbits.__f_FARMING_4774 = v; Varbits.__f_FARMING_4774_done = true; }
  static __f_FARMING_4775_done = false;
  static get FARMING_4775() {
    if (!Varbits.__f_FARMING_4775_done) { Varbits.__f_FARMING_4775_done = true; Varbits.__f_FARMING_4775 = 4775; }
    return Varbits.__f_FARMING_4775;
  }
  static set FARMING_4775(v) { Varbits.__f_FARMING_4775 = v; Varbits.__f_FARMING_4775_done = true; }
  static __f_FARMING_7904_done = false;
  static get FARMING_7904() {
    if (!Varbits.__f_FARMING_7904_done) { Varbits.__f_FARMING_7904_done = true; Varbits.__f_FARMING_7904 = 7904; }
    return Varbits.__f_FARMING_7904;
  }
  static set FARMING_7904(v) { Varbits.__f_FARMING_7904 = v; Varbits.__f_FARMING_7904_done = true; }
  static __f_FARMING_7905_done = false;
  static get FARMING_7905() {
    if (!Varbits.__f_FARMING_7905_done) { Varbits.__f_FARMING_7905_done = true; Varbits.__f_FARMING_7905 = 7905; }
    return Varbits.__f_FARMING_7905;
  }
  static set FARMING_7905(v) { Varbits.__f_FARMING_7905 = v; Varbits.__f_FARMING_7905_done = true; }
  static __f_FARMING_7906_done = false;
  static get FARMING_7906() {
    if (!Varbits.__f_FARMING_7906_done) { Varbits.__f_FARMING_7906_done = true; Varbits.__f_FARMING_7906 = 7906; }
    return Varbits.__f_FARMING_7906;
  }
  static set FARMING_7906(v) { Varbits.__f_FARMING_7906 = v; Varbits.__f_FARMING_7906_done = true; }
  static __f_FARMING_7907_done = false;
  static get FARMING_7907() {
    if (!Varbits.__f_FARMING_7907_done) { Varbits.__f_FARMING_7907_done = true; Varbits.__f_FARMING_7907 = 7907; }
    return Varbits.__f_FARMING_7907;
  }
  static set FARMING_7907(v) { Varbits.__f_FARMING_7907 = v; Varbits.__f_FARMING_7907_done = true; }
  static __f_FARMING_7908_done = false;
  static get FARMING_7908() {
    if (!Varbits.__f_FARMING_7908_done) { Varbits.__f_FARMING_7908_done = true; Varbits.__f_FARMING_7908 = 7908; }
    return Varbits.__f_FARMING_7908;
  }
  static set FARMING_7908(v) { Varbits.__f_FARMING_7908 = v; Varbits.__f_FARMING_7908_done = true; }
  static __f_FARMING_7909_done = false;
  static get FARMING_7909() {
    if (!Varbits.__f_FARMING_7909_done) { Varbits.__f_FARMING_7909_done = true; Varbits.__f_FARMING_7909 = 7909; }
    return Varbits.__f_FARMING_7909;
  }
  static set FARMING_7909(v) { Varbits.__f_FARMING_7909 = v; Varbits.__f_FARMING_7909_done = true; }
  static __f_FARMING_7910_done = false;
  static get FARMING_7910() {
    if (!Varbits.__f_FARMING_7910_done) { Varbits.__f_FARMING_7910_done = true; Varbits.__f_FARMING_7910 = 7910; }
    return Varbits.__f_FARMING_7910;
  }
  static set FARMING_7910(v) { Varbits.__f_FARMING_7910 = v; Varbits.__f_FARMING_7910_done = true; }
  static __f_FARMING_7911_done = false;
  static get FARMING_7911() {
    if (!Varbits.__f_FARMING_7911_done) { Varbits.__f_FARMING_7911_done = true; Varbits.__f_FARMING_7911 = 7911; }
    return Varbits.__f_FARMING_7911;
  }
  static set FARMING_7911(v) { Varbits.__f_FARMING_7911 = v; Varbits.__f_FARMING_7911_done = true; }
  static __f_FARMING_7912_done = false;
  static get FARMING_7912() {
    if (!Varbits.__f_FARMING_7912_done) { Varbits.__f_FARMING_7912_done = true; Varbits.__f_FARMING_7912 = 7912; }
    return Varbits.__f_FARMING_7912;
  }
  static set FARMING_7912(v) { Varbits.__f_FARMING_7912 = v; Varbits.__f_FARMING_7912_done = true; }
  static __f_GRAPES_4953_done = false;
  static get GRAPES_4953() {
    if (!Varbits.__f_GRAPES_4953_done) { Varbits.__f_GRAPES_4953_done = true; Varbits.__f_GRAPES_4953 = 4953; }
    return Varbits.__f_GRAPES_4953;
  }
  static set GRAPES_4953(v) { Varbits.__f_GRAPES_4953 = v; Varbits.__f_GRAPES_4953_done = true; }
  static __f_GRAPES_4954_done = false;
  static get GRAPES_4954() {
    if (!Varbits.__f_GRAPES_4954_done) { Varbits.__f_GRAPES_4954_done = true; Varbits.__f_GRAPES_4954 = 4954; }
    return Varbits.__f_GRAPES_4954;
  }
  static set GRAPES_4954(v) { Varbits.__f_GRAPES_4954 = v; Varbits.__f_GRAPES_4954_done = true; }
  static __f_GRAPES_4955_done = false;
  static get GRAPES_4955() {
    if (!Varbits.__f_GRAPES_4955_done) { Varbits.__f_GRAPES_4955_done = true; Varbits.__f_GRAPES_4955 = 4955; }
    return Varbits.__f_GRAPES_4955;
  }
  static set GRAPES_4955(v) { Varbits.__f_GRAPES_4955 = v; Varbits.__f_GRAPES_4955_done = true; }
  static __f_GRAPES_4956_done = false;
  static get GRAPES_4956() {
    if (!Varbits.__f_GRAPES_4956_done) { Varbits.__f_GRAPES_4956_done = true; Varbits.__f_GRAPES_4956 = 4956; }
    return Varbits.__f_GRAPES_4956;
  }
  static set GRAPES_4956(v) { Varbits.__f_GRAPES_4956 = v; Varbits.__f_GRAPES_4956_done = true; }
  static __f_GRAPES_4957_done = false;
  static get GRAPES_4957() {
    if (!Varbits.__f_GRAPES_4957_done) { Varbits.__f_GRAPES_4957_done = true; Varbits.__f_GRAPES_4957 = 4957; }
    return Varbits.__f_GRAPES_4957;
  }
  static set GRAPES_4957(v) { Varbits.__f_GRAPES_4957 = v; Varbits.__f_GRAPES_4957_done = true; }
  static __f_GRAPES_4958_done = false;
  static get GRAPES_4958() {
    if (!Varbits.__f_GRAPES_4958_done) { Varbits.__f_GRAPES_4958_done = true; Varbits.__f_GRAPES_4958 = 4958; }
    return Varbits.__f_GRAPES_4958;
  }
  static set GRAPES_4958(v) { Varbits.__f_GRAPES_4958 = v; Varbits.__f_GRAPES_4958_done = true; }
  static __f_GRAPES_4959_done = false;
  static get GRAPES_4959() {
    if (!Varbits.__f_GRAPES_4959_done) { Varbits.__f_GRAPES_4959_done = true; Varbits.__f_GRAPES_4959 = 4959; }
    return Varbits.__f_GRAPES_4959;
  }
  static set GRAPES_4959(v) { Varbits.__f_GRAPES_4959 = v; Varbits.__f_GRAPES_4959_done = true; }
  static __f_GRAPES_4960_done = false;
  static get GRAPES_4960() {
    if (!Varbits.__f_GRAPES_4960_done) { Varbits.__f_GRAPES_4960_done = true; Varbits.__f_GRAPES_4960 = 4960; }
    return Varbits.__f_GRAPES_4960;
  }
  static set GRAPES_4960(v) { Varbits.__f_GRAPES_4960 = v; Varbits.__f_GRAPES_4960_done = true; }
  static __f_GRAPES_4961_done = false;
  static get GRAPES_4961() {
    if (!Varbits.__f_GRAPES_4961_done) { Varbits.__f_GRAPES_4961_done = true; Varbits.__f_GRAPES_4961 = 4961; }
    return Varbits.__f_GRAPES_4961;
  }
  static set GRAPES_4961(v) { Varbits.__f_GRAPES_4961 = v; Varbits.__f_GRAPES_4961_done = true; }
  static __f_GRAPES_4962_done = false;
  static get GRAPES_4962() {
    if (!Varbits.__f_GRAPES_4962_done) { Varbits.__f_GRAPES_4962_done = true; Varbits.__f_GRAPES_4962 = 4962; }
    return Varbits.__f_GRAPES_4962;
  }
  static set GRAPES_4962(v) { Varbits.__f_GRAPES_4962 = v; Varbits.__f_GRAPES_4962_done = true; }
  static __f_GRAPES_4963_done = false;
  static get GRAPES_4963() {
    if (!Varbits.__f_GRAPES_4963_done) { Varbits.__f_GRAPES_4963_done = true; Varbits.__f_GRAPES_4963 = 4963; }
    return Varbits.__f_GRAPES_4963;
  }
  static set GRAPES_4963(v) { Varbits.__f_GRAPES_4963 = v; Varbits.__f_GRAPES_4963_done = true; }
  static __f_GRAPES_4964_done = false;
  static get GRAPES_4964() {
    if (!Varbits.__f_GRAPES_4964_done) { Varbits.__f_GRAPES_4964_done = true; Varbits.__f_GRAPES_4964 = 4964; }
    return Varbits.__f_GRAPES_4964;
  }
  static set GRAPES_4964(v) { Varbits.__f_GRAPES_4964 = v; Varbits.__f_GRAPES_4964_done = true; }
  static __f_AUTOWEED_done = false;
  static get AUTOWEED() {
    if (!Varbits.__f_AUTOWEED_done) { Varbits.__f_AUTOWEED_done = true; Varbits.__f_AUTOWEED = 5557; }
    return Varbits.__f_AUTOWEED;
  }
  static set AUTOWEED(v) { Varbits.__f_AUTOWEED = v; Varbits.__f_AUTOWEED_done = true; }
  static __f_ACCOUNT_TYPE_done = false;
  static get ACCOUNT_TYPE() {
    if (!Varbits.__f_ACCOUNT_TYPE_done) { Varbits.__f_ACCOUNT_TYPE_done = true; Varbits.__f_ACCOUNT_TYPE = 1777; }
    return Varbits.__f_ACCOUNT_TYPE;
  }
  static set ACCOUNT_TYPE(v) { Varbits.__f_ACCOUNT_TYPE = v; Varbits.__f_ACCOUNT_TYPE_done = true; }
  static __f_OXYGEN_LEVEL_done = false;
  static get OXYGEN_LEVEL() {
    if (!Varbits.__f_OXYGEN_LEVEL_done) { Varbits.__f_OXYGEN_LEVEL_done = true; Varbits.__f_OXYGEN_LEVEL = 5811; }
    return Varbits.__f_OXYGEN_LEVEL;
  }
  static set OXYGEN_LEVEL(v) { Varbits.__f_OXYGEN_LEVEL = v; Varbits.__f_OXYGEN_LEVEL_done = true; }
  static __f_NORTH_NET_STATUS_done = false;
  static get NORTH_NET_STATUS() {
    if (!Varbits.__f_NORTH_NET_STATUS_done) { Varbits.__f_NORTH_NET_STATUS_done = true; Varbits.__f_NORTH_NET_STATUS = 5812; }
    return Varbits.__f_NORTH_NET_STATUS;
  }
  static set NORTH_NET_STATUS(v) { Varbits.__f_NORTH_NET_STATUS = v; Varbits.__f_NORTH_NET_STATUS_done = true; }
  static __f_SOUTH_NET_STATUS_done = false;
  static get SOUTH_NET_STATUS() {
    if (!Varbits.__f_SOUTH_NET_STATUS_done) { Varbits.__f_SOUTH_NET_STATUS_done = true; Varbits.__f_SOUTH_NET_STATUS = 5814; }
    return Varbits.__f_SOUTH_NET_STATUS;
  }
  static set SOUTH_NET_STATUS(v) { Varbits.__f_SOUTH_NET_STATUS = v; Varbits.__f_SOUTH_NET_STATUS_done = true; }
  static __f_NORTH_NET_CATCH_COUNT_done = false;
  static get NORTH_NET_CATCH_COUNT() {
    if (!Varbits.__f_NORTH_NET_CATCH_COUNT_done) { Varbits.__f_NORTH_NET_CATCH_COUNT_done = true; Varbits.__f_NORTH_NET_CATCH_COUNT = 5813; }
    return Varbits.__f_NORTH_NET_CATCH_COUNT;
  }
  static set NORTH_NET_CATCH_COUNT(v) { Varbits.__f_NORTH_NET_CATCH_COUNT = v; Varbits.__f_NORTH_NET_CATCH_COUNT_done = true; }
  static __f_SOUTH_NET_CATCH_COUNT_done = false;
  static get SOUTH_NET_CATCH_COUNT() {
    if (!Varbits.__f_SOUTH_NET_CATCH_COUNT_done) { Varbits.__f_SOUTH_NET_CATCH_COUNT_done = true; Varbits.__f_SOUTH_NET_CATCH_COUNT = 5815; }
    return Varbits.__f_SOUTH_NET_CATCH_COUNT;
  }
  static set SOUTH_NET_CATCH_COUNT(v) { Varbits.__f_SOUTH_NET_CATCH_COUNT = v; Varbits.__f_SOUTH_NET_CATCH_COUNT_done = true; }
  static __f_DRIFT_NET_COLLECT_done = false;
  static get DRIFT_NET_COLLECT() {
    if (!Varbits.__f_DRIFT_NET_COLLECT_done) { Varbits.__f_DRIFT_NET_COLLECT_done = true; Varbits.__f_DRIFT_NET_COLLECT = 5933; }
    return Varbits.__f_DRIFT_NET_COLLECT;
  }
  static set DRIFT_NET_COLLECT(v) { Varbits.__f_DRIFT_NET_COLLECT = v; Varbits.__f_DRIFT_NET_COLLECT_done = true; }
  static __f_CORP_DAMAGE_done = false;
  static get CORP_DAMAGE() {
    if (!Varbits.__f_CORP_DAMAGE_done) { Varbits.__f_CORP_DAMAGE_done = true; Varbits.__f_CORP_DAMAGE = 999; }
    return Varbits.__f_CORP_DAMAGE;
  }
  static set CORP_DAMAGE(v) { Varbits.__f_CORP_DAMAGE = v; Varbits.__f_CORP_DAMAGE_done = true; }
  static __f_SUPERIOR_ENABLED_done = false;
  static get SUPERIOR_ENABLED() {
    if (!Varbits.__f_SUPERIOR_ENABLED_done) { Varbits.__f_SUPERIOR_ENABLED_done = true; Varbits.__f_SUPERIOR_ENABLED = 5362; }
    return Varbits.__f_SUPERIOR_ENABLED;
  }
  static set SUPERIOR_ENABLED(v) { Varbits.__f_SUPERIOR_ENABLED = v; Varbits.__f_SUPERIOR_ENABLED_done = true; }
  static __f_FOSSIL_ISLAND_WYVERN_DISABLE_done = false;
  static get FOSSIL_ISLAND_WYVERN_DISABLE() {
    if (!Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE_done) { Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE_done = true; Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE = 6251; }
    return Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE;
  }
  static set FOSSIL_ISLAND_WYVERN_DISABLE(v) { Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE = v; Varbits.__f_FOSSIL_ISLAND_WYVERN_DISABLE_done = true; }
  static __f_BANK_REARRANGE_MODE_done = false;
  static get BANK_REARRANGE_MODE() {
    if (!Varbits.__f_BANK_REARRANGE_MODE_done) { Varbits.__f_BANK_REARRANGE_MODE_done = true; Varbits.__f_BANK_REARRANGE_MODE = 3959; }
    return Varbits.__f_BANK_REARRANGE_MODE;
  }
  static set BANK_REARRANGE_MODE(v) { Varbits.__f_BANK_REARRANGE_MODE = v; Varbits.__f_BANK_REARRANGE_MODE_done = true; }
  static __f_CURRENT_BANK_TAB_done = false;
  static get CURRENT_BANK_TAB() {
    if (!Varbits.__f_CURRENT_BANK_TAB_done) { Varbits.__f_CURRENT_BANK_TAB_done = true; Varbits.__f_CURRENT_BANK_TAB = 4150; }
    return Varbits.__f_CURRENT_BANK_TAB;
  }
  static set CURRENT_BANK_TAB(v) { Varbits.__f_CURRENT_BANK_TAB = v; Varbits.__f_CURRENT_BANK_TAB_done = true; }
  static __f_BANK_QUANTITY_TYPE_done = false;
  static get BANK_QUANTITY_TYPE() {
    if (!Varbits.__f_BANK_QUANTITY_TYPE_done) { Varbits.__f_BANK_QUANTITY_TYPE_done = true; Varbits.__f_BANK_QUANTITY_TYPE = 6590; }
    return Varbits.__f_BANK_QUANTITY_TYPE;
  }
  static set BANK_QUANTITY_TYPE(v) { Varbits.__f_BANK_QUANTITY_TYPE = v; Varbits.__f_BANK_QUANTITY_TYPE_done = true; }
  static __f_BANK_REQUESTEDQUANTITY_done = false;
  static get BANK_REQUESTEDQUANTITY() {
    if (!Varbits.__f_BANK_REQUESTEDQUANTITY_done) { Varbits.__f_BANK_REQUESTEDQUANTITY_done = true; Varbits.__f_BANK_REQUESTEDQUANTITY = 3960; }
    return Varbits.__f_BANK_REQUESTEDQUANTITY;
  }
  static set BANK_REQUESTEDQUANTITY(v) { Varbits.__f_BANK_REQUESTEDQUANTITY = v; Varbits.__f_BANK_REQUESTEDQUANTITY_done = true; }
  static __f_BANK_LEAVEPLACEHOLDERS_done = false;
  static get BANK_LEAVEPLACEHOLDERS() {
    if (!Varbits.__f_BANK_LEAVEPLACEHOLDERS_done) { Varbits.__f_BANK_LEAVEPLACEHOLDERS_done = true; Varbits.__f_BANK_LEAVEPLACEHOLDERS = 3755; }
    return Varbits.__f_BANK_LEAVEPLACEHOLDERS;
  }
  static set BANK_LEAVEPLACEHOLDERS(v) { Varbits.__f_BANK_LEAVEPLACEHOLDERS = v; Varbits.__f_BANK_LEAVEPLACEHOLDERS_done = true; }
  static __f_BANK_ITEM_OPTIONS_done = false;
  static get BANK_ITEM_OPTIONS() {
    if (!Varbits.__f_BANK_ITEM_OPTIONS_done) { Varbits.__f_BANK_ITEM_OPTIONS_done = true; Varbits.__f_BANK_ITEM_OPTIONS = 16125; }
    return Varbits.__f_BANK_ITEM_OPTIONS;
  }
  static set BANK_ITEM_OPTIONS(v) { Varbits.__f_BANK_ITEM_OPTIONS = v; Varbits.__f_BANK_ITEM_OPTIONS_done = true; }
  static __f_WORLDHOPPER_FAVORITE_1_done = false;
  static get WORLDHOPPER_FAVORITE_1() {
    if (!Varbits.__f_WORLDHOPPER_FAVORITE_1_done) { Varbits.__f_WORLDHOPPER_FAVORITE_1_done = true; Varbits.__f_WORLDHOPPER_FAVORITE_1 = 4597; }
    return Varbits.__f_WORLDHOPPER_FAVORITE_1;
  }
  static set WORLDHOPPER_FAVORITE_1(v) { Varbits.__f_WORLDHOPPER_FAVORITE_1 = v; Varbits.__f_WORLDHOPPER_FAVORITE_1_done = true; }
  static __f_WORLDHOPPER_FAVORITE_2_done = false;
  static get WORLDHOPPER_FAVORITE_2() {
    if (!Varbits.__f_WORLDHOPPER_FAVORITE_2_done) { Varbits.__f_WORLDHOPPER_FAVORITE_2_done = true; Varbits.__f_WORLDHOPPER_FAVORITE_2 = 4598; }
    return Varbits.__f_WORLDHOPPER_FAVORITE_2;
  }
  static set WORLDHOPPER_FAVORITE_2(v) { Varbits.__f_WORLDHOPPER_FAVORITE_2 = v; Varbits.__f_WORLDHOPPER_FAVORITE_2_done = true; }
  static __f_VENGEANCE_ACTIVE_done = false;
  static get VENGEANCE_ACTIVE() {
    if (!Varbits.__f_VENGEANCE_ACTIVE_done) { Varbits.__f_VENGEANCE_ACTIVE_done = true; Varbits.__f_VENGEANCE_ACTIVE = 2450; }
    return Varbits.__f_VENGEANCE_ACTIVE;
  }
  static set VENGEANCE_ACTIVE(v) { Varbits.__f_VENGEANCE_ACTIVE = v; Varbits.__f_VENGEANCE_ACTIVE_done = true; }
  static __f_DEATH_CHARGE_done = false;
  static get DEATH_CHARGE() {
    if (!Varbits.__f_DEATH_CHARGE_done) { Varbits.__f_DEATH_CHARGE_done = true; Varbits.__f_DEATH_CHARGE = 12411; }
    return Varbits.__f_DEATH_CHARGE;
  }
  static set DEATH_CHARGE(v) { Varbits.__f_DEATH_CHARGE = v; Varbits.__f_DEATH_CHARGE_done = true; }
  static __f_RESURRECT_THRALL_done = false;
  static get RESURRECT_THRALL() {
    if (!Varbits.__f_RESURRECT_THRALL_done) { Varbits.__f_RESURRECT_THRALL_done = true; Varbits.__f_RESURRECT_THRALL = 12413; }
    return Varbits.__f_RESURRECT_THRALL;
  }
  static set RESURRECT_THRALL(v) { Varbits.__f_RESURRECT_THRALL = v; Varbits.__f_RESURRECT_THRALL_done = true; }
  static __f_SHADOW_VEIL_done = false;
  static get SHADOW_VEIL() {
    if (!Varbits.__f_SHADOW_VEIL_done) { Varbits.__f_SHADOW_VEIL_done = true; Varbits.__f_SHADOW_VEIL = 12414; }
    return Varbits.__f_SHADOW_VEIL;
  }
  static set SHADOW_VEIL(v) { Varbits.__f_SHADOW_VEIL = v; Varbits.__f_SHADOW_VEIL_done = true; }
  static __f_HEAL_GROUP_COOLDOWN_done = false;
  static get HEAL_GROUP_COOLDOWN() {
    if (!Varbits.__f_HEAL_GROUP_COOLDOWN_done) { Varbits.__f_HEAL_GROUP_COOLDOWN_done = true; Varbits.__f_HEAL_GROUP_COOLDOWN = 925; }
    return Varbits.__f_HEAL_GROUP_COOLDOWN;
  }
  static set HEAL_GROUP_COOLDOWN(v) { Varbits.__f_HEAL_GROUP_COOLDOWN = v; Varbits.__f_HEAL_GROUP_COOLDOWN_done = true; }
  static __f_VENGEANCE_COOLDOWN_done = false;
  static get VENGEANCE_COOLDOWN() {
    if (!Varbits.__f_VENGEANCE_COOLDOWN_done) { Varbits.__f_VENGEANCE_COOLDOWN_done = true; Varbits.__f_VENGEANCE_COOLDOWN = 2451; }
    return Varbits.__f_VENGEANCE_COOLDOWN;
  }
  static set VENGEANCE_COOLDOWN(v) { Varbits.__f_VENGEANCE_COOLDOWN = v; Varbits.__f_VENGEANCE_COOLDOWN_done = true; }
  static __f_DEATH_CHARGE_COOLDOWN_done = false;
  static get DEATH_CHARGE_COOLDOWN() {
    if (!Varbits.__f_DEATH_CHARGE_COOLDOWN_done) { Varbits.__f_DEATH_CHARGE_COOLDOWN_done = true; Varbits.__f_DEATH_CHARGE_COOLDOWN = 12138; }
    return Varbits.__f_DEATH_CHARGE_COOLDOWN;
  }
  static set DEATH_CHARGE_COOLDOWN(v) { Varbits.__f_DEATH_CHARGE_COOLDOWN = v; Varbits.__f_DEATH_CHARGE_COOLDOWN_done = true; }
  static __f_CORRUPTION_COOLDOWN_done = false;
  static get CORRUPTION_COOLDOWN() {
    if (!Varbits.__f_CORRUPTION_COOLDOWN_done) { Varbits.__f_CORRUPTION_COOLDOWN_done = true; Varbits.__f_CORRUPTION_COOLDOWN = 12288; }
    return Varbits.__f_CORRUPTION_COOLDOWN;
  }
  static set CORRUPTION_COOLDOWN(v) { Varbits.__f_CORRUPTION_COOLDOWN = v; Varbits.__f_CORRUPTION_COOLDOWN_done = true; }
  static __f_RESURRECT_THRALL_COOLDOWN_done = false;
  static get RESURRECT_THRALL_COOLDOWN() {
    if (!Varbits.__f_RESURRECT_THRALL_COOLDOWN_done) { Varbits.__f_RESURRECT_THRALL_COOLDOWN_done = true; Varbits.__f_RESURRECT_THRALL_COOLDOWN = 12290; }
    return Varbits.__f_RESURRECT_THRALL_COOLDOWN;
  }
  static set RESURRECT_THRALL_COOLDOWN(v) { Varbits.__f_RESURRECT_THRALL_COOLDOWN = v; Varbits.__f_RESURRECT_THRALL_COOLDOWN_done = true; }
  static __f_SHADOW_VEIL_COOLDOWN_done = false;
  static get SHADOW_VEIL_COOLDOWN() {
    if (!Varbits.__f_SHADOW_VEIL_COOLDOWN_done) { Varbits.__f_SHADOW_VEIL_COOLDOWN_done = true; Varbits.__f_SHADOW_VEIL_COOLDOWN = 12291; }
    return Varbits.__f_SHADOW_VEIL_COOLDOWN;
  }
  static set SHADOW_VEIL_COOLDOWN(v) { Varbits.__f_SHADOW_VEIL_COOLDOWN = v; Varbits.__f_SHADOW_VEIL_COOLDOWN_done = true; }
  static __f_WARD_OF_ARCEUUS_COOLDOWN_done = false;
  static get WARD_OF_ARCEUUS_COOLDOWN() {
    if (!Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN_done) { Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN_done = true; Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN = 12293; }
    return Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN;
  }
  static set WARD_OF_ARCEUUS_COOLDOWN(v) { Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN = v; Varbits.__f_WARD_OF_ARCEUUS_COOLDOWN_done = true; }
  static __f_IMBUED_HEART_COOLDOWN_done = false;
  static get IMBUED_HEART_COOLDOWN() {
    if (!Varbits.__f_IMBUED_HEART_COOLDOWN_done) { Varbits.__f_IMBUED_HEART_COOLDOWN_done = true; Varbits.__f_IMBUED_HEART_COOLDOWN = 5361; }
    return Varbits.__f_IMBUED_HEART_COOLDOWN;
  }
  static set IMBUED_HEART_COOLDOWN(v) { Varbits.__f_IMBUED_HEART_COOLDOWN = v; Varbits.__f_IMBUED_HEART_COOLDOWN_done = true; }
  static __f_DRAGONFIRE_SHIELD_COOLDOWN_done = false;
  static get DRAGONFIRE_SHIELD_COOLDOWN() {
    if (!Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN_done) { Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN_done = true; Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN = 6539; }
    return Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN;
  }
  static set DRAGONFIRE_SHIELD_COOLDOWN(v) { Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN = v; Varbits.__f_DRAGONFIRE_SHIELD_COOLDOWN_done = true; }
  static __f_BANK_TAB_ONE_COUNT_done = false;
  static get BANK_TAB_ONE_COUNT() {
    if (!Varbits.__f_BANK_TAB_ONE_COUNT_done) { Varbits.__f_BANK_TAB_ONE_COUNT_done = true; Varbits.__f_BANK_TAB_ONE_COUNT = 4171; }
    return Varbits.__f_BANK_TAB_ONE_COUNT;
  }
  static set BANK_TAB_ONE_COUNT(v) { Varbits.__f_BANK_TAB_ONE_COUNT = v; Varbits.__f_BANK_TAB_ONE_COUNT_done = true; }
  static __f_BANK_TAB_TWO_COUNT_done = false;
  static get BANK_TAB_TWO_COUNT() {
    if (!Varbits.__f_BANK_TAB_TWO_COUNT_done) { Varbits.__f_BANK_TAB_TWO_COUNT_done = true; Varbits.__f_BANK_TAB_TWO_COUNT = 4172; }
    return Varbits.__f_BANK_TAB_TWO_COUNT;
  }
  static set BANK_TAB_TWO_COUNT(v) { Varbits.__f_BANK_TAB_TWO_COUNT = v; Varbits.__f_BANK_TAB_TWO_COUNT_done = true; }
  static __f_BANK_TAB_THREE_COUNT_done = false;
  static get BANK_TAB_THREE_COUNT() {
    if (!Varbits.__f_BANK_TAB_THREE_COUNT_done) { Varbits.__f_BANK_TAB_THREE_COUNT_done = true; Varbits.__f_BANK_TAB_THREE_COUNT = 4173; }
    return Varbits.__f_BANK_TAB_THREE_COUNT;
  }
  static set BANK_TAB_THREE_COUNT(v) { Varbits.__f_BANK_TAB_THREE_COUNT = v; Varbits.__f_BANK_TAB_THREE_COUNT_done = true; }
  static __f_BANK_TAB_FOUR_COUNT_done = false;
  static get BANK_TAB_FOUR_COUNT() {
    if (!Varbits.__f_BANK_TAB_FOUR_COUNT_done) { Varbits.__f_BANK_TAB_FOUR_COUNT_done = true; Varbits.__f_BANK_TAB_FOUR_COUNT = 4174; }
    return Varbits.__f_BANK_TAB_FOUR_COUNT;
  }
  static set BANK_TAB_FOUR_COUNT(v) { Varbits.__f_BANK_TAB_FOUR_COUNT = v; Varbits.__f_BANK_TAB_FOUR_COUNT_done = true; }
  static __f_BANK_TAB_FIVE_COUNT_done = false;
  static get BANK_TAB_FIVE_COUNT() {
    if (!Varbits.__f_BANK_TAB_FIVE_COUNT_done) { Varbits.__f_BANK_TAB_FIVE_COUNT_done = true; Varbits.__f_BANK_TAB_FIVE_COUNT = 4175; }
    return Varbits.__f_BANK_TAB_FIVE_COUNT;
  }
  static set BANK_TAB_FIVE_COUNT(v) { Varbits.__f_BANK_TAB_FIVE_COUNT = v; Varbits.__f_BANK_TAB_FIVE_COUNT_done = true; }
  static __f_BANK_TAB_SIX_COUNT_done = false;
  static get BANK_TAB_SIX_COUNT() {
    if (!Varbits.__f_BANK_TAB_SIX_COUNT_done) { Varbits.__f_BANK_TAB_SIX_COUNT_done = true; Varbits.__f_BANK_TAB_SIX_COUNT = 4176; }
    return Varbits.__f_BANK_TAB_SIX_COUNT;
  }
  static set BANK_TAB_SIX_COUNT(v) { Varbits.__f_BANK_TAB_SIX_COUNT = v; Varbits.__f_BANK_TAB_SIX_COUNT_done = true; }
  static __f_BANK_TAB_SEVEN_COUNT_done = false;
  static get BANK_TAB_SEVEN_COUNT() {
    if (!Varbits.__f_BANK_TAB_SEVEN_COUNT_done) { Varbits.__f_BANK_TAB_SEVEN_COUNT_done = true; Varbits.__f_BANK_TAB_SEVEN_COUNT = 4177; }
    return Varbits.__f_BANK_TAB_SEVEN_COUNT;
  }
  static set BANK_TAB_SEVEN_COUNT(v) { Varbits.__f_BANK_TAB_SEVEN_COUNT = v; Varbits.__f_BANK_TAB_SEVEN_COUNT_done = true; }
  static __f_BANK_TAB_EIGHT_COUNT_done = false;
  static get BANK_TAB_EIGHT_COUNT() {
    if (!Varbits.__f_BANK_TAB_EIGHT_COUNT_done) { Varbits.__f_BANK_TAB_EIGHT_COUNT_done = true; Varbits.__f_BANK_TAB_EIGHT_COUNT = 4178; }
    return Varbits.__f_BANK_TAB_EIGHT_COUNT;
  }
  static set BANK_TAB_EIGHT_COUNT(v) { Varbits.__f_BANK_TAB_EIGHT_COUNT = v; Varbits.__f_BANK_TAB_EIGHT_COUNT_done = true; }
  static __f_BANK_TAB_NINE_COUNT_done = false;
  static get BANK_TAB_NINE_COUNT() {
    if (!Varbits.__f_BANK_TAB_NINE_COUNT_done) { Varbits.__f_BANK_TAB_NINE_COUNT_done = true; Varbits.__f_BANK_TAB_NINE_COUNT = 4179; }
    return Varbits.__f_BANK_TAB_NINE_COUNT;
  }
  static set BANK_TAB_NINE_COUNT(v) { Varbits.__f_BANK_TAB_NINE_COUNT = v; Varbits.__f_BANK_TAB_NINE_COUNT_done = true; }
  static __f_GE_OFFER_CREATION_TYPE_done = false;
  static get GE_OFFER_CREATION_TYPE() {
    if (!Varbits.__f_GE_OFFER_CREATION_TYPE_done) { Varbits.__f_GE_OFFER_CREATION_TYPE_done = true; Varbits.__f_GE_OFFER_CREATION_TYPE = 4397; }
    return Varbits.__f_GE_OFFER_CREATION_TYPE;
  }
  static set GE_OFFER_CREATION_TYPE(v) { Varbits.__f_GE_OFFER_CREATION_TYPE = v; Varbits.__f_GE_OFFER_CREATION_TYPE_done = true; }
  static __f_QUEST_TAB_done = false;
  static get QUEST_TAB() {
    if (!Varbits.__f_QUEST_TAB_done) { Varbits.__f_QUEST_TAB_done = true; Varbits.__f_QUEST_TAB = 8168; }
    return Varbits.__f_QUEST_TAB;
  }
  static set QUEST_TAB(v) { Varbits.__f_QUEST_TAB = v; Varbits.__f_QUEST_TAB_done = true; }
  static __f_EXPLORER_RING_ALCHTYPE_done = false;
  static get EXPLORER_RING_ALCHTYPE() {
    if (!Varbits.__f_EXPLORER_RING_ALCHTYPE_done) { Varbits.__f_EXPLORER_RING_ALCHTYPE_done = true; Varbits.__f_EXPLORER_RING_ALCHTYPE = 5398; }
    return Varbits.__f_EXPLORER_RING_ALCHTYPE;
  }
  static set EXPLORER_RING_ALCHTYPE(v) { Varbits.__f_EXPLORER_RING_ALCHTYPE = v; Varbits.__f_EXPLORER_RING_ALCHTYPE_done = true; }
  static __f_EXPLORER_RING_TELEPORTS_done = false;
  static get EXPLORER_RING_TELEPORTS() {
    if (!Varbits.__f_EXPLORER_RING_TELEPORTS_done) { Varbits.__f_EXPLORER_RING_TELEPORTS_done = true; Varbits.__f_EXPLORER_RING_TELEPORTS = 4552; }
    return Varbits.__f_EXPLORER_RING_TELEPORTS;
  }
  static set EXPLORER_RING_TELEPORTS(v) { Varbits.__f_EXPLORER_RING_TELEPORTS = v; Varbits.__f_EXPLORER_RING_TELEPORTS_done = true; }
  static __f_EXPLORER_RING_ALCHS_done = false;
  static get EXPLORER_RING_ALCHS() {
    if (!Varbits.__f_EXPLORER_RING_ALCHS_done) { Varbits.__f_EXPLORER_RING_ALCHS_done = true; Varbits.__f_EXPLORER_RING_ALCHS = 4554; }
    return Varbits.__f_EXPLORER_RING_ALCHS;
  }
  static set EXPLORER_RING_ALCHS(v) { Varbits.__f_EXPLORER_RING_ALCHS = v; Varbits.__f_EXPLORER_RING_ALCHS_done = true; }
  static __f_EXPLORER_RING_RUNENERGY_done = false;
  static get EXPLORER_RING_RUNENERGY() {
    if (!Varbits.__f_EXPLORER_RING_RUNENERGY_done) { Varbits.__f_EXPLORER_RING_RUNENERGY_done = true; Varbits.__f_EXPLORER_RING_RUNENERGY = 4553; }
    return Varbits.__f_EXPLORER_RING_RUNENERGY;
  }
  static set EXPLORER_RING_RUNENERGY(v) { Varbits.__f_EXPLORER_RING_RUNENERGY = v; Varbits.__f_EXPLORER_RING_RUNENERGY_done = true; }
  static __f_WINTERTODT_TIMER_done = false;
  static get WINTERTODT_TIMER() {
    if (!Varbits.__f_WINTERTODT_TIMER_done) { Varbits.__f_WINTERTODT_TIMER_done = true; Varbits.__f_WINTERTODT_TIMER = 7980; }
    return Varbits.__f_WINTERTODT_TIMER;
  }
  static set WINTERTODT_TIMER(v) { Varbits.__f_WINTERTODT_TIMER = v; Varbits.__f_WINTERTODT_TIMER_done = true; }
  static __f_LEAGUE_RELIC_1_done = false;
  static get LEAGUE_RELIC_1() {
    if (!Varbits.__f_LEAGUE_RELIC_1_done) { Varbits.__f_LEAGUE_RELIC_1_done = true; Varbits.__f_LEAGUE_RELIC_1 = 10049; }
    return Varbits.__f_LEAGUE_RELIC_1;
  }
  static set LEAGUE_RELIC_1(v) { Varbits.__f_LEAGUE_RELIC_1 = v; Varbits.__f_LEAGUE_RELIC_1_done = true; }
  static __f_LEAGUE_RELIC_2_done = false;
  static get LEAGUE_RELIC_2() {
    if (!Varbits.__f_LEAGUE_RELIC_2_done) { Varbits.__f_LEAGUE_RELIC_2_done = true; Varbits.__f_LEAGUE_RELIC_2 = 10050; }
    return Varbits.__f_LEAGUE_RELIC_2;
  }
  static set LEAGUE_RELIC_2(v) { Varbits.__f_LEAGUE_RELIC_2 = v; Varbits.__f_LEAGUE_RELIC_2_done = true; }
  static __f_LEAGUE_RELIC_3_done = false;
  static get LEAGUE_RELIC_3() {
    if (!Varbits.__f_LEAGUE_RELIC_3_done) { Varbits.__f_LEAGUE_RELIC_3_done = true; Varbits.__f_LEAGUE_RELIC_3 = 10051; }
    return Varbits.__f_LEAGUE_RELIC_3;
  }
  static set LEAGUE_RELIC_3(v) { Varbits.__f_LEAGUE_RELIC_3 = v; Varbits.__f_LEAGUE_RELIC_3_done = true; }
  static __f_LEAGUE_RELIC_4_done = false;
  static get LEAGUE_RELIC_4() {
    if (!Varbits.__f_LEAGUE_RELIC_4_done) { Varbits.__f_LEAGUE_RELIC_4_done = true; Varbits.__f_LEAGUE_RELIC_4 = 10052; }
    return Varbits.__f_LEAGUE_RELIC_4;
  }
  static set LEAGUE_RELIC_4(v) { Varbits.__f_LEAGUE_RELIC_4 = v; Varbits.__f_LEAGUE_RELIC_4_done = true; }
  static __f_LEAGUE_RELIC_5_done = false;
  static get LEAGUE_RELIC_5() {
    if (!Varbits.__f_LEAGUE_RELIC_5_done) { Varbits.__f_LEAGUE_RELIC_5_done = true; Varbits.__f_LEAGUE_RELIC_5 = 10053; }
    return Varbits.__f_LEAGUE_RELIC_5;
  }
  static set LEAGUE_RELIC_5(v) { Varbits.__f_LEAGUE_RELIC_5 = v; Varbits.__f_LEAGUE_RELIC_5_done = true; }
  static __f_LEAGUE_RELIC_6_done = false;
  static get LEAGUE_RELIC_6() {
    if (!Varbits.__f_LEAGUE_RELIC_6_done) { Varbits.__f_LEAGUE_RELIC_6_done = true; Varbits.__f_LEAGUE_RELIC_6 = 11696; }
    return Varbits.__f_LEAGUE_RELIC_6;
  }
  static set LEAGUE_RELIC_6(v) { Varbits.__f_LEAGUE_RELIC_6 = v; Varbits.__f_LEAGUE_RELIC_6_done = true; }
  static __f_LEAGUE_RELIC_7_done = false;
  static get LEAGUE_RELIC_7() {
    if (!Varbits.__f_LEAGUE_RELIC_7_done) { Varbits.__f_LEAGUE_RELIC_7_done = true; Varbits.__f_LEAGUE_RELIC_7 = 17301; }
    return Varbits.__f_LEAGUE_RELIC_7;
  }
  static set LEAGUE_RELIC_7(v) { Varbits.__f_LEAGUE_RELIC_7 = v; Varbits.__f_LEAGUE_RELIC_7_done = true; }
  static __f_LEAGUE_RELIC_8_done = false;
  static get LEAGUE_RELIC_8() {
    if (!Varbits.__f_LEAGUE_RELIC_8_done) { Varbits.__f_LEAGUE_RELIC_8_done = true; Varbits.__f_LEAGUE_RELIC_8 = 17302; }
    return Varbits.__f_LEAGUE_RELIC_8;
  }
  static set LEAGUE_RELIC_8(v) { Varbits.__f_LEAGUE_RELIC_8 = v; Varbits.__f_LEAGUE_RELIC_8_done = true; }
  static __f_MUTED_MUSIC_VOLUME_done = false;
  static get MUTED_MUSIC_VOLUME() {
    if (!Varbits.__f_MUTED_MUSIC_VOLUME_done) { Varbits.__f_MUTED_MUSIC_VOLUME_done = true; Varbits.__f_MUTED_MUSIC_VOLUME = 12426; }
    return Varbits.__f_MUTED_MUSIC_VOLUME;
  }
  static set MUTED_MUSIC_VOLUME(v) { Varbits.__f_MUTED_MUSIC_VOLUME = v; Varbits.__f_MUTED_MUSIC_VOLUME_done = true; }
  static __f_MUTED_SOUND_EFFECT_VOLUME_done = false;
  static get MUTED_SOUND_EFFECT_VOLUME() {
    if (!Varbits.__f_MUTED_SOUND_EFFECT_VOLUME_done) { Varbits.__f_MUTED_SOUND_EFFECT_VOLUME_done = true; Varbits.__f_MUTED_SOUND_EFFECT_VOLUME = 12427; }
    return Varbits.__f_MUTED_SOUND_EFFECT_VOLUME;
  }
  static set MUTED_SOUND_EFFECT_VOLUME(v) { Varbits.__f_MUTED_SOUND_EFFECT_VOLUME = v; Varbits.__f_MUTED_SOUND_EFFECT_VOLUME_done = true; }
  static __f_MUTED_AREA_EFFECT_VOLUME_done = false;
  static get MUTED_AREA_EFFECT_VOLUME() {
    if (!Varbits.__f_MUTED_AREA_EFFECT_VOLUME_done) { Varbits.__f_MUTED_AREA_EFFECT_VOLUME_done = true; Varbits.__f_MUTED_AREA_EFFECT_VOLUME = 12428; }
    return Varbits.__f_MUTED_AREA_EFFECT_VOLUME;
  }
  static set MUTED_AREA_EFFECT_VOLUME(v) { Varbits.__f_MUTED_AREA_EFFECT_VOLUME = v; Varbits.__f_MUTED_AREA_EFFECT_VOLUME_done = true; }
  static __f_PARASITE_done = false;
  static get PARASITE() {
    if (!Varbits.__f_PARASITE_done) { Varbits.__f_PARASITE_done = true; Varbits.__f_PARASITE = 10151; }
    return Varbits.__f_PARASITE;
  }
  static set PARASITE(v) { Varbits.__f_PARASITE = v; Varbits.__f_PARASITE_done = true; }
  static __f_WIKI_ENTITY_LOOKUP_done = false;
  static get WIKI_ENTITY_LOOKUP() {
    if (!Varbits.__f_WIKI_ENTITY_LOOKUP_done) { Varbits.__f_WIKI_ENTITY_LOOKUP_done = true; Varbits.__f_WIKI_ENTITY_LOOKUP = 10113; }
    return Varbits.__f_WIKI_ENTITY_LOOKUP;
  }
  static set WIKI_ENTITY_LOOKUP(v) { Varbits.__f_WIKI_ENTITY_LOOKUP = v; Varbits.__f_WIKI_ENTITY_LOOKUP_done = true; }
  static __f_PVP_SPEC_ORB_done = false;
  static get PVP_SPEC_ORB() {
    if (!Varbits.__f_PVP_SPEC_ORB_done) { Varbits.__f_PVP_SPEC_ORB_done = true; Varbits.__f_PVP_SPEC_ORB = 8121; }
    return Varbits.__f_PVP_SPEC_ORB;
  }
  static set PVP_SPEC_ORB(v) { Varbits.__f_PVP_SPEC_ORB = v; Varbits.__f_PVP_SPEC_ORB_done = true; }
  static __f_COLLECTION_LOG_NOTIFICATION_done = false;
  static get COLLECTION_LOG_NOTIFICATION() {
    if (!Varbits.__f_COLLECTION_LOG_NOTIFICATION_done) { Varbits.__f_COLLECTION_LOG_NOTIFICATION_done = true; Varbits.__f_COLLECTION_LOG_NOTIFICATION = 11959; }
    return Varbits.__f_COLLECTION_LOG_NOTIFICATION;
  }
  static set COLLECTION_LOG_NOTIFICATION(v) { Varbits.__f_COLLECTION_LOG_NOTIFICATION = v; Varbits.__f_COLLECTION_LOG_NOTIFICATION_done = true; }
  static __f_COMBAT_ACHIEVEMENTS_POPUP_done = false;
  static get COMBAT_ACHIEVEMENTS_POPUP() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP_done) { Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP_done = true; Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP = 12455; }
    return Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP;
  }
  static set COMBAT_ACHIEVEMENTS_POPUP(v) { Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP = v; Varbits.__f_COMBAT_ACHIEVEMENTS_POPUP_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_EASY_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_EASY() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY = 12863; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY;
  }
  static set COMBAT_ACHIEVEMENT_TIER_EASY(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_EASY_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_MEDIUM_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_MEDIUM() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM = 12864; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM;
  }
  static set COMBAT_ACHIEVEMENT_TIER_MEDIUM(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MEDIUM_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_HARD_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_HARD() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD = 12865; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD;
  }
  static set COMBAT_ACHIEVEMENT_TIER_HARD(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_HARD_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_ELITE_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_ELITE() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE = 12866; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE;
  }
  static set COMBAT_ACHIEVEMENT_TIER_ELITE(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_ELITE_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_MASTER_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_MASTER() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER = 12867; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER;
  }
  static set COMBAT_ACHIEVEMENT_TIER_MASTER(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_MASTER_done = true; }
  static __f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER_done = false;
  static get COMBAT_ACHIEVEMENT_TIER_GRANDMASTER() {
    if (!Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER_done) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER_done = true; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER = 12868; }
    return Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER;
  }
  static set COMBAT_ACHIEVEMENT_TIER_GRANDMASTER(v) { Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER = v; Varbits.__f_COMBAT_ACHIEVEMENT_TIER_GRANDMASTER_done = true; }
  static __f_BOSS_HEALTH_OVERLAY_done = false;
  static get BOSS_HEALTH_OVERLAY() {
    if (!Varbits.__f_BOSS_HEALTH_OVERLAY_done) { Varbits.__f_BOSS_HEALTH_OVERLAY_done = true; Varbits.__f_BOSS_HEALTH_OVERLAY = 12389; }
    return Varbits.__f_BOSS_HEALTH_OVERLAY;
  }
  static set BOSS_HEALTH_OVERLAY(v) { Varbits.__f_BOSS_HEALTH_OVERLAY = v; Varbits.__f_BOSS_HEALTH_OVERLAY_done = true; }
  static __f_BOSS_HEALTH_CURRENT_done = false;
  static get BOSS_HEALTH_CURRENT() {
    if (!Varbits.__f_BOSS_HEALTH_CURRENT_done) { Varbits.__f_BOSS_HEALTH_CURRENT_done = true; Varbits.__f_BOSS_HEALTH_CURRENT = 6099; }
    return Varbits.__f_BOSS_HEALTH_CURRENT;
  }
  static set BOSS_HEALTH_CURRENT(v) { Varbits.__f_BOSS_HEALTH_CURRENT = v; Varbits.__f_BOSS_HEALTH_CURRENT_done = true; }
  static __f_BOSS_HEALTH_MAXIMUM_done = false;
  static get BOSS_HEALTH_MAXIMUM() {
    if (!Varbits.__f_BOSS_HEALTH_MAXIMUM_done) { Varbits.__f_BOSS_HEALTH_MAXIMUM_done = true; Varbits.__f_BOSS_HEALTH_MAXIMUM = 6100; }
    return Varbits.__f_BOSS_HEALTH_MAXIMUM;
  }
  static set BOSS_HEALTH_MAXIMUM(v) { Varbits.__f_BOSS_HEALTH_MAXIMUM = v; Varbits.__f_BOSS_HEALTH_MAXIMUM_done = true; }
  static __f_SHOW_PVP_KDR_STATS_done = false;
  static get SHOW_PVP_KDR_STATS() {
    if (!Varbits.__f_SHOW_PVP_KDR_STATS_done) { Varbits.__f_SHOW_PVP_KDR_STATS_done = true; Varbits.__f_SHOW_PVP_KDR_STATS = 4143; }
    return Varbits.__f_SHOW_PVP_KDR_STATS;
  }
  static set SHOW_PVP_KDR_STATS(v) { Varbits.__f_SHOW_PVP_KDR_STATS = v; Varbits.__f_SHOW_PVP_KDR_STATS_done = true; }
  static __f_TELEBLOCK_done = false;
  static get TELEBLOCK() {
    if (!Varbits.__f_TELEBLOCK_done) { Varbits.__f_TELEBLOCK_done = true; Varbits.__f_TELEBLOCK = 4163; }
    return Varbits.__f_TELEBLOCK;
  }
  static set TELEBLOCK(v) { Varbits.__f_TELEBLOCK = v; Varbits.__f_TELEBLOCK_done = true; }
  static __f_GOD_WARS_ALTAR_COOLDOWN_done = false;
  static get GOD_WARS_ALTAR_COOLDOWN() {
    if (!Varbits.__f_GOD_WARS_ALTAR_COOLDOWN_done) { Varbits.__f_GOD_WARS_ALTAR_COOLDOWN_done = true; Varbits.__f_GOD_WARS_ALTAR_COOLDOWN = 4099; }
    return Varbits.__f_GOD_WARS_ALTAR_COOLDOWN;
  }
  static set GOD_WARS_ALTAR_COOLDOWN(v) { Varbits.__f_GOD_WARS_ALTAR_COOLDOWN = v; Varbits.__f_GOD_WARS_ALTAR_COOLDOWN_done = true; }
  static __f_SCURRIUS_FOOD_PILE_COOLDOWN_done = false;
  static get SCURRIUS_FOOD_PILE_COOLDOWN() {
    if (!Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN_done) { Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN_done = true; Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN = 9581; }
    return Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN;
  }
  static set SCURRIUS_FOOD_PILE_COOLDOWN(v) { Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN = v; Varbits.__f_SCURRIUS_FOOD_PILE_COOLDOWN_done = true; }
  static __f_FARMERS_AFFINITY_done = false;
  static get FARMERS_AFFINITY() {
    if (!Varbits.__f_FARMERS_AFFINITY_done) { Varbits.__f_FARMERS_AFFINITY_done = true; Varbits.__f_FARMERS_AFFINITY = 11765; }
    return Varbits.__f_FARMERS_AFFINITY;
  }
  static set FARMERS_AFFINITY(v) { Varbits.__f_FARMERS_AFFINITY = v; Varbits.__f_FARMERS_AFFINITY_done = true; }
  static __f_MENAPHITE_REMEDY_done = false;
  static get MENAPHITE_REMEDY() {
    if (!Varbits.__f_MENAPHITE_REMEDY_done) { Varbits.__f_MENAPHITE_REMEDY_done = true; Varbits.__f_MENAPHITE_REMEDY = 14448; }
    return Varbits.__f_MENAPHITE_REMEDY;
  }
  static set MENAPHITE_REMEDY(v) { Varbits.__f_MENAPHITE_REMEDY = v; Varbits.__f_MENAPHITE_REMEDY_done = true; }
  static __f_BUFF_STAT_BOOST_done = false;
  static get BUFF_STAT_BOOST() {
    if (!Varbits.__f_BUFF_STAT_BOOST_done) { Varbits.__f_BUFF_STAT_BOOST_done = true; Varbits.__f_BUFF_STAT_BOOST = 14344; }
    return Varbits.__f_BUFF_STAT_BOOST;
  }
  static set BUFF_STAT_BOOST(v) { Varbits.__f_BUFF_STAT_BOOST = v; Varbits.__f_BUFF_STAT_BOOST_done = true; }
  static __f_LIQUID_ADERNALINE_ACTIVE_done = false;
  static get LIQUID_ADERNALINE_ACTIVE() {
    if (!Varbits.__f_LIQUID_ADERNALINE_ACTIVE_done) { Varbits.__f_LIQUID_ADERNALINE_ACTIVE_done = true; Varbits.__f_LIQUID_ADERNALINE_ACTIVE = 14361; }
    return Varbits.__f_LIQUID_ADERNALINE_ACTIVE;
  }
  static set LIQUID_ADERNALINE_ACTIVE(v) { Varbits.__f_LIQUID_ADERNALINE_ACTIVE = v; Varbits.__f_LIQUID_ADERNALINE_ACTIVE_done = true; }
  static __f_TOA_RAID_LEVEL_done = false;
  static get TOA_RAID_LEVEL() {
    if (!Varbits.__f_TOA_RAID_LEVEL_done) { Varbits.__f_TOA_RAID_LEVEL_done = true; Varbits.__f_TOA_RAID_LEVEL = 14380; }
    return Varbits.__f_TOA_RAID_LEVEL;
  }
  static set TOA_RAID_LEVEL(v) { Varbits.__f_TOA_RAID_LEVEL = v; Varbits.__f_TOA_RAID_LEVEL_done = true; }
  static __f_TOA_RAID_DAMAGE_done = false;
  static get TOA_RAID_DAMAGE() {
    if (!Varbits.__f_TOA_RAID_DAMAGE_done) { Varbits.__f_TOA_RAID_DAMAGE_done = true; Varbits.__f_TOA_RAID_DAMAGE = 14325; }
    return Varbits.__f_TOA_RAID_DAMAGE;
  }
  static set TOA_RAID_DAMAGE(v) { Varbits.__f_TOA_RAID_DAMAGE = v; Varbits.__f_TOA_RAID_DAMAGE_done = true; }
  static __f_TOA_MEMBER_0_HEALTH_done = false;
  static get TOA_MEMBER_0_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_0_HEALTH_done) { Varbits.__f_TOA_MEMBER_0_HEALTH_done = true; Varbits.__f_TOA_MEMBER_0_HEALTH = 14346; }
    return Varbits.__f_TOA_MEMBER_0_HEALTH;
  }
  static set TOA_MEMBER_0_HEALTH(v) { Varbits.__f_TOA_MEMBER_0_HEALTH = v; Varbits.__f_TOA_MEMBER_0_HEALTH_done = true; }
  static __f_TOA_MEMBER_1_HEALTH_done = false;
  static get TOA_MEMBER_1_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_1_HEALTH_done) { Varbits.__f_TOA_MEMBER_1_HEALTH_done = true; Varbits.__f_TOA_MEMBER_1_HEALTH = 14347; }
    return Varbits.__f_TOA_MEMBER_1_HEALTH;
  }
  static set TOA_MEMBER_1_HEALTH(v) { Varbits.__f_TOA_MEMBER_1_HEALTH = v; Varbits.__f_TOA_MEMBER_1_HEALTH_done = true; }
  static __f_TOA_MEMBER_2_HEALTH_done = false;
  static get TOA_MEMBER_2_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_2_HEALTH_done) { Varbits.__f_TOA_MEMBER_2_HEALTH_done = true; Varbits.__f_TOA_MEMBER_2_HEALTH = 14348; }
    return Varbits.__f_TOA_MEMBER_2_HEALTH;
  }
  static set TOA_MEMBER_2_HEALTH(v) { Varbits.__f_TOA_MEMBER_2_HEALTH = v; Varbits.__f_TOA_MEMBER_2_HEALTH_done = true; }
  static __f_TOA_MEMBER_3_HEALTH_done = false;
  static get TOA_MEMBER_3_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_3_HEALTH_done) { Varbits.__f_TOA_MEMBER_3_HEALTH_done = true; Varbits.__f_TOA_MEMBER_3_HEALTH = 14349; }
    return Varbits.__f_TOA_MEMBER_3_HEALTH;
  }
  static set TOA_MEMBER_3_HEALTH(v) { Varbits.__f_TOA_MEMBER_3_HEALTH = v; Varbits.__f_TOA_MEMBER_3_HEALTH_done = true; }
  static __f_TOA_MEMBER_4_HEALTH_done = false;
  static get TOA_MEMBER_4_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_4_HEALTH_done) { Varbits.__f_TOA_MEMBER_4_HEALTH_done = true; Varbits.__f_TOA_MEMBER_4_HEALTH = 14350; }
    return Varbits.__f_TOA_MEMBER_4_HEALTH;
  }
  static set TOA_MEMBER_4_HEALTH(v) { Varbits.__f_TOA_MEMBER_4_HEALTH = v; Varbits.__f_TOA_MEMBER_4_HEALTH_done = true; }
  static __f_TOA_MEMBER_5_HEALTH_done = false;
  static get TOA_MEMBER_5_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_5_HEALTH_done) { Varbits.__f_TOA_MEMBER_5_HEALTH_done = true; Varbits.__f_TOA_MEMBER_5_HEALTH = 14351; }
    return Varbits.__f_TOA_MEMBER_5_HEALTH;
  }
  static set TOA_MEMBER_5_HEALTH(v) { Varbits.__f_TOA_MEMBER_5_HEALTH = v; Varbits.__f_TOA_MEMBER_5_HEALTH_done = true; }
  static __f_TOA_MEMBER_6_HEALTH_done = false;
  static get TOA_MEMBER_6_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_6_HEALTH_done) { Varbits.__f_TOA_MEMBER_6_HEALTH_done = true; Varbits.__f_TOA_MEMBER_6_HEALTH = 14352; }
    return Varbits.__f_TOA_MEMBER_6_HEALTH;
  }
  static set TOA_MEMBER_6_HEALTH(v) { Varbits.__f_TOA_MEMBER_6_HEALTH = v; Varbits.__f_TOA_MEMBER_6_HEALTH_done = true; }
  static __f_TOA_MEMBER_7_HEALTH_done = false;
  static get TOA_MEMBER_7_HEALTH() {
    if (!Varbits.__f_TOA_MEMBER_7_HEALTH_done) { Varbits.__f_TOA_MEMBER_7_HEALTH_done = true; Varbits.__f_TOA_MEMBER_7_HEALTH = 14353; }
    return Varbits.__f_TOA_MEMBER_7_HEALTH;
  }
  static set TOA_MEMBER_7_HEALTH(v) { Varbits.__f_TOA_MEMBER_7_HEALTH = v; Varbits.__f_TOA_MEMBER_7_HEALTH_done = true; }
  static __f_NMZ_OVERLOAD_REFRESHES_REMAINING_done = false;
  static get NMZ_OVERLOAD_REFRESHES_REMAINING() {
    if (!Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING_done) { Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING_done = true; Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING = 3955; }
    return Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING;
  }
  static set NMZ_OVERLOAD_REFRESHES_REMAINING(v) { Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING = v; Varbits.__f_NMZ_OVERLOAD_REFRESHES_REMAINING_done = true; }
  static __f_COX_OVERLOAD_REFRESHES_REMAINING_done = false;
  static get COX_OVERLOAD_REFRESHES_REMAINING() {
    if (!Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING_done) { Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING_done = true; Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING = 5418; }
    return Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING;
  }
  static set COX_OVERLOAD_REFRESHES_REMAINING(v) { Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING = v; Varbits.__f_COX_OVERLOAD_REFRESHES_REMAINING_done = true; }
  static __f_SLAYER_POINTS_done = false;
  static get SLAYER_POINTS() {
    if (!Varbits.__f_SLAYER_POINTS_done) { Varbits.__f_SLAYER_POINTS_done = true; Varbits.__f_SLAYER_POINTS = 4068; }
    return Varbits.__f_SLAYER_POINTS;
  }
  static set SLAYER_POINTS(v) { Varbits.__f_SLAYER_POINTS = v; Varbits.__f_SLAYER_POINTS_done = true; }
  static __f_SLAYER_TASK_STREAK_done = false;
  static get SLAYER_TASK_STREAK() {
    if (!Varbits.__f_SLAYER_TASK_STREAK_done) { Varbits.__f_SLAYER_TASK_STREAK_done = true; Varbits.__f_SLAYER_TASK_STREAK = 4069; }
    return Varbits.__f_SLAYER_TASK_STREAK;
  }
  static set SLAYER_TASK_STREAK(v) { Varbits.__f_SLAYER_TASK_STREAK = v; Varbits.__f_SLAYER_TASK_STREAK_done = true; }
  static __f_SLAYER_TASK_BOSS_done = false;
  static get SLAYER_TASK_BOSS() {
    if (!Varbits.__f_SLAYER_TASK_BOSS_done) { Varbits.__f_SLAYER_TASK_BOSS_done = true; Varbits.__f_SLAYER_TASK_BOSS = 4723; }
    return Varbits.__f_SLAYER_TASK_BOSS;
  }
  static set SLAYER_TASK_BOSS(v) { Varbits.__f_SLAYER_TASK_BOSS = v; Varbits.__f_SLAYER_TASK_BOSS_done = true; }
  static __f_DISABLE_LEVEL_UP_INTERFACE_done = false;
  static get DISABLE_LEVEL_UP_INTERFACE() {
    if (!Varbits.__f_DISABLE_LEVEL_UP_INTERFACE_done) { Varbits.__f_DISABLE_LEVEL_UP_INTERFACE_done = true; Varbits.__f_DISABLE_LEVEL_UP_INTERFACE = 9452; }
    return Varbits.__f_DISABLE_LEVEL_UP_INTERFACE;
  }
  static set DISABLE_LEVEL_UP_INTERFACE(v) { Varbits.__f_DISABLE_LEVEL_UP_INTERFACE = v; Varbits.__f_DISABLE_LEVEL_UP_INTERFACE_done = true; }
  static __f_PRAYERBOOK_done = false;
  static get PRAYERBOOK() {
    if (!Varbits.__f_PRAYERBOOK_done) { Varbits.__f_PRAYERBOOK_done = true; Varbits.__f_PRAYERBOOK = 14826; }
    return Varbits.__f_PRAYERBOOK;
  }
  static set PRAYERBOOK(v) { Varbits.__f_PRAYERBOOK = v; Varbits.__f_PRAYERBOOK_done = true; }
  static __f_VIGGORA_LOCATION_done = false;
  static get VIGGORA_LOCATION() {
    if (!Varbits.__f_VIGGORA_LOCATION_done) { Varbits.__f_VIGGORA_LOCATION_done = true; Varbits.__f_VIGGORA_LOCATION = 815; }
    return Varbits.__f_VIGGORA_LOCATION;
  }
  static set VIGGORA_LOCATION(v) { Varbits.__f_VIGGORA_LOCATION = v; Varbits.__f_VIGGORA_LOCATION_done = true; }
  static __f_SPELLBOOK_SWAP_done = false;
  static get SPELLBOOK_SWAP() {
    if (!Varbits.__f_SPELLBOOK_SWAP_done) { Varbits.__f_SPELLBOOK_SWAP_done = true; Varbits.__f_SPELLBOOK_SWAP = 3617; }
    return Varbits.__f_SPELLBOOK_SWAP;
  }
  static set SPELLBOOK_SWAP(v) { Varbits.__f_SPELLBOOK_SWAP = v; Varbits.__f_SPELLBOOK_SWAP_done = true; }
  static __f_SPELLBOOK_done = false;
  static get SPELLBOOK() {
    if (!Varbits.__f_SPELLBOOK_done) { Varbits.__f_SPELLBOOK_done = true; Varbits.__f_SPELLBOOK = 4070; }
    return Varbits.__f_SPELLBOOK;
  }
  static set SPELLBOOK(v) { Varbits.__f_SPELLBOOK = v; Varbits.__f_SPELLBOOK_done = true; }
  static __f_SPELLBOOK_SUBMENU_done = false;
  static get SPELLBOOK_SUBMENU() {
    if (!Varbits.__f_SPELLBOOK_SUBMENU_done) { Varbits.__f_SPELLBOOK_SUBMENU_done = true; Varbits.__f_SPELLBOOK_SUBMENU = 9730; }
    return Varbits.__f_SPELLBOOK_SUBMENU;
  }
  static set SPELLBOOK_SUBMENU(v) { Varbits.__f_SPELLBOOK_SUBMENU = v; Varbits.__f_SPELLBOOK_SUBMENU_done = true; }
  static __f_CURSE_OF_THE_MOONS_done = false;
  static get CURSE_OF_THE_MOONS() {
    if (!Varbits.__f_CURSE_OF_THE_MOONS_done) { Varbits.__f_CURSE_OF_THE_MOONS_done = true; Varbits.__f_CURSE_OF_THE_MOONS = 9853; }
    return Varbits.__f_CURSE_OF_THE_MOONS;
  }
  static set CURSE_OF_THE_MOONS(v) { Varbits.__f_CURSE_OF_THE_MOONS = v; Varbits.__f_CURSE_OF_THE_MOONS_done = true; }
  static __f_COLOSSEUM_DOOM_done = false;
  static get COLOSSEUM_DOOM() {
    if (!Varbits.__f_COLOSSEUM_DOOM_done) { Varbits.__f_COLOSSEUM_DOOM_done = true; Varbits.__f_COLOSSEUM_DOOM = 9801; }
    return Varbits.__f_COLOSSEUM_DOOM;
  }
  static set COLOSSEUM_DOOM(v) { Varbits.__f_COLOSSEUM_DOOM = v; Varbits.__f_COLOSSEUM_DOOM_done = true; }
  static __f_BUFF_GOADING_POTION_done = false;
  static get BUFF_GOADING_POTION() {
    if (!Varbits.__f_BUFF_GOADING_POTION_done) { Varbits.__f_BUFF_GOADING_POTION_done = true; Varbits.__f_BUFF_GOADING_POTION = 11294; }
    return Varbits.__f_BUFF_GOADING_POTION;
  }
  static set BUFF_GOADING_POTION(v) { Varbits.__f_BUFF_GOADING_POTION = v; Varbits.__f_BUFF_GOADING_POTION_done = true; }
  static __f_BUFF_PRAYER_REGENERATION_done = false;
  static get BUFF_PRAYER_REGENERATION() {
    if (!Varbits.__f_BUFF_PRAYER_REGENERATION_done) { Varbits.__f_BUFF_PRAYER_REGENERATION_done = true; Varbits.__f_BUFF_PRAYER_REGENERATION = 11361; }
    return Varbits.__f_BUFF_PRAYER_REGENERATION;
  }
  static set BUFF_PRAYER_REGENERATION(v) { Varbits.__f_BUFF_PRAYER_REGENERATION = v; Varbits.__f_BUFF_PRAYER_REGENERATION_done = true; }
  static __f_COLOSSAL_WYRM_COURSE_BASIC_done = false;
  static get COLOSSAL_WYRM_COURSE_BASIC() {
    if (!Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC_done) { Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC_done = true; Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC = 11292; }
    return Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC;
  }
  static set COLOSSAL_WYRM_COURSE_BASIC(v) { Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC = v; Varbits.__f_COLOSSAL_WYRM_COURSE_BASIC_done = true; }
  static __f_COLOSSAL_WYRM_COURSE_ADVANCED_done = false;
  static get COLOSSAL_WYRM_COURSE_ADVANCED() {
    if (!Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED_done) { Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED_done = true; Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED = 11293; }
    return Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED;
  }
  static set COLOSSAL_WYRM_COURSE_ADVANCED(v) { Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED = v; Varbits.__f_COLOSSAL_WYRM_COURSE_ADVANCED_done = true; }
  static __f_WINTERTODT_WARMTH_done = false;
  static get WINTERTODT_WARMTH() {
    if (!Varbits.__f_WINTERTODT_WARMTH_done) { Varbits.__f_WINTERTODT_WARMTH_done = true; Varbits.__f_WINTERTODT_WARMTH = 11434; }
    return Varbits.__f_WINTERTODT_WARMTH;
  }
  static set WINTERTODT_WARMTH(v) { Varbits.__f_WINTERTODT_WARMTH = v; Varbits.__f_WINTERTODT_WARMTH_done = true; }
  static __f_COMBAT_TASK_EASY_done = false;
  static get COMBAT_TASK_EASY() {
    if (!Varbits.__f_COMBAT_TASK_EASY_done) { Varbits.__f_COMBAT_TASK_EASY_done = true; Varbits.__f_COMBAT_TASK_EASY = 12885; }
    return Varbits.__f_COMBAT_TASK_EASY;
  }
  static set COMBAT_TASK_EASY(v) { Varbits.__f_COMBAT_TASK_EASY = v; Varbits.__f_COMBAT_TASK_EASY_done = true; }
  static __f_COMBAT_TASK_MEDIUM_done = false;
  static get COMBAT_TASK_MEDIUM() {
    if (!Varbits.__f_COMBAT_TASK_MEDIUM_done) { Varbits.__f_COMBAT_TASK_MEDIUM_done = true; Varbits.__f_COMBAT_TASK_MEDIUM = 12886; }
    return Varbits.__f_COMBAT_TASK_MEDIUM;
  }
  static set COMBAT_TASK_MEDIUM(v) { Varbits.__f_COMBAT_TASK_MEDIUM = v; Varbits.__f_COMBAT_TASK_MEDIUM_done = true; }
  static __f_COMBAT_TASK_HARD_done = false;
  static get COMBAT_TASK_HARD() {
    if (!Varbits.__f_COMBAT_TASK_HARD_done) { Varbits.__f_COMBAT_TASK_HARD_done = true; Varbits.__f_COMBAT_TASK_HARD = 12887; }
    return Varbits.__f_COMBAT_TASK_HARD;
  }
  static set COMBAT_TASK_HARD(v) { Varbits.__f_COMBAT_TASK_HARD = v; Varbits.__f_COMBAT_TASK_HARD_done = true; }
  static __f_COMBAT_TASK_ELITE_done = false;
  static get COMBAT_TASK_ELITE() {
    if (!Varbits.__f_COMBAT_TASK_ELITE_done) { Varbits.__f_COMBAT_TASK_ELITE_done = true; Varbits.__f_COMBAT_TASK_ELITE = 12888; }
    return Varbits.__f_COMBAT_TASK_ELITE;
  }
  static set COMBAT_TASK_ELITE(v) { Varbits.__f_COMBAT_TASK_ELITE = v; Varbits.__f_COMBAT_TASK_ELITE_done = true; }
  static __f_COMBAT_TASK_MASTER_done = false;
  static get COMBAT_TASK_MASTER() {
    if (!Varbits.__f_COMBAT_TASK_MASTER_done) { Varbits.__f_COMBAT_TASK_MASTER_done = true; Varbits.__f_COMBAT_TASK_MASTER = 12889; }
    return Varbits.__f_COMBAT_TASK_MASTER;
  }
  static set COMBAT_TASK_MASTER(v) { Varbits.__f_COMBAT_TASK_MASTER = v; Varbits.__f_COMBAT_TASK_MASTER_done = true; }
  static __f_COMBAT_TASK_GRANDMASTER_done = false;
  static get COMBAT_TASK_GRANDMASTER() {
    if (!Varbits.__f_COMBAT_TASK_GRANDMASTER_done) { Varbits.__f_COMBAT_TASK_GRANDMASTER_done = true; Varbits.__f_COMBAT_TASK_GRANDMASTER = 12890; }
    return Varbits.__f_COMBAT_TASK_GRANDMASTER;
  }
  static set COMBAT_TASK_GRANDMASTER(v) { Varbits.__f_COMBAT_TASK_GRANDMASTER = v; Varbits.__f_COMBAT_TASK_GRANDMASTER_done = true; }
  static __f_LEPRECHAUNS_LUCK_done = false;
  static get LEPRECHAUNS_LUCK() {
    if (!Varbits.__f_LEPRECHAUNS_LUCK_done) { Varbits.__f_LEPRECHAUNS_LUCK_done = true; Varbits.__f_LEPRECHAUNS_LUCK = 15344; }
    return Varbits.__f_LEPRECHAUNS_LUCK;
  }
  static set LEPRECHAUNS_LUCK(v) { Varbits.__f_LEPRECHAUNS_LUCK = v; Varbits.__f_LEPRECHAUNS_LUCK_done = true; }
  static __f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL_done = false;
  static get LEAGUES_MELEE_COMBAT_MASTERY_LEVEL() {
    if (!Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL_done) { Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL_done = true; Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL = 11580; }
    return Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL;
  }
  static set LEAGUES_MELEE_COMBAT_MASTERY_LEVEL(v) { Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL = v; Varbits.__f_LEAGUES_MELEE_COMBAT_MASTERY_LEVEL_done = true; }
  static __f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL_done = false;
  static get LEAGUES_RANGED_COMBAT_MASTERY_LEVEL() {
    if (!Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL_done) { Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL_done = true; Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL = 11581; }
    return Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL;
  }
  static set LEAGUES_RANGED_COMBAT_MASTERY_LEVEL(v) { Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL = v; Varbits.__f_LEAGUES_RANGED_COMBAT_MASTERY_LEVEL_done = true; }
  static __f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL_done = false;
  static get LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL() {
    if (!Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL_done) { Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL_done = true; Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL = 11582; }
    return Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL;
  }
  static set LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL(v) { Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL = v; Varbits.__f_LEAGUES_MAGIC_COMBAT_MASTERY_LEVEL_done = true; }
  static __f_BURTHORPE_SLAYER_MASTER_done = false;
  static get BURTHORPE_SLAYER_MASTER() {
    if (!Varbits.__f_BURTHORPE_SLAYER_MASTER_done) { Varbits.__f_BURTHORPE_SLAYER_MASTER_done = true; Varbits.__f_BURTHORPE_SLAYER_MASTER = 10782; }
    return Varbits.__f_BURTHORPE_SLAYER_MASTER;
  }
  static set BURTHORPE_SLAYER_MASTER(v) { Varbits.__f_BURTHORPE_SLAYER_MASTER = v; Varbits.__f_BURTHORPE_SLAYER_MASTER_done = true; }
  static __f_JARVIS_GRAVESTONE_done = false;
  static get JARVIS_GRAVESTONE() {
    if (!Varbits.__f_JARVIS_GRAVESTONE_done) { Varbits.__f_JARVIS_GRAVESTONE_done = true; Varbits.__f_JARVIS_GRAVESTONE = 6008; }
    return Varbits.__f_JARVIS_GRAVESTONE;
  }
  static set JARVIS_GRAVESTONE(v) { Varbits.__f_JARVIS_GRAVESTONE = v; Varbits.__f_JARVIS_GRAVESTONE_done = true; }
  static __f_IN_LMS_done = false;
  static get IN_LMS() {
    if (!Varbits.__f_IN_LMS_done) { Varbits.__f_IN_LMS_done = true; Varbits.__f_IN_LMS = 5314; }
    return Varbits.__f_IN_LMS;
  }
  static set IN_LMS(v) { Varbits.__f_IN_LMS = v; Varbits.__f_IN_LMS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Varbits.__clinitDone) return;
    Varbits.__clinitDone = true;
  }

}

