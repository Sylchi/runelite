import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class SpriteID {
  static __f_RS2_CHATBOX_BUTTONS_done = false;
  static get RS2_CHATBOX_BUTTONS() {
    if (!SpriteID.__f_RS2_CHATBOX_BUTTONS_done) { SpriteID.__f_RS2_CHATBOX_BUTTONS_done = true; SpriteID.__f_RS2_CHATBOX_BUTTONS = 0; }
    return SpriteID.__f_RS2_CHATBOX_BUTTONS;
  }
  static set RS2_CHATBOX_BUTTONS(v) { SpriteID.__f_RS2_CHATBOX_BUTTONS = v; SpriteID.__f_RS2_CHATBOX_BUTTONS_done = true; }
  static __f_RS2_TABS_ROW_BOTTOM_done = false;
  static get RS2_TABS_ROW_BOTTOM() {
    if (!SpriteID.__f_RS2_TABS_ROW_BOTTOM_done) { SpriteID.__f_RS2_TABS_ROW_BOTTOM_done = true; SpriteID.__f_RS2_TABS_ROW_BOTTOM = 1; }
    return SpriteID.__f_RS2_TABS_ROW_BOTTOM;
  }
  static set RS2_TABS_ROW_BOTTOM(v) { SpriteID.__f_RS2_TABS_ROW_BOTTOM = v; SpriteID.__f_RS2_TABS_ROW_BOTTOM_done = true; }
  static __f_RS2_TABS_ROW_TOP_done = false;
  static get RS2_TABS_ROW_TOP() {
    if (!SpriteID.__f_RS2_TABS_ROW_TOP_done) { SpriteID.__f_RS2_TABS_ROW_TOP_done = true; SpriteID.__f_RS2_TABS_ROW_TOP = 2; }
    return SpriteID.__f_RS2_TABS_ROW_TOP;
  }
  static set RS2_TABS_ROW_TOP(v) { SpriteID.__f_RS2_TABS_ROW_TOP = v; SpriteID.__f_RS2_TABS_ROW_TOP_done = true; }
  static __f_RS2_CHATBOX_EDGE_TOP_done = false;
  static get RS2_CHATBOX_EDGE_TOP() {
    if (!SpriteID.__f_RS2_CHATBOX_EDGE_TOP_done) { SpriteID.__f_RS2_CHATBOX_EDGE_TOP_done = true; SpriteID.__f_RS2_CHATBOX_EDGE_TOP = 3; }
    return SpriteID.__f_RS2_CHATBOX_EDGE_TOP;
  }
  static set RS2_CHATBOX_EDGE_TOP(v) { SpriteID.__f_RS2_CHATBOX_EDGE_TOP = v; SpriteID.__f_RS2_CHATBOX_EDGE_TOP_done = true; }
  static __f_RS2_WINDOW_FRAME_EDGE_LEFT_done = false;
  static get RS2_WINDOW_FRAME_EDGE_LEFT() {
    if (!SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT_done) { SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT_done = true; SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT = 4; }
    return SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT;
  }
  static set RS2_WINDOW_FRAME_EDGE_LEFT(v) { SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT = v; SpriteID.__f_RS2_WINDOW_FRAME_EDGE_LEFT_done = true; }
  static __f_RS2_CHATBOX_EDGE_LEFT_done = false;
  static get RS2_CHATBOX_EDGE_LEFT() {
    if (!SpriteID.__f_RS2_CHATBOX_EDGE_LEFT_done) { SpriteID.__f_RS2_CHATBOX_EDGE_LEFT_done = true; SpriteID.__f_RS2_CHATBOX_EDGE_LEFT = 5; }
    return SpriteID.__f_RS2_CHATBOX_EDGE_LEFT;
  }
  static set RS2_CHATBOX_EDGE_LEFT(v) { SpriteID.__f_RS2_CHATBOX_EDGE_LEFT = v; SpriteID.__f_RS2_CHATBOX_EDGE_LEFT_done = true; }
  static __f_RS2_MINIMAP_FRAME_EDGE_RIGHT_done = false;
  static get RS2_MINIMAP_FRAME_EDGE_RIGHT() {
    if (!SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT_done) { SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT_done = true; SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT = 6; }
    return SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT;
  }
  static set RS2_MINIMAP_FRAME_EDGE_RIGHT(v) { SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT = v; SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_RIGHT_done = true; }
  static __f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT_done = false;
  static get RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT() {
    if (!SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT_done) { SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT_done = true; SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT = 7; }
    return SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT;
  }
  static set RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT(v) { SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT = v; SpriteID.__f_RS2_SIDE_PANEL_EDGES_LEFT_AND_RIGHT_done = true; }
  static __f_RS2_WINDOW_FRAME_EDGE_TOP_done = false;
  static get RS2_WINDOW_FRAME_EDGE_TOP() {
    if (!SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP_done) { SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP_done = true; SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP = 8; }
    return SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP;
  }
  static set RS2_WINDOW_FRAME_EDGE_TOP(v) { SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP = v; SpriteID.__f_RS2_WINDOW_FRAME_EDGE_TOP_done = true; }
  static __f_RS2_MINIMAP_FRAME_EDGE_LEFT_done = false;
  static get RS2_MINIMAP_FRAME_EDGE_LEFT() {
    if (!SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT_done) { SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT_done = true; SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT = 9; }
    return SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT;
  }
  static set RS2_MINIMAP_FRAME_EDGE_LEFT(v) { SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT = v; SpriteID.__f_RS2_MINIMAP_FRAME_EDGE_LEFT_done = true; }
  static __f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER_done = false;
  static get RS2_SIDE_PANEL_EDGE_LEFT_UPPER() {
    if (!SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER_done) { SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER_done = true; SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER = 10; }
    return SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER;
  }
  static set RS2_SIDE_PANEL_EDGE_LEFT_UPPER(v) { SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER = v; SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_UPPER_done = true; }
  static __f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT_done = false;
  static get RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT() {
    if (!SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT_done) { SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT_done = true; SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT = 11; }
    return SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT;
  }
  static set RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT(v) { SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT = v; SpriteID.__f_RS2_SIDE_PANEL_EDGE_LEFT_LOWER_JOINING_CHATBOX_EDGE_RIGHT_done = true; }
  static __f_RS2_MINIMAP_FRAME_done = false;
  static get RS2_MINIMAP_FRAME() {
    if (!SpriteID.__f_RS2_MINIMAP_FRAME_done) { SpriteID.__f_RS2_MINIMAP_FRAME_done = true; SpriteID.__f_RS2_MINIMAP_FRAME = 12; }
    return SpriteID.__f_RS2_MINIMAP_FRAME;
  }
  static set RS2_MINIMAP_FRAME(v) { SpriteID.__f_RS2_MINIMAP_FRAME = v; SpriteID.__f_RS2_MINIMAP_FRAME_done = true; }
  static __f_RS2_CHATBOX_BACKGROUND_done = false;
  static get RS2_CHATBOX_BACKGROUND() {
    if (!SpriteID.__f_RS2_CHATBOX_BACKGROUND_done) { SpriteID.__f_RS2_CHATBOX_BACKGROUND_done = true; SpriteID.__f_RS2_CHATBOX_BACKGROUND = 13; }
    return SpriteID.__f_RS2_CHATBOX_BACKGROUND;
  }
  static set RS2_CHATBOX_BACKGROUND(v) { SpriteID.__f_RS2_CHATBOX_BACKGROUND = v; SpriteID.__f_RS2_CHATBOX_BACKGROUND_done = true; }
  static __f_RS2_SIDE_PANEL_BACKGROUND_done = false;
  static get RS2_SIDE_PANEL_BACKGROUND() {
    if (!SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND_done) { SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND_done = true; SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND = 14; }
    return SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND;
  }
  static set RS2_SIDE_PANEL_BACKGROUND(v) { SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND = v; SpriteID.__f_RS2_SIDE_PANEL_BACKGROUND_done = true; }
  static __f_SPELL_WIND_STRIKE_done = false;
  static get SPELL_WIND_STRIKE() {
    if (!SpriteID.__f_SPELL_WIND_STRIKE_done) { SpriteID.__f_SPELL_WIND_STRIKE_done = true; SpriteID.__f_SPELL_WIND_STRIKE = 15; }
    return SpriteID.__f_SPELL_WIND_STRIKE;
  }
  static set SPELL_WIND_STRIKE(v) { SpriteID.__f_SPELL_WIND_STRIKE = v; SpriteID.__f_SPELL_WIND_STRIKE_done = true; }
  static __f_SPELL_CONFUSE_done = false;
  static get SPELL_CONFUSE() {
    if (!SpriteID.__f_SPELL_CONFUSE_done) { SpriteID.__f_SPELL_CONFUSE_done = true; SpriteID.__f_SPELL_CONFUSE = 16; }
    return SpriteID.__f_SPELL_CONFUSE;
  }
  static set SPELL_CONFUSE(v) { SpriteID.__f_SPELL_CONFUSE = v; SpriteID.__f_SPELL_CONFUSE_done = true; }
  static __f_SPELL_WATER_STRIKE_done = false;
  static get SPELL_WATER_STRIKE() {
    if (!SpriteID.__f_SPELL_WATER_STRIKE_done) { SpriteID.__f_SPELL_WATER_STRIKE_done = true; SpriteID.__f_SPELL_WATER_STRIKE = 17; }
    return SpriteID.__f_SPELL_WATER_STRIKE;
  }
  static set SPELL_WATER_STRIKE(v) { SpriteID.__f_SPELL_WATER_STRIKE = v; SpriteID.__f_SPELL_WATER_STRIKE_done = true; }
  static __f_SPELL_LVL_1_ENCHANT_done = false;
  static get SPELL_LVL_1_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_1_ENCHANT_done) { SpriteID.__f_SPELL_LVL_1_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_1_ENCHANT = 18; }
    return SpriteID.__f_SPELL_LVL_1_ENCHANT;
  }
  static set SPELL_LVL_1_ENCHANT(v) { SpriteID.__f_SPELL_LVL_1_ENCHANT = v; SpriteID.__f_SPELL_LVL_1_ENCHANT_done = true; }
  static __f_SPELL_EARTH_STRIKE_done = false;
  static get SPELL_EARTH_STRIKE() {
    if (!SpriteID.__f_SPELL_EARTH_STRIKE_done) { SpriteID.__f_SPELL_EARTH_STRIKE_done = true; SpriteID.__f_SPELL_EARTH_STRIKE = 19; }
    return SpriteID.__f_SPELL_EARTH_STRIKE;
  }
  static set SPELL_EARTH_STRIKE(v) { SpriteID.__f_SPELL_EARTH_STRIKE = v; SpriteID.__f_SPELL_EARTH_STRIKE_done = true; }
  static __f_SPELL_WEAKEN_done = false;
  static get SPELL_WEAKEN() {
    if (!SpriteID.__f_SPELL_WEAKEN_done) { SpriteID.__f_SPELL_WEAKEN_done = true; SpriteID.__f_SPELL_WEAKEN = 20; }
    return SpriteID.__f_SPELL_WEAKEN;
  }
  static set SPELL_WEAKEN(v) { SpriteID.__f_SPELL_WEAKEN = v; SpriteID.__f_SPELL_WEAKEN_done = true; }
  static __f_SPELL_FIRE_STRIKE_done = false;
  static get SPELL_FIRE_STRIKE() {
    if (!SpriteID.__f_SPELL_FIRE_STRIKE_done) { SpriteID.__f_SPELL_FIRE_STRIKE_done = true; SpriteID.__f_SPELL_FIRE_STRIKE = 21; }
    return SpriteID.__f_SPELL_FIRE_STRIKE;
  }
  static set SPELL_FIRE_STRIKE(v) { SpriteID.__f_SPELL_FIRE_STRIKE = v; SpriteID.__f_SPELL_FIRE_STRIKE_done = true; }
  static __f_SPELL_BONES_TO_BANANAS_done = false;
  static get SPELL_BONES_TO_BANANAS() {
    if (!SpriteID.__f_SPELL_BONES_TO_BANANAS_done) { SpriteID.__f_SPELL_BONES_TO_BANANAS_done = true; SpriteID.__f_SPELL_BONES_TO_BANANAS = 22; }
    return SpriteID.__f_SPELL_BONES_TO_BANANAS;
  }
  static set SPELL_BONES_TO_BANANAS(v) { SpriteID.__f_SPELL_BONES_TO_BANANAS = v; SpriteID.__f_SPELL_BONES_TO_BANANAS_done = true; }
  static __f_SPELL_WIND_BOLT_done = false;
  static get SPELL_WIND_BOLT() {
    if (!SpriteID.__f_SPELL_WIND_BOLT_done) { SpriteID.__f_SPELL_WIND_BOLT_done = true; SpriteID.__f_SPELL_WIND_BOLT = 23; }
    return SpriteID.__f_SPELL_WIND_BOLT;
  }
  static set SPELL_WIND_BOLT(v) { SpriteID.__f_SPELL_WIND_BOLT = v; SpriteID.__f_SPELL_WIND_BOLT_done = true; }
  static __f_SPELL_CURSE_done = false;
  static get SPELL_CURSE() {
    if (!SpriteID.__f_SPELL_CURSE_done) { SpriteID.__f_SPELL_CURSE_done = true; SpriteID.__f_SPELL_CURSE = 24; }
    return SpriteID.__f_SPELL_CURSE;
  }
  static set SPELL_CURSE(v) { SpriteID.__f_SPELL_CURSE = v; SpriteID.__f_SPELL_CURSE_done = true; }
  static __f_SPELL_LOW_LEVEL_ALCHEMY_done = false;
  static get SPELL_LOW_LEVEL_ALCHEMY() {
    if (!SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_done) { SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_done = true; SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY = 25; }
    return SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY;
  }
  static set SPELL_LOW_LEVEL_ALCHEMY(v) { SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY = v; SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_done = true; }
  static __f_SPELL_WATER_BOLT_done = false;
  static get SPELL_WATER_BOLT() {
    if (!SpriteID.__f_SPELL_WATER_BOLT_done) { SpriteID.__f_SPELL_WATER_BOLT_done = true; SpriteID.__f_SPELL_WATER_BOLT = 26; }
    return SpriteID.__f_SPELL_WATER_BOLT;
  }
  static set SPELL_WATER_BOLT(v) { SpriteID.__f_SPELL_WATER_BOLT = v; SpriteID.__f_SPELL_WATER_BOLT_done = true; }
  static __f_SPELL_VARROCK_TELEPORT_done = false;
  static get SPELL_VARROCK_TELEPORT() {
    if (!SpriteID.__f_SPELL_VARROCK_TELEPORT_done) { SpriteID.__f_SPELL_VARROCK_TELEPORT_done = true; SpriteID.__f_SPELL_VARROCK_TELEPORT = 27; }
    return SpriteID.__f_SPELL_VARROCK_TELEPORT;
  }
  static set SPELL_VARROCK_TELEPORT(v) { SpriteID.__f_SPELL_VARROCK_TELEPORT = v; SpriteID.__f_SPELL_VARROCK_TELEPORT_done = true; }
  static __f_SPELL_LVL_2_ENCHANT_done = false;
  static get SPELL_LVL_2_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_2_ENCHANT_done) { SpriteID.__f_SPELL_LVL_2_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_2_ENCHANT = 28; }
    return SpriteID.__f_SPELL_LVL_2_ENCHANT;
  }
  static set SPELL_LVL_2_ENCHANT(v) { SpriteID.__f_SPELL_LVL_2_ENCHANT = v; SpriteID.__f_SPELL_LVL_2_ENCHANT_done = true; }
  static __f_SPELL_EARTH_BOLT_done = false;
  static get SPELL_EARTH_BOLT() {
    if (!SpriteID.__f_SPELL_EARTH_BOLT_done) { SpriteID.__f_SPELL_EARTH_BOLT_done = true; SpriteID.__f_SPELL_EARTH_BOLT = 29; }
    return SpriteID.__f_SPELL_EARTH_BOLT;
  }
  static set SPELL_EARTH_BOLT(v) { SpriteID.__f_SPELL_EARTH_BOLT = v; SpriteID.__f_SPELL_EARTH_BOLT_done = true; }
  static __f_SPELL_LUMBRIDGE_TELEPORT_done = false;
  static get SPELL_LUMBRIDGE_TELEPORT() {
    if (!SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_done) { SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_done = true; SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT = 30; }
    return SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT;
  }
  static set SPELL_LUMBRIDGE_TELEPORT(v) { SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT = v; SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_done = true; }
  static __f_SPELL_TELEKINETIC_GRAB_done = false;
  static get SPELL_TELEKINETIC_GRAB() {
    if (!SpriteID.__f_SPELL_TELEKINETIC_GRAB_done) { SpriteID.__f_SPELL_TELEKINETIC_GRAB_done = true; SpriteID.__f_SPELL_TELEKINETIC_GRAB = 31; }
    return SpriteID.__f_SPELL_TELEKINETIC_GRAB;
  }
  static set SPELL_TELEKINETIC_GRAB(v) { SpriteID.__f_SPELL_TELEKINETIC_GRAB = v; SpriteID.__f_SPELL_TELEKINETIC_GRAB_done = true; }
  static __f_SPELL_FIRE_BOLT_done = false;
  static get SPELL_FIRE_BOLT() {
    if (!SpriteID.__f_SPELL_FIRE_BOLT_done) { SpriteID.__f_SPELL_FIRE_BOLT_done = true; SpriteID.__f_SPELL_FIRE_BOLT = 32; }
    return SpriteID.__f_SPELL_FIRE_BOLT;
  }
  static set SPELL_FIRE_BOLT(v) { SpriteID.__f_SPELL_FIRE_BOLT = v; SpriteID.__f_SPELL_FIRE_BOLT_done = true; }
  static __f_SPELL_FALADOR_TELEPORT_done = false;
  static get SPELL_FALADOR_TELEPORT() {
    if (!SpriteID.__f_SPELL_FALADOR_TELEPORT_done) { SpriteID.__f_SPELL_FALADOR_TELEPORT_done = true; SpriteID.__f_SPELL_FALADOR_TELEPORT = 33; }
    return SpriteID.__f_SPELL_FALADOR_TELEPORT;
  }
  static set SPELL_FALADOR_TELEPORT(v) { SpriteID.__f_SPELL_FALADOR_TELEPORT = v; SpriteID.__f_SPELL_FALADOR_TELEPORT_done = true; }
  static __f_SPELL_CRUMBLE_UNDEAD_done = false;
  static get SPELL_CRUMBLE_UNDEAD() {
    if (!SpriteID.__f_SPELL_CRUMBLE_UNDEAD_done) { SpriteID.__f_SPELL_CRUMBLE_UNDEAD_done = true; SpriteID.__f_SPELL_CRUMBLE_UNDEAD = 34; }
    return SpriteID.__f_SPELL_CRUMBLE_UNDEAD;
  }
  static set SPELL_CRUMBLE_UNDEAD(v) { SpriteID.__f_SPELL_CRUMBLE_UNDEAD = v; SpriteID.__f_SPELL_CRUMBLE_UNDEAD_done = true; }
  static __f_SPELL_WIND_BLAST_done = false;
  static get SPELL_WIND_BLAST() {
    if (!SpriteID.__f_SPELL_WIND_BLAST_done) { SpriteID.__f_SPELL_WIND_BLAST_done = true; SpriteID.__f_SPELL_WIND_BLAST = 35; }
    return SpriteID.__f_SPELL_WIND_BLAST;
  }
  static set SPELL_WIND_BLAST(v) { SpriteID.__f_SPELL_WIND_BLAST = v; SpriteID.__f_SPELL_WIND_BLAST_done = true; }
  static __f_SPELL_SUPERHEAT_ITEM_done = false;
  static get SPELL_SUPERHEAT_ITEM() {
    if (!SpriteID.__f_SPELL_SUPERHEAT_ITEM_done) { SpriteID.__f_SPELL_SUPERHEAT_ITEM_done = true; SpriteID.__f_SPELL_SUPERHEAT_ITEM = 36; }
    return SpriteID.__f_SPELL_SUPERHEAT_ITEM;
  }
  static set SPELL_SUPERHEAT_ITEM(v) { SpriteID.__f_SPELL_SUPERHEAT_ITEM = v; SpriteID.__f_SPELL_SUPERHEAT_ITEM_done = true; }
  static __f_SPELL_CAMELOT_TELEPORT_done = false;
  static get SPELL_CAMELOT_TELEPORT() {
    if (!SpriteID.__f_SPELL_CAMELOT_TELEPORT_done) { SpriteID.__f_SPELL_CAMELOT_TELEPORT_done = true; SpriteID.__f_SPELL_CAMELOT_TELEPORT = 37; }
    return SpriteID.__f_SPELL_CAMELOT_TELEPORT;
  }
  static set SPELL_CAMELOT_TELEPORT(v) { SpriteID.__f_SPELL_CAMELOT_TELEPORT = v; SpriteID.__f_SPELL_CAMELOT_TELEPORT_done = true; }
  static __f_SPELL_WATER_BLAST_done = false;
  static get SPELL_WATER_BLAST() {
    if (!SpriteID.__f_SPELL_WATER_BLAST_done) { SpriteID.__f_SPELL_WATER_BLAST_done = true; SpriteID.__f_SPELL_WATER_BLAST = 38; }
    return SpriteID.__f_SPELL_WATER_BLAST;
  }
  static set SPELL_WATER_BLAST(v) { SpriteID.__f_SPELL_WATER_BLAST = v; SpriteID.__f_SPELL_WATER_BLAST_done = true; }
  static __f_SPELL_LVL_3_ENCHANT_done = false;
  static get SPELL_LVL_3_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_3_ENCHANT_done) { SpriteID.__f_SPELL_LVL_3_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_3_ENCHANT = 39; }
    return SpriteID.__f_SPELL_LVL_3_ENCHANT;
  }
  static set SPELL_LVL_3_ENCHANT(v) { SpriteID.__f_SPELL_LVL_3_ENCHANT = v; SpriteID.__f_SPELL_LVL_3_ENCHANT_done = true; }
  static __f_SPELL_EARTH_BLAST_done = false;
  static get SPELL_EARTH_BLAST() {
    if (!SpriteID.__f_SPELL_EARTH_BLAST_done) { SpriteID.__f_SPELL_EARTH_BLAST_done = true; SpriteID.__f_SPELL_EARTH_BLAST = 40; }
    return SpriteID.__f_SPELL_EARTH_BLAST;
  }
  static set SPELL_EARTH_BLAST(v) { SpriteID.__f_SPELL_EARTH_BLAST = v; SpriteID.__f_SPELL_EARTH_BLAST_done = true; }
  static __f_SPELL_HIGH_LEVEL_ALCHEMY_done = false;
  static get SPELL_HIGH_LEVEL_ALCHEMY() {
    if (!SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_done) { SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_done = true; SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY = 41; }
    return SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY;
  }
  static set SPELL_HIGH_LEVEL_ALCHEMY(v) { SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY = v; SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_done = true; }
  static __f_SPELL_CHARGE_WATER_ORB_done = false;
  static get SPELL_CHARGE_WATER_ORB() {
    if (!SpriteID.__f_SPELL_CHARGE_WATER_ORB_done) { SpriteID.__f_SPELL_CHARGE_WATER_ORB_done = true; SpriteID.__f_SPELL_CHARGE_WATER_ORB = 42; }
    return SpriteID.__f_SPELL_CHARGE_WATER_ORB;
  }
  static set SPELL_CHARGE_WATER_ORB(v) { SpriteID.__f_SPELL_CHARGE_WATER_ORB = v; SpriteID.__f_SPELL_CHARGE_WATER_ORB_done = true; }
  static __f_SPELL_LVL_4_ENCHANT_done = false;
  static get SPELL_LVL_4_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_4_ENCHANT_done) { SpriteID.__f_SPELL_LVL_4_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_4_ENCHANT = 43; }
    return SpriteID.__f_SPELL_LVL_4_ENCHANT;
  }
  static set SPELL_LVL_4_ENCHANT(v) { SpriteID.__f_SPELL_LVL_4_ENCHANT = v; SpriteID.__f_SPELL_LVL_4_ENCHANT_done = true; }
  static __f_SPELL_FIRE_BLAST_done = false;
  static get SPELL_FIRE_BLAST() {
    if (!SpriteID.__f_SPELL_FIRE_BLAST_done) { SpriteID.__f_SPELL_FIRE_BLAST_done = true; SpriteID.__f_SPELL_FIRE_BLAST = 44; }
    return SpriteID.__f_SPELL_FIRE_BLAST;
  }
  static set SPELL_FIRE_BLAST(v) { SpriteID.__f_SPELL_FIRE_BLAST = v; SpriteID.__f_SPELL_FIRE_BLAST_done = true; }
  static __f_SPELL_CHARGE_EARTH_ORB_done = false;
  static get SPELL_CHARGE_EARTH_ORB() {
    if (!SpriteID.__f_SPELL_CHARGE_EARTH_ORB_done) { SpriteID.__f_SPELL_CHARGE_EARTH_ORB_done = true; SpriteID.__f_SPELL_CHARGE_EARTH_ORB = 45; }
    return SpriteID.__f_SPELL_CHARGE_EARTH_ORB;
  }
  static set SPELL_CHARGE_EARTH_ORB(v) { SpriteID.__f_SPELL_CHARGE_EARTH_ORB = v; SpriteID.__f_SPELL_CHARGE_EARTH_ORB_done = true; }
  static __f_SPELL_WIND_WAVE_done = false;
  static get SPELL_WIND_WAVE() {
    if (!SpriteID.__f_SPELL_WIND_WAVE_done) { SpriteID.__f_SPELL_WIND_WAVE_done = true; SpriteID.__f_SPELL_WIND_WAVE = 46; }
    return SpriteID.__f_SPELL_WIND_WAVE;
  }
  static set SPELL_WIND_WAVE(v) { SpriteID.__f_SPELL_WIND_WAVE = v; SpriteID.__f_SPELL_WIND_WAVE_done = true; }
  static __f_SPELL_CHARGE_FIRE_ORB_done = false;
  static get SPELL_CHARGE_FIRE_ORB() {
    if (!SpriteID.__f_SPELL_CHARGE_FIRE_ORB_done) { SpriteID.__f_SPELL_CHARGE_FIRE_ORB_done = true; SpriteID.__f_SPELL_CHARGE_FIRE_ORB = 47; }
    return SpriteID.__f_SPELL_CHARGE_FIRE_ORB;
  }
  static set SPELL_CHARGE_FIRE_ORB(v) { SpriteID.__f_SPELL_CHARGE_FIRE_ORB = v; SpriteID.__f_SPELL_CHARGE_FIRE_ORB_done = true; }
  static __f_SPELL_WATER_WAVE_done = false;
  static get SPELL_WATER_WAVE() {
    if (!SpriteID.__f_SPELL_WATER_WAVE_done) { SpriteID.__f_SPELL_WATER_WAVE_done = true; SpriteID.__f_SPELL_WATER_WAVE = 48; }
    return SpriteID.__f_SPELL_WATER_WAVE;
  }
  static set SPELL_WATER_WAVE(v) { SpriteID.__f_SPELL_WATER_WAVE = v; SpriteID.__f_SPELL_WATER_WAVE_done = true; }
  static __f_SPELL_CHARGE_AIR_ORB_done = false;
  static get SPELL_CHARGE_AIR_ORB() {
    if (!SpriteID.__f_SPELL_CHARGE_AIR_ORB_done) { SpriteID.__f_SPELL_CHARGE_AIR_ORB_done = true; SpriteID.__f_SPELL_CHARGE_AIR_ORB = 49; }
    return SpriteID.__f_SPELL_CHARGE_AIR_ORB;
  }
  static set SPELL_CHARGE_AIR_ORB(v) { SpriteID.__f_SPELL_CHARGE_AIR_ORB = v; SpriteID.__f_SPELL_CHARGE_AIR_ORB_done = true; }
  static __f_SPELL_LVL_5_ENCHANT_done = false;
  static get SPELL_LVL_5_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_5_ENCHANT_done) { SpriteID.__f_SPELL_LVL_5_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_5_ENCHANT = 50; }
    return SpriteID.__f_SPELL_LVL_5_ENCHANT;
  }
  static set SPELL_LVL_5_ENCHANT(v) { SpriteID.__f_SPELL_LVL_5_ENCHANT = v; SpriteID.__f_SPELL_LVL_5_ENCHANT_done = true; }
  static __f_SPELL_EARTH_WAVE_done = false;
  static get SPELL_EARTH_WAVE() {
    if (!SpriteID.__f_SPELL_EARTH_WAVE_done) { SpriteID.__f_SPELL_EARTH_WAVE_done = true; SpriteID.__f_SPELL_EARTH_WAVE = 51; }
    return SpriteID.__f_SPELL_EARTH_WAVE;
  }
  static set SPELL_EARTH_WAVE(v) { SpriteID.__f_SPELL_EARTH_WAVE = v; SpriteID.__f_SPELL_EARTH_WAVE_done = true; }
  static __f_SPELL_FIRE_WAVE_done = false;
  static get SPELL_FIRE_WAVE() {
    if (!SpriteID.__f_SPELL_FIRE_WAVE_done) { SpriteID.__f_SPELL_FIRE_WAVE_done = true; SpriteID.__f_SPELL_FIRE_WAVE = 52; }
    return SpriteID.__f_SPELL_FIRE_WAVE;
  }
  static set SPELL_FIRE_WAVE(v) { SpriteID.__f_SPELL_FIRE_WAVE = v; SpriteID.__f_SPELL_FIRE_WAVE_done = true; }
  static __f_SPELL_IBAN_BLAST_done = false;
  static get SPELL_IBAN_BLAST() {
    if (!SpriteID.__f_SPELL_IBAN_BLAST_done) { SpriteID.__f_SPELL_IBAN_BLAST_done = true; SpriteID.__f_SPELL_IBAN_BLAST = 53; }
    return SpriteID.__f_SPELL_IBAN_BLAST;
  }
  static set SPELL_IBAN_BLAST(v) { SpriteID.__f_SPELL_IBAN_BLAST = v; SpriteID.__f_SPELL_IBAN_BLAST_done = true; }
  static __f_SPELL_ARDOUGNE_TELEPORT_done = false;
  static get SPELL_ARDOUGNE_TELEPORT() {
    if (!SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_done) { SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_done = true; SpriteID.__f_SPELL_ARDOUGNE_TELEPORT = 54; }
    return SpriteID.__f_SPELL_ARDOUGNE_TELEPORT;
  }
  static set SPELL_ARDOUGNE_TELEPORT(v) { SpriteID.__f_SPELL_ARDOUGNE_TELEPORT = v; SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_done = true; }
  static __f_SPELL_WATCHTOWER_TELEPORT_done = false;
  static get SPELL_WATCHTOWER_TELEPORT() {
    if (!SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_done) { SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_done = true; SpriteID.__f_SPELL_WATCHTOWER_TELEPORT = 55; }
    return SpriteID.__f_SPELL_WATCHTOWER_TELEPORT;
  }
  static set SPELL_WATCHTOWER_TELEPORT(v) { SpriteID.__f_SPELL_WATCHTOWER_TELEPORT = v; SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_done = true; }
  static __f_SPELL_VULNERABILITY_done = false;
  static get SPELL_VULNERABILITY() {
    if (!SpriteID.__f_SPELL_VULNERABILITY_done) { SpriteID.__f_SPELL_VULNERABILITY_done = true; SpriteID.__f_SPELL_VULNERABILITY = 56; }
    return SpriteID.__f_SPELL_VULNERABILITY;
  }
  static set SPELL_VULNERABILITY(v) { SpriteID.__f_SPELL_VULNERABILITY = v; SpriteID.__f_SPELL_VULNERABILITY_done = true; }
  static __f_SPELL_ENFEEBLE_done = false;
  static get SPELL_ENFEEBLE() {
    if (!SpriteID.__f_SPELL_ENFEEBLE_done) { SpriteID.__f_SPELL_ENFEEBLE_done = true; SpriteID.__f_SPELL_ENFEEBLE = 57; }
    return SpriteID.__f_SPELL_ENFEEBLE;
  }
  static set SPELL_ENFEEBLE(v) { SpriteID.__f_SPELL_ENFEEBLE = v; SpriteID.__f_SPELL_ENFEEBLE_done = true; }
  static __f_SPELL_STUN_done = false;
  static get SPELL_STUN() {
    if (!SpriteID.__f_SPELL_STUN_done) { SpriteID.__f_SPELL_STUN_done = true; SpriteID.__f_SPELL_STUN = 58; }
    return SpriteID.__f_SPELL_STUN;
  }
  static set SPELL_STUN(v) { SpriteID.__f_SPELL_STUN = v; SpriteID.__f_SPELL_STUN_done = true; }
  static __f_SPELL_FLAMES_OF_ZAMORAK_done = false;
  static get SPELL_FLAMES_OF_ZAMORAK() {
    if (!SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_done) { SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_done = true; SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK = 59; }
    return SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK;
  }
  static set SPELL_FLAMES_OF_ZAMORAK(v) { SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK = v; SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_done = true; }
  static __f_SPELL_CLAWS_OF_GUTHIX_done = false;
  static get SPELL_CLAWS_OF_GUTHIX() {
    if (!SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_done) { SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_done = true; SpriteID.__f_SPELL_CLAWS_OF_GUTHIX = 60; }
    return SpriteID.__f_SPELL_CLAWS_OF_GUTHIX;
  }
  static set SPELL_CLAWS_OF_GUTHIX(v) { SpriteID.__f_SPELL_CLAWS_OF_GUTHIX = v; SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_done = true; }
  static __f_SPELL_SARADOMIN_STRIKE_done = false;
  static get SPELL_SARADOMIN_STRIKE() {
    if (!SpriteID.__f_SPELL_SARADOMIN_STRIKE_done) { SpriteID.__f_SPELL_SARADOMIN_STRIKE_done = true; SpriteID.__f_SPELL_SARADOMIN_STRIKE = 61; }
    return SpriteID.__f_SPELL_SARADOMIN_STRIKE;
  }
  static set SPELL_SARADOMIN_STRIKE(v) { SpriteID.__f_SPELL_SARADOMIN_STRIKE = v; SpriteID.__f_SPELL_SARADOMIN_STRIKE_done = true; }
  static __f_UNUSED_SPELL_CALL_ANIMAL_done = false;
  static get UNUSED_SPELL_CALL_ANIMAL() {
    if (!SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_done) { SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_done = true; SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL = 62; }
    return SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL;
  }
  static set UNUSED_SPELL_CALL_ANIMAL(v) { SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL = v; SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_done = true; }
  static __f_UNUSED_SPELL_RAISE_SKELETON_done = false;
  static get UNUSED_SPELL_RAISE_SKELETON() {
    if (!SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_done) { SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_done = true; SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON = 63; }
    return SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON;
  }
  static set UNUSED_SPELL_RAISE_SKELETON(v) { SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON = v; SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_done = true; }
  static __f_UNUSED_SPELL_SUMMON_DEMON_done = false;
  static get UNUSED_SPELL_SUMMON_DEMON() {
    if (!SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_done) { SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_done = true; SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON = 64; }
    return SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON;
  }
  static set UNUSED_SPELL_SUMMON_DEMON(v) { SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON = v; SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_done = true; }
  static __f_SPELL_WIND_STRIKE_DISABLED_done = false;
  static get SPELL_WIND_STRIKE_DISABLED() {
    if (!SpriteID.__f_SPELL_WIND_STRIKE_DISABLED_done) { SpriteID.__f_SPELL_WIND_STRIKE_DISABLED_done = true; SpriteID.__f_SPELL_WIND_STRIKE_DISABLED = 65; }
    return SpriteID.__f_SPELL_WIND_STRIKE_DISABLED;
  }
  static set SPELL_WIND_STRIKE_DISABLED(v) { SpriteID.__f_SPELL_WIND_STRIKE_DISABLED = v; SpriteID.__f_SPELL_WIND_STRIKE_DISABLED_done = true; }
  static __f_SPELL_CONFUSE_DISABLED_done = false;
  static get SPELL_CONFUSE_DISABLED() {
    if (!SpriteID.__f_SPELL_CONFUSE_DISABLED_done) { SpriteID.__f_SPELL_CONFUSE_DISABLED_done = true; SpriteID.__f_SPELL_CONFUSE_DISABLED = 66; }
    return SpriteID.__f_SPELL_CONFUSE_DISABLED;
  }
  static set SPELL_CONFUSE_DISABLED(v) { SpriteID.__f_SPELL_CONFUSE_DISABLED = v; SpriteID.__f_SPELL_CONFUSE_DISABLED_done = true; }
  static __f_SPELL_WATER_STRIKE_DISABLED_done = false;
  static get SPELL_WATER_STRIKE_DISABLED() {
    if (!SpriteID.__f_SPELL_WATER_STRIKE_DISABLED_done) { SpriteID.__f_SPELL_WATER_STRIKE_DISABLED_done = true; SpriteID.__f_SPELL_WATER_STRIKE_DISABLED = 67; }
    return SpriteID.__f_SPELL_WATER_STRIKE_DISABLED;
  }
  static set SPELL_WATER_STRIKE_DISABLED(v) { SpriteID.__f_SPELL_WATER_STRIKE_DISABLED = v; SpriteID.__f_SPELL_WATER_STRIKE_DISABLED_done = true; }
  static __f_SPELL_LVL_1_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_1_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED = 68; }
    return SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_1_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_1_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_EARTH_STRIKE_DISABLED_done = false;
  static get SPELL_EARTH_STRIKE_DISABLED() {
    if (!SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED_done) { SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED_done = true; SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED = 69; }
    return SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED;
  }
  static set SPELL_EARTH_STRIKE_DISABLED(v) { SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED = v; SpriteID.__f_SPELL_EARTH_STRIKE_DISABLED_done = true; }
  static __f_SPELL_WEAKEN_DISABLED_done = false;
  static get SPELL_WEAKEN_DISABLED() {
    if (!SpriteID.__f_SPELL_WEAKEN_DISABLED_done) { SpriteID.__f_SPELL_WEAKEN_DISABLED_done = true; SpriteID.__f_SPELL_WEAKEN_DISABLED = 70; }
    return SpriteID.__f_SPELL_WEAKEN_DISABLED;
  }
  static set SPELL_WEAKEN_DISABLED(v) { SpriteID.__f_SPELL_WEAKEN_DISABLED = v; SpriteID.__f_SPELL_WEAKEN_DISABLED_done = true; }
  static __f_SPELL_FIRE_STRIKE_DISABLED_done = false;
  static get SPELL_FIRE_STRIKE_DISABLED() {
    if (!SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED_done) { SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED_done = true; SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED = 71; }
    return SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED;
  }
  static set SPELL_FIRE_STRIKE_DISABLED(v) { SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED = v; SpriteID.__f_SPELL_FIRE_STRIKE_DISABLED_done = true; }
  static __f_SPELL_BONES_TO_BANANAS_DISABLED_done = false;
  static get SPELL_BONES_TO_BANANAS_DISABLED() {
    if (!SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED_done) { SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED_done = true; SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED = 72; }
    return SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED;
  }
  static set SPELL_BONES_TO_BANANAS_DISABLED(v) { SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED = v; SpriteID.__f_SPELL_BONES_TO_BANANAS_DISABLED_done = true; }
  static __f_SPELL_WIND_BOLT_DISABLED_done = false;
  static get SPELL_WIND_BOLT_DISABLED() {
    if (!SpriteID.__f_SPELL_WIND_BOLT_DISABLED_done) { SpriteID.__f_SPELL_WIND_BOLT_DISABLED_done = true; SpriteID.__f_SPELL_WIND_BOLT_DISABLED = 73; }
    return SpriteID.__f_SPELL_WIND_BOLT_DISABLED;
  }
  static set SPELL_WIND_BOLT_DISABLED(v) { SpriteID.__f_SPELL_WIND_BOLT_DISABLED = v; SpriteID.__f_SPELL_WIND_BOLT_DISABLED_done = true; }
  static __f_SPELL_CURSE_DISABLED_done = false;
  static get SPELL_CURSE_DISABLED() {
    if (!SpriteID.__f_SPELL_CURSE_DISABLED_done) { SpriteID.__f_SPELL_CURSE_DISABLED_done = true; SpriteID.__f_SPELL_CURSE_DISABLED = 74; }
    return SpriteID.__f_SPELL_CURSE_DISABLED;
  }
  static set SPELL_CURSE_DISABLED(v) { SpriteID.__f_SPELL_CURSE_DISABLED = v; SpriteID.__f_SPELL_CURSE_DISABLED_done = true; }
  static __f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED_done = false;
  static get SPELL_LOW_LEVEL_ALCHEMY_DISABLED() {
    if (!SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED_done) { SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED_done = true; SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED = 75; }
    return SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED;
  }
  static set SPELL_LOW_LEVEL_ALCHEMY_DISABLED(v) { SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED = v; SpriteID.__f_SPELL_LOW_LEVEL_ALCHEMY_DISABLED_done = true; }
  static __f_SPELL_WATER_BOLT_DISABLED_done = false;
  static get SPELL_WATER_BOLT_DISABLED() {
    if (!SpriteID.__f_SPELL_WATER_BOLT_DISABLED_done) { SpriteID.__f_SPELL_WATER_BOLT_DISABLED_done = true; SpriteID.__f_SPELL_WATER_BOLT_DISABLED = 76; }
    return SpriteID.__f_SPELL_WATER_BOLT_DISABLED;
  }
  static set SPELL_WATER_BOLT_DISABLED(v) { SpriteID.__f_SPELL_WATER_BOLT_DISABLED = v; SpriteID.__f_SPELL_WATER_BOLT_DISABLED_done = true; }
  static __f_SPELL_VARROCK_TELEPORT_DISABLED_done = false;
  static get SPELL_VARROCK_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED = 77; }
    return SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED;
  }
  static set SPELL_VARROCK_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_VARROCK_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_LVL_2_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_2_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED = 78; }
    return SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_2_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_2_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_EARTH_BOLT_DISABLED_done = false;
  static get SPELL_EARTH_BOLT_DISABLED() {
    if (!SpriteID.__f_SPELL_EARTH_BOLT_DISABLED_done) { SpriteID.__f_SPELL_EARTH_BOLT_DISABLED_done = true; SpriteID.__f_SPELL_EARTH_BOLT_DISABLED = 79; }
    return SpriteID.__f_SPELL_EARTH_BOLT_DISABLED;
  }
  static set SPELL_EARTH_BOLT_DISABLED(v) { SpriteID.__f_SPELL_EARTH_BOLT_DISABLED = v; SpriteID.__f_SPELL_EARTH_BOLT_DISABLED_done = true; }
  static __f_SPELL_LUMBRIDGE_TELEPORT_DISABLED_done = false;
  static get SPELL_LUMBRIDGE_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED = 80; }
    return SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED;
  }
  static set SPELL_LUMBRIDGE_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_LUMBRIDGE_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_TELEKINETIC_GRAB_DISABLED_done = false;
  static get SPELL_TELEKINETIC_GRAB_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED_done) { SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED_done = true; SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED = 81; }
    return SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED;
  }
  static set SPELL_TELEKINETIC_GRAB_DISABLED(v) { SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED = v; SpriteID.__f_SPELL_TELEKINETIC_GRAB_DISABLED_done = true; }
  static __f_SPELL_FIRE_BOLT_DISABLED_done = false;
  static get SPELL_FIRE_BOLT_DISABLED() {
    if (!SpriteID.__f_SPELL_FIRE_BOLT_DISABLED_done) { SpriteID.__f_SPELL_FIRE_BOLT_DISABLED_done = true; SpriteID.__f_SPELL_FIRE_BOLT_DISABLED = 82; }
    return SpriteID.__f_SPELL_FIRE_BOLT_DISABLED;
  }
  static set SPELL_FIRE_BOLT_DISABLED(v) { SpriteID.__f_SPELL_FIRE_BOLT_DISABLED = v; SpriteID.__f_SPELL_FIRE_BOLT_DISABLED_done = true; }
  static __f_SPELL_FALADOR_TELEPORT_DISABLED_done = false;
  static get SPELL_FALADOR_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED = 83; }
    return SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED;
  }
  static set SPELL_FALADOR_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_FALADOR_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_CRUMBLE_UNDEAD_DISABLED_done = false;
  static get SPELL_CRUMBLE_UNDEAD_DISABLED() {
    if (!SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED_done) { SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED_done = true; SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED = 84; }
    return SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED;
  }
  static set SPELL_CRUMBLE_UNDEAD_DISABLED(v) { SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED = v; SpriteID.__f_SPELL_CRUMBLE_UNDEAD_DISABLED_done = true; }
  static __f_SPELL_WIND_BLAST_DISABLED_done = false;
  static get SPELL_WIND_BLAST_DISABLED() {
    if (!SpriteID.__f_SPELL_WIND_BLAST_DISABLED_done) { SpriteID.__f_SPELL_WIND_BLAST_DISABLED_done = true; SpriteID.__f_SPELL_WIND_BLAST_DISABLED = 85; }
    return SpriteID.__f_SPELL_WIND_BLAST_DISABLED;
  }
  static set SPELL_WIND_BLAST_DISABLED(v) { SpriteID.__f_SPELL_WIND_BLAST_DISABLED = v; SpriteID.__f_SPELL_WIND_BLAST_DISABLED_done = true; }
  static __f_SPELL_SUPERHEAT_ITEM_DISABLED_done = false;
  static get SPELL_SUPERHEAT_ITEM_DISABLED() {
    if (!SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED_done) { SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED_done = true; SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED = 86; }
    return SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED;
  }
  static set SPELL_SUPERHEAT_ITEM_DISABLED(v) { SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED = v; SpriteID.__f_SPELL_SUPERHEAT_ITEM_DISABLED_done = true; }
  static __f_SPELL_CAMELOT_TELEPORT_DISABLED_done = false;
  static get SPELL_CAMELOT_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED = 87; }
    return SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED;
  }
  static set SPELL_CAMELOT_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_CAMELOT_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_WATER_BLAST_DISABLED_done = false;
  static get SPELL_WATER_BLAST_DISABLED() {
    if (!SpriteID.__f_SPELL_WATER_BLAST_DISABLED_done) { SpriteID.__f_SPELL_WATER_BLAST_DISABLED_done = true; SpriteID.__f_SPELL_WATER_BLAST_DISABLED = 88; }
    return SpriteID.__f_SPELL_WATER_BLAST_DISABLED;
  }
  static set SPELL_WATER_BLAST_DISABLED(v) { SpriteID.__f_SPELL_WATER_BLAST_DISABLED = v; SpriteID.__f_SPELL_WATER_BLAST_DISABLED_done = true; }
  static __f_SPELL_LVL_3_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_3_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED = 89; }
    return SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_3_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_3_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_EARTH_BLAST_DISABLED_done = false;
  static get SPELL_EARTH_BLAST_DISABLED() {
    if (!SpriteID.__f_SPELL_EARTH_BLAST_DISABLED_done) { SpriteID.__f_SPELL_EARTH_BLAST_DISABLED_done = true; SpriteID.__f_SPELL_EARTH_BLAST_DISABLED = 90; }
    return SpriteID.__f_SPELL_EARTH_BLAST_DISABLED;
  }
  static set SPELL_EARTH_BLAST_DISABLED(v) { SpriteID.__f_SPELL_EARTH_BLAST_DISABLED = v; SpriteID.__f_SPELL_EARTH_BLAST_DISABLED_done = true; }
  static __f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED_done = false;
  static get SPELL_HIGH_LEVEL_ALCHEMY_DISABLED() {
    if (!SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED_done) { SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED_done = true; SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED = 91; }
    return SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED;
  }
  static set SPELL_HIGH_LEVEL_ALCHEMY_DISABLED(v) { SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED = v; SpriteID.__f_SPELL_HIGH_LEVEL_ALCHEMY_DISABLED_done = true; }
  static __f_SPELL_CHARGE_WATER_ORB_DISABLED_done = false;
  static get SPELL_CHARGE_WATER_ORB_DISABLED() {
    if (!SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED_done) { SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED_done = true; SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED = 92; }
    return SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED;
  }
  static set SPELL_CHARGE_WATER_ORB_DISABLED(v) { SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED = v; SpriteID.__f_SPELL_CHARGE_WATER_ORB_DISABLED_done = true; }
  static __f_SPELL_LVL_4_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_4_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED = 93; }
    return SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_4_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_4_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_FIRE_BLAST_DISABLED_done = false;
  static get SPELL_FIRE_BLAST_DISABLED() {
    if (!SpriteID.__f_SPELL_FIRE_BLAST_DISABLED_done) { SpriteID.__f_SPELL_FIRE_BLAST_DISABLED_done = true; SpriteID.__f_SPELL_FIRE_BLAST_DISABLED = 94; }
    return SpriteID.__f_SPELL_FIRE_BLAST_DISABLED;
  }
  static set SPELL_FIRE_BLAST_DISABLED(v) { SpriteID.__f_SPELL_FIRE_BLAST_DISABLED = v; SpriteID.__f_SPELL_FIRE_BLAST_DISABLED_done = true; }
  static __f_SPELL_CHARGE_EARTH_ORB_DISABLED_done = false;
  static get SPELL_CHARGE_EARTH_ORB_DISABLED() {
    if (!SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED_done) { SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED_done = true; SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED = 95; }
    return SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED;
  }
  static set SPELL_CHARGE_EARTH_ORB_DISABLED(v) { SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED = v; SpriteID.__f_SPELL_CHARGE_EARTH_ORB_DISABLED_done = true; }
  static __f_SPELL_WIND_WAVE_DISABLED_done = false;
  static get SPELL_WIND_WAVE_DISABLED() {
    if (!SpriteID.__f_SPELL_WIND_WAVE_DISABLED_done) { SpriteID.__f_SPELL_WIND_WAVE_DISABLED_done = true; SpriteID.__f_SPELL_WIND_WAVE_DISABLED = 96; }
    return SpriteID.__f_SPELL_WIND_WAVE_DISABLED;
  }
  static set SPELL_WIND_WAVE_DISABLED(v) { SpriteID.__f_SPELL_WIND_WAVE_DISABLED = v; SpriteID.__f_SPELL_WIND_WAVE_DISABLED_done = true; }
  static __f_SPELL_CHARGE_FIRE_ORB_DISABLED_done = false;
  static get SPELL_CHARGE_FIRE_ORB_DISABLED() {
    if (!SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED_done) { SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED_done = true; SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED = 97; }
    return SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED;
  }
  static set SPELL_CHARGE_FIRE_ORB_DISABLED(v) { SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED = v; SpriteID.__f_SPELL_CHARGE_FIRE_ORB_DISABLED_done = true; }
  static __f_SPELL_WATER_WAVE_DISABLED_done = false;
  static get SPELL_WATER_WAVE_DISABLED() {
    if (!SpriteID.__f_SPELL_WATER_WAVE_DISABLED_done) { SpriteID.__f_SPELL_WATER_WAVE_DISABLED_done = true; SpriteID.__f_SPELL_WATER_WAVE_DISABLED = 98; }
    return SpriteID.__f_SPELL_WATER_WAVE_DISABLED;
  }
  static set SPELL_WATER_WAVE_DISABLED(v) { SpriteID.__f_SPELL_WATER_WAVE_DISABLED = v; SpriteID.__f_SPELL_WATER_WAVE_DISABLED_done = true; }
  static __f_SPELL_CHARGE_AIR_ORB_DISABLED_done = false;
  static get SPELL_CHARGE_AIR_ORB_DISABLED() {
    if (!SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED_done) { SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED_done = true; SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED = 99; }
    return SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED;
  }
  static set SPELL_CHARGE_AIR_ORB_DISABLED(v) { SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED = v; SpriteID.__f_SPELL_CHARGE_AIR_ORB_DISABLED_done = true; }
  static __f_SPELL_LVL_5_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_5_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED = 100; }
    return SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_5_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_5_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_EARTH_WAVE_DISABLED_done = false;
  static get SPELL_EARTH_WAVE_DISABLED() {
    if (!SpriteID.__f_SPELL_EARTH_WAVE_DISABLED_done) { SpriteID.__f_SPELL_EARTH_WAVE_DISABLED_done = true; SpriteID.__f_SPELL_EARTH_WAVE_DISABLED = 101; }
    return SpriteID.__f_SPELL_EARTH_WAVE_DISABLED;
  }
  static set SPELL_EARTH_WAVE_DISABLED(v) { SpriteID.__f_SPELL_EARTH_WAVE_DISABLED = v; SpriteID.__f_SPELL_EARTH_WAVE_DISABLED_done = true; }
  static __f_SPELL_FIRE_WAVE_DISABLED_done = false;
  static get SPELL_FIRE_WAVE_DISABLED() {
    if (!SpriteID.__f_SPELL_FIRE_WAVE_DISABLED_done) { SpriteID.__f_SPELL_FIRE_WAVE_DISABLED_done = true; SpriteID.__f_SPELL_FIRE_WAVE_DISABLED = 102; }
    return SpriteID.__f_SPELL_FIRE_WAVE_DISABLED;
  }
  static set SPELL_FIRE_WAVE_DISABLED(v) { SpriteID.__f_SPELL_FIRE_WAVE_DISABLED = v; SpriteID.__f_SPELL_FIRE_WAVE_DISABLED_done = true; }
  static __f_SPELL_IBAN_BLAST_DISABLED_done = false;
  static get SPELL_IBAN_BLAST_DISABLED() {
    if (!SpriteID.__f_SPELL_IBAN_BLAST_DISABLED_done) { SpriteID.__f_SPELL_IBAN_BLAST_DISABLED_done = true; SpriteID.__f_SPELL_IBAN_BLAST_DISABLED = 103; }
    return SpriteID.__f_SPELL_IBAN_BLAST_DISABLED;
  }
  static set SPELL_IBAN_BLAST_DISABLED(v) { SpriteID.__f_SPELL_IBAN_BLAST_DISABLED = v; SpriteID.__f_SPELL_IBAN_BLAST_DISABLED_done = true; }
  static __f_SPELL_ARDOUGNE_TELEPORT_DISABLED_done = false;
  static get SPELL_ARDOUGNE_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED = 104; }
    return SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED;
  }
  static set SPELL_ARDOUGNE_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_ARDOUGNE_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_WATCHTOWER_TELEPORT_DISABLED_done = false;
  static get SPELL_WATCHTOWER_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED = 105; }
    return SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED;
  }
  static set SPELL_WATCHTOWER_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_WATCHTOWER_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_VULNERABILITY_DISABLED_done = false;
  static get SPELL_VULNERABILITY_DISABLED() {
    if (!SpriteID.__f_SPELL_VULNERABILITY_DISABLED_done) { SpriteID.__f_SPELL_VULNERABILITY_DISABLED_done = true; SpriteID.__f_SPELL_VULNERABILITY_DISABLED = 106; }
    return SpriteID.__f_SPELL_VULNERABILITY_DISABLED;
  }
  static set SPELL_VULNERABILITY_DISABLED(v) { SpriteID.__f_SPELL_VULNERABILITY_DISABLED = v; SpriteID.__f_SPELL_VULNERABILITY_DISABLED_done = true; }
  static __f_SPELL_ENFEEBLE_DISABLED_done = false;
  static get SPELL_ENFEEBLE_DISABLED() {
    if (!SpriteID.__f_SPELL_ENFEEBLE_DISABLED_done) { SpriteID.__f_SPELL_ENFEEBLE_DISABLED_done = true; SpriteID.__f_SPELL_ENFEEBLE_DISABLED = 107; }
    return SpriteID.__f_SPELL_ENFEEBLE_DISABLED;
  }
  static set SPELL_ENFEEBLE_DISABLED(v) { SpriteID.__f_SPELL_ENFEEBLE_DISABLED = v; SpriteID.__f_SPELL_ENFEEBLE_DISABLED_done = true; }
  static __f_SPELL_STUN_DISABLED_done = false;
  static get SPELL_STUN_DISABLED() {
    if (!SpriteID.__f_SPELL_STUN_DISABLED_done) { SpriteID.__f_SPELL_STUN_DISABLED_done = true; SpriteID.__f_SPELL_STUN_DISABLED = 108; }
    return SpriteID.__f_SPELL_STUN_DISABLED;
  }
  static set SPELL_STUN_DISABLED(v) { SpriteID.__f_SPELL_STUN_DISABLED = v; SpriteID.__f_SPELL_STUN_DISABLED_done = true; }
  static __f_SPELL_FLAMES_OF_ZAMORAK_DISABLED_done = false;
  static get SPELL_FLAMES_OF_ZAMORAK_DISABLED() {
    if (!SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED_done) { SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED_done = true; SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED = 109; }
    return SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED;
  }
  static set SPELL_FLAMES_OF_ZAMORAK_DISABLED(v) { SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED = v; SpriteID.__f_SPELL_FLAMES_OF_ZAMORAK_DISABLED_done = true; }
  static __f_SPELL_CLAWS_OF_GUTHIX_DISABLED_done = false;
  static get SPELL_CLAWS_OF_GUTHIX_DISABLED() {
    if (!SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED_done) { SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED_done = true; SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED = 110; }
    return SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED;
  }
  static set SPELL_CLAWS_OF_GUTHIX_DISABLED(v) { SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED = v; SpriteID.__f_SPELL_CLAWS_OF_GUTHIX_DISABLED_done = true; }
  static __f_SPELL_SARADOMIN_STRIKE_DISABLED_done = false;
  static get SPELL_SARADOMIN_STRIKE_DISABLED() {
    if (!SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED_done) { SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED_done = true; SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED = 111; }
    return SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED;
  }
  static set SPELL_SARADOMIN_STRIKE_DISABLED(v) { SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED = v; SpriteID.__f_SPELL_SARADOMIN_STRIKE_DISABLED_done = true; }
  static __f_UNUSED_SPELL_CALL_ANIMAL_DISABLED_done = false;
  static get UNUSED_SPELL_CALL_ANIMAL_DISABLED() {
    if (!SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED_done) { SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED_done = true; SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED = 112; }
    return SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED;
  }
  static set UNUSED_SPELL_CALL_ANIMAL_DISABLED(v) { SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED = v; SpriteID.__f_UNUSED_SPELL_CALL_ANIMAL_DISABLED_done = true; }
  static __f_UNUSED_SPELL_RAISE_SKELETON_DISABLED_done = false;
  static get UNUSED_SPELL_RAISE_SKELETON_DISABLED() {
    if (!SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED_done) { SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED_done = true; SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED = 113; }
    return SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED;
  }
  static set UNUSED_SPELL_RAISE_SKELETON_DISABLED(v) { SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED = v; SpriteID.__f_UNUSED_SPELL_RAISE_SKELETON_DISABLED_done = true; }
  static __f_UNUSED_SPELL_SUMMON_DEMON_DISABLED_done = false;
  static get UNUSED_SPELL_SUMMON_DEMON_DISABLED() {
    if (!SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED_done) { SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED_done = true; SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED = 114; }
    return SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED;
  }
  static set UNUSED_SPELL_SUMMON_DEMON_DISABLED(v) { SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED = v; SpriteID.__f_UNUSED_SPELL_SUMMON_DEMON_DISABLED_done = true; }
  static __f_PRAYER_THICK_SKIN_done = false;
  static get PRAYER_THICK_SKIN() {
    if (!SpriteID.__f_PRAYER_THICK_SKIN_done) { SpriteID.__f_PRAYER_THICK_SKIN_done = true; SpriteID.__f_PRAYER_THICK_SKIN = 115; }
    return SpriteID.__f_PRAYER_THICK_SKIN;
  }
  static set PRAYER_THICK_SKIN(v) { SpriteID.__f_PRAYER_THICK_SKIN = v; SpriteID.__f_PRAYER_THICK_SKIN_done = true; }
  static __f_PRAYER_BURST_OF_STRENGTH_done = false;
  static get PRAYER_BURST_OF_STRENGTH() {
    if (!SpriteID.__f_PRAYER_BURST_OF_STRENGTH_done) { SpriteID.__f_PRAYER_BURST_OF_STRENGTH_done = true; SpriteID.__f_PRAYER_BURST_OF_STRENGTH = 116; }
    return SpriteID.__f_PRAYER_BURST_OF_STRENGTH;
  }
  static set PRAYER_BURST_OF_STRENGTH(v) { SpriteID.__f_PRAYER_BURST_OF_STRENGTH = v; SpriteID.__f_PRAYER_BURST_OF_STRENGTH_done = true; }
  static __f_PRAYER_CLARITY_OF_THOUGHT_done = false;
  static get PRAYER_CLARITY_OF_THOUGHT() {
    if (!SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_done) { SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_done = true; SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT = 117; }
    return SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT;
  }
  static set PRAYER_CLARITY_OF_THOUGHT(v) { SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT = v; SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_done = true; }
  static __f_PRAYER_ROCK_SKIN_done = false;
  static get PRAYER_ROCK_SKIN() {
    if (!SpriteID.__f_PRAYER_ROCK_SKIN_done) { SpriteID.__f_PRAYER_ROCK_SKIN_done = true; SpriteID.__f_PRAYER_ROCK_SKIN = 118; }
    return SpriteID.__f_PRAYER_ROCK_SKIN;
  }
  static set PRAYER_ROCK_SKIN(v) { SpriteID.__f_PRAYER_ROCK_SKIN = v; SpriteID.__f_PRAYER_ROCK_SKIN_done = true; }
  static __f_PRAYER_SUPERHUMAN_STRENGTH_done = false;
  static get PRAYER_SUPERHUMAN_STRENGTH() {
    if (!SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_done) { SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_done = true; SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH = 119; }
    return SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH;
  }
  static set PRAYER_SUPERHUMAN_STRENGTH(v) { SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH = v; SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_done = true; }
  static __f_PRAYER_IMPROVED_REFLEXES_done = false;
  static get PRAYER_IMPROVED_REFLEXES() {
    if (!SpriteID.__f_PRAYER_IMPROVED_REFLEXES_done) { SpriteID.__f_PRAYER_IMPROVED_REFLEXES_done = true; SpriteID.__f_PRAYER_IMPROVED_REFLEXES = 120; }
    return SpriteID.__f_PRAYER_IMPROVED_REFLEXES;
  }
  static set PRAYER_IMPROVED_REFLEXES(v) { SpriteID.__f_PRAYER_IMPROVED_REFLEXES = v; SpriteID.__f_PRAYER_IMPROVED_REFLEXES_done = true; }
  static __f_PRAYER_RAPID_RESTORE_done = false;
  static get PRAYER_RAPID_RESTORE() {
    if (!SpriteID.__f_PRAYER_RAPID_RESTORE_done) { SpriteID.__f_PRAYER_RAPID_RESTORE_done = true; SpriteID.__f_PRAYER_RAPID_RESTORE = 121; }
    return SpriteID.__f_PRAYER_RAPID_RESTORE;
  }
  static set PRAYER_RAPID_RESTORE(v) { SpriteID.__f_PRAYER_RAPID_RESTORE = v; SpriteID.__f_PRAYER_RAPID_RESTORE_done = true; }
  static __f_PRAYER_RAPID_HEAL_done = false;
  static get PRAYER_RAPID_HEAL() {
    if (!SpriteID.__f_PRAYER_RAPID_HEAL_done) { SpriteID.__f_PRAYER_RAPID_HEAL_done = true; SpriteID.__f_PRAYER_RAPID_HEAL = 122; }
    return SpriteID.__f_PRAYER_RAPID_HEAL;
  }
  static set PRAYER_RAPID_HEAL(v) { SpriteID.__f_PRAYER_RAPID_HEAL = v; SpriteID.__f_PRAYER_RAPID_HEAL_done = true; }
  static __f_PRAYER_PROTECT_ITEM_done = false;
  static get PRAYER_PROTECT_ITEM() {
    if (!SpriteID.__f_PRAYER_PROTECT_ITEM_done) { SpriteID.__f_PRAYER_PROTECT_ITEM_done = true; SpriteID.__f_PRAYER_PROTECT_ITEM = 123; }
    return SpriteID.__f_PRAYER_PROTECT_ITEM;
  }
  static set PRAYER_PROTECT_ITEM(v) { SpriteID.__f_PRAYER_PROTECT_ITEM = v; SpriteID.__f_PRAYER_PROTECT_ITEM_done = true; }
  static __f_PRAYER_STEEL_SKIN_done = false;
  static get PRAYER_STEEL_SKIN() {
    if (!SpriteID.__f_PRAYER_STEEL_SKIN_done) { SpriteID.__f_PRAYER_STEEL_SKIN_done = true; SpriteID.__f_PRAYER_STEEL_SKIN = 124; }
    return SpriteID.__f_PRAYER_STEEL_SKIN;
  }
  static set PRAYER_STEEL_SKIN(v) { SpriteID.__f_PRAYER_STEEL_SKIN = v; SpriteID.__f_PRAYER_STEEL_SKIN_done = true; }
  static __f_PRAYER_ULTIMATE_STRENGTH_done = false;
  static get PRAYER_ULTIMATE_STRENGTH() {
    if (!SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_done) { SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_done = true; SpriteID.__f_PRAYER_ULTIMATE_STRENGTH = 125; }
    return SpriteID.__f_PRAYER_ULTIMATE_STRENGTH;
  }
  static set PRAYER_ULTIMATE_STRENGTH(v) { SpriteID.__f_PRAYER_ULTIMATE_STRENGTH = v; SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_done = true; }
  static __f_PRAYER_INCREDIBLE_REFLEXES_done = false;
  static get PRAYER_INCREDIBLE_REFLEXES() {
    if (!SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_done) { SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_done = true; SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES = 126; }
    return SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES;
  }
  static set PRAYER_INCREDIBLE_REFLEXES(v) { SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES = v; SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_done = true; }
  static __f_PRAYER_PROTECT_FROM_MAGIC_done = false;
  static get PRAYER_PROTECT_FROM_MAGIC() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC = 127; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC;
  }
  static set PRAYER_PROTECT_FROM_MAGIC(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC = v; SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_done = true; }
  static __f_PRAYER_PROTECT_FROM_MISSILES_done = false;
  static get PRAYER_PROTECT_FROM_MISSILES() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES = 128; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES;
  }
  static set PRAYER_PROTECT_FROM_MISSILES(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES = v; SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_done = true; }
  static __f_PRAYER_PROTECT_FROM_MELEE_done = false;
  static get PRAYER_PROTECT_FROM_MELEE() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MELEE = 129; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MELEE;
  }
  static set PRAYER_PROTECT_FROM_MELEE(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MELEE = v; SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_done = true; }
  static __f_PRAYER_REDEMPTION_done = false;
  static get PRAYER_REDEMPTION() {
    if (!SpriteID.__f_PRAYER_REDEMPTION_done) { SpriteID.__f_PRAYER_REDEMPTION_done = true; SpriteID.__f_PRAYER_REDEMPTION = 130; }
    return SpriteID.__f_PRAYER_REDEMPTION;
  }
  static set PRAYER_REDEMPTION(v) { SpriteID.__f_PRAYER_REDEMPTION = v; SpriteID.__f_PRAYER_REDEMPTION_done = true; }
  static __f_PRAYER_RETRIBUTION_done = false;
  static get PRAYER_RETRIBUTION() {
    if (!SpriteID.__f_PRAYER_RETRIBUTION_done) { SpriteID.__f_PRAYER_RETRIBUTION_done = true; SpriteID.__f_PRAYER_RETRIBUTION = 131; }
    return SpriteID.__f_PRAYER_RETRIBUTION;
  }
  static set PRAYER_RETRIBUTION(v) { SpriteID.__f_PRAYER_RETRIBUTION = v; SpriteID.__f_PRAYER_RETRIBUTION_done = true; }
  static __f_PRAYER_SMITE_done = false;
  static get PRAYER_SMITE() {
    if (!SpriteID.__f_PRAYER_SMITE_done) { SpriteID.__f_PRAYER_SMITE_done = true; SpriteID.__f_PRAYER_SMITE = 132; }
    return SpriteID.__f_PRAYER_SMITE;
  }
  static set PRAYER_SMITE(v) { SpriteID.__f_PRAYER_SMITE = v; SpriteID.__f_PRAYER_SMITE_done = true; }
  static __f_PRAYER_SHARP_EYE_done = false;
  static get PRAYER_SHARP_EYE() {
    if (!SpriteID.__f_PRAYER_SHARP_EYE_done) { SpriteID.__f_PRAYER_SHARP_EYE_done = true; SpriteID.__f_PRAYER_SHARP_EYE = 133; }
    return SpriteID.__f_PRAYER_SHARP_EYE;
  }
  static set PRAYER_SHARP_EYE(v) { SpriteID.__f_PRAYER_SHARP_EYE = v; SpriteID.__f_PRAYER_SHARP_EYE_done = true; }
  static __f_PRAYER_MYSTIC_WILL_done = false;
  static get PRAYER_MYSTIC_WILL() {
    if (!SpriteID.__f_PRAYER_MYSTIC_WILL_done) { SpriteID.__f_PRAYER_MYSTIC_WILL_done = true; SpriteID.__f_PRAYER_MYSTIC_WILL = 134; }
    return SpriteID.__f_PRAYER_MYSTIC_WILL;
  }
  static set PRAYER_MYSTIC_WILL(v) { SpriteID.__f_PRAYER_MYSTIC_WILL = v; SpriteID.__f_PRAYER_MYSTIC_WILL_done = true; }
  static __f_PRAYER_THICK_SKIN_DISABLED_done = false;
  static get PRAYER_THICK_SKIN_DISABLED() {
    if (!SpriteID.__f_PRAYER_THICK_SKIN_DISABLED_done) { SpriteID.__f_PRAYER_THICK_SKIN_DISABLED_done = true; SpriteID.__f_PRAYER_THICK_SKIN_DISABLED = 135; }
    return SpriteID.__f_PRAYER_THICK_SKIN_DISABLED;
  }
  static set PRAYER_THICK_SKIN_DISABLED(v) { SpriteID.__f_PRAYER_THICK_SKIN_DISABLED = v; SpriteID.__f_PRAYER_THICK_SKIN_DISABLED_done = true; }
  static __f_PRAYER_BURST_OF_STRENGTH_DISABLED_done = false;
  static get PRAYER_BURST_OF_STRENGTH_DISABLED() {
    if (!SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED_done) { SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED_done = true; SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED = 136; }
    return SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED;
  }
  static set PRAYER_BURST_OF_STRENGTH_DISABLED(v) { SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED = v; SpriteID.__f_PRAYER_BURST_OF_STRENGTH_DISABLED_done = true; }
  static __f_PRAYER_CLARITY_OF_THOUGHT_DISABLED_done = false;
  static get PRAYER_CLARITY_OF_THOUGHT_DISABLED() {
    if (!SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED_done) { SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED_done = true; SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED = 137; }
    return SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED;
  }
  static set PRAYER_CLARITY_OF_THOUGHT_DISABLED(v) { SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED = v; SpriteID.__f_PRAYER_CLARITY_OF_THOUGHT_DISABLED_done = true; }
  static __f_PRAYER_ROCK_SKIN_DISABLED_done = false;
  static get PRAYER_ROCK_SKIN_DISABLED() {
    if (!SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED_done) { SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED_done = true; SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED = 138; }
    return SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED;
  }
  static set PRAYER_ROCK_SKIN_DISABLED(v) { SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED = v; SpriteID.__f_PRAYER_ROCK_SKIN_DISABLED_done = true; }
  static __f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED_done = false;
  static get PRAYER_SUPERHUMAN_STRENGTH_DISABLED() {
    if (!SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED_done) { SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED_done = true; SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED = 139; }
    return SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED;
  }
  static set PRAYER_SUPERHUMAN_STRENGTH_DISABLED(v) { SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED = v; SpriteID.__f_PRAYER_SUPERHUMAN_STRENGTH_DISABLED_done = true; }
  static __f_PRAYER_IMPROVED_REFLEXES_DISABLED_done = false;
  static get PRAYER_IMPROVED_REFLEXES_DISABLED() {
    if (!SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED_done) { SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED_done = true; SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED = 140; }
    return SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED;
  }
  static set PRAYER_IMPROVED_REFLEXES_DISABLED(v) { SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED = v; SpriteID.__f_PRAYER_IMPROVED_REFLEXES_DISABLED_done = true; }
  static __f_PRAYER_RAPID_RESTORE_DISABLED_done = false;
  static get PRAYER_RAPID_RESTORE_DISABLED() {
    if (!SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED_done) { SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED_done = true; SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED = 141; }
    return SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED;
  }
  static set PRAYER_RAPID_RESTORE_DISABLED(v) { SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED = v; SpriteID.__f_PRAYER_RAPID_RESTORE_DISABLED_done = true; }
  static __f_PRAYER_RAPID_HEAL_DISABLED_done = false;
  static get PRAYER_RAPID_HEAL_DISABLED() {
    if (!SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED_done) { SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED_done = true; SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED = 142; }
    return SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED;
  }
  static set PRAYER_RAPID_HEAL_DISABLED(v) { SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED = v; SpriteID.__f_PRAYER_RAPID_HEAL_DISABLED_done = true; }
  static __f_PRAYER_PROTECT_ITEM_DISABLED_done = false;
  static get PRAYER_PROTECT_ITEM_DISABLED() {
    if (!SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED_done) { SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED_done = true; SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED = 143; }
    return SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED;
  }
  static set PRAYER_PROTECT_ITEM_DISABLED(v) { SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED = v; SpriteID.__f_PRAYER_PROTECT_ITEM_DISABLED_done = true; }
  static __f_PRAYER_STEEL_SKIN_DISABLED_done = false;
  static get PRAYER_STEEL_SKIN_DISABLED() {
    if (!SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED_done) { SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED_done = true; SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED = 144; }
    return SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED;
  }
  static set PRAYER_STEEL_SKIN_DISABLED(v) { SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED = v; SpriteID.__f_PRAYER_STEEL_SKIN_DISABLED_done = true; }
  static __f_PRAYER_ULTIMATE_STRENGTH_DISABLED_done = false;
  static get PRAYER_ULTIMATE_STRENGTH_DISABLED() {
    if (!SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED_done) { SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED_done = true; SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED = 145; }
    return SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED;
  }
  static set PRAYER_ULTIMATE_STRENGTH_DISABLED(v) { SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED = v; SpriteID.__f_PRAYER_ULTIMATE_STRENGTH_DISABLED_done = true; }
  static __f_PRAYER_INCREDIBLE_REFLEXES_DISABLED_done = false;
  static get PRAYER_INCREDIBLE_REFLEXES_DISABLED() {
    if (!SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED_done) { SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED_done = true; SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED = 146; }
    return SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED;
  }
  static set PRAYER_INCREDIBLE_REFLEXES_DISABLED(v) { SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED = v; SpriteID.__f_PRAYER_INCREDIBLE_REFLEXES_DISABLED_done = true; }
  static __f_PRAYER_PROTECT_FROM_MAGIC_DISABLED_done = false;
  static get PRAYER_PROTECT_FROM_MAGIC_DISABLED() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED = 147; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED;
  }
  static set PRAYER_PROTECT_FROM_MAGIC_DISABLED(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED = v; SpriteID.__f_PRAYER_PROTECT_FROM_MAGIC_DISABLED_done = true; }
  static __f_PRAYER_PROTECT_FROM_MISSILES_DISABLED_done = false;
  static get PRAYER_PROTECT_FROM_MISSILES_DISABLED() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED = 148; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED;
  }
  static set PRAYER_PROTECT_FROM_MISSILES_DISABLED(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED = v; SpriteID.__f_PRAYER_PROTECT_FROM_MISSILES_DISABLED_done = true; }
  static __f_PRAYER_PROTECT_FROM_MELEE_DISABLED_done = false;
  static get PRAYER_PROTECT_FROM_MELEE_DISABLED() {
    if (!SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED_done) { SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED_done = true; SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED = 149; }
    return SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED;
  }
  static set PRAYER_PROTECT_FROM_MELEE_DISABLED(v) { SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED = v; SpriteID.__f_PRAYER_PROTECT_FROM_MELEE_DISABLED_done = true; }
  static __f_PRAYER_REDEMPTION_DISABLED_done = false;
  static get PRAYER_REDEMPTION_DISABLED() {
    if (!SpriteID.__f_PRAYER_REDEMPTION_DISABLED_done) { SpriteID.__f_PRAYER_REDEMPTION_DISABLED_done = true; SpriteID.__f_PRAYER_REDEMPTION_DISABLED = 150; }
    return SpriteID.__f_PRAYER_REDEMPTION_DISABLED;
  }
  static set PRAYER_REDEMPTION_DISABLED(v) { SpriteID.__f_PRAYER_REDEMPTION_DISABLED = v; SpriteID.__f_PRAYER_REDEMPTION_DISABLED_done = true; }
  static __f_PRAYER_RETRIBUTION_DISABLED_done = false;
  static get PRAYER_RETRIBUTION_DISABLED() {
    if (!SpriteID.__f_PRAYER_RETRIBUTION_DISABLED_done) { SpriteID.__f_PRAYER_RETRIBUTION_DISABLED_done = true; SpriteID.__f_PRAYER_RETRIBUTION_DISABLED = 151; }
    return SpriteID.__f_PRAYER_RETRIBUTION_DISABLED;
  }
  static set PRAYER_RETRIBUTION_DISABLED(v) { SpriteID.__f_PRAYER_RETRIBUTION_DISABLED = v; SpriteID.__f_PRAYER_RETRIBUTION_DISABLED_done = true; }
  static __f_PRAYER_SMITE_DISABLED_done = false;
  static get PRAYER_SMITE_DISABLED() {
    if (!SpriteID.__f_PRAYER_SMITE_DISABLED_done) { SpriteID.__f_PRAYER_SMITE_DISABLED_done = true; SpriteID.__f_PRAYER_SMITE_DISABLED = 152; }
    return SpriteID.__f_PRAYER_SMITE_DISABLED;
  }
  static set PRAYER_SMITE_DISABLED(v) { SpriteID.__f_PRAYER_SMITE_DISABLED = v; SpriteID.__f_PRAYER_SMITE_DISABLED_done = true; }
  static __f_PRAYER_SHARP_EYE_DISABLED_done = false;
  static get PRAYER_SHARP_EYE_DISABLED() {
    if (!SpriteID.__f_PRAYER_SHARP_EYE_DISABLED_done) { SpriteID.__f_PRAYER_SHARP_EYE_DISABLED_done = true; SpriteID.__f_PRAYER_SHARP_EYE_DISABLED = 153; }
    return SpriteID.__f_PRAYER_SHARP_EYE_DISABLED;
  }
  static set PRAYER_SHARP_EYE_DISABLED(v) { SpriteID.__f_PRAYER_SHARP_EYE_DISABLED = v; SpriteID.__f_PRAYER_SHARP_EYE_DISABLED_done = true; }
  static __f_PRAYER_MYSTIC_WILL_DISABLED_done = false;
  static get PRAYER_MYSTIC_WILL_DISABLED() {
    if (!SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED_done) { SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED_done = true; SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED = 154; }
    return SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED;
  }
  static set PRAYER_MYSTIC_WILL_DISABLED(v) { SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED = v; SpriteID.__f_PRAYER_MYSTIC_WILL_DISABLED_done = true; }
  static __f_EQUIPMENT_SLOT_HEAD_done = false;
  static get EQUIPMENT_SLOT_HEAD() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_HEAD_done) { SpriteID.__f_EQUIPMENT_SLOT_HEAD_done = true; SpriteID.__f_EQUIPMENT_SLOT_HEAD = 156; }
    return SpriteID.__f_EQUIPMENT_SLOT_HEAD;
  }
  static set EQUIPMENT_SLOT_HEAD(v) { SpriteID.__f_EQUIPMENT_SLOT_HEAD = v; SpriteID.__f_EQUIPMENT_SLOT_HEAD_done = true; }
  static __f_EQUIPMENT_SLOT_CAPE_done = false;
  static get EQUIPMENT_SLOT_CAPE() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_CAPE_done) { SpriteID.__f_EQUIPMENT_SLOT_CAPE_done = true; SpriteID.__f_EQUIPMENT_SLOT_CAPE = 157; }
    return SpriteID.__f_EQUIPMENT_SLOT_CAPE;
  }
  static set EQUIPMENT_SLOT_CAPE(v) { SpriteID.__f_EQUIPMENT_SLOT_CAPE = v; SpriteID.__f_EQUIPMENT_SLOT_CAPE_done = true; }
  static __f_EQUIPMENT_SLOT_NECK_done = false;
  static get EQUIPMENT_SLOT_NECK() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_NECK_done) { SpriteID.__f_EQUIPMENT_SLOT_NECK_done = true; SpriteID.__f_EQUIPMENT_SLOT_NECK = 158; }
    return SpriteID.__f_EQUIPMENT_SLOT_NECK;
  }
  static set EQUIPMENT_SLOT_NECK(v) { SpriteID.__f_EQUIPMENT_SLOT_NECK = v; SpriteID.__f_EQUIPMENT_SLOT_NECK_done = true; }
  static __f_EQUIPMENT_SLOT_WEAPON_done = false;
  static get EQUIPMENT_SLOT_WEAPON() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_WEAPON_done) { SpriteID.__f_EQUIPMENT_SLOT_WEAPON_done = true; SpriteID.__f_EQUIPMENT_SLOT_WEAPON = 159; }
    return SpriteID.__f_EQUIPMENT_SLOT_WEAPON;
  }
  static set EQUIPMENT_SLOT_WEAPON(v) { SpriteID.__f_EQUIPMENT_SLOT_WEAPON = v; SpriteID.__f_EQUIPMENT_SLOT_WEAPON_done = true; }
  static __f_EQUIPMENT_SLOT_RING_done = false;
  static get EQUIPMENT_SLOT_RING() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_RING_done) { SpriteID.__f_EQUIPMENT_SLOT_RING_done = true; SpriteID.__f_EQUIPMENT_SLOT_RING = 160; }
    return SpriteID.__f_EQUIPMENT_SLOT_RING;
  }
  static set EQUIPMENT_SLOT_RING(v) { SpriteID.__f_EQUIPMENT_SLOT_RING = v; SpriteID.__f_EQUIPMENT_SLOT_RING_done = true; }
  static __f_EQUIPMENT_SLOT_TORSO_done = false;
  static get EQUIPMENT_SLOT_TORSO() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_TORSO_done) { SpriteID.__f_EQUIPMENT_SLOT_TORSO_done = true; SpriteID.__f_EQUIPMENT_SLOT_TORSO = 161; }
    return SpriteID.__f_EQUIPMENT_SLOT_TORSO;
  }
  static set EQUIPMENT_SLOT_TORSO(v) { SpriteID.__f_EQUIPMENT_SLOT_TORSO = v; SpriteID.__f_EQUIPMENT_SLOT_TORSO_done = true; }
  static __f_EQUIPMENT_SLOT_SHIELD_done = false;
  static get EQUIPMENT_SLOT_SHIELD() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_SHIELD_done) { SpriteID.__f_EQUIPMENT_SLOT_SHIELD_done = true; SpriteID.__f_EQUIPMENT_SLOT_SHIELD = 162; }
    return SpriteID.__f_EQUIPMENT_SLOT_SHIELD;
  }
  static set EQUIPMENT_SLOT_SHIELD(v) { SpriteID.__f_EQUIPMENT_SLOT_SHIELD = v; SpriteID.__f_EQUIPMENT_SLOT_SHIELD_done = true; }
  static __f_EQUIPMENT_SLOT_LEGS_done = false;
  static get EQUIPMENT_SLOT_LEGS() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_LEGS_done) { SpriteID.__f_EQUIPMENT_SLOT_LEGS_done = true; SpriteID.__f_EQUIPMENT_SLOT_LEGS = 163; }
    return SpriteID.__f_EQUIPMENT_SLOT_LEGS;
  }
  static set EQUIPMENT_SLOT_LEGS(v) { SpriteID.__f_EQUIPMENT_SLOT_LEGS = v; SpriteID.__f_EQUIPMENT_SLOT_LEGS_done = true; }
  static __f_EQUIPMENT_SLOT_HANDS_done = false;
  static get EQUIPMENT_SLOT_HANDS() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_HANDS_done) { SpriteID.__f_EQUIPMENT_SLOT_HANDS_done = true; SpriteID.__f_EQUIPMENT_SLOT_HANDS = 164; }
    return SpriteID.__f_EQUIPMENT_SLOT_HANDS;
  }
  static set EQUIPMENT_SLOT_HANDS(v) { SpriteID.__f_EQUIPMENT_SLOT_HANDS = v; SpriteID.__f_EQUIPMENT_SLOT_HANDS_done = true; }
  static __f_EQUIPMENT_SLOT_FEET_done = false;
  static get EQUIPMENT_SLOT_FEET() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_FEET_done) { SpriteID.__f_EQUIPMENT_SLOT_FEET_done = true; SpriteID.__f_EQUIPMENT_SLOT_FEET = 165; }
    return SpriteID.__f_EQUIPMENT_SLOT_FEET;
  }
  static set EQUIPMENT_SLOT_FEET(v) { SpriteID.__f_EQUIPMENT_SLOT_FEET = v; SpriteID.__f_EQUIPMENT_SLOT_FEET_done = true; }
  static __f_EQUIPMENT_SLOT_AMMUNITION_done = false;
  static get EQUIPMENT_SLOT_AMMUNITION() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION_done) { SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION_done = true; SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION = 166; }
    return SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION;
  }
  static set EQUIPMENT_SLOT_AMMUNITION(v) { SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION = v; SpriteID.__f_EQUIPMENT_SLOT_AMMUNITION_done = true; }
  static __f_TAB_COMBAT_done = false;
  static get TAB_COMBAT() {
    if (!SpriteID.__f_TAB_COMBAT_done) { SpriteID.__f_TAB_COMBAT_done = true; SpriteID.__f_TAB_COMBAT = 168; }
    return SpriteID.__f_TAB_COMBAT;
  }
  static set TAB_COMBAT(v) { SpriteID.__f_TAB_COMBAT = v; SpriteID.__f_TAB_COMBAT_done = true; }
  static __f_COMPASS_TEXTURE_done = false;
  static get COMPASS_TEXTURE() {
    if (!SpriteID.__f_COMPASS_TEXTURE_done) { SpriteID.__f_COMPASS_TEXTURE_done = true; SpriteID.__f_COMPASS_TEXTURE = 169; }
    return SpriteID.__f_COMPASS_TEXTURE;
  }
  static set COMPASS_TEXTURE(v) { SpriteID.__f_COMPASS_TEXTURE = v; SpriteID.__f_COMPASS_TEXTURE_done = true; }
  static __f_EQUIPMENT_SLOT_TILE_done = false;
  static get EQUIPMENT_SLOT_TILE() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_TILE_done) { SpriteID.__f_EQUIPMENT_SLOT_TILE_done = true; SpriteID.__f_EQUIPMENT_SLOT_TILE = 170; }
    return SpriteID.__f_EQUIPMENT_SLOT_TILE;
  }
  static set EQUIPMENT_SLOT_TILE(v) { SpriteID.__f_EQUIPMENT_SLOT_TILE = v; SpriteID.__f_EQUIPMENT_SLOT_TILE_done = true; }
  static __f_IRON_RIVETS_SQUARE_done = false;
  static get IRON_RIVETS_SQUARE() {
    if (!SpriteID.__f_IRON_RIVETS_SQUARE_done) { SpriteID.__f_IRON_RIVETS_SQUARE_done = true; SpriteID.__f_IRON_RIVETS_SQUARE = 171; }
    return SpriteID.__f_IRON_RIVETS_SQUARE;
  }
  static set IRON_RIVETS_SQUARE(v) { SpriteID.__f_IRON_RIVETS_SQUARE = v; SpriteID.__f_IRON_RIVETS_SQUARE_done = true; }
  static __f_IRON_RIVETS_VERTICAL_done = false;
  static get IRON_RIVETS_VERTICAL() {
    if (!SpriteID.__f_IRON_RIVETS_VERTICAL_done) { SpriteID.__f_IRON_RIVETS_VERTICAL_done = true; SpriteID.__f_IRON_RIVETS_VERTICAL = 172; }
    return SpriteID.__f_IRON_RIVETS_VERTICAL;
  }
  static set IRON_RIVETS_VERTICAL(v) { SpriteID.__f_IRON_RIVETS_VERTICAL = v; SpriteID.__f_IRON_RIVETS_VERTICAL_done = true; }
  static __f_IRON_RIVETS_HORIZONTAL_done = false;
  static get IRON_RIVETS_HORIZONTAL() {
    if (!SpriteID.__f_IRON_RIVETS_HORIZONTAL_done) { SpriteID.__f_IRON_RIVETS_HORIZONTAL_done = true; SpriteID.__f_IRON_RIVETS_HORIZONTAL = 173; }
    return SpriteID.__f_IRON_RIVETS_HORIZONTAL;
  }
  static set IRON_RIVETS_HORIZONTAL(v) { SpriteID.__f_IRON_RIVETS_HORIZONTAL = v; SpriteID.__f_IRON_RIVETS_HORIZONTAL_done = true; }
  static __f_STATS_TILE_HALF_LEFT_done = false;
  static get STATS_TILE_HALF_LEFT() {
    if (!SpriteID.__f_STATS_TILE_HALF_LEFT_done) { SpriteID.__f_STATS_TILE_HALF_LEFT_done = true; SpriteID.__f_STATS_TILE_HALF_LEFT = 174; }
    return SpriteID.__f_STATS_TILE_HALF_LEFT;
  }
  static set STATS_TILE_HALF_LEFT(v) { SpriteID.__f_STATS_TILE_HALF_LEFT = v; SpriteID.__f_STATS_TILE_HALF_LEFT_done = true; }
  static __f_STATS_TILE_HALF_RIGHT_WITH_SLASH_done = false;
  static get STATS_TILE_HALF_RIGHT_WITH_SLASH() {
    if (!SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_done) { SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_done = true; SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH = 175; }
    return SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH;
  }
  static set STATS_TILE_HALF_RIGHT_WITH_SLASH(v) { SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH = v; SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_done = true; }
  static __f_STATS_TILE_HALF_RIGHT_done = false;
  static get STATS_TILE_HALF_RIGHT() {
    if (!SpriteID.__f_STATS_TILE_HALF_RIGHT_done) { SpriteID.__f_STATS_TILE_HALF_RIGHT_done = true; SpriteID.__f_STATS_TILE_HALF_RIGHT = 176; }
    return SpriteID.__f_STATS_TILE_HALF_RIGHT;
  }
  static set STATS_TILE_HALF_RIGHT(v) { SpriteID.__f_STATS_TILE_HALF_RIGHT = v; SpriteID.__f_STATS_TILE_HALF_RIGHT_done = true; }
  static __f_STATS_TILE_HALF_LEFT_SELECTED_done = false;
  static get STATS_TILE_HALF_LEFT_SELECTED() {
    if (!SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED_done) { SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED_done = true; SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED = 177; }
    return SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED;
  }
  static set STATS_TILE_HALF_LEFT_SELECTED(v) { SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED = v; SpriteID.__f_STATS_TILE_HALF_LEFT_SELECTED_done = true; }
  static __f_STATS_TILE_HALF_RIGHT_SELECTED_done = false;
  static get STATS_TILE_HALF_RIGHT_SELECTED() {
    if (!SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED_done) { SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED_done = true; SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED = 178; }
    return SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED;
  }
  static set STATS_TILE_HALF_RIGHT_SELECTED(v) { SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED = v; SpriteID.__f_STATS_TILE_HALF_RIGHT_SELECTED_done = true; }
  static __f_EQUIPMENT_SLOT_SELECTED_done = false;
  static get EQUIPMENT_SLOT_SELECTED() {
    if (!SpriteID.__f_EQUIPMENT_SLOT_SELECTED_done) { SpriteID.__f_EQUIPMENT_SLOT_SELECTED_done = true; SpriteID.__f_EQUIPMENT_SLOT_SELECTED = 179; }
    return SpriteID.__f_EQUIPMENT_SLOT_SELECTED;
  }
  static set EQUIPMENT_SLOT_SELECTED(v) { SpriteID.__f_EQUIPMENT_SLOT_SELECTED = v; SpriteID.__f_EQUIPMENT_SLOT_SELECTED_done = true; }
  static __f_PURO_PURO_ROUND_CHECK_BOX_done = false;
  static get PURO_PURO_ROUND_CHECK_BOX() {
    if (!SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_done) { SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_done = true; SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX = 180; }
    return SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX;
  }
  static set PURO_PURO_ROUND_CHECK_BOX(v) { SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX = v; SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_done = true; }
  static __f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED_done = false;
  static get PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED() {
    if (!SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED_done) { SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED_done = true; SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED = 181; }
    return SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED;
  }
  static set PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED(v) { SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED = v; SpriteID.__f_PURO_PURO_ROUND_CHECK_BOX_CHECKED_RED_done = true; }
  static __f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED_done = false;
  static get STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED() {
    if (!SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED_done) { SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED_done = true; SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED = 182; }
    return SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED;
  }
  static set STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED(v) { SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED = v; SpriteID.__f_STATS_TILE_HALF_RIGHT_WITH_SLASH_SELECTED_done = true; }
  static __f_STATS_TILE_HALF_LEFT_BLACK_done = false;
  static get STATS_TILE_HALF_LEFT_BLACK() {
    if (!SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK_done) { SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK_done = true; SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK = 183; }
    return SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK;
  }
  static set STATS_TILE_HALF_LEFT_BLACK(v) { SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK = v; SpriteID.__f_STATS_TILE_HALF_LEFT_BLACK_done = true; }
  static __f_STATS_TILE_HALF_RIGHT_BLACK_done = false;
  static get STATS_TILE_HALF_RIGHT_BLACK() {
    if (!SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK_done) { SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK_done = true; SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK = 184; }
    return SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK;
  }
  static set STATS_TILE_HALF_RIGHT_BLACK(v) { SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK = v; SpriteID.__f_STATS_TILE_HALF_RIGHT_BLACK_done = true; }
  static __f_MUSIC_PLAYER_BUTTON_done = false;
  static get MUSIC_PLAYER_BUTTON() {
    if (!SpriteID.__f_MUSIC_PLAYER_BUTTON_done) { SpriteID.__f_MUSIC_PLAYER_BUTTON_done = true; SpriteID.__f_MUSIC_PLAYER_BUTTON = 185; }
    return SpriteID.__f_MUSIC_PLAYER_BUTTON;
  }
  static set MUSIC_PLAYER_BUTTON(v) { SpriteID.__f_MUSIC_PLAYER_BUTTON = v; SpriteID.__f_MUSIC_PLAYER_BUTTON_done = true; }
  static __f_MUSIC_PLAYER_BUTTON_SELECTED_done = false;
  static get MUSIC_PLAYER_BUTTON_SELECTED() {
    if (!SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED_done) { SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED_done = true; SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED = 186; }
    return SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED;
  }
  static set MUSIC_PLAYER_BUTTON_SELECTED(v) { SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED = v; SpriteID.__f_MUSIC_PLAYER_BUTTON_SELECTED_done = true; }
  static __f_UNKNOWN_BUTTON_SQUARE_SMALL_done = false;
  static get UNKNOWN_BUTTON_SQUARE_SMALL() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_done) { SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_done = true; SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL = 195; }
    return SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL;
  }
  static set UNKNOWN_BUTTON_SQUARE_SMALL(v) { SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL = v; SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_done = true; }
  static __f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED_done = false;
  static get UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED_done) { SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED_done = true; SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED = 196; }
    return SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED;
  }
  static set UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED(v) { SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED = v; SpriteID.__f_UNKNOWN_BUTTON_SQUARE_SMALL_SELECTED_done = true; }
  static __f_SKILL_ATTACK_done = false;
  static get SKILL_ATTACK() {
    if (!SpriteID.__f_SKILL_ATTACK_done) { SpriteID.__f_SKILL_ATTACK_done = true; SpriteID.__f_SKILL_ATTACK = 197; }
    return SpriteID.__f_SKILL_ATTACK;
  }
  static set SKILL_ATTACK(v) { SpriteID.__f_SKILL_ATTACK = v; SpriteID.__f_SKILL_ATTACK_done = true; }
  static __f_SKILL_STRENGTH_done = false;
  static get SKILL_STRENGTH() {
    if (!SpriteID.__f_SKILL_STRENGTH_done) { SpriteID.__f_SKILL_STRENGTH_done = true; SpriteID.__f_SKILL_STRENGTH = 198; }
    return SpriteID.__f_SKILL_STRENGTH;
  }
  static set SKILL_STRENGTH(v) { SpriteID.__f_SKILL_STRENGTH = v; SpriteID.__f_SKILL_STRENGTH_done = true; }
  static __f_SKILL_DEFENCE_done = false;
  static get SKILL_DEFENCE() {
    if (!SpriteID.__f_SKILL_DEFENCE_done) { SpriteID.__f_SKILL_DEFENCE_done = true; SpriteID.__f_SKILL_DEFENCE = 199; }
    return SpriteID.__f_SKILL_DEFENCE;
  }
  static set SKILL_DEFENCE(v) { SpriteID.__f_SKILL_DEFENCE = v; SpriteID.__f_SKILL_DEFENCE_done = true; }
  static __f_SKILL_RANGED_done = false;
  static get SKILL_RANGED() {
    if (!SpriteID.__f_SKILL_RANGED_done) { SpriteID.__f_SKILL_RANGED_done = true; SpriteID.__f_SKILL_RANGED = 200; }
    return SpriteID.__f_SKILL_RANGED;
  }
  static set SKILL_RANGED(v) { SpriteID.__f_SKILL_RANGED = v; SpriteID.__f_SKILL_RANGED_done = true; }
  static __f_SKILL_PRAYER_done = false;
  static get SKILL_PRAYER() {
    if (!SpriteID.__f_SKILL_PRAYER_done) { SpriteID.__f_SKILL_PRAYER_done = true; SpriteID.__f_SKILL_PRAYER = 201; }
    return SpriteID.__f_SKILL_PRAYER;
  }
  static set SKILL_PRAYER(v) { SpriteID.__f_SKILL_PRAYER = v; SpriteID.__f_SKILL_PRAYER_done = true; }
  static __f_SKILL_MAGIC_done = false;
  static get SKILL_MAGIC() {
    if (!SpriteID.__f_SKILL_MAGIC_done) { SpriteID.__f_SKILL_MAGIC_done = true; SpriteID.__f_SKILL_MAGIC = 202; }
    return SpriteID.__f_SKILL_MAGIC;
  }
  static set SKILL_MAGIC(v) { SpriteID.__f_SKILL_MAGIC = v; SpriteID.__f_SKILL_MAGIC_done = true; }
  static __f_SKILL_HITPOINTS_done = false;
  static get SKILL_HITPOINTS() {
    if (!SpriteID.__f_SKILL_HITPOINTS_done) { SpriteID.__f_SKILL_HITPOINTS_done = true; SpriteID.__f_SKILL_HITPOINTS = 203; }
    return SpriteID.__f_SKILL_HITPOINTS;
  }
  static set SKILL_HITPOINTS(v) { SpriteID.__f_SKILL_HITPOINTS = v; SpriteID.__f_SKILL_HITPOINTS_done = true; }
  static __f_SKILL_AGILITY_done = false;
  static get SKILL_AGILITY() {
    if (!SpriteID.__f_SKILL_AGILITY_done) { SpriteID.__f_SKILL_AGILITY_done = true; SpriteID.__f_SKILL_AGILITY = 204; }
    return SpriteID.__f_SKILL_AGILITY;
  }
  static set SKILL_AGILITY(v) { SpriteID.__f_SKILL_AGILITY = v; SpriteID.__f_SKILL_AGILITY_done = true; }
  static __f_SKILL_HERBLORE_done = false;
  static get SKILL_HERBLORE() {
    if (!SpriteID.__f_SKILL_HERBLORE_done) { SpriteID.__f_SKILL_HERBLORE_done = true; SpriteID.__f_SKILL_HERBLORE = 205; }
    return SpriteID.__f_SKILL_HERBLORE;
  }
  static set SKILL_HERBLORE(v) { SpriteID.__f_SKILL_HERBLORE = v; SpriteID.__f_SKILL_HERBLORE_done = true; }
  static __f_SKILL_THIEVING_done = false;
  static get SKILL_THIEVING() {
    if (!SpriteID.__f_SKILL_THIEVING_done) { SpriteID.__f_SKILL_THIEVING_done = true; SpriteID.__f_SKILL_THIEVING = 206; }
    return SpriteID.__f_SKILL_THIEVING;
  }
  static set SKILL_THIEVING(v) { SpriteID.__f_SKILL_THIEVING = v; SpriteID.__f_SKILL_THIEVING_done = true; }
  static __f_SKILL_CRAFTING_done = false;
  static get SKILL_CRAFTING() {
    if (!SpriteID.__f_SKILL_CRAFTING_done) { SpriteID.__f_SKILL_CRAFTING_done = true; SpriteID.__f_SKILL_CRAFTING = 207; }
    return SpriteID.__f_SKILL_CRAFTING;
  }
  static set SKILL_CRAFTING(v) { SpriteID.__f_SKILL_CRAFTING = v; SpriteID.__f_SKILL_CRAFTING_done = true; }
  static __f_SKILL_FLETCHING_done = false;
  static get SKILL_FLETCHING() {
    if (!SpriteID.__f_SKILL_FLETCHING_done) { SpriteID.__f_SKILL_FLETCHING_done = true; SpriteID.__f_SKILL_FLETCHING = 208; }
    return SpriteID.__f_SKILL_FLETCHING;
  }
  static set SKILL_FLETCHING(v) { SpriteID.__f_SKILL_FLETCHING = v; SpriteID.__f_SKILL_FLETCHING_done = true; }
  static __f_SKILL_MINING_done = false;
  static get SKILL_MINING() {
    if (!SpriteID.__f_SKILL_MINING_done) { SpriteID.__f_SKILL_MINING_done = true; SpriteID.__f_SKILL_MINING = 209; }
    return SpriteID.__f_SKILL_MINING;
  }
  static set SKILL_MINING(v) { SpriteID.__f_SKILL_MINING = v; SpriteID.__f_SKILL_MINING_done = true; }
  static __f_SKILL_SMITHING_done = false;
  static get SKILL_SMITHING() {
    if (!SpriteID.__f_SKILL_SMITHING_done) { SpriteID.__f_SKILL_SMITHING_done = true; SpriteID.__f_SKILL_SMITHING = 210; }
    return SpriteID.__f_SKILL_SMITHING;
  }
  static set SKILL_SMITHING(v) { SpriteID.__f_SKILL_SMITHING = v; SpriteID.__f_SKILL_SMITHING_done = true; }
  static __f_SKILL_FISHING_done = false;
  static get SKILL_FISHING() {
    if (!SpriteID.__f_SKILL_FISHING_done) { SpriteID.__f_SKILL_FISHING_done = true; SpriteID.__f_SKILL_FISHING = 211; }
    return SpriteID.__f_SKILL_FISHING;
  }
  static set SKILL_FISHING(v) { SpriteID.__f_SKILL_FISHING = v; SpriteID.__f_SKILL_FISHING_done = true; }
  static __f_SKILL_COOKING_done = false;
  static get SKILL_COOKING() {
    if (!SpriteID.__f_SKILL_COOKING_done) { SpriteID.__f_SKILL_COOKING_done = true; SpriteID.__f_SKILL_COOKING = 212; }
    return SpriteID.__f_SKILL_COOKING;
  }
  static set SKILL_COOKING(v) { SpriteID.__f_SKILL_COOKING = v; SpriteID.__f_SKILL_COOKING_done = true; }
  static __f_SKILL_FIREMAKING_done = false;
  static get SKILL_FIREMAKING() {
    if (!SpriteID.__f_SKILL_FIREMAKING_done) { SpriteID.__f_SKILL_FIREMAKING_done = true; SpriteID.__f_SKILL_FIREMAKING = 213; }
    return SpriteID.__f_SKILL_FIREMAKING;
  }
  static set SKILL_FIREMAKING(v) { SpriteID.__f_SKILL_FIREMAKING = v; SpriteID.__f_SKILL_FIREMAKING_done = true; }
  static __f_SKILL_WOODCUTTING_done = false;
  static get SKILL_WOODCUTTING() {
    if (!SpriteID.__f_SKILL_WOODCUTTING_done) { SpriteID.__f_SKILL_WOODCUTTING_done = true; SpriteID.__f_SKILL_WOODCUTTING = 214; }
    return SpriteID.__f_SKILL_WOODCUTTING;
  }
  static set SKILL_WOODCUTTING(v) { SpriteID.__f_SKILL_WOODCUTTING = v; SpriteID.__f_SKILL_WOODCUTTING_done = true; }
  static __f_SKILL_RUNECRAFT_done = false;
  static get SKILL_RUNECRAFT() {
    if (!SpriteID.__f_SKILL_RUNECRAFT_done) { SpriteID.__f_SKILL_RUNECRAFT_done = true; SpriteID.__f_SKILL_RUNECRAFT = 215; }
    return SpriteID.__f_SKILL_RUNECRAFT;
  }
  static set SKILL_RUNECRAFT(v) { SpriteID.__f_SKILL_RUNECRAFT = v; SpriteID.__f_SKILL_RUNECRAFT_done = true; }
  static __f_SKILL_SLAYER_done = false;
  static get SKILL_SLAYER() {
    if (!SpriteID.__f_SKILL_SLAYER_done) { SpriteID.__f_SKILL_SLAYER_done = true; SpriteID.__f_SKILL_SLAYER = 216; }
    return SpriteID.__f_SKILL_SLAYER;
  }
  static set SKILL_SLAYER(v) { SpriteID.__f_SKILL_SLAYER = v; SpriteID.__f_SKILL_SLAYER_done = true; }
  static __f_SKILL_FARMING_done = false;
  static get SKILL_FARMING() {
    if (!SpriteID.__f_SKILL_FARMING_done) { SpriteID.__f_SKILL_FARMING_done = true; SpriteID.__f_SKILL_FARMING = 217; }
    return SpriteID.__f_SKILL_FARMING;
  }
  static set SKILL_FARMING(v) { SpriteID.__f_SKILL_FARMING = v; SpriteID.__f_SKILL_FARMING_done = true; }
  static __f_UNKNOWN_SHOVEL_done = false;
  static get UNKNOWN_SHOVEL() {
    if (!SpriteID.__f_UNKNOWN_SHOVEL_done) { SpriteID.__f_UNKNOWN_SHOVEL_done = true; SpriteID.__f_UNKNOWN_SHOVEL = 218; }
    return SpriteID.__f_UNKNOWN_SHOVEL;
  }
  static set UNKNOWN_SHOVEL(v) { SpriteID.__f_UNKNOWN_SHOVEL = v; SpriteID.__f_UNKNOWN_SHOVEL_done = true; }
  static __f_RAT_PITS_ZONE_RAT_done = false;
  static get RAT_PITS_ZONE_RAT() {
    if (!SpriteID.__f_RAT_PITS_ZONE_RAT_done) { SpriteID.__f_RAT_PITS_ZONE_RAT_done = true; SpriteID.__f_RAT_PITS_ZONE_RAT = 219; }
    return SpriteID.__f_RAT_PITS_ZONE_RAT;
  }
  static set RAT_PITS_ZONE_RAT(v) { SpriteID.__f_RAT_PITS_ZONE_RAT = v; SpriteID.__f_RAT_PITS_ZONE_RAT_done = true; }
  static __f_SKILL_HUNTER_done = false;
  static get SKILL_HUNTER() {
    if (!SpriteID.__f_SKILL_HUNTER_done) { SpriteID.__f_SKILL_HUNTER_done = true; SpriteID.__f_SKILL_HUNTER = 220; }
    return SpriteID.__f_SKILL_HUNTER;
  }
  static set SKILL_HUNTER(v) { SpriteID.__f_SKILL_HUNTER = v; SpriteID.__f_SKILL_HUNTER_done = true; }
  static __f_SKILL_CONSTRUCTION_done = false;
  static get SKILL_CONSTRUCTION() {
    if (!SpriteID.__f_SKILL_CONSTRUCTION_done) { SpriteID.__f_SKILL_CONSTRUCTION_done = true; SpriteID.__f_SKILL_CONSTRUCTION = 221; }
    return SpriteID.__f_SKILL_CONSTRUCTION;
  }
  static set SKILL_CONSTRUCTION(v) { SpriteID.__f_SKILL_CONSTRUCTION = v; SpriteID.__f_SKILL_CONSTRUCTION_done = true; }
  static __f_SKILL_TOTAL_done = false;
  static get SKILL_TOTAL() {
    if (!SpriteID.__f_SKILL_TOTAL_done) { SpriteID.__f_SKILL_TOTAL_done = true; SpriteID.__f_SKILL_TOTAL = 222; }
    return SpriteID.__f_SKILL_TOTAL;
  }
  static set SKILL_TOTAL(v) { SpriteID.__f_SKILL_TOTAL = v; SpriteID.__f_SKILL_TOTAL_done = true; }
  static __f_UNKNOWN_EMPTY_VIAL_done = false;
  static get UNKNOWN_EMPTY_VIAL() {
    if (!SpriteID.__f_UNKNOWN_EMPTY_VIAL_done) { SpriteID.__f_UNKNOWN_EMPTY_VIAL_done = true; SpriteID.__f_UNKNOWN_EMPTY_VIAL = 223; }
    return SpriteID.__f_UNKNOWN_EMPTY_VIAL;
  }
  static set UNKNOWN_EMPTY_VIAL(v) { SpriteID.__f_UNKNOWN_EMPTY_VIAL = v; SpriteID.__f_UNKNOWN_EMPTY_VIAL_done = true; }
  static __f_UNKNOWN_DRAGON_DAGGER_P_done = false;
  static get UNKNOWN_DRAGON_DAGGER_P() {
    if (!SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P_done) { SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P_done = true; SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P = 224; }
    return SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P;
  }
  static set UNKNOWN_DRAGON_DAGGER_P(v) { SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P = v; SpriteID.__f_UNKNOWN_DRAGON_DAGGER_P_done = true; }
  static __f_COMBAT_STYLE_AXE_BLOCK_done = false;
  static get COMBAT_STYLE_AXE_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_AXE_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_AXE_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_AXE_BLOCK = 233; }
    return SpriteID.__f_COMBAT_STYLE_AXE_BLOCK;
  }
  static set COMBAT_STYLE_AXE_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_AXE_BLOCK = v; SpriteID.__f_COMBAT_STYLE_AXE_BLOCK_done = true; }
  static __f_COMBAT_STYLE_AXE_CHOP_done = false;
  static get COMBAT_STYLE_AXE_CHOP() {
    if (!SpriteID.__f_COMBAT_STYLE_AXE_CHOP_done) { SpriteID.__f_COMBAT_STYLE_AXE_CHOP_done = true; SpriteID.__f_COMBAT_STYLE_AXE_CHOP = 234; }
    return SpriteID.__f_COMBAT_STYLE_AXE_CHOP;
  }
  static set COMBAT_STYLE_AXE_CHOP(v) { SpriteID.__f_COMBAT_STYLE_AXE_CHOP = v; SpriteID.__f_COMBAT_STYLE_AXE_CHOP_done = true; }
  static __f_COMBAT_STYLE_AXE_HACK_done = false;
  static get COMBAT_STYLE_AXE_HACK() {
    if (!SpriteID.__f_COMBAT_STYLE_AXE_HACK_done) { SpriteID.__f_COMBAT_STYLE_AXE_HACK_done = true; SpriteID.__f_COMBAT_STYLE_AXE_HACK = 235; }
    return SpriteID.__f_COMBAT_STYLE_AXE_HACK;
  }
  static set COMBAT_STYLE_AXE_HACK(v) { SpriteID.__f_COMBAT_STYLE_AXE_HACK = v; SpriteID.__f_COMBAT_STYLE_AXE_HACK_done = true; }
  static __f_COMBAT_STYLE_AXE_SMASH_done = false;
  static get COMBAT_STYLE_AXE_SMASH() {
    if (!SpriteID.__f_COMBAT_STYLE_AXE_SMASH_done) { SpriteID.__f_COMBAT_STYLE_AXE_SMASH_done = true; SpriteID.__f_COMBAT_STYLE_AXE_SMASH = 236; }
    return SpriteID.__f_COMBAT_STYLE_AXE_SMASH;
  }
  static set COMBAT_STYLE_AXE_SMASH(v) { SpriteID.__f_COMBAT_STYLE_AXE_SMASH = v; SpriteID.__f_COMBAT_STYLE_AXE_SMASH_done = true; }
  static __f_COMBAT_STYLE_SWORD_BLOCK_done = false;
  static get COMBAT_STYLE_SWORD_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK = 237; }
    return SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK;
  }
  static set COMBAT_STYLE_SWORD_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK = v; SpriteID.__f_COMBAT_STYLE_SWORD_BLOCK_done = true; }
  static __f_COMBAT_STYLE_SWORD_SLASH_done = false;
  static get COMBAT_STYLE_SWORD_SLASH() {
    if (!SpriteID.__f_COMBAT_STYLE_SWORD_SLASH_done) { SpriteID.__f_COMBAT_STYLE_SWORD_SLASH_done = true; SpriteID.__f_COMBAT_STYLE_SWORD_SLASH = 238; }
    return SpriteID.__f_COMBAT_STYLE_SWORD_SLASH;
  }
  static set COMBAT_STYLE_SWORD_SLASH(v) { SpriteID.__f_COMBAT_STYLE_SWORD_SLASH = v; SpriteID.__f_COMBAT_STYLE_SWORD_SLASH_done = true; }
  static __f_COMBAT_STYLE_SWORD_CHOP_done = false;
  static get COMBAT_STYLE_SWORD_CHOP() {
    if (!SpriteID.__f_COMBAT_STYLE_SWORD_CHOP_done) { SpriteID.__f_COMBAT_STYLE_SWORD_CHOP_done = true; SpriteID.__f_COMBAT_STYLE_SWORD_CHOP = 239; }
    return SpriteID.__f_COMBAT_STYLE_SWORD_CHOP;
  }
  static set COMBAT_STYLE_SWORD_CHOP(v) { SpriteID.__f_COMBAT_STYLE_SWORD_CHOP = v; SpriteID.__f_COMBAT_STYLE_SWORD_CHOP_done = true; }
  static __f_COMBAT_STYLE_SWORD_STAB_done = false;
  static get COMBAT_STYLE_SWORD_STAB() {
    if (!SpriteID.__f_COMBAT_STYLE_SWORD_STAB_done) { SpriteID.__f_COMBAT_STYLE_SWORD_STAB_done = true; SpriteID.__f_COMBAT_STYLE_SWORD_STAB = 240; }
    return SpriteID.__f_COMBAT_STYLE_SWORD_STAB;
  }
  static set COMBAT_STYLE_SWORD_STAB(v) { SpriteID.__f_COMBAT_STYLE_SWORD_STAB = v; SpriteID.__f_COMBAT_STYLE_SWORD_STAB_done = true; }
  static __f_COMBAT_STYLE_SPEAR_LUNGE_done = false;
  static get COMBAT_STYLE_SPEAR_LUNGE() {
    if (!SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE_done) { SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE_done = true; SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE = 241; }
    return SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE;
  }
  static set COMBAT_STYLE_SPEAR_LUNGE(v) { SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE = v; SpriteID.__f_COMBAT_STYLE_SPEAR_LUNGE_done = true; }
  static __f_COMBAT_STYLE_SPEAR_POUND_done = false;
  static get COMBAT_STYLE_SPEAR_POUND() {
    if (!SpriteID.__f_COMBAT_STYLE_SPEAR_POUND_done) { SpriteID.__f_COMBAT_STYLE_SPEAR_POUND_done = true; SpriteID.__f_COMBAT_STYLE_SPEAR_POUND = 242; }
    return SpriteID.__f_COMBAT_STYLE_SPEAR_POUND;
  }
  static set COMBAT_STYLE_SPEAR_POUND(v) { SpriteID.__f_COMBAT_STYLE_SPEAR_POUND = v; SpriteID.__f_COMBAT_STYLE_SPEAR_POUND_done = true; }
  static __f_COMBAT_STYLE_MACE_BLOCK_done = false;
  static get COMBAT_STYLE_MACE_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_MACE_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_MACE_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_MACE_BLOCK = 243; }
    return SpriteID.__f_COMBAT_STYLE_MACE_BLOCK;
  }
  static set COMBAT_STYLE_MACE_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_MACE_BLOCK = v; SpriteID.__f_COMBAT_STYLE_MACE_BLOCK_done = true; }
  static __f_COMBAT_STYLE_MACE_PUMMEL_done = false;
  static get COMBAT_STYLE_MACE_PUMMEL() {
    if (!SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL_done) { SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL_done = true; SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL = 244; }
    return SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL;
  }
  static set COMBAT_STYLE_MACE_PUMMEL(v) { SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL = v; SpriteID.__f_COMBAT_STYLE_MACE_PUMMEL_done = true; }
  static __f_COMBAT_STYLE_MACE_SPIKE_done = false;
  static get COMBAT_STYLE_MACE_SPIKE() {
    if (!SpriteID.__f_COMBAT_STYLE_MACE_SPIKE_done) { SpriteID.__f_COMBAT_STYLE_MACE_SPIKE_done = true; SpriteID.__f_COMBAT_STYLE_MACE_SPIKE = 245; }
    return SpriteID.__f_COMBAT_STYLE_MACE_SPIKE;
  }
  static set COMBAT_STYLE_MACE_SPIKE(v) { SpriteID.__f_COMBAT_STYLE_MACE_SPIKE = v; SpriteID.__f_COMBAT_STYLE_MACE_SPIKE_done = true; }
  static __f_COMBAT_STYLE_MACE_POUND_done = false;
  static get COMBAT_STYLE_MACE_POUND() {
    if (!SpriteID.__f_COMBAT_STYLE_MACE_POUND_done) { SpriteID.__f_COMBAT_STYLE_MACE_POUND_done = true; SpriteID.__f_COMBAT_STYLE_MACE_POUND = 246; }
    return SpriteID.__f_COMBAT_STYLE_MACE_POUND;
  }
  static set COMBAT_STYLE_MACE_POUND(v) { SpriteID.__f_COMBAT_STYLE_MACE_POUND = v; SpriteID.__f_COMBAT_STYLE_MACE_POUND_done = true; }
  static __f_COMBAT_STYLE_UNARMED_PUNCH_done = false;
  static get COMBAT_STYLE_UNARMED_PUNCH() {
    if (!SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH_done) { SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH_done = true; SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH = 247; }
    return SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH;
  }
  static set COMBAT_STYLE_UNARMED_PUNCH(v) { SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH = v; SpriteID.__f_COMBAT_STYLE_UNARMED_PUNCH_done = true; }
  static __f_COMBAT_STYLE_UNARMED_KICK_done = false;
  static get COMBAT_STYLE_UNARMED_KICK() {
    if (!SpriteID.__f_COMBAT_STYLE_UNARMED_KICK_done) { SpriteID.__f_COMBAT_STYLE_UNARMED_KICK_done = true; SpriteID.__f_COMBAT_STYLE_UNARMED_KICK = 248; }
    return SpriteID.__f_COMBAT_STYLE_UNARMED_KICK;
  }
  static set COMBAT_STYLE_UNARMED_KICK(v) { SpriteID.__f_COMBAT_STYLE_UNARMED_KICK = v; SpriteID.__f_COMBAT_STYLE_UNARMED_KICK_done = true; }
  static __f_COMBAT_STYLE_UNARMED_BLOCK_done = false;
  static get COMBAT_STYLE_UNARMED_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK = 249; }
    return SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK;
  }
  static set COMBAT_STYLE_UNARMED_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK = v; SpriteID.__f_COMBAT_STYLE_UNARMED_BLOCK_done = true; }
  static __f_COMBAT_STYLE_SPEAR_BLOCK_done = false;
  static get COMBAT_STYLE_SPEAR_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK = 250; }
    return SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK;
  }
  static set COMBAT_STYLE_SPEAR_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK = v; SpriteID.__f_COMBAT_STYLE_SPEAR_BLOCK_done = true; }
  static __f_COMBAT_STYLE_SPEAR_SWIPE_done = false;
  static get COMBAT_STYLE_SPEAR_SWIPE() {
    if (!SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE_done) { SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE_done = true; SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE = 251; }
    return SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE;
  }
  static set COMBAT_STYLE_SPEAR_SWIPE(v) { SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE = v; SpriteID.__f_COMBAT_STYLE_SPEAR_SWIPE_done = true; }
  static __f_COMBAT_STYLE_STAFF_BLOCK_done = false;
  static get COMBAT_STYLE_STAFF_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK = 252; }
    return SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK;
  }
  static set COMBAT_STYLE_STAFF_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK = v; SpriteID.__f_COMBAT_STYLE_STAFF_BLOCK_done = true; }
  static __f_COMBAT_STYLE_HAMMER_BLOCK_done = false;
  static get COMBAT_STYLE_HAMMER_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK = 253; }
    return SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK;
  }
  static set COMBAT_STYLE_HAMMER_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK = v; SpriteID.__f_COMBAT_STYLE_HAMMER_BLOCK_done = true; }
  static __f_UNUSED_COMBAT_STYLE_HAMMER_done = false;
  static get UNUSED_COMBAT_STYLE_HAMMER() {
    if (!SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER_done) { SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER_done = true; SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER = 254; }
    return SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER;
  }
  static set UNUSED_COMBAT_STYLE_HAMMER(v) { SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER = v; SpriteID.__f_UNUSED_COMBAT_STYLE_HAMMER_done = true; }
  static __f_COMBAT_STYLE_HAMMER_POUND_done = false;
  static get COMBAT_STYLE_HAMMER_POUND() {
    if (!SpriteID.__f_COMBAT_STYLE_HAMMER_POUND_done) { SpriteID.__f_COMBAT_STYLE_HAMMER_POUND_done = true; SpriteID.__f_COMBAT_STYLE_HAMMER_POUND = 255; }
    return SpriteID.__f_COMBAT_STYLE_HAMMER_POUND;
  }
  static set COMBAT_STYLE_HAMMER_POUND(v) { SpriteID.__f_COMBAT_STYLE_HAMMER_POUND = v; SpriteID.__f_COMBAT_STYLE_HAMMER_POUND_done = true; }
  static __f_COMBAT_STYLE_HAMMER_PUMMEL_done = false;
  static get COMBAT_STYLE_HAMMER_PUMMEL() {
    if (!SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL_done) { SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL_done = true; SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL = 256; }
    return SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL;
  }
  static set COMBAT_STYLE_HAMMER_PUMMEL(v) { SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL = v; SpriteID.__f_COMBAT_STYLE_HAMMER_PUMMEL_done = true; }
  static __f_UNUSED_COMBAT_STYLE_STAKE_done = false;
  static get UNUSED_COMBAT_STYLE_STAKE() {
    if (!SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE_done) { SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE_done = true; SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE = 257; }
    return SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE;
  }
  static set UNUSED_COMBAT_STYLE_STAKE(v) { SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE = v; SpriteID.__f_UNUSED_COMBAT_STYLE_STAKE_done = true; }
  static __f_COMBAT_STYLE_CROSSBOW_ACCURATE_done = false;
  static get COMBAT_STYLE_CROSSBOW_ACCURATE() {
    if (!SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE_done) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE_done = true; SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE = 258; }
    return SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE;
  }
  static set COMBAT_STYLE_CROSSBOW_ACCURATE(v) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE = v; SpriteID.__f_COMBAT_STYLE_CROSSBOW_ACCURATE_done = true; }
  static __f_COMBAT_STYLE_CROSSBOW_RAPID_done = false;
  static get COMBAT_STYLE_CROSSBOW_RAPID() {
    if (!SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID_done) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID_done = true; SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID = 259; }
    return SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID;
  }
  static set COMBAT_STYLE_CROSSBOW_RAPID(v) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID = v; SpriteID.__f_COMBAT_STYLE_CROSSBOW_RAPID_done = true; }
  static __f_COMBAT_STYLE_CROSSBOW_LONGRANGE_done = false;
  static get COMBAT_STYLE_CROSSBOW_LONGRANGE() {
    if (!SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE_done) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE_done = true; SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE = 260; }
    return SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE;
  }
  static set COMBAT_STYLE_CROSSBOW_LONGRANGE(v) { SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE = v; SpriteID.__f_COMBAT_STYLE_CROSSBOW_LONGRANGE_done = true; }
  static __f_COMBAT_STYLE_SCYTHE_BLOCK_done = false;
  static get COMBAT_STYLE_SCYTHE_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK = 261; }
    return SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK;
  }
  static set COMBAT_STYLE_SCYTHE_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK = v; SpriteID.__f_COMBAT_STYLE_SCYTHE_BLOCK_done = true; }
  static __f_COMBAT_STYLE_SCYTHE_CHOP_done = false;
  static get COMBAT_STYLE_SCYTHE_CHOP() {
    if (!SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP_done) { SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP_done = true; SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP = 262; }
    return SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP;
  }
  static set COMBAT_STYLE_SCYTHE_CHOP(v) { SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP = v; SpriteID.__f_COMBAT_STYLE_SCYTHE_CHOP_done = true; }
  static __f_COMBAT_STYLE_MAGIC_ACCURATE_done = false;
  static get COMBAT_STYLE_MAGIC_ACCURATE() {
    if (!SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE_done) { SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE_done = true; SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE = 263; }
    return SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE;
  }
  static set COMBAT_STYLE_MAGIC_ACCURATE(v) { SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE = v; SpriteID.__f_COMBAT_STYLE_MAGIC_ACCURATE_done = true; }
  static __f_COMBAT_STYLE_MAGIC_RAPID_done = false;
  static get COMBAT_STYLE_MAGIC_RAPID() {
    if (!SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID_done) { SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID_done = true; SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID = 264; }
    return SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID;
  }
  static set COMBAT_STYLE_MAGIC_RAPID(v) { SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID = v; SpriteID.__f_COMBAT_STYLE_MAGIC_RAPID_done = true; }
  static __f_COMBAT_STYLE_MAGIC_LONGRANGE_done = false;
  static get COMBAT_STYLE_MAGIC_LONGRANGE() {
    if (!SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE_done) { SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE_done = true; SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE = 265; }
    return SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE;
  }
  static set COMBAT_STYLE_MAGIC_LONGRANGE(v) { SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE = v; SpriteID.__f_COMBAT_STYLE_MAGIC_LONGRANGE_done = true; }
  static __f_COMBAT_STYLE_STAFF_BASH_done = false;
  static get COMBAT_STYLE_STAFF_BASH() {
    if (!SpriteID.__f_COMBAT_STYLE_STAFF_BASH_done) { SpriteID.__f_COMBAT_STYLE_STAFF_BASH_done = true; SpriteID.__f_COMBAT_STYLE_STAFF_BASH = 266; }
    return SpriteID.__f_COMBAT_STYLE_STAFF_BASH;
  }
  static set COMBAT_STYLE_STAFF_BASH(v) { SpriteID.__f_COMBAT_STYLE_STAFF_BASH = v; SpriteID.__f_COMBAT_STYLE_STAFF_BASH_done = true; }
  static __f_COMBAT_STYLE_STAFF_POUND_done = false;
  static get COMBAT_STYLE_STAFF_POUND() {
    if (!SpriteID.__f_COMBAT_STYLE_STAFF_POUND_done) { SpriteID.__f_COMBAT_STYLE_STAFF_POUND_done = true; SpriteID.__f_COMBAT_STYLE_STAFF_POUND = 267; }
    return SpriteID.__f_COMBAT_STYLE_STAFF_POUND;
  }
  static set COMBAT_STYLE_STAFF_POUND(v) { SpriteID.__f_COMBAT_STYLE_STAFF_POUND = v; SpriteID.__f_COMBAT_STYLE_STAFF_POUND_done = true; }
  static __f_COMBAT_STYLE_BOW_ACCURATE_done = false;
  static get COMBAT_STYLE_BOW_ACCURATE() {
    if (!SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE_done) { SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE_done = true; SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE = 268; }
    return SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE;
  }
  static set COMBAT_STYLE_BOW_ACCURATE(v) { SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE = v; SpriteID.__f_COMBAT_STYLE_BOW_ACCURATE_done = true; }
  static __f_COMBAT_STYLE_BOW_RAPID_done = false;
  static get COMBAT_STYLE_BOW_RAPID() {
    if (!SpriteID.__f_COMBAT_STYLE_BOW_RAPID_done) { SpriteID.__f_COMBAT_STYLE_BOW_RAPID_done = true; SpriteID.__f_COMBAT_STYLE_BOW_RAPID = 269; }
    return SpriteID.__f_COMBAT_STYLE_BOW_RAPID;
  }
  static set COMBAT_STYLE_BOW_RAPID(v) { SpriteID.__f_COMBAT_STYLE_BOW_RAPID = v; SpriteID.__f_COMBAT_STYLE_BOW_RAPID_done = true; }
  static __f_COMBAT_STYLE_BOW_LONGRANGE_done = false;
  static get COMBAT_STYLE_BOW_LONGRANGE() {
    if (!SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE_done) { SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE_done = true; SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE = 270; }
    return SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE;
  }
  static set COMBAT_STYLE_BOW_LONGRANGE(v) { SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE = v; SpriteID.__f_COMBAT_STYLE_BOW_LONGRANGE_done = true; }
  static __f_COMBAT_STYLE_SCYTHE_JAB_done = false;
  static get COMBAT_STYLE_SCYTHE_JAB() {
    if (!SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB_done) { SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB_done = true; SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB = 271; }
    return SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB;
  }
  static set COMBAT_STYLE_SCYTHE_JAB(v) { SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB = v; SpriteID.__f_COMBAT_STYLE_SCYTHE_JAB_done = true; }
  static __f_COMBAT_STYLE_SCYTHE_REAP_done = false;
  static get COMBAT_STYLE_SCYTHE_REAP() {
    if (!SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP_done) { SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP_done = true; SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP = 272; }
    return SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP;
  }
  static set COMBAT_STYLE_SCYTHE_REAP(v) { SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP = v; SpriteID.__f_COMBAT_STYLE_SCYTHE_REAP_done = true; }
  static __f_COMBAT_STYLE_PICKAXE_BLOCK_done = false;
  static get COMBAT_STYLE_PICKAXE_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK = 273; }
    return SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK;
  }
  static set COMBAT_STYLE_PICKAXE_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK = v; SpriteID.__f_COMBAT_STYLE_PICKAXE_BLOCK_done = true; }
  static __f_COMBAT_STYLE_PICKAXE_SPIKE_done = false;
  static get COMBAT_STYLE_PICKAXE_SPIKE() {
    if (!SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE_done) { SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE_done = true; SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE = 274; }
    return SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE;
  }
  static set COMBAT_STYLE_PICKAXE_SPIKE(v) { SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE = v; SpriteID.__f_COMBAT_STYLE_PICKAXE_SPIKE_done = true; }
  static __f_COMBAT_STYLE_PICKAXE_SMASH_done = false;
  static get COMBAT_STYLE_PICKAXE_SMASH() {
    if (!SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH_done) { SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH_done = true; SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH = 275; }
    return SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH;
  }
  static set COMBAT_STYLE_PICKAXE_SMASH(v) { SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH = v; SpriteID.__f_COMBAT_STYLE_PICKAXE_SMASH_done = true; }
  static __f_COMBAT_STYLE_PICKAXE_IMPALE_done = false;
  static get COMBAT_STYLE_PICKAXE_IMPALE() {
    if (!SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE_done) { SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE_done = true; SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE = 276; }
    return SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE;
  }
  static set COMBAT_STYLE_PICKAXE_IMPALE(v) { SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE = v; SpriteID.__f_COMBAT_STYLE_PICKAXE_IMPALE_done = true; }
  static __f_COMBAT_STYLE_CLAWS_LUNGE_done = false;
  static get COMBAT_STYLE_CLAWS_LUNGE() {
    if (!SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE_done) { SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE_done = true; SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE = 277; }
    return SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE;
  }
  static set COMBAT_STYLE_CLAWS_LUNGE(v) { SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE = v; SpriteID.__f_COMBAT_STYLE_CLAWS_LUNGE_done = true; }
  static __f_COMBAT_STYLE_CLAWS_SLASH_done = false;
  static get COMBAT_STYLE_CLAWS_SLASH() {
    if (!SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH_done) { SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH_done = true; SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH = 278; }
    return SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH;
  }
  static set COMBAT_STYLE_CLAWS_SLASH(v) { SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH = v; SpriteID.__f_COMBAT_STYLE_CLAWS_SLASH_done = true; }
  static __f_COMBAT_STYLE_CLAWS_CHOP_done = false;
  static get COMBAT_STYLE_CLAWS_CHOP() {
    if (!SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP_done) { SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP_done = true; SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP = 279; }
    return SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP;
  }
  static set COMBAT_STYLE_CLAWS_CHOP(v) { SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP = v; SpriteID.__f_COMBAT_STYLE_CLAWS_CHOP_done = true; }
  static __f_COMBAT_STYLE_CLAWS_BLOCK_done = false;
  static get COMBAT_STYLE_CLAWS_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK = 280; }
    return SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK;
  }
  static set COMBAT_STYLE_CLAWS_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK = v; SpriteID.__f_COMBAT_STYLE_CLAWS_BLOCK_done = true; }
  static __f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE_done = false;
  static get COMBAT_STYLE_CHINCHOMPA_LONG_FUSE() {
    if (!SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE_done) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE_done = true; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE = 281; }
    return SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE;
  }
  static set COMBAT_STYLE_CHINCHOMPA_LONG_FUSE(v) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE = v; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_LONG_FUSE_done = true; }
  static __f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE_done = false;
  static get COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE() {
    if (!SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE_done) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE_done = true; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE = 282; }
    return SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE;
  }
  static set COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE(v) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE = v; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_MEDIUM_FUSE_done = true; }
  static __f_COMBAT_STYLE_HALBERD_BLOCK_done = false;
  static get COMBAT_STYLE_HALBERD_BLOCK() {
    if (!SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK_done) { SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK_done = true; SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK = 283; }
    return SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK;
  }
  static set COMBAT_STYLE_HALBERD_BLOCK(v) { SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK = v; SpriteID.__f_COMBAT_STYLE_HALBERD_BLOCK_done = true; }
  static __f_COMBAT_STYLE_HALBERD_JAB_done = false;
  static get COMBAT_STYLE_HALBERD_JAB() {
    if (!SpriteID.__f_COMBAT_STYLE_HALBERD_JAB_done) { SpriteID.__f_COMBAT_STYLE_HALBERD_JAB_done = true; SpriteID.__f_COMBAT_STYLE_HALBERD_JAB = 284; }
    return SpriteID.__f_COMBAT_STYLE_HALBERD_JAB;
  }
  static set COMBAT_STYLE_HALBERD_JAB(v) { SpriteID.__f_COMBAT_STYLE_HALBERD_JAB = v; SpriteID.__f_COMBAT_STYLE_HALBERD_JAB_done = true; }
  static __f_COMBAT_STYLE_HALBERD_SWIPE_done = false;
  static get COMBAT_STYLE_HALBERD_SWIPE() {
    if (!SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE_done) { SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE_done = true; SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE = 285; }
    return SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE;
  }
  static set COMBAT_STYLE_HALBERD_SWIPE(v) { SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE = v; SpriteID.__f_COMBAT_STYLE_HALBERD_SWIPE_done = true; }
  static __f_COMBAT_STYLE_WHIP_FLICK_done = false;
  static get COMBAT_STYLE_WHIP_FLICK() {
    if (!SpriteID.__f_COMBAT_STYLE_WHIP_FLICK_done) { SpriteID.__f_COMBAT_STYLE_WHIP_FLICK_done = true; SpriteID.__f_COMBAT_STYLE_WHIP_FLICK = 286; }
    return SpriteID.__f_COMBAT_STYLE_WHIP_FLICK;
  }
  static set COMBAT_STYLE_WHIP_FLICK(v) { SpriteID.__f_COMBAT_STYLE_WHIP_FLICK = v; SpriteID.__f_COMBAT_STYLE_WHIP_FLICK_done = true; }
  static __f_COMBAT_STYLE_WHIP_LASH_done = false;
  static get COMBAT_STYLE_WHIP_LASH() {
    if (!SpriteID.__f_COMBAT_STYLE_WHIP_LASH_done) { SpriteID.__f_COMBAT_STYLE_WHIP_LASH_done = true; SpriteID.__f_COMBAT_STYLE_WHIP_LASH = 287; }
    return SpriteID.__f_COMBAT_STYLE_WHIP_LASH;
  }
  static set COMBAT_STYLE_WHIP_LASH(v) { SpriteID.__f_COMBAT_STYLE_WHIP_LASH = v; SpriteID.__f_COMBAT_STYLE_WHIP_LASH_done = true; }
  static __f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE_done = false;
  static get COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE() {
    if (!SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE_done) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE_done = true; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE = 288; }
    return SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE;
  }
  static set COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE(v) { SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE = v; SpriteID.__f_COMBAT_STYLE_CHINCHOMPA_SHORT_FUSE_done = true; }
  static __f_COMBAT_STYLE_SALAMANDER_SCORCH_done = false;
  static get COMBAT_STYLE_SALAMANDER_SCORCH() {
    if (!SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH_done) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH_done = true; SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH = 289; }
    return SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH;
  }
  static set COMBAT_STYLE_SALAMANDER_SCORCH(v) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH = v; SpriteID.__f_COMBAT_STYLE_SALAMANDER_SCORCH_done = true; }
  static __f_COMBAT_STYLE_SALAMANDER_FLARE_done = false;
  static get COMBAT_STYLE_SALAMANDER_FLARE() {
    if (!SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE_done) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE_done = true; SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE = 290; }
    return SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE;
  }
  static set COMBAT_STYLE_SALAMANDER_FLARE(v) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE = v; SpriteID.__f_COMBAT_STYLE_SALAMANDER_FLARE_done = true; }
  static __f_COMBAT_STYLE_SALAMANDER_BLAZE_done = false;
  static get COMBAT_STYLE_SALAMANDER_BLAZE() {
    if (!SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE_done) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE_done = true; SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE = 291; }
    return SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE;
  }
  static set COMBAT_STYLE_SALAMANDER_BLAZE(v) { SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE = v; SpriteID.__f_COMBAT_STYLE_SALAMANDER_BLAZE_done = true; }
  static __f_COMBAT_STYLE_BUTTON_NARROW_done = false;
  static get COMBAT_STYLE_BUTTON_NARROW() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW = 293; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW;
  }
  static set COMBAT_STYLE_BUTTON_NARROW(v) { SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW = v; SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_done = true; }
  static __f_COMBAT_STYLE_BUTTON_NARROW_SELECTED_done = false;
  static get COMBAT_STYLE_BUTTON_NARROW_SELECTED() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED = 294; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED;
  }
  static set COMBAT_STYLE_BUTTON_NARROW_SELECTED(v) { SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED = v; SpriteID.__f_COMBAT_STYLE_BUTTON_NARROW_SELECTED_done = true; }
  static __f_COMBAT_STYLE_BUTTON_THIN_done = false;
  static get COMBAT_STYLE_BUTTON_THIN() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON_THIN = 295; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON_THIN;
  }
  static set COMBAT_STYLE_BUTTON_THIN(v) { SpriteID.__f_COMBAT_STYLE_BUTTON_THIN = v; SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_done = true; }
  static __f_COMBAT_STYLE_BUTTON_THIN_SELECTED_done = false;
  static get COMBAT_STYLE_BUTTON_THIN_SELECTED() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED = 296; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED;
  }
  static set COMBAT_STYLE_BUTTON_THIN_SELECTED(v) { SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED = v; SpriteID.__f_COMBAT_STYLE_BUTTON_THIN_SELECTED_done = true; }
  static __f_DIALOG_BACKGROUND_done = false;
  static get DIALOG_BACKGROUND() {
    if (!SpriteID.__f_DIALOG_BACKGROUND_done) { SpriteID.__f_DIALOG_BACKGROUND_done = true; SpriteID.__f_DIALOG_BACKGROUND = 297; }
    return SpriteID.__f_DIALOG_BACKGROUND;
  }
  static set DIALOG_BACKGROUND(v) { SpriteID.__f_DIALOG_BACKGROUND = v; SpriteID.__f_DIALOG_BACKGROUND_done = true; }
  static __f_RS2_YELLOW_CLICK_ANIMATION_1_done = false;
  static get RS2_YELLOW_CLICK_ANIMATION_1() {
    if (!SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1_done) { SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1_done = true; SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1 = 299; }
    return SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1;
  }
  static set RS2_YELLOW_CLICK_ANIMATION_1(v) { SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1 = v; SpriteID.__f_RS2_YELLOW_CLICK_ANIMATION_1_done = true; }
  static __f_RS2_MINIMAP_MARKER_RED_ITEM_done = false;
  static get RS2_MINIMAP_MARKER_RED_ITEM() {
    if (!SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM_done) { SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM_done = true; SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM = 300; }
    return SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM;
  }
  static set RS2_MINIMAP_MARKER_RED_ITEM(v) { SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM = v; SpriteID.__f_RS2_MINIMAP_MARKER_RED_ITEM_done = true; }
  static __f_RS2_SWORD_POINTED_LEFT_done = false;
  static get RS2_SWORD_POINTED_LEFT() {
    if (!SpriteID.__f_RS2_SWORD_POINTED_LEFT_done) { SpriteID.__f_RS2_SWORD_POINTED_LEFT_done = true; SpriteID.__f_RS2_SWORD_POINTED_LEFT = 301; }
    return SpriteID.__f_RS2_SWORD_POINTED_LEFT;
  }
  static set RS2_SWORD_POINTED_LEFT(v) { SpriteID.__f_RS2_SWORD_POINTED_LEFT = v; SpriteID.__f_RS2_SWORD_POINTED_LEFT_done = true; }
  static __f_RS2_SWORD_POINTED_RIGHT_done = false;
  static get RS2_SWORD_POINTED_RIGHT() {
    if (!SpriteID.__f_RS2_SWORD_POINTED_RIGHT_done) { SpriteID.__f_RS2_SWORD_POINTED_RIGHT_done = true; SpriteID.__f_RS2_SWORD_POINTED_RIGHT = 302; }
    return SpriteID.__f_RS2_SWORD_POINTED_RIGHT;
  }
  static set RS2_SWORD_POINTED_RIGHT(v) { SpriteID.__f_RS2_SWORD_POINTED_RIGHT = v; SpriteID.__f_RS2_SWORD_POINTED_RIGHT_done = true; }
  static __f_RS2_SWORD_POINTED_RIGHT_SHADOWED_done = false;
  static get RS2_SWORD_POINTED_RIGHT_SHADOWED() {
    if (!SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED_done) { SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED_done = true; SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED = 303; }
    return SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED;
  }
  static set RS2_SWORD_POINTED_RIGHT_SHADOWED(v) { SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED = v; SpriteID.__f_RS2_SWORD_POINTED_RIGHT_SHADOWED_done = true; }
  static __f_RS2_SWORD_POINTED_LEFT_SHADOWED_done = false;
  static get RS2_SWORD_POINTED_LEFT_SHADOWED() {
    if (!SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED_done) { SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED_done = true; SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED = 304; }
    return SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED;
  }
  static set RS2_SWORD_POINTED_LEFT_SHADOWED(v) { SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED = v; SpriteID.__f_RS2_SWORD_POINTED_LEFT_SHADOWED_done = true; }
  static __f_RS2_TAB_STONE_FAR_LEFT_SELECTED_done = false;
  static get RS2_TAB_STONE_FAR_LEFT_SELECTED() {
    if (!SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED_done) { SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED_done = true; SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED = 305; }
    return SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED;
  }
  static set RS2_TAB_STONE_FAR_LEFT_SELECTED(v) { SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED = v; SpriteID.__f_RS2_TAB_STONE_FAR_LEFT_SELECTED_done = true; }
  static __f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED_done = false;
  static get RS2_TAB_STONE_MIDDLE_LEFT_SELECTED() {
    if (!SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED_done) { SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED_done = true; SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED = 306; }
    return SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED;
  }
  static set RS2_TAB_STONE_MIDDLE_LEFT_SELECTED(v) { SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED = v; SpriteID.__f_RS2_TAB_STONE_MIDDLE_LEFT_SELECTED_done = true; }
  static __f_RS2_TAB_STONE_MIDDLE_SELECTED_done = false;
  static get RS2_TAB_STONE_MIDDLE_SELECTED() {
    if (!SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED_done) { SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED_done = true; SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED = 307; }
    return SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED;
  }
  static set RS2_TAB_STONE_MIDDLE_SELECTED(v) { SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED = v; SpriteID.__f_RS2_TAB_STONE_MIDDLE_SELECTED_done = true; }
  static __f_RS2_BUTTON_BACK_ARROW_done = false;
  static get RS2_BUTTON_BACK_ARROW() {
    if (!SpriteID.__f_RS2_BUTTON_BACK_ARROW_done) { SpriteID.__f_RS2_BUTTON_BACK_ARROW_done = true; SpriteID.__f_RS2_BUTTON_BACK_ARROW = 308; }
    return SpriteID.__f_RS2_BUTTON_BACK_ARROW;
  }
  static set RS2_BUTTON_BACK_ARROW(v) { SpriteID.__f_RS2_BUTTON_BACK_ARROW = v; SpriteID.__f_RS2_BUTTON_BACK_ARROW_done = true; }
  static __f_RS2_BUTTON_FORWARD_ARROW_done = false;
  static get RS2_BUTTON_FORWARD_ARROW() {
    if (!SpriteID.__f_RS2_BUTTON_FORWARD_ARROW_done) { SpriteID.__f_RS2_BUTTON_FORWARD_ARROW_done = true; SpriteID.__f_RS2_BUTTON_FORWARD_ARROW = 309; }
    return SpriteID.__f_RS2_BUTTON_FORWARD_ARROW;
  }
  static set RS2_BUTTON_FORWARD_ARROW(v) { SpriteID.__f_RS2_BUTTON_FORWARD_ARROW = v; SpriteID.__f_RS2_BUTTON_FORWARD_ARROW_done = true; }
  static __f_IRON_RIVETS_CORNER_TOP_LEFT_done = false;
  static get IRON_RIVETS_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT_done) { SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT_done = true; SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT = 310; }
    return SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT;
  }
  static set IRON_RIVETS_CORNER_TOP_LEFT(v) { SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT = v; SpriteID.__f_IRON_RIVETS_CORNER_TOP_LEFT_done = true; }
  static __f_IRON_RIVETS_CORNER_TOP_RIGHT_done = false;
  static get IRON_RIVETS_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT_done) { SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT_done = true; SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT = 311; }
    return SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT;
  }
  static set IRON_RIVETS_CORNER_TOP_RIGHT(v) { SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT = v; SpriteID.__f_IRON_RIVETS_CORNER_TOP_RIGHT_done = true; }
  static __f_IRON_RIVETS_CORNER_BOTTOM_LEFT_done = false;
  static get IRON_RIVETS_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT = 312; }
    return SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT;
  }
  static set IRON_RIVETS_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT = v; SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_LEFT_done = true; }
  static __f_IRON_RIVETS_CORNER_BOTTOM_RIGHT_done = false;
  static get IRON_RIVETS_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT = 313; }
    return SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT;
  }
  static set IRON_RIVETS_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_IRON_RIVETS_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_IRON_RIVETS_EDGE_TOP_done = false;
  static get IRON_RIVETS_EDGE_TOP() {
    if (!SpriteID.__f_IRON_RIVETS_EDGE_TOP_done) { SpriteID.__f_IRON_RIVETS_EDGE_TOP_done = true; SpriteID.__f_IRON_RIVETS_EDGE_TOP = 314; }
    return SpriteID.__f_IRON_RIVETS_EDGE_TOP;
  }
  static set IRON_RIVETS_EDGE_TOP(v) { SpriteID.__f_IRON_RIVETS_EDGE_TOP = v; SpriteID.__f_IRON_RIVETS_EDGE_TOP_done = true; }
  static __f_IRON_RIVETS_EDGE_RIGHT_done = false;
  static get IRON_RIVETS_EDGE_RIGHT() {
    if (!SpriteID.__f_IRON_RIVETS_EDGE_RIGHT_done) { SpriteID.__f_IRON_RIVETS_EDGE_RIGHT_done = true; SpriteID.__f_IRON_RIVETS_EDGE_RIGHT = 315; }
    return SpriteID.__f_IRON_RIVETS_EDGE_RIGHT;
  }
  static set IRON_RIVETS_EDGE_RIGHT(v) { SpriteID.__f_IRON_RIVETS_EDGE_RIGHT = v; SpriteID.__f_IRON_RIVETS_EDGE_RIGHT_done = true; }
  static __f_RS2_SCROLLBAR_ARROW_UP_done = false;
  static get RS2_SCROLLBAR_ARROW_UP() {
    if (!SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_done) { SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_done = true; SpriteID.__f_RS2_SCROLLBAR_ARROW_UP = 316; }
    return SpriteID.__f_RS2_SCROLLBAR_ARROW_UP;
  }
  static set RS2_SCROLLBAR_ARROW_UP(v) { SpriteID.__f_RS2_SCROLLBAR_ARROW_UP = v; SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_done = true; }
  static __f_MAP_ICON_SMALL_TREE_done = false;
  static get MAP_ICON_SMALL_TREE() {
    if (!SpriteID.__f_MAP_ICON_SMALL_TREE_done) { SpriteID.__f_MAP_ICON_SMALL_TREE_done = true; SpriteID.__f_MAP_ICON_SMALL_TREE = 317; }
    return SpriteID.__f_MAP_ICON_SMALL_TREE;
  }
  static set MAP_ICON_SMALL_TREE(v) { SpriteID.__f_MAP_ICON_SMALL_TREE = v; SpriteID.__f_MAP_ICON_SMALL_TREE_done = true; }
  static __f_TEXTURE_INFERNAL_CAPE_done = false;
  static get TEXTURE_INFERNAL_CAPE() {
    if (!SpriteID.__f_TEXTURE_INFERNAL_CAPE_done) { SpriteID.__f_TEXTURE_INFERNAL_CAPE_done = true; SpriteID.__f_TEXTURE_INFERNAL_CAPE = 318; }
    return SpriteID.__f_TEXTURE_INFERNAL_CAPE;
  }
  static set TEXTURE_INFERNAL_CAPE(v) { SpriteID.__f_TEXTURE_INFERNAL_CAPE = v; SpriteID.__f_TEXTURE_INFERNAL_CAPE_done = true; }
  static __f_SPELL_BIND_done = false;
  static get SPELL_BIND() {
    if (!SpriteID.__f_SPELL_BIND_done) { SpriteID.__f_SPELL_BIND_done = true; SpriteID.__f_SPELL_BIND = 319; }
    return SpriteID.__f_SPELL_BIND;
  }
  static set SPELL_BIND(v) { SpriteID.__f_SPELL_BIND = v; SpriteID.__f_SPELL_BIND_done = true; }
  static __f_SPELL_SNARE_done = false;
  static get SPELL_SNARE() {
    if (!SpriteID.__f_SPELL_SNARE_done) { SpriteID.__f_SPELL_SNARE_done = true; SpriteID.__f_SPELL_SNARE = 320; }
    return SpriteID.__f_SPELL_SNARE;
  }
  static set SPELL_SNARE(v) { SpriteID.__f_SPELL_SNARE = v; SpriteID.__f_SPELL_SNARE_done = true; }
  static __f_SPELL_ENTANGLE_done = false;
  static get SPELL_ENTANGLE() {
    if (!SpriteID.__f_SPELL_ENTANGLE_done) { SpriteID.__f_SPELL_ENTANGLE_done = true; SpriteID.__f_SPELL_ENTANGLE = 321; }
    return SpriteID.__f_SPELL_ENTANGLE;
  }
  static set SPELL_ENTANGLE(v) { SpriteID.__f_SPELL_ENTANGLE = v; SpriteID.__f_SPELL_ENTANGLE_done = true; }
  static __f_SPELL_CHARGE_done = false;
  static get SPELL_CHARGE() {
    if (!SpriteID.__f_SPELL_CHARGE_done) { SpriteID.__f_SPELL_CHARGE_done = true; SpriteID.__f_SPELL_CHARGE = 322; }
    return SpriteID.__f_SPELL_CHARGE;
  }
  static set SPELL_CHARGE(v) { SpriteID.__f_SPELL_CHARGE = v; SpriteID.__f_SPELL_CHARGE_done = true; }
  static __f_SPELL_TROLLHEIM_TELEPORT_done = false;
  static get SPELL_TROLLHEIM_TELEPORT() {
    if (!SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_done) { SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_done = true; SpriteID.__f_SPELL_TROLLHEIM_TELEPORT = 323; }
    return SpriteID.__f_SPELL_TROLLHEIM_TELEPORT;
  }
  static set SPELL_TROLLHEIM_TELEPORT(v) { SpriteID.__f_SPELL_TROLLHEIM_TELEPORT = v; SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_done = true; }
  static __f_SPELL_MAGIC_DART_done = false;
  static get SPELL_MAGIC_DART() {
    if (!SpriteID.__f_SPELL_MAGIC_DART_done) { SpriteID.__f_SPELL_MAGIC_DART_done = true; SpriteID.__f_SPELL_MAGIC_DART = 324; }
    return SpriteID.__f_SPELL_MAGIC_DART;
  }
  static set SPELL_MAGIC_DART(v) { SpriteID.__f_SPELL_MAGIC_DART = v; SpriteID.__f_SPELL_MAGIC_DART_done = true; }
  static __f_SPELL_ICE_RUSH_done = false;
  static get SPELL_ICE_RUSH() {
    if (!SpriteID.__f_SPELL_ICE_RUSH_done) { SpriteID.__f_SPELL_ICE_RUSH_done = true; SpriteID.__f_SPELL_ICE_RUSH = 325; }
    return SpriteID.__f_SPELL_ICE_RUSH;
  }
  static set SPELL_ICE_RUSH(v) { SpriteID.__f_SPELL_ICE_RUSH = v; SpriteID.__f_SPELL_ICE_RUSH_done = true; }
  static __f_SPELL_ICE_BURST_done = false;
  static get SPELL_ICE_BURST() {
    if (!SpriteID.__f_SPELL_ICE_BURST_done) { SpriteID.__f_SPELL_ICE_BURST_done = true; SpriteID.__f_SPELL_ICE_BURST = 326; }
    return SpriteID.__f_SPELL_ICE_BURST;
  }
  static set SPELL_ICE_BURST(v) { SpriteID.__f_SPELL_ICE_BURST = v; SpriteID.__f_SPELL_ICE_BURST_done = true; }
  static __f_SPELL_ICE_BLITZ_done = false;
  static get SPELL_ICE_BLITZ() {
    if (!SpriteID.__f_SPELL_ICE_BLITZ_done) { SpriteID.__f_SPELL_ICE_BLITZ_done = true; SpriteID.__f_SPELL_ICE_BLITZ = 327; }
    return SpriteID.__f_SPELL_ICE_BLITZ;
  }
  static set SPELL_ICE_BLITZ(v) { SpriteID.__f_SPELL_ICE_BLITZ = v; SpriteID.__f_SPELL_ICE_BLITZ_done = true; }
  static __f_SPELL_ICE_BARRAGE_done = false;
  static get SPELL_ICE_BARRAGE() {
    if (!SpriteID.__f_SPELL_ICE_BARRAGE_done) { SpriteID.__f_SPELL_ICE_BARRAGE_done = true; SpriteID.__f_SPELL_ICE_BARRAGE = 328; }
    return SpriteID.__f_SPELL_ICE_BARRAGE;
  }
  static set SPELL_ICE_BARRAGE(v) { SpriteID.__f_SPELL_ICE_BARRAGE = v; SpriteID.__f_SPELL_ICE_BARRAGE_done = true; }
  static __f_SPELL_SMOKE_RUSH_done = false;
  static get SPELL_SMOKE_RUSH() {
    if (!SpriteID.__f_SPELL_SMOKE_RUSH_done) { SpriteID.__f_SPELL_SMOKE_RUSH_done = true; SpriteID.__f_SPELL_SMOKE_RUSH = 329; }
    return SpriteID.__f_SPELL_SMOKE_RUSH;
  }
  static set SPELL_SMOKE_RUSH(v) { SpriteID.__f_SPELL_SMOKE_RUSH = v; SpriteID.__f_SPELL_SMOKE_RUSH_done = true; }
  static __f_SPELL_SMOKE_BURST_done = false;
  static get SPELL_SMOKE_BURST() {
    if (!SpriteID.__f_SPELL_SMOKE_BURST_done) { SpriteID.__f_SPELL_SMOKE_BURST_done = true; SpriteID.__f_SPELL_SMOKE_BURST = 330; }
    return SpriteID.__f_SPELL_SMOKE_BURST;
  }
  static set SPELL_SMOKE_BURST(v) { SpriteID.__f_SPELL_SMOKE_BURST = v; SpriteID.__f_SPELL_SMOKE_BURST_done = true; }
  static __f_SPELL_SMOKE_BLITZ_done = false;
  static get SPELL_SMOKE_BLITZ() {
    if (!SpriteID.__f_SPELL_SMOKE_BLITZ_done) { SpriteID.__f_SPELL_SMOKE_BLITZ_done = true; SpriteID.__f_SPELL_SMOKE_BLITZ = 331; }
    return SpriteID.__f_SPELL_SMOKE_BLITZ;
  }
  static set SPELL_SMOKE_BLITZ(v) { SpriteID.__f_SPELL_SMOKE_BLITZ = v; SpriteID.__f_SPELL_SMOKE_BLITZ_done = true; }
  static __f_SPELL_SMOKE_BARRAGE_done = false;
  static get SPELL_SMOKE_BARRAGE() {
    if (!SpriteID.__f_SPELL_SMOKE_BARRAGE_done) { SpriteID.__f_SPELL_SMOKE_BARRAGE_done = true; SpriteID.__f_SPELL_SMOKE_BARRAGE = 332; }
    return SpriteID.__f_SPELL_SMOKE_BARRAGE;
  }
  static set SPELL_SMOKE_BARRAGE(v) { SpriteID.__f_SPELL_SMOKE_BARRAGE = v; SpriteID.__f_SPELL_SMOKE_BARRAGE_done = true; }
  static __f_SPELL_BLOOD_RUSH_done = false;
  static get SPELL_BLOOD_RUSH() {
    if (!SpriteID.__f_SPELL_BLOOD_RUSH_done) { SpriteID.__f_SPELL_BLOOD_RUSH_done = true; SpriteID.__f_SPELL_BLOOD_RUSH = 333; }
    return SpriteID.__f_SPELL_BLOOD_RUSH;
  }
  static set SPELL_BLOOD_RUSH(v) { SpriteID.__f_SPELL_BLOOD_RUSH = v; SpriteID.__f_SPELL_BLOOD_RUSH_done = true; }
  static __f_SPELL_BLOOD_BURST_done = false;
  static get SPELL_BLOOD_BURST() {
    if (!SpriteID.__f_SPELL_BLOOD_BURST_done) { SpriteID.__f_SPELL_BLOOD_BURST_done = true; SpriteID.__f_SPELL_BLOOD_BURST = 334; }
    return SpriteID.__f_SPELL_BLOOD_BURST;
  }
  static set SPELL_BLOOD_BURST(v) { SpriteID.__f_SPELL_BLOOD_BURST = v; SpriteID.__f_SPELL_BLOOD_BURST_done = true; }
  static __f_SPELL_BLOOD_BLITZ_done = false;
  static get SPELL_BLOOD_BLITZ() {
    if (!SpriteID.__f_SPELL_BLOOD_BLITZ_done) { SpriteID.__f_SPELL_BLOOD_BLITZ_done = true; SpriteID.__f_SPELL_BLOOD_BLITZ = 335; }
    return SpriteID.__f_SPELL_BLOOD_BLITZ;
  }
  static set SPELL_BLOOD_BLITZ(v) { SpriteID.__f_SPELL_BLOOD_BLITZ = v; SpriteID.__f_SPELL_BLOOD_BLITZ_done = true; }
  static __f_SPELL_BLOOD_BARRAGE_done = false;
  static get SPELL_BLOOD_BARRAGE() {
    if (!SpriteID.__f_SPELL_BLOOD_BARRAGE_done) { SpriteID.__f_SPELL_BLOOD_BARRAGE_done = true; SpriteID.__f_SPELL_BLOOD_BARRAGE = 336; }
    return SpriteID.__f_SPELL_BLOOD_BARRAGE;
  }
  static set SPELL_BLOOD_BARRAGE(v) { SpriteID.__f_SPELL_BLOOD_BARRAGE = v; SpriteID.__f_SPELL_BLOOD_BARRAGE_done = true; }
  static __f_SPELL_SHADOW_RUSH_done = false;
  static get SPELL_SHADOW_RUSH() {
    if (!SpriteID.__f_SPELL_SHADOW_RUSH_done) { SpriteID.__f_SPELL_SHADOW_RUSH_done = true; SpriteID.__f_SPELL_SHADOW_RUSH = 337; }
    return SpriteID.__f_SPELL_SHADOW_RUSH;
  }
  static set SPELL_SHADOW_RUSH(v) { SpriteID.__f_SPELL_SHADOW_RUSH = v; SpriteID.__f_SPELL_SHADOW_RUSH_done = true; }
  static __f_SPELL_SHADOW_BURST_done = false;
  static get SPELL_SHADOW_BURST() {
    if (!SpriteID.__f_SPELL_SHADOW_BURST_done) { SpriteID.__f_SPELL_SHADOW_BURST_done = true; SpriteID.__f_SPELL_SHADOW_BURST = 338; }
    return SpriteID.__f_SPELL_SHADOW_BURST;
  }
  static set SPELL_SHADOW_BURST(v) { SpriteID.__f_SPELL_SHADOW_BURST = v; SpriteID.__f_SPELL_SHADOW_BURST_done = true; }
  static __f_SPELL_SHADOW_BLITZ_done = false;
  static get SPELL_SHADOW_BLITZ() {
    if (!SpriteID.__f_SPELL_SHADOW_BLITZ_done) { SpriteID.__f_SPELL_SHADOW_BLITZ_done = true; SpriteID.__f_SPELL_SHADOW_BLITZ = 339; }
    return SpriteID.__f_SPELL_SHADOW_BLITZ;
  }
  static set SPELL_SHADOW_BLITZ(v) { SpriteID.__f_SPELL_SHADOW_BLITZ = v; SpriteID.__f_SPELL_SHADOW_BLITZ_done = true; }
  static __f_SPELL_SHADOW_BARRAGE_done = false;
  static get SPELL_SHADOW_BARRAGE() {
    if (!SpriteID.__f_SPELL_SHADOW_BARRAGE_done) { SpriteID.__f_SPELL_SHADOW_BARRAGE_done = true; SpriteID.__f_SPELL_SHADOW_BARRAGE = 340; }
    return SpriteID.__f_SPELL_SHADOW_BARRAGE;
  }
  static set SPELL_SHADOW_BARRAGE(v) { SpriteID.__f_SPELL_SHADOW_BARRAGE = v; SpriteID.__f_SPELL_SHADOW_BARRAGE_done = true; }
  static __f_SPELL_PADDEWWA_TELEPORT_done = false;
  static get SPELL_PADDEWWA_TELEPORT() {
    if (!SpriteID.__f_SPELL_PADDEWWA_TELEPORT_done) { SpriteID.__f_SPELL_PADDEWWA_TELEPORT_done = true; SpriteID.__f_SPELL_PADDEWWA_TELEPORT = 341; }
    return SpriteID.__f_SPELL_PADDEWWA_TELEPORT;
  }
  static set SPELL_PADDEWWA_TELEPORT(v) { SpriteID.__f_SPELL_PADDEWWA_TELEPORT = v; SpriteID.__f_SPELL_PADDEWWA_TELEPORT_done = true; }
  static __f_SPELL_SENNTISTEN_TELEPORT_done = false;
  static get SPELL_SENNTISTEN_TELEPORT() {
    if (!SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_done) { SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_done = true; SpriteID.__f_SPELL_SENNTISTEN_TELEPORT = 342; }
    return SpriteID.__f_SPELL_SENNTISTEN_TELEPORT;
  }
  static set SPELL_SENNTISTEN_TELEPORT(v) { SpriteID.__f_SPELL_SENNTISTEN_TELEPORT = v; SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_done = true; }
  static __f_SPELL_KHARYRLL_TELEPORT_done = false;
  static get SPELL_KHARYRLL_TELEPORT() {
    if (!SpriteID.__f_SPELL_KHARYRLL_TELEPORT_done) { SpriteID.__f_SPELL_KHARYRLL_TELEPORT_done = true; SpriteID.__f_SPELL_KHARYRLL_TELEPORT = 343; }
    return SpriteID.__f_SPELL_KHARYRLL_TELEPORT;
  }
  static set SPELL_KHARYRLL_TELEPORT(v) { SpriteID.__f_SPELL_KHARYRLL_TELEPORT = v; SpriteID.__f_SPELL_KHARYRLL_TELEPORT_done = true; }
  static __f_SPELL_LASSAR_TELEPORT_done = false;
  static get SPELL_LASSAR_TELEPORT() {
    if (!SpriteID.__f_SPELL_LASSAR_TELEPORT_done) { SpriteID.__f_SPELL_LASSAR_TELEPORT_done = true; SpriteID.__f_SPELL_LASSAR_TELEPORT = 344; }
    return SpriteID.__f_SPELL_LASSAR_TELEPORT;
  }
  static set SPELL_LASSAR_TELEPORT(v) { SpriteID.__f_SPELL_LASSAR_TELEPORT = v; SpriteID.__f_SPELL_LASSAR_TELEPORT_done = true; }
  static __f_SPELL_DAREEYAK_TELEPORT_done = false;
  static get SPELL_DAREEYAK_TELEPORT() {
    if (!SpriteID.__f_SPELL_DAREEYAK_TELEPORT_done) { SpriteID.__f_SPELL_DAREEYAK_TELEPORT_done = true; SpriteID.__f_SPELL_DAREEYAK_TELEPORT = 345; }
    return SpriteID.__f_SPELL_DAREEYAK_TELEPORT;
  }
  static set SPELL_DAREEYAK_TELEPORT(v) { SpriteID.__f_SPELL_DAREEYAK_TELEPORT = v; SpriteID.__f_SPELL_DAREEYAK_TELEPORT_done = true; }
  static __f_SPELL_CARRALLANGAR_TELEPORT_done = false;
  static get SPELL_CARRALLANGAR_TELEPORT() {
    if (!SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_done) { SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_done = true; SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT = 346; }
    return SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT;
  }
  static set SPELL_CARRALLANGAR_TELEPORT(v) { SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT = v; SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_done = true; }
  static __f_SPELL_ANNAKARL_TELEPORT_done = false;
  static get SPELL_ANNAKARL_TELEPORT() {
    if (!SpriteID.__f_SPELL_ANNAKARL_TELEPORT_done) { SpriteID.__f_SPELL_ANNAKARL_TELEPORT_done = true; SpriteID.__f_SPELL_ANNAKARL_TELEPORT = 347; }
    return SpriteID.__f_SPELL_ANNAKARL_TELEPORT;
  }
  static set SPELL_ANNAKARL_TELEPORT(v) { SpriteID.__f_SPELL_ANNAKARL_TELEPORT = v; SpriteID.__f_SPELL_ANNAKARL_TELEPORT_done = true; }
  static __f_SPELL_GHORROCK_TELEPORT_done = false;
  static get SPELL_GHORROCK_TELEPORT() {
    if (!SpriteID.__f_SPELL_GHORROCK_TELEPORT_done) { SpriteID.__f_SPELL_GHORROCK_TELEPORT_done = true; SpriteID.__f_SPELL_GHORROCK_TELEPORT = 348; }
    return SpriteID.__f_SPELL_GHORROCK_TELEPORT;
  }
  static set SPELL_GHORROCK_TELEPORT(v) { SpriteID.__f_SPELL_GHORROCK_TELEPORT = v; SpriteID.__f_SPELL_GHORROCK_TELEPORT_done = true; }
  static __f_SPELL_TELEOTHER_LUMBRIDGE_done = false;
  static get SPELL_TELEOTHER_LUMBRIDGE() {
    if (!SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_done) { SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_done = true; SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE = 349; }
    return SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE;
  }
  static set SPELL_TELEOTHER_LUMBRIDGE(v) { SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE = v; SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_done = true; }
  static __f_SPELL_TELEOTHER_FALADOR_done = false;
  static get SPELL_TELEOTHER_FALADOR() {
    if (!SpriteID.__f_SPELL_TELEOTHER_FALADOR_done) { SpriteID.__f_SPELL_TELEOTHER_FALADOR_done = true; SpriteID.__f_SPELL_TELEOTHER_FALADOR = 350; }
    return SpriteID.__f_SPELL_TELEOTHER_FALADOR;
  }
  static set SPELL_TELEOTHER_FALADOR(v) { SpriteID.__f_SPELL_TELEOTHER_FALADOR = v; SpriteID.__f_SPELL_TELEOTHER_FALADOR_done = true; }
  static __f_SPELL_TELEOTHER_CAMELOT_done = false;
  static get SPELL_TELEOTHER_CAMELOT() {
    if (!SpriteID.__f_SPELL_TELEOTHER_CAMELOT_done) { SpriteID.__f_SPELL_TELEOTHER_CAMELOT_done = true; SpriteID.__f_SPELL_TELEOTHER_CAMELOT = 351; }
    return SpriteID.__f_SPELL_TELEOTHER_CAMELOT;
  }
  static set SPELL_TELEOTHER_CAMELOT(v) { SpriteID.__f_SPELL_TELEOTHER_CAMELOT = v; SpriteID.__f_SPELL_TELEOTHER_CAMELOT_done = true; }
  static __f_SPELL_TELE_BLOCK_done = false;
  static get SPELL_TELE_BLOCK() {
    if (!SpriteID.__f_SPELL_TELE_BLOCK_done) { SpriteID.__f_SPELL_TELE_BLOCK_done = true; SpriteID.__f_SPELL_TELE_BLOCK = 352; }
    return SpriteID.__f_SPELL_TELE_BLOCK;
  }
  static set SPELL_TELE_BLOCK(v) { SpriteID.__f_SPELL_TELE_BLOCK = v; SpriteID.__f_SPELL_TELE_BLOCK_done = true; }
  static __f_SPELL_LVL_6_ENCHANT_done = false;
  static get SPELL_LVL_6_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_6_ENCHANT_done) { SpriteID.__f_SPELL_LVL_6_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_6_ENCHANT = 353; }
    return SpriteID.__f_SPELL_LVL_6_ENCHANT;
  }
  static set SPELL_LVL_6_ENCHANT(v) { SpriteID.__f_SPELL_LVL_6_ENCHANT = v; SpriteID.__f_SPELL_LVL_6_ENCHANT_done = true; }
  static __f_SPELL_BONES_TO_PEACHES_done = false;
  static get SPELL_BONES_TO_PEACHES() {
    if (!SpriteID.__f_SPELL_BONES_TO_PEACHES_done) { SpriteID.__f_SPELL_BONES_TO_PEACHES_done = true; SpriteID.__f_SPELL_BONES_TO_PEACHES = 354; }
    return SpriteID.__f_SPELL_BONES_TO_PEACHES;
  }
  static set SPELL_BONES_TO_PEACHES(v) { SpriteID.__f_SPELL_BONES_TO_PEACHES = v; SpriteID.__f_SPELL_BONES_TO_PEACHES_done = true; }
  static __f_SPELL_TELEPORT_TO_HOUSE_done = false;
  static get SPELL_TELEPORT_TO_HOUSE() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_done) { SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_done = true; SpriteID.__f_SPELL_TELEPORT_TO_HOUSE = 355; }
    return SpriteID.__f_SPELL_TELEPORT_TO_HOUSE;
  }
  static set SPELL_TELEPORT_TO_HOUSE(v) { SpriteID.__f_SPELL_TELEPORT_TO_HOUSE = v; SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_done = true; }
  static __f_SPELL_LUMBRIDGE_HOME_TELEPORT_done = false;
  static get SPELL_LUMBRIDGE_HOME_TELEPORT() {
    if (!SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_done) { SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_done = true; SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT = 356; }
    return SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT;
  }
  static set SPELL_LUMBRIDGE_HOME_TELEPORT(v) { SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT = v; SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_done = true; }
  static __f_SPELL_TELEPORT_TO_APE_ATOLL_done = false;
  static get SPELL_TELEPORT_TO_APE_ATOLL() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_done) { SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_done = true; SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL = 357; }
    return SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL;
  }
  static set SPELL_TELEPORT_TO_APE_ATOLL(v) { SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL = v; SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_done = true; }
  static __f_SPELL_ENCHANT_CROSSBOW_BOLT_done = false;
  static get SPELL_ENCHANT_CROSSBOW_BOLT() {
    if (!SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_done) { SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_done = true; SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT = 358; }
    return SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT;
  }
  static set SPELL_ENCHANT_CROSSBOW_BOLT(v) { SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT = v; SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_done = true; }
  static __f_SPELL_TELEPORT_TO_BOUNTY_TARGET_done = false;
  static get SPELL_TELEPORT_TO_BOUNTY_TARGET() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_done) { SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_done = true; SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET = 359; }
    return SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET;
  }
  static set SPELL_TELEPORT_TO_BOUNTY_TARGET(v) { SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET = v; SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_done = true; }
  static __f_SPELL_TELEPORT_TO_KOUREND_done = false;
  static get SPELL_TELEPORT_TO_KOUREND() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_done) { SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_done = true; SpriteID.__f_SPELL_TELEPORT_TO_KOUREND = 360; }
    return SpriteID.__f_SPELL_TELEPORT_TO_KOUREND;
  }
  static set SPELL_TELEPORT_TO_KOUREND(v) { SpriteID.__f_SPELL_TELEPORT_TO_KOUREND = v; SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_done = true; }
  static __f_SPELL_LVL_7_ENCHANT_done = false;
  static get SPELL_LVL_7_ENCHANT() {
    if (!SpriteID.__f_SPELL_LVL_7_ENCHANT_done) { SpriteID.__f_SPELL_LVL_7_ENCHANT_done = true; SpriteID.__f_SPELL_LVL_7_ENCHANT = 361; }
    return SpriteID.__f_SPELL_LVL_7_ENCHANT;
  }
  static set SPELL_LVL_7_ENCHANT(v) { SpriteID.__f_SPELL_LVL_7_ENCHANT = v; SpriteID.__f_SPELL_LVL_7_ENCHANT_done = true; }
  static __f_SPELL_WIND_SURGE_done = false;
  static get SPELL_WIND_SURGE() {
    if (!SpriteID.__f_SPELL_WIND_SURGE_done) { SpriteID.__f_SPELL_WIND_SURGE_done = true; SpriteID.__f_SPELL_WIND_SURGE = 362; }
    return SpriteID.__f_SPELL_WIND_SURGE;
  }
  static set SPELL_WIND_SURGE(v) { SpriteID.__f_SPELL_WIND_SURGE = v; SpriteID.__f_SPELL_WIND_SURGE_done = true; }
  static __f_SPELL_WATER_SURGE_done = false;
  static get SPELL_WATER_SURGE() {
    if (!SpriteID.__f_SPELL_WATER_SURGE_done) { SpriteID.__f_SPELL_WATER_SURGE_done = true; SpriteID.__f_SPELL_WATER_SURGE = 363; }
    return SpriteID.__f_SPELL_WATER_SURGE;
  }
  static set SPELL_WATER_SURGE(v) { SpriteID.__f_SPELL_WATER_SURGE = v; SpriteID.__f_SPELL_WATER_SURGE_done = true; }
  static __f_SPELL_EARTH_SURGE_done = false;
  static get SPELL_EARTH_SURGE() {
    if (!SpriteID.__f_SPELL_EARTH_SURGE_done) { SpriteID.__f_SPELL_EARTH_SURGE_done = true; SpriteID.__f_SPELL_EARTH_SURGE = 364; }
    return SpriteID.__f_SPELL_EARTH_SURGE;
  }
  static set SPELL_EARTH_SURGE(v) { SpriteID.__f_SPELL_EARTH_SURGE = v; SpriteID.__f_SPELL_EARTH_SURGE_done = true; }
  static __f_SPELL_FIRE_SURGE_done = false;
  static get SPELL_FIRE_SURGE() {
    if (!SpriteID.__f_SPELL_FIRE_SURGE_done) { SpriteID.__f_SPELL_FIRE_SURGE_done = true; SpriteID.__f_SPELL_FIRE_SURGE = 365; }
    return SpriteID.__f_SPELL_FIRE_SURGE;
  }
  static set SPELL_FIRE_SURGE(v) { SpriteID.__f_SPELL_FIRE_SURGE = v; SpriteID.__f_SPELL_FIRE_SURGE_done = true; }
  static __f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT_done = false;
  static get SPELL_CIVITAS_ILLA_FORTIS_TELEPORT() {
    if (!SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT_done) { SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT_done = true; SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT = 367; }
    return SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT;
  }
  static set SPELL_CIVITAS_ILLA_FORTIS_TELEPORT(v) { SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT = v; SpriteID.__f_SPELL_CIVITAS_ILLA_FORTIS_TELEPORT_done = true; }
  static __f_SPELL_BIND_DISABLED_done = false;
  static get SPELL_BIND_DISABLED() {
    if (!SpriteID.__f_SPELL_BIND_DISABLED_done) { SpriteID.__f_SPELL_BIND_DISABLED_done = true; SpriteID.__f_SPELL_BIND_DISABLED = 369; }
    return SpriteID.__f_SPELL_BIND_DISABLED;
  }
  static set SPELL_BIND_DISABLED(v) { SpriteID.__f_SPELL_BIND_DISABLED = v; SpriteID.__f_SPELL_BIND_DISABLED_done = true; }
  static __f_SPELL_SNARE_DISABLED_done = false;
  static get SPELL_SNARE_DISABLED() {
    if (!SpriteID.__f_SPELL_SNARE_DISABLED_done) { SpriteID.__f_SPELL_SNARE_DISABLED_done = true; SpriteID.__f_SPELL_SNARE_DISABLED = 370; }
    return SpriteID.__f_SPELL_SNARE_DISABLED;
  }
  static set SPELL_SNARE_DISABLED(v) { SpriteID.__f_SPELL_SNARE_DISABLED = v; SpriteID.__f_SPELL_SNARE_DISABLED_done = true; }
  static __f_SPELL_ENTANGLE_DISABLED_done = false;
  static get SPELL_ENTANGLE_DISABLED() {
    if (!SpriteID.__f_SPELL_ENTANGLE_DISABLED_done) { SpriteID.__f_SPELL_ENTANGLE_DISABLED_done = true; SpriteID.__f_SPELL_ENTANGLE_DISABLED = 371; }
    return SpriteID.__f_SPELL_ENTANGLE_DISABLED;
  }
  static set SPELL_ENTANGLE_DISABLED(v) { SpriteID.__f_SPELL_ENTANGLE_DISABLED = v; SpriteID.__f_SPELL_ENTANGLE_DISABLED_done = true; }
  static __f_SPELL_CHARGE_DISABLED_done = false;
  static get SPELL_CHARGE_DISABLED() {
    if (!SpriteID.__f_SPELL_CHARGE_DISABLED_done) { SpriteID.__f_SPELL_CHARGE_DISABLED_done = true; SpriteID.__f_SPELL_CHARGE_DISABLED = 372; }
    return SpriteID.__f_SPELL_CHARGE_DISABLED;
  }
  static set SPELL_CHARGE_DISABLED(v) { SpriteID.__f_SPELL_CHARGE_DISABLED = v; SpriteID.__f_SPELL_CHARGE_DISABLED_done = true; }
  static __f_SPELL_TROLLHEIM_TELEPORT_DISABLED_done = false;
  static get SPELL_TROLLHEIM_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED = 373; }
    return SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED;
  }
  static set SPELL_TROLLHEIM_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_TROLLHEIM_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_MAGIC_DART_DISABLED_done = false;
  static get SPELL_MAGIC_DART_DISABLED() {
    if (!SpriteID.__f_SPELL_MAGIC_DART_DISABLED_done) { SpriteID.__f_SPELL_MAGIC_DART_DISABLED_done = true; SpriteID.__f_SPELL_MAGIC_DART_DISABLED = 374; }
    return SpriteID.__f_SPELL_MAGIC_DART_DISABLED;
  }
  static set SPELL_MAGIC_DART_DISABLED(v) { SpriteID.__f_SPELL_MAGIC_DART_DISABLED = v; SpriteID.__f_SPELL_MAGIC_DART_DISABLED_done = true; }
  static __f_SPELL_ICE_RUSH_DISABLED_done = false;
  static get SPELL_ICE_RUSH_DISABLED() {
    if (!SpriteID.__f_SPELL_ICE_RUSH_DISABLED_done) { SpriteID.__f_SPELL_ICE_RUSH_DISABLED_done = true; SpriteID.__f_SPELL_ICE_RUSH_DISABLED = 375; }
    return SpriteID.__f_SPELL_ICE_RUSH_DISABLED;
  }
  static set SPELL_ICE_RUSH_DISABLED(v) { SpriteID.__f_SPELL_ICE_RUSH_DISABLED = v; SpriteID.__f_SPELL_ICE_RUSH_DISABLED_done = true; }
  static __f_SPELL_ICE_BURST_DISABLED_done = false;
  static get SPELL_ICE_BURST_DISABLED() {
    if (!SpriteID.__f_SPELL_ICE_BURST_DISABLED_done) { SpriteID.__f_SPELL_ICE_BURST_DISABLED_done = true; SpriteID.__f_SPELL_ICE_BURST_DISABLED = 376; }
    return SpriteID.__f_SPELL_ICE_BURST_DISABLED;
  }
  static set SPELL_ICE_BURST_DISABLED(v) { SpriteID.__f_SPELL_ICE_BURST_DISABLED = v; SpriteID.__f_SPELL_ICE_BURST_DISABLED_done = true; }
  static __f_SPELL_ICE_BLITZ_DISABLED_done = false;
  static get SPELL_ICE_BLITZ_DISABLED() {
    if (!SpriteID.__f_SPELL_ICE_BLITZ_DISABLED_done) { SpriteID.__f_SPELL_ICE_BLITZ_DISABLED_done = true; SpriteID.__f_SPELL_ICE_BLITZ_DISABLED = 377; }
    return SpriteID.__f_SPELL_ICE_BLITZ_DISABLED;
  }
  static set SPELL_ICE_BLITZ_DISABLED(v) { SpriteID.__f_SPELL_ICE_BLITZ_DISABLED = v; SpriteID.__f_SPELL_ICE_BLITZ_DISABLED_done = true; }
  static __f_SPELL_ICE_BARRAGE_DISABLED_done = false;
  static get SPELL_ICE_BARRAGE_DISABLED() {
    if (!SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED_done) { SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED_done = true; SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED = 378; }
    return SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED;
  }
  static set SPELL_ICE_BARRAGE_DISABLED(v) { SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED = v; SpriteID.__f_SPELL_ICE_BARRAGE_DISABLED_done = true; }
  static __f_SPELL_SMOKE_RUSH_DISABLED_done = false;
  static get SPELL_SMOKE_RUSH_DISABLED() {
    if (!SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED_done) { SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED_done = true; SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED = 379; }
    return SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED;
  }
  static set SPELL_SMOKE_RUSH_DISABLED(v) { SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED = v; SpriteID.__f_SPELL_SMOKE_RUSH_DISABLED_done = true; }
  static __f_SPELL_SMOKE_BURST_DISABLED_done = false;
  static get SPELL_SMOKE_BURST_DISABLED() {
    if (!SpriteID.__f_SPELL_SMOKE_BURST_DISABLED_done) { SpriteID.__f_SPELL_SMOKE_BURST_DISABLED_done = true; SpriteID.__f_SPELL_SMOKE_BURST_DISABLED = 380; }
    return SpriteID.__f_SPELL_SMOKE_BURST_DISABLED;
  }
  static set SPELL_SMOKE_BURST_DISABLED(v) { SpriteID.__f_SPELL_SMOKE_BURST_DISABLED = v; SpriteID.__f_SPELL_SMOKE_BURST_DISABLED_done = true; }
  static __f_SPELL_SMOKE_BLITZ_DISABLED_done = false;
  static get SPELL_SMOKE_BLITZ_DISABLED() {
    if (!SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED_done) { SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED_done = true; SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED = 381; }
    return SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED;
  }
  static set SPELL_SMOKE_BLITZ_DISABLED(v) { SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED = v; SpriteID.__f_SPELL_SMOKE_BLITZ_DISABLED_done = true; }
  static __f_SPELL_SMOKE_BARRAGE_DISABLED_done = false;
  static get SPELL_SMOKE_BARRAGE_DISABLED() {
    if (!SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED_done) { SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED_done = true; SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED = 382; }
    return SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED;
  }
  static set SPELL_SMOKE_BARRAGE_DISABLED(v) { SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED = v; SpriteID.__f_SPELL_SMOKE_BARRAGE_DISABLED_done = true; }
  static __f_SPELL_BLOOD_RUSH_DISABLED_done = false;
  static get SPELL_BLOOD_RUSH_DISABLED() {
    if (!SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED_done) { SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED_done = true; SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED = 383; }
    return SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED;
  }
  static set SPELL_BLOOD_RUSH_DISABLED(v) { SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED = v; SpriteID.__f_SPELL_BLOOD_RUSH_DISABLED_done = true; }
  static __f_SPELL_BLOOD_BURST_DISABLED_done = false;
  static get SPELL_BLOOD_BURST_DISABLED() {
    if (!SpriteID.__f_SPELL_BLOOD_BURST_DISABLED_done) { SpriteID.__f_SPELL_BLOOD_BURST_DISABLED_done = true; SpriteID.__f_SPELL_BLOOD_BURST_DISABLED = 384; }
    return SpriteID.__f_SPELL_BLOOD_BURST_DISABLED;
  }
  static set SPELL_BLOOD_BURST_DISABLED(v) { SpriteID.__f_SPELL_BLOOD_BURST_DISABLED = v; SpriteID.__f_SPELL_BLOOD_BURST_DISABLED_done = true; }
  static __f_SPELL_BLOOD_BLITZ_DISABLED_done = false;
  static get SPELL_BLOOD_BLITZ_DISABLED() {
    if (!SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED_done) { SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED_done = true; SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED = 385; }
    return SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED;
  }
  static set SPELL_BLOOD_BLITZ_DISABLED(v) { SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED = v; SpriteID.__f_SPELL_BLOOD_BLITZ_DISABLED_done = true; }
  static __f_SPELL_BLOOD_BARRAGE_DISABLED_done = false;
  static get SPELL_BLOOD_BARRAGE_DISABLED() {
    if (!SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED_done) { SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED_done = true; SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED = 386; }
    return SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED;
  }
  static set SPELL_BLOOD_BARRAGE_DISABLED(v) { SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED = v; SpriteID.__f_SPELL_BLOOD_BARRAGE_DISABLED_done = true; }
  static __f_SPELL_SHADOW_RUSH_DISABLED_done = false;
  static get SPELL_SHADOW_RUSH_DISABLED() {
    if (!SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED_done) { SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED_done = true; SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED = 387; }
    return SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED;
  }
  static set SPELL_SHADOW_RUSH_DISABLED(v) { SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED = v; SpriteID.__f_SPELL_SHADOW_RUSH_DISABLED_done = true; }
  static __f_SPELL_SHADOW_BURST_DISABLED_done = false;
  static get SPELL_SHADOW_BURST_DISABLED() {
    if (!SpriteID.__f_SPELL_SHADOW_BURST_DISABLED_done) { SpriteID.__f_SPELL_SHADOW_BURST_DISABLED_done = true; SpriteID.__f_SPELL_SHADOW_BURST_DISABLED = 388; }
    return SpriteID.__f_SPELL_SHADOW_BURST_DISABLED;
  }
  static set SPELL_SHADOW_BURST_DISABLED(v) { SpriteID.__f_SPELL_SHADOW_BURST_DISABLED = v; SpriteID.__f_SPELL_SHADOW_BURST_DISABLED_done = true; }
  static __f_SPELL_SHADOW_BLITZ_DISABLED_done = false;
  static get SPELL_SHADOW_BLITZ_DISABLED() {
    if (!SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED_done) { SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED_done = true; SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED = 389; }
    return SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED;
  }
  static set SPELL_SHADOW_BLITZ_DISABLED(v) { SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED = v; SpriteID.__f_SPELL_SHADOW_BLITZ_DISABLED_done = true; }
  static __f_SPELL_SHADOW_BARRAGE_DISABLED_done = false;
  static get SPELL_SHADOW_BARRAGE_DISABLED() {
    if (!SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED_done) { SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED_done = true; SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED = 390; }
    return SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED;
  }
  static set SPELL_SHADOW_BARRAGE_DISABLED(v) { SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED = v; SpriteID.__f_SPELL_SHADOW_BARRAGE_DISABLED_done = true; }
  static __f_SPELL_PADDEWWA_TELEPORT_DISABLED_done = false;
  static get SPELL_PADDEWWA_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED = 391; }
    return SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED;
  }
  static set SPELL_PADDEWWA_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_PADDEWWA_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_SENNTISTEN_TELEPORT_DISABLED_done = false;
  static get SPELL_SENNTISTEN_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED = 392; }
    return SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED;
  }
  static set SPELL_SENNTISTEN_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_SENNTISTEN_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_KHARYRLL_TELEPORT_DISABLED_done = false;
  static get SPELL_KHARYRLL_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED = 393; }
    return SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED;
  }
  static set SPELL_KHARYRLL_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_KHARYRLL_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_LASSAR_TELEPORT_DISABLED_done = false;
  static get SPELL_LASSAR_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED = 394; }
    return SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED;
  }
  static set SPELL_LASSAR_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_LASSAR_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_DAREEYAK_TELEPORT_DISABLED_done = false;
  static get SPELL_DAREEYAK_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED = 395; }
    return SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED;
  }
  static set SPELL_DAREEYAK_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_DAREEYAK_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_CARRALLANGAR_TELEPORT_DISABLED_done = false;
  static get SPELL_CARRALLANGAR_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED = 396; }
    return SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED;
  }
  static set SPELL_CARRALLANGAR_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_CARRALLANGAR_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_ANNAKARL_TELEPORT_DISABLED_done = false;
  static get SPELL_ANNAKARL_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED = 397; }
    return SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED;
  }
  static set SPELL_ANNAKARL_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_ANNAKARL_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_GHORROCK_TELEPORT_DISABLED_done = false;
  static get SPELL_GHORROCK_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED = 398; }
    return SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED;
  }
  static set SPELL_GHORROCK_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_GHORROCK_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED_done = false;
  static get SPELL_TELEOTHER_LUMBRIDGE_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED_done) { SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED_done = true; SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED = 399; }
    return SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED;
  }
  static set SPELL_TELEOTHER_LUMBRIDGE_DISABLED(v) { SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED = v; SpriteID.__f_SPELL_TELEOTHER_LUMBRIDGE_DISABLED_done = true; }
  static __f_SPELL_TELEOTHER_FALADOR_DISABLED_done = false;
  static get SPELL_TELEOTHER_FALADOR_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED_done) { SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED_done = true; SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED = 400; }
    return SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED;
  }
  static set SPELL_TELEOTHER_FALADOR_DISABLED(v) { SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED = v; SpriteID.__f_SPELL_TELEOTHER_FALADOR_DISABLED_done = true; }
  static __f_SPELL_TELEOTHER_CAMELOT_DISABLED_done = false;
  static get SPELL_TELEOTHER_CAMELOT_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED_done) { SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED_done = true; SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED = 401; }
    return SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED;
  }
  static set SPELL_TELEOTHER_CAMELOT_DISABLED(v) { SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED = v; SpriteID.__f_SPELL_TELEOTHER_CAMELOT_DISABLED_done = true; }
  static __f_SPELL_TELE_BLOCK_DISABLED_done = false;
  static get SPELL_TELE_BLOCK_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_BLOCK_DISABLED_done) { SpriteID.__f_SPELL_TELE_BLOCK_DISABLED_done = true; SpriteID.__f_SPELL_TELE_BLOCK_DISABLED = 402; }
    return SpriteID.__f_SPELL_TELE_BLOCK_DISABLED;
  }
  static set SPELL_TELE_BLOCK_DISABLED(v) { SpriteID.__f_SPELL_TELE_BLOCK_DISABLED = v; SpriteID.__f_SPELL_TELE_BLOCK_DISABLED_done = true; }
  static __f_SPELL_LVL_6_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_6_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED = 403; }
    return SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_6_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_6_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_BONES_TO_PEACHES_DISABLED_done = false;
  static get SPELL_BONES_TO_PEACHES_DISABLED() {
    if (!SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED_done) { SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED_done = true; SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED = 404; }
    return SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED;
  }
  static set SPELL_BONES_TO_PEACHES_DISABLED(v) { SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED = v; SpriteID.__f_SPELL_BONES_TO_PEACHES_DISABLED_done = true; }
  static __f_SPELL_TELEPORT_TO_HOUSE_DISABLED_done = false;
  static get SPELL_TELEPORT_TO_HOUSE_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED_done) { SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED_done = true; SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED = 405; }
    return SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED;
  }
  static set SPELL_TELEPORT_TO_HOUSE_DISABLED(v) { SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED = v; SpriteID.__f_SPELL_TELEPORT_TO_HOUSE_DISABLED_done = true; }
  static __f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED_done = false;
  static get SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED = 406; }
    return SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED;
  }
  static set SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_LUMBRIDGE_HOME_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED_done = false;
  static get SPELL_TELEPORT_TO_APE_ATOLL_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED_done) { SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED_done = true; SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED = 407; }
    return SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED;
  }
  static set SPELL_TELEPORT_TO_APE_ATOLL_DISABLED(v) { SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED = v; SpriteID.__f_SPELL_TELEPORT_TO_APE_ATOLL_DISABLED_done = true; }
  static __f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED_done = false;
  static get SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED() {
    if (!SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED_done) { SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED_done = true; SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED = 408; }
    return SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED;
  }
  static set SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED(v) { SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED = v; SpriteID.__f_SPELL_ENCHANT_CROSSBOW_BOLT_DISABLED_done = true; }
  static __f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED_done = false;
  static get SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED_done) { SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED_done = true; SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED = 409; }
    return SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED;
  }
  static set SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED(v) { SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED = v; SpriteID.__f_SPELL_TELEPORT_TO_BOUNTY_TARGET_DISABLED_done = true; }
  static __f_SPELL_TELEPORT_TO_KOUREND_DISABLED_done = false;
  static get SPELL_TELEPORT_TO_KOUREND_DISABLED() {
    if (!SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED_done) { SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED_done = true; SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED = 410; }
    return SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED;
  }
  static set SPELL_TELEPORT_TO_KOUREND_DISABLED(v) { SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED = v; SpriteID.__f_SPELL_TELEPORT_TO_KOUREND_DISABLED_done = true; }
  static __f_SPELL_LVL_7_ENCHANT_DISABLED_done = false;
  static get SPELL_LVL_7_ENCHANT_DISABLED() {
    if (!SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED_done) { SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED_done = true; SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED = 411; }
    return SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED;
  }
  static set SPELL_LVL_7_ENCHANT_DISABLED(v) { SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED = v; SpriteID.__f_SPELL_LVL_7_ENCHANT_DISABLED_done = true; }
  static __f_SPELL_WIND_SURGE_DISABLED_done = false;
  static get SPELL_WIND_SURGE_DISABLED() {
    if (!SpriteID.__f_SPELL_WIND_SURGE_DISABLED_done) { SpriteID.__f_SPELL_WIND_SURGE_DISABLED_done = true; SpriteID.__f_SPELL_WIND_SURGE_DISABLED = 412; }
    return SpriteID.__f_SPELL_WIND_SURGE_DISABLED;
  }
  static set SPELL_WIND_SURGE_DISABLED(v) { SpriteID.__f_SPELL_WIND_SURGE_DISABLED = v; SpriteID.__f_SPELL_WIND_SURGE_DISABLED_done = true; }
  static __f_SPELL_WATER_SURGE_DISABLED_done = false;
  static get SPELL_WATER_SURGE_DISABLED() {
    if (!SpriteID.__f_SPELL_WATER_SURGE_DISABLED_done) { SpriteID.__f_SPELL_WATER_SURGE_DISABLED_done = true; SpriteID.__f_SPELL_WATER_SURGE_DISABLED = 413; }
    return SpriteID.__f_SPELL_WATER_SURGE_DISABLED;
  }
  static set SPELL_WATER_SURGE_DISABLED(v) { SpriteID.__f_SPELL_WATER_SURGE_DISABLED = v; SpriteID.__f_SPELL_WATER_SURGE_DISABLED_done = true; }
  static __f_SPELL_EARTH_SURGE_DISABLED_done = false;
  static get SPELL_EARTH_SURGE_DISABLED() {
    if (!SpriteID.__f_SPELL_EARTH_SURGE_DISABLED_done) { SpriteID.__f_SPELL_EARTH_SURGE_DISABLED_done = true; SpriteID.__f_SPELL_EARTH_SURGE_DISABLED = 414; }
    return SpriteID.__f_SPELL_EARTH_SURGE_DISABLED;
  }
  static set SPELL_EARTH_SURGE_DISABLED(v) { SpriteID.__f_SPELL_EARTH_SURGE_DISABLED = v; SpriteID.__f_SPELL_EARTH_SURGE_DISABLED_done = true; }
  static __f_SPELL_FIRE_SURGE_DISABLED_done = false;
  static get SPELL_FIRE_SURGE_DISABLED() {
    if (!SpriteID.__f_SPELL_FIRE_SURGE_DISABLED_done) { SpriteID.__f_SPELL_FIRE_SURGE_DISABLED_done = true; SpriteID.__f_SPELL_FIRE_SURGE_DISABLED = 415; }
    return SpriteID.__f_SPELL_FIRE_SURGE_DISABLED;
  }
  static set SPELL_FIRE_SURGE_DISABLED(v) { SpriteID.__f_SPELL_FIRE_SURGE_DISABLED = v; SpriteID.__f_SPELL_FIRE_SURGE_DISABLED_done = true; }
  static __f_UNKNOWN_STANCE_ICON_1_done = false;
  static get UNKNOWN_STANCE_ICON_1() {
    if (!SpriteID.__f_UNKNOWN_STANCE_ICON_1_done) { SpriteID.__f_UNKNOWN_STANCE_ICON_1_done = true; SpriteID.__f_UNKNOWN_STANCE_ICON_1 = 419; }
    return SpriteID.__f_UNKNOWN_STANCE_ICON_1;
  }
  static set UNKNOWN_STANCE_ICON_1(v) { SpriteID.__f_UNKNOWN_STANCE_ICON_1 = v; SpriteID.__f_UNKNOWN_STANCE_ICON_1_done = true; }
  static __f_UNKNOWN_STANCE_ICON_2_done = false;
  static get UNKNOWN_STANCE_ICON_2() {
    if (!SpriteID.__f_UNKNOWN_STANCE_ICON_2_done) { SpriteID.__f_UNKNOWN_STANCE_ICON_2_done = true; SpriteID.__f_UNKNOWN_STANCE_ICON_2 = 420; }
    return SpriteID.__f_UNKNOWN_STANCE_ICON_2;
  }
  static set UNKNOWN_STANCE_ICON_2(v) { SpriteID.__f_UNKNOWN_STANCE_ICON_2 = v; SpriteID.__f_UNKNOWN_STANCE_ICON_2_done = true; }
  static __f_UNKNOWN_STANCE_ICON_3_done = false;
  static get UNKNOWN_STANCE_ICON_3() {
    if (!SpriteID.__f_UNKNOWN_STANCE_ICON_3_done) { SpriteID.__f_UNKNOWN_STANCE_ICON_3_done = true; SpriteID.__f_UNKNOWN_STANCE_ICON_3 = 421; }
    return SpriteID.__f_UNKNOWN_STANCE_ICON_3;
  }
  static set UNKNOWN_STANCE_ICON_3(v) { SpriteID.__f_UNKNOWN_STANCE_ICON_3 = v; SpriteID.__f_UNKNOWN_STANCE_ICON_3_done = true; }
  static __f_MINIMAP_DESTINATION_FLAG_done = false;
  static get MINIMAP_DESTINATION_FLAG() {
    if (!SpriteID.__f_MINIMAP_DESTINATION_FLAG_done) { SpriteID.__f_MINIMAP_DESTINATION_FLAG_done = true; SpriteID.__f_MINIMAP_DESTINATION_FLAG = 422; }
    return SpriteID.__f_MINIMAP_DESTINATION_FLAG;
  }
  static set MINIMAP_DESTINATION_FLAG(v) { SpriteID.__f_MINIMAP_DESTINATION_FLAG = v; SpriteID.__f_MINIMAP_DESTINATION_FLAG_done = true; }
  static __f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR_done = false;
  static get CHATBOX_BADGE_CROWN_PLAYER_MODERATOR() {
    if (!SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR_done) { SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR_done = true; SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR = 423; }
    return SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR;
  }
  static set CHATBOX_BADGE_CROWN_PLAYER_MODERATOR(v) { SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR = v; SpriteID.__f_CHATBOX_BADGE_CROWN_PLAYER_MODERATOR_done = true; }
  static __f_RED_GUIDE_ARROW_done = false;
  static get RED_GUIDE_ARROW() {
    if (!SpriteID.__f_RED_GUIDE_ARROW_done) { SpriteID.__f_RED_GUIDE_ARROW_done = true; SpriteID.__f_RED_GUIDE_ARROW = 424; }
    return SpriteID.__f_RED_GUIDE_ARROW;
  }
  static set RED_GUIDE_ARROW(v) { SpriteID.__f_RED_GUIDE_ARROW = v; SpriteID.__f_RED_GUIDE_ARROW_done = true; }
  static __f_BACK_ARROW_BUTTON_SMALL_done = false;
  static get BACK_ARROW_BUTTON_SMALL() {
    if (!SpriteID.__f_BACK_ARROW_BUTTON_SMALL_done) { SpriteID.__f_BACK_ARROW_BUTTON_SMALL_done = true; SpriteID.__f_BACK_ARROW_BUTTON_SMALL = 425; }
    return SpriteID.__f_BACK_ARROW_BUTTON_SMALL;
  }
  static set BACK_ARROW_BUTTON_SMALL(v) { SpriteID.__f_BACK_ARROW_BUTTON_SMALL = v; SpriteID.__f_BACK_ARROW_BUTTON_SMALL_done = true; }
  static __f_FORWARD_ARROW_BUTTON_SMALL_done = false;
  static get FORWARD_ARROW_BUTTON_SMALL() {
    if (!SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL_done) { SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL_done = true; SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL = 426; }
    return SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL;
  }
  static set FORWARD_ARROW_BUTTON_SMALL(v) { SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL = v; SpriteID.__f_FORWARD_ARROW_BUTTON_SMALL_done = true; }
  static __f_UNKNOWN_X_3D_RENDER_done = false;
  static get UNKNOWN_X_3D_RENDER() {
    if (!SpriteID.__f_UNKNOWN_X_3D_RENDER_done) { SpriteID.__f_UNKNOWN_X_3D_RENDER_done = true; SpriteID.__f_UNKNOWN_X_3D_RENDER = 427; }
    return SpriteID.__f_UNKNOWN_X_3D_RENDER;
  }
  static set UNKNOWN_X_3D_RENDER(v) { SpriteID.__f_UNKNOWN_X_3D_RENDER = v; SpriteID.__f_UNKNOWN_X_3D_RENDER_done = true; }
  static __f_WELCOME_SCREEN_BUTTON_MARBLE_done = false;
  static get WELCOME_SCREEN_BUTTON_MARBLE() {
    if (!SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE_done) { SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE_done = true; SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE = 428; }
    return SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE;
  }
  static set WELCOME_SCREEN_BUTTON_MARBLE(v) { SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE = v; SpriteID.__f_WELCOME_SCREEN_BUTTON_MARBLE_done = true; }
  static __f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY_done = false;
  static get WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY() {
    if (!SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY_done) { SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY_done = true; SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY = 429; }
    return SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY;
  }
  static set WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY(v) { SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY = v; SpriteID.__f_WELCOME_SCREEN_BUTTON_CLICK_HERE_TO_PLAY_done = true; }
  static __f_WELCOME_SCREEN_BANK_CHEST_done = false;
  static get WELCOME_SCREEN_BANK_CHEST() {
    if (!SpriteID.__f_WELCOME_SCREEN_BANK_CHEST_done) { SpriteID.__f_WELCOME_SCREEN_BANK_CHEST_done = true; SpriteID.__f_WELCOME_SCREEN_BANK_CHEST = 430; }
    return SpriteID.__f_WELCOME_SCREEN_BANK_CHEST;
  }
  static set WELCOME_SCREEN_BANK_CHEST(v) { SpriteID.__f_WELCOME_SCREEN_BANK_CHEST = v; SpriteID.__f_WELCOME_SCREEN_BANK_CHEST_done = true; }
  static __f_WELCOME_SCREEN_COINS_done = false;
  static get WELCOME_SCREEN_COINS() {
    if (!SpriteID.__f_WELCOME_SCREEN_COINS_done) { SpriteID.__f_WELCOME_SCREEN_COINS_done = true; SpriteID.__f_WELCOME_SCREEN_COINS = 431; }
    return SpriteID.__f_WELCOME_SCREEN_COINS;
  }
  static set WELCOME_SCREEN_COINS(v) { SpriteID.__f_WELCOME_SCREEN_COINS = v; SpriteID.__f_WELCOME_SCREEN_COINS_done = true; }
  static __f_WELCOME_SCREEN_KEY_done = false;
  static get WELCOME_SCREEN_KEY() {
    if (!SpriteID.__f_WELCOME_SCREEN_KEY_done) { SpriteID.__f_WELCOME_SCREEN_KEY_done = true; SpriteID.__f_WELCOME_SCREEN_KEY = 432; }
    return SpriteID.__f_WELCOME_SCREEN_KEY;
  }
  static set WELCOME_SCREEN_KEY(v) { SpriteID.__f_WELCOME_SCREEN_KEY = v; SpriteID.__f_WELCOME_SCREEN_KEY_done = true; }
  static __f_WELCOME_SCREEN_KEYRING_done = false;
  static get WELCOME_SCREEN_KEYRING() {
    if (!SpriteID.__f_WELCOME_SCREEN_KEYRING_done) { SpriteID.__f_WELCOME_SCREEN_KEYRING_done = true; SpriteID.__f_WELCOME_SCREEN_KEYRING = 433; }
    return SpriteID.__f_WELCOME_SCREEN_KEYRING;
  }
  static set WELCOME_SCREEN_KEYRING(v) { SpriteID.__f_WELCOME_SCREEN_KEYRING = v; SpriteID.__f_WELCOME_SCREEN_KEYRING_done = true; }
  static __f_WELCOME_SCREEN_PEN_AND_INKPOT_done = false;
  static get WELCOME_SCREEN_PEN_AND_INKPOT() {
    if (!SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT_done) { SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT_done = true; SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT = 434; }
    return SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT;
  }
  static set WELCOME_SCREEN_PEN_AND_INKPOT(v) { SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT = v; SpriteID.__f_WELCOME_SCREEN_PEN_AND_INKPOT_done = true; }
  static __f_WELCOME_SCREEN_SWORD_done = false;
  static get WELCOME_SCREEN_SWORD() {
    if (!SpriteID.__f_WELCOME_SCREEN_SWORD_done) { SpriteID.__f_WELCOME_SCREEN_SWORD_done = true; SpriteID.__f_WELCOME_SCREEN_SWORD = 435; }
    return SpriteID.__f_WELCOME_SCREEN_SWORD;
  }
  static set WELCOME_SCREEN_SWORD(v) { SpriteID.__f_WELCOME_SCREEN_SWORD = v; SpriteID.__f_WELCOME_SCREEN_SWORD_done = true; }
  static __f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK_done = false;
  static get WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK() {
    if (!SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK_done) { SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK_done = true; SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK = 436; }
    return SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK;
  }
  static set WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK(v) { SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK = v; SpriteID.__f_WELCOME_SCREEN_SCROLL_MESSAGE_OF_THE_WEEK_done = true; }
  static __f_WELCOME_SCREEN_SEALED_ENVELOPE_done = false;
  static get WELCOME_SCREEN_SEALED_ENVELOPE() {
    if (!SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE_done) { SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE_done = true; SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE = 437; }
    return SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE;
  }
  static set WELCOME_SCREEN_SEALED_ENVELOPE(v) { SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE = v; SpriteID.__f_WELCOME_SCREEN_SEALED_ENVELOPE_done = true; }
  static __f_WELCOME_SCREEN_BUTTON_COBBLESTONE_done = false;
  static get WELCOME_SCREEN_BUTTON_COBBLESTONE() {
    if (!SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE_done) { SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE_done = true; SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE = 438; }
    return SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE;
  }
  static set WELCOME_SCREEN_BUTTON_COBBLESTONE(v) { SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE = v; SpriteID.__f_WELCOME_SCREEN_BUTTON_COBBLESTONE_done = true; }
  static __f_PLAYER_KILLER_SKULL_done = false;
  static get PLAYER_KILLER_SKULL() {
    if (!SpriteID.__f_PLAYER_KILLER_SKULL_done) { SpriteID.__f_PLAYER_KILLER_SKULL_done = true; SpriteID.__f_PLAYER_KILLER_SKULL = 439; }
    return SpriteID.__f_PLAYER_KILLER_SKULL;
  }
  static set PLAYER_KILLER_SKULL(v) { SpriteID.__f_PLAYER_KILLER_SKULL = v; SpriteID.__f_PLAYER_KILLER_SKULL_done = true; }
  static __f_OVERHEAD_PROTECT_FROM_MELEE_done = false;
  static get OVERHEAD_PROTECT_FROM_MELEE() {
    if (!SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE_done) { SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE_done = true; SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE = 440; }
    return SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE;
  }
  static set OVERHEAD_PROTECT_FROM_MELEE(v) { SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE = v; SpriteID.__f_OVERHEAD_PROTECT_FROM_MELEE_done = true; }
  static __f_MINIMAP_GUIDE_ARROW_YELLOW_done = false;
  static get MINIMAP_GUIDE_ARROW_YELLOW() {
    if (!SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW_done) { SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW_done = true; SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW = 441; }
    return SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW;
  }
  static set MINIMAP_GUIDE_ARROW_YELLOW(v) { SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW = v; SpriteID.__f_MINIMAP_GUIDE_ARROW_YELLOW_done = true; }
  static __f_MULTI_COMBAT_ZONE_CROSSED_SWORDS_done = false;
  static get MULTI_COMBAT_ZONE_CROSSED_SWORDS() {
    if (!SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS_done) { SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS_done = true; SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS = 442; }
    return SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS;
  }
  static set MULTI_COMBAT_ZONE_CROSSED_SWORDS(v) { SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS = v; SpriteID.__f_MULTI_COMBAT_ZONE_CROSSED_SWORDS_done = true; }
  static __f_DUEL_ARENA_ZONE_SHINING_AXE_done = false;
  static get DUEL_ARENA_ZONE_SHINING_AXE() {
    if (!SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE_done) { SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE_done = true; SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE = 443; }
    return SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE;
  }
  static set DUEL_ARENA_ZONE_SHINING_AXE(v) { SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE = v; SpriteID.__f_DUEL_ARENA_ZONE_SHINING_AXE_done = true; }
  static __f_BANK_PIN_MARBLE_BACKGROUND_done = false;
  static get BANK_PIN_MARBLE_BACKGROUND() {
    if (!SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_done) { SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_done = true; SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND = 444; }
    return SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND;
  }
  static set BANK_PIN_MARBLE_BACKGROUND(v) { SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND = v; SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_done = true; }
  static __f_BANK_PIN_MARBLE_BACKGROUND_RED_done = false;
  static get BANK_PIN_MARBLE_BACKGROUND_RED() {
    if (!SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED_done) { SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED_done = true; SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED = 445; }
    return SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED;
  }
  static set BANK_PIN_MARBLE_BACKGROUND_RED(v) { SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED = v; SpriteID.__f_BANK_PIN_MARBLE_BACKGROUND_RED_done = true; }
  static __f_BANK_PIN_MARBLE_BUTTON_RED_done = false;
  static get BANK_PIN_MARBLE_BUTTON_RED() {
    if (!SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED_done) { SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED_done = true; SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED = 446; }
    return SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED;
  }
  static set BANK_PIN_MARBLE_BUTTON_RED(v) { SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED = v; SpriteID.__f_BANK_PIN_MARBLE_BUTTON_RED_done = true; }
  static __f_TEXTURE_TRAPDOOR_done = false;
  static get TEXTURE_TRAPDOOR() {
    if (!SpriteID.__f_TEXTURE_TRAPDOOR_done) { SpriteID.__f_TEXTURE_TRAPDOOR_done = true; SpriteID.__f_TEXTURE_TRAPDOOR = 447; }
    return SpriteID.__f_TEXTURE_TRAPDOOR;
  }
  static set TEXTURE_TRAPDOOR(v) { SpriteID.__f_TEXTURE_TRAPDOOR = v; SpriteID.__f_TEXTURE_TRAPDOOR_done = true; }
  static __f_TEXTURE_WATER_done = false;
  static get TEXTURE_WATER() {
    if (!SpriteID.__f_TEXTURE_WATER_done) { SpriteID.__f_TEXTURE_WATER_done = true; SpriteID.__f_TEXTURE_WATER = 448; }
    return SpriteID.__f_TEXTURE_WATER;
  }
  static set TEXTURE_WATER(v) { SpriteID.__f_TEXTURE_WATER = v; SpriteID.__f_TEXTURE_WATER_done = true; }
  static __f_TEXTURE_BRICKS_STONE_done = false;
  static get TEXTURE_BRICKS_STONE() {
    if (!SpriteID.__f_TEXTURE_BRICKS_STONE_done) { SpriteID.__f_TEXTURE_BRICKS_STONE_done = true; SpriteID.__f_TEXTURE_BRICKS_STONE = 449; }
    return SpriteID.__f_TEXTURE_BRICKS_STONE;
  }
  static set TEXTURE_BRICKS_STONE(v) { SpriteID.__f_TEXTURE_BRICKS_STONE = v; SpriteID.__f_TEXTURE_BRICKS_STONE_done = true; }
  static __f_TEXTURE_BRICKS_done = false;
  static get TEXTURE_BRICKS() {
    if (!SpriteID.__f_TEXTURE_BRICKS_done) { SpriteID.__f_TEXTURE_BRICKS_done = true; SpriteID.__f_TEXTURE_BRICKS = 450; }
    return SpriteID.__f_TEXTURE_BRICKS;
  }
  static set TEXTURE_BRICKS(v) { SpriteID.__f_TEXTURE_BRICKS = v; SpriteID.__f_TEXTURE_BRICKS_done = true; }
  static __f_TEXTURE_CHEST_done = false;
  static get TEXTURE_CHEST() {
    if (!SpriteID.__f_TEXTURE_CHEST_done) { SpriteID.__f_TEXTURE_CHEST_done = true; SpriteID.__f_TEXTURE_CHEST = 451; }
    return SpriteID.__f_TEXTURE_CHEST;
  }
  static set TEXTURE_CHEST(v) { SpriteID.__f_TEXTURE_CHEST = v; SpriteID.__f_TEXTURE_CHEST_done = true; }
  static __f_TEXTURE_WOOD_DARK_done = false;
  static get TEXTURE_WOOD_DARK() {
    if (!SpriteID.__f_TEXTURE_WOOD_DARK_done) { SpriteID.__f_TEXTURE_WOOD_DARK_done = true; SpriteID.__f_TEXTURE_WOOD_DARK = 452; }
    return SpriteID.__f_TEXTURE_WOOD_DARK;
  }
  static set TEXTURE_WOOD_DARK(v) { SpriteID.__f_TEXTURE_WOOD_DARK = v; SpriteID.__f_TEXTURE_WOOD_DARK_done = true; }
  static __f_TEXTURE_ROOF_TILES_done = false;
  static get TEXTURE_ROOF_TILES() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_done) { SpriteID.__f_TEXTURE_ROOF_TILES_done = true; SpriteID.__f_TEXTURE_ROOF_TILES = 453; }
    return SpriteID.__f_TEXTURE_ROOF_TILES;
  }
  static set TEXTURE_ROOF_TILES(v) { SpriteID.__f_TEXTURE_ROOF_TILES = v; SpriteID.__f_TEXTURE_ROOF_TILES_done = true; }
  static __f_TEXTURE_454_done = false;
  static get TEXTURE_454() {
    if (!SpriteID.__f_TEXTURE_454_done) { SpriteID.__f_TEXTURE_454_done = true; SpriteID.__f_TEXTURE_454 = 454; }
    return SpriteID.__f_TEXTURE_454;
  }
  static set TEXTURE_454(v) { SpriteID.__f_TEXTURE_454 = v; SpriteID.__f_TEXTURE_454_done = true; }
  static __f_TEXTURE_LEAVES_done = false;
  static get TEXTURE_LEAVES() {
    if (!SpriteID.__f_TEXTURE_LEAVES_done) { SpriteID.__f_TEXTURE_LEAVES_done = true; SpriteID.__f_TEXTURE_LEAVES = 455; }
    return SpriteID.__f_TEXTURE_LEAVES;
  }
  static set TEXTURE_LEAVES(v) { SpriteID.__f_TEXTURE_LEAVES = v; SpriteID.__f_TEXTURE_LEAVES_done = true; }
  static __f_TEXTURE_TREE_STUMP_done = false;
  static get TEXTURE_TREE_STUMP() {
    if (!SpriteID.__f_TEXTURE_TREE_STUMP_done) { SpriteID.__f_TEXTURE_TREE_STUMP_done = true; SpriteID.__f_TEXTURE_TREE_STUMP = 456; }
    return SpriteID.__f_TEXTURE_TREE_STUMP;
  }
  static set TEXTURE_TREE_STUMP(v) { SpriteID.__f_TEXTURE_TREE_STUMP = v; SpriteID.__f_TEXTURE_TREE_STUMP_done = true; }
  static __f_TEXTURE_STONE_done = false;
  static get TEXTURE_STONE() {
    if (!SpriteID.__f_TEXTURE_STONE_done) { SpriteID.__f_TEXTURE_STONE_done = true; SpriteID.__f_TEXTURE_STONE = 457; }
    return SpriteID.__f_TEXTURE_STONE;
  }
  static set TEXTURE_STONE(v) { SpriteID.__f_TEXTURE_STONE = v; SpriteID.__f_TEXTURE_STONE_done = true; }
  static __f_TEXTURE_PORTCULLIS_done = false;
  static get TEXTURE_PORTCULLIS() {
    if (!SpriteID.__f_TEXTURE_PORTCULLIS_done) { SpriteID.__f_TEXTURE_PORTCULLIS_done = true; SpriteID.__f_TEXTURE_PORTCULLIS = 458; }
    return SpriteID.__f_TEXTURE_PORTCULLIS;
  }
  static set TEXTURE_PORTCULLIS(v) { SpriteID.__f_TEXTURE_PORTCULLIS = v; SpriteID.__f_TEXTURE_PORTCULLIS_done = true; }
  static __f_TEXTURE_PAINTING_MOUNTAIN_done = false;
  static get TEXTURE_PAINTING_MOUNTAIN() {
    if (!SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN_done) { SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN_done = true; SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN = 459; }
    return SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN;
  }
  static set TEXTURE_PAINTING_MOUNTAIN(v) { SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN = v; SpriteID.__f_TEXTURE_PAINTING_MOUNTAIN_done = true; }
  static __f_TEXTURE_PAINTING_KING_done = false;
  static get TEXTURE_PAINTING_KING() {
    if (!SpriteID.__f_TEXTURE_PAINTING_KING_done) { SpriteID.__f_TEXTURE_PAINTING_KING_done = true; SpriteID.__f_TEXTURE_PAINTING_KING = 460; }
    return SpriteID.__f_TEXTURE_PAINTING_KING;
  }
  static set TEXTURE_PAINTING_KING(v) { SpriteID.__f_TEXTURE_PAINTING_KING = v; SpriteID.__f_TEXTURE_PAINTING_KING_done = true; }
  static __f_TEXTURE_MARBLE_done = false;
  static get TEXTURE_MARBLE() {
    if (!SpriteID.__f_TEXTURE_MARBLE_done) { SpriteID.__f_TEXTURE_MARBLE_done = true; SpriteID.__f_TEXTURE_MARBLE = 461; }
    return SpriteID.__f_TEXTURE_MARBLE;
  }
  static set TEXTURE_MARBLE(v) { SpriteID.__f_TEXTURE_MARBLE = v; SpriteID.__f_TEXTURE_MARBLE_done = true; }
  static __f_TEXTURE_WOOD_done = false;
  static get TEXTURE_WOOD() {
    if (!SpriteID.__f_TEXTURE_WOOD_done) { SpriteID.__f_TEXTURE_WOOD_done = true; SpriteID.__f_TEXTURE_WOOD = 462; }
    return SpriteID.__f_TEXTURE_WOOD;
  }
  static set TEXTURE_WOOD(v) { SpriteID.__f_TEXTURE_WOOD = v; SpriteID.__f_TEXTURE_WOOD_done = true; }
  static __f_TEXTURE_FALLING_RAIN_EFFECT_done = false;
  static get TEXTURE_FALLING_RAIN_EFFECT() {
    if (!SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT_done) { SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT_done = true; SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT = 463; }
    return SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT;
  }
  static set TEXTURE_FALLING_RAIN_EFFECT(v) { SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT = v; SpriteID.__f_TEXTURE_FALLING_RAIN_EFFECT_done = true; }
  static __f_TEXTURE_WOOD_PALE_done = false;
  static get TEXTURE_WOOD_PALE() {
    if (!SpriteID.__f_TEXTURE_WOOD_PALE_done) { SpriteID.__f_TEXTURE_WOOD_PALE_done = true; SpriteID.__f_TEXTURE_WOOD_PALE = 464; }
    return SpriteID.__f_TEXTURE_WOOD_PALE;
  }
  static set TEXTURE_WOOD_PALE(v) { SpriteID.__f_TEXTURE_WOOD_PALE = v; SpriteID.__f_TEXTURE_WOOD_PALE_done = true; }
  static __f_TEXTURE_SCALY_done = false;
  static get TEXTURE_SCALY() {
    if (!SpriteID.__f_TEXTURE_SCALY_done) { SpriteID.__f_TEXTURE_SCALY_done = true; SpriteID.__f_TEXTURE_SCALY = 465; }
    return SpriteID.__f_TEXTURE_SCALY;
  }
  static set TEXTURE_SCALY(v) { SpriteID.__f_TEXTURE_SCALY = v; SpriteID.__f_TEXTURE_SCALY_done = true; }
  static __f_TEXTURE_BOOKSHELVES_done = false;
  static get TEXTURE_BOOKSHELVES() {
    if (!SpriteID.__f_TEXTURE_BOOKSHELVES_done) { SpriteID.__f_TEXTURE_BOOKSHELVES_done = true; SpriteID.__f_TEXTURE_BOOKSHELVES = 466; }
    return SpriteID.__f_TEXTURE_BOOKSHELVES;
  }
  static set TEXTURE_BOOKSHELVES(v) { SpriteID.__f_TEXTURE_BOOKSHELVES = v; SpriteID.__f_TEXTURE_BOOKSHELVES_done = true; }
  static __f_TEXTURE_ROOF_TILES_SCALY_EDGE_done = false;
  static get TEXTURE_ROOF_TILES_SCALY_EDGE() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE_done) { SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE = 467; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE;
  }
  static set TEXTURE_ROOF_TILES_SCALY_EDGE(v) { SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE = v; SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_EDGE_done = true; }
  static __f_TEXTURE_PLANKS_done = false;
  static get TEXTURE_PLANKS() {
    if (!SpriteID.__f_TEXTURE_PLANKS_done) { SpriteID.__f_TEXTURE_PLANKS_done = true; SpriteID.__f_TEXTURE_PLANKS = 468; }
    return SpriteID.__f_TEXTURE_PLANKS;
  }
  static set TEXTURE_PLANKS(v) { SpriteID.__f_TEXTURE_PLANKS = v; SpriteID.__f_TEXTURE_PLANKS_done = true; }
  static __f_TEXTURE_BRICKS_STONE_DIRTY_done = false;
  static get TEXTURE_BRICKS_STONE_DIRTY() {
    if (!SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY_done) { SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY_done = true; SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY = 469; }
    return SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY;
  }
  static set TEXTURE_BRICKS_STONE_DIRTY(v) { SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY = v; SpriteID.__f_TEXTURE_BRICKS_STONE_DIRTY_done = true; }
  static __f_TEXTURE_WATER_TURQUOISE_done = false;
  static get TEXTURE_WATER_TURQUOISE() {
    if (!SpriteID.__f_TEXTURE_WATER_TURQUOISE_done) { SpriteID.__f_TEXTURE_WATER_TURQUOISE_done = true; SpriteID.__f_TEXTURE_WATER_TURQUOISE = 470; }
    return SpriteID.__f_TEXTURE_WATER_TURQUOISE;
  }
  static set TEXTURE_WATER_TURQUOISE(v) { SpriteID.__f_TEXTURE_WATER_TURQUOISE = v; SpriteID.__f_TEXTURE_WATER_TURQUOISE_done = true; }
  static __f_TEXTURE_COBWEB_done = false;
  static get TEXTURE_COBWEB() {
    if (!SpriteID.__f_TEXTURE_COBWEB_done) { SpriteID.__f_TEXTURE_COBWEB_done = true; SpriteID.__f_TEXTURE_COBWEB = 471; }
    return SpriteID.__f_TEXTURE_COBWEB;
  }
  static set TEXTURE_COBWEB(v) { SpriteID.__f_TEXTURE_COBWEB = v; SpriteID.__f_TEXTURE_COBWEB_done = true; }
  static __f_TEXTURE_ROOF_TILES_SCALY_done = false;
  static get TEXTURE_ROOF_TILES_SCALY() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_done) { SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_SCALY = 472; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_SCALY;
  }
  static set TEXTURE_ROOF_TILES_SCALY(v) { SpriteID.__f_TEXTURE_ROOF_TILES_SCALY = v; SpriteID.__f_TEXTURE_ROOF_TILES_SCALY_done = true; }
  static __f_TEXTURE_473_done = false;
  static get TEXTURE_473() {
    if (!SpriteID.__f_TEXTURE_473_done) { SpriteID.__f_TEXTURE_473_done = true; SpriteID.__f_TEXTURE_473 = 473; }
    return SpriteID.__f_TEXTURE_473;
  }
  static set TEXTURE_473(v) { SpriteID.__f_TEXTURE_473 = v; SpriteID.__f_TEXTURE_473_done = true; }
  static __f_TEXTURE_FERN_LEAF_done = false;
  static get TEXTURE_FERN_LEAF() {
    if (!SpriteID.__f_TEXTURE_FERN_LEAF_done) { SpriteID.__f_TEXTURE_FERN_LEAF_done = true; SpriteID.__f_TEXTURE_FERN_LEAF = 474; }
    return SpriteID.__f_TEXTURE_FERN_LEAF;
  }
  static set TEXTURE_FERN_LEAF(v) { SpriteID.__f_TEXTURE_FERN_LEAF = v; SpriteID.__f_TEXTURE_FERN_LEAF_done = true; }
  static __f_TEXTURE_LEAVES_475_done = false;
  static get TEXTURE_LEAVES_475() {
    if (!SpriteID.__f_TEXTURE_LEAVES_475_done) { SpriteID.__f_TEXTURE_LEAVES_475_done = true; SpriteID.__f_TEXTURE_LEAVES_475 = 475; }
    return SpriteID.__f_TEXTURE_LEAVES_475;
  }
  static set TEXTURE_LEAVES_475(v) { SpriteID.__f_TEXTURE_LEAVES_475 = v; SpriteID.__f_TEXTURE_LEAVES_475_done = true; }
  static __f_TEXTURE_LAVA_done = false;
  static get TEXTURE_LAVA() {
    if (!SpriteID.__f_TEXTURE_LAVA_done) { SpriteID.__f_TEXTURE_LAVA_done = true; SpriteID.__f_TEXTURE_LAVA = 476; }
    return SpriteID.__f_TEXTURE_LAVA;
  }
  static set TEXTURE_LAVA(v) { SpriteID.__f_TEXTURE_LAVA = v; SpriteID.__f_TEXTURE_LAVA_done = true; }
  static __f_TEXTURE_477_done = false;
  static get TEXTURE_477() {
    if (!SpriteID.__f_TEXTURE_477_done) { SpriteID.__f_TEXTURE_477_done = true; SpriteID.__f_TEXTURE_477 = 477; }
    return SpriteID.__f_TEXTURE_477;
  }
  static set TEXTURE_477(v) { SpriteID.__f_TEXTURE_477 = v; SpriteID.__f_TEXTURE_477_done = true; }
  static __f_TEXTURE_LEAVES_MAPLE_done = false;
  static get TEXTURE_LEAVES_MAPLE() {
    if (!SpriteID.__f_TEXTURE_LEAVES_MAPLE_done) { SpriteID.__f_TEXTURE_LEAVES_MAPLE_done = true; SpriteID.__f_TEXTURE_LEAVES_MAPLE = 478; }
    return SpriteID.__f_TEXTURE_LEAVES_MAPLE;
  }
  static set TEXTURE_LEAVES_MAPLE(v) { SpriteID.__f_TEXTURE_LEAVES_MAPLE = v; SpriteID.__f_TEXTURE_LEAVES_MAPLE_done = true; }
  static __f_TEXTURE_MAGIC_TREE_STARS_EFFECT_done = false;
  static get TEXTURE_MAGIC_TREE_STARS_EFFECT() {
    if (!SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT_done) { SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT_done = true; SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT = 479; }
    return SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT;
  }
  static set TEXTURE_MAGIC_TREE_STARS_EFFECT(v) { SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT = v; SpriteID.__f_TEXTURE_MAGIC_TREE_STARS_EFFECT_done = true; }
  static __f_TEXTURE_BRICKS_COBBLESTONE_done = false;
  static get TEXTURE_BRICKS_COBBLESTONE() {
    if (!SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE_done) { SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE_done = true; SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE = 480; }
    return SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE;
  }
  static set TEXTURE_BRICKS_COBBLESTONE(v) { SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE = v; SpriteID.__f_TEXTURE_BRICKS_COBBLESTONE_done = true; }
  static __f_TEXTURE_481_done = false;
  static get TEXTURE_481() {
    if (!SpriteID.__f_TEXTURE_481_done) { SpriteID.__f_TEXTURE_481_done = true; SpriteID.__f_TEXTURE_481 = 481; }
    return SpriteID.__f_TEXTURE_481;
  }
  static set TEXTURE_481(v) { SpriteID.__f_TEXTURE_481 = v; SpriteID.__f_TEXTURE_481_done = true; }
  static __f_TEXTURE_482_done = false;
  static get TEXTURE_482() {
    if (!SpriteID.__f_TEXTURE_482_done) { SpriteID.__f_TEXTURE_482_done = true; SpriteID.__f_TEXTURE_482 = 482; }
    return SpriteID.__f_TEXTURE_482;
  }
  static set TEXTURE_482(v) { SpriteID.__f_TEXTURE_482 = v; SpriteID.__f_TEXTURE_482_done = true; }
  static __f_TEXTURE_483_done = false;
  static get TEXTURE_483() {
    if (!SpriteID.__f_TEXTURE_483_done) { SpriteID.__f_TEXTURE_483_done = true; SpriteID.__f_TEXTURE_483 = 483; }
    return SpriteID.__f_TEXTURE_483;
  }
  static set TEXTURE_483(v) { SpriteID.__f_TEXTURE_483 = v; SpriteID.__f_TEXTURE_483_done = true; }
  static __f_TEXTURE_PAINTING_ELVEN_ARCHER_done = false;
  static get TEXTURE_PAINTING_ELVEN_ARCHER() {
    if (!SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER_done) { SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER_done = true; SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER = 484; }
    return SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER;
  }
  static set TEXTURE_PAINTING_ELVEN_ARCHER(v) { SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER = v; SpriteID.__f_TEXTURE_PAINTING_ELVEN_ARCHER_done = true; }
  static __f_TEXTURE_LAVA_485_done = false;
  static get TEXTURE_LAVA_485() {
    if (!SpriteID.__f_TEXTURE_LAVA_485_done) { SpriteID.__f_TEXTURE_LAVA_485_done = true; SpriteID.__f_TEXTURE_LAVA_485 = 485; }
    return SpriteID.__f_TEXTURE_LAVA_485;
  }
  static set TEXTURE_LAVA_485(v) { SpriteID.__f_TEXTURE_LAVA_485 = v; SpriteID.__f_TEXTURE_LAVA_485_done = true; }
  static __f_TEXTURE_LEAVES_486_done = false;
  static get TEXTURE_LEAVES_486() {
    if (!SpriteID.__f_TEXTURE_LEAVES_486_done) { SpriteID.__f_TEXTURE_LEAVES_486_done = true; SpriteID.__f_TEXTURE_LEAVES_486 = 486; }
    return SpriteID.__f_TEXTURE_LEAVES_486;
  }
  static set TEXTURE_LEAVES_486(v) { SpriteID.__f_TEXTURE_LEAVES_486 = v; SpriteID.__f_TEXTURE_LEAVES_486_done = true; }
  static __f_TEXTURE_TILES_STONE_done = false;
  static get TEXTURE_TILES_STONE() {
    if (!SpriteID.__f_TEXTURE_TILES_STONE_done) { SpriteID.__f_TEXTURE_TILES_STONE_done = true; SpriteID.__f_TEXTURE_TILES_STONE = 487; }
    return SpriteID.__f_TEXTURE_TILES_STONE;
  }
  static set TEXTURE_TILES_STONE(v) { SpriteID.__f_TEXTURE_TILES_STONE = v; SpriteID.__f_TEXTURE_TILES_STONE_done = true; }
  static __f_TEXTURE_ROOF_TILES_STONE_done = false;
  static get TEXTURE_ROOF_TILES_STONE() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_STONE_done) { SpriteID.__f_TEXTURE_ROOF_TILES_STONE_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_STONE = 488; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_STONE;
  }
  static set TEXTURE_ROOF_TILES_STONE(v) { SpriteID.__f_TEXTURE_ROOF_TILES_STONE = v; SpriteID.__f_TEXTURE_ROOF_TILES_STONE_done = true; }
  static __f_UNKNOWN_SMALL_GREEN_UP_ARROW_done = false;
  static get UNKNOWN_SMALL_GREEN_UP_ARROW() {
    if (!SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW_done) { SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW_done = true; SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW = 489; }
    return SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW;
  }
  static set UNKNOWN_SMALL_GREEN_UP_ARROW(v) { SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW = v; SpriteID.__f_UNKNOWN_SMALL_GREEN_UP_ARROW_done = true; }
  static __f_TEXTURE_COBBLESTONE_done = false;
  static get TEXTURE_COBBLESTONE() {
    if (!SpriteID.__f_TEXTURE_COBBLESTONE_done) { SpriteID.__f_TEXTURE_COBBLESTONE_done = true; SpriteID.__f_TEXTURE_COBBLESTONE = 490; }
    return SpriteID.__f_TEXTURE_COBBLESTONE;
  }
  static set TEXTURE_COBBLESTONE(v) { SpriteID.__f_TEXTURE_COBBLESTONE = v; SpriteID.__f_TEXTURE_COBBLESTONE_done = true; }
  static __f_TEXTURE_BRICKS_SANDSTONE_done = false;
  static get TEXTURE_BRICKS_SANDSTONE() {
    if (!SpriteID.__f_TEXTURE_BRICKS_SANDSTONE_done) { SpriteID.__f_TEXTURE_BRICKS_SANDSTONE_done = true; SpriteID.__f_TEXTURE_BRICKS_SANDSTONE = 491; }
    return SpriteID.__f_TEXTURE_BRICKS_SANDSTONE;
  }
  static set TEXTURE_BRICKS_SANDSTONE(v) { SpriteID.__f_TEXTURE_BRICKS_SANDSTONE = v; SpriteID.__f_TEXTURE_BRICKS_SANDSTONE_done = true; }
  static __f_TEXTURE_HEIROGLYPHS_done = false;
  static get TEXTURE_HEIROGLYPHS() {
    if (!SpriteID.__f_TEXTURE_HEIROGLYPHS_done) { SpriteID.__f_TEXTURE_HEIROGLYPHS_done = true; SpriteID.__f_TEXTURE_HEIROGLYPHS = 492; }
    return SpriteID.__f_TEXTURE_HEIROGLYPHS;
  }
  static set TEXTURE_HEIROGLYPHS(v) { SpriteID.__f_TEXTURE_HEIROGLYPHS = v; SpriteID.__f_TEXTURE_HEIROGLYPHS_done = true; }
  static __f_TEXTURE_493_done = false;
  static get TEXTURE_493() {
    if (!SpriteID.__f_TEXTURE_493_done) { SpriteID.__f_TEXTURE_493_done = true; SpriteID.__f_TEXTURE_493 = 493; }
    return SpriteID.__f_TEXTURE_493;
  }
  static set TEXTURE_493(v) { SpriteID.__f_TEXTURE_493 = v; SpriteID.__f_TEXTURE_493_done = true; }
  static __f_LOGIN_SCREEN_RUNESCAPE_LOGO_done = false;
  static get LOGIN_SCREEN_RUNESCAPE_LOGO() {
    if (!SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO_done) { SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO_done = true; SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO = 498; }
    return SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO;
  }
  static set LOGIN_SCREEN_RUNESCAPE_LOGO(v) { SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO = v; SpriteID.__f_LOGIN_SCREEN_RUNESCAPE_LOGO_done = true; }
  static __f_LOGIN_SCREEN_DIALOG_BACKGROUND_done = false;
  static get LOGIN_SCREEN_DIALOG_BACKGROUND() {
    if (!SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND_done) { SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND_done = true; SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND = 499; }
    return SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND;
  }
  static set LOGIN_SCREEN_DIALOG_BACKGROUND(v) { SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND = v; SpriteID.__f_LOGIN_SCREEN_DIALOG_BACKGROUND_done = true; }
  static __f_LOGIN_SCREEN_BUTTON_BACKGROUND_done = false;
  static get LOGIN_SCREEN_BUTTON_BACKGROUND() {
    if (!SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND_done) { SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND_done = true; SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND = 500; }
    return SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND;
  }
  static set LOGIN_SCREEN_BUTTON_BACKGROUND(v) { SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND = v; SpriteID.__f_LOGIN_SCREEN_BUTTON_BACKGROUND_done = true; }
  static __f_UNKNOWN_FIRE_RUNE_ALPHA_MASK_done = false;
  static get UNKNOWN_FIRE_RUNE_ALPHA_MASK() {
    if (!SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK_done) { SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK_done = true; SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK = 501; }
    return SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK;
  }
  static set UNKNOWN_FIRE_RUNE_ALPHA_MASK(v) { SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK = v; SpriteID.__f_UNKNOWN_FIRE_RUNE_ALPHA_MASK_done = true; }
  static __f_PRAYER_HAWK_EYE_done = false;
  static get PRAYER_HAWK_EYE() {
    if (!SpriteID.__f_PRAYER_HAWK_EYE_done) { SpriteID.__f_PRAYER_HAWK_EYE_done = true; SpriteID.__f_PRAYER_HAWK_EYE = 502; }
    return SpriteID.__f_PRAYER_HAWK_EYE;
  }
  static set PRAYER_HAWK_EYE(v) { SpriteID.__f_PRAYER_HAWK_EYE = v; SpriteID.__f_PRAYER_HAWK_EYE_done = true; }
  static __f_PRAYER_MYSTIC_LORE_done = false;
  static get PRAYER_MYSTIC_LORE() {
    if (!SpriteID.__f_PRAYER_MYSTIC_LORE_done) { SpriteID.__f_PRAYER_MYSTIC_LORE_done = true; SpriteID.__f_PRAYER_MYSTIC_LORE = 503; }
    return SpriteID.__f_PRAYER_MYSTIC_LORE;
  }
  static set PRAYER_MYSTIC_LORE(v) { SpriteID.__f_PRAYER_MYSTIC_LORE = v; SpriteID.__f_PRAYER_MYSTIC_LORE_done = true; }
  static __f_PRAYER_EAGLE_EYE_done = false;
  static get PRAYER_EAGLE_EYE() {
    if (!SpriteID.__f_PRAYER_EAGLE_EYE_done) { SpriteID.__f_PRAYER_EAGLE_EYE_done = true; SpriteID.__f_PRAYER_EAGLE_EYE = 504; }
    return SpriteID.__f_PRAYER_EAGLE_EYE;
  }
  static set PRAYER_EAGLE_EYE(v) { SpriteID.__f_PRAYER_EAGLE_EYE = v; SpriteID.__f_PRAYER_EAGLE_EYE_done = true; }
  static __f_PRAYER_MYSTIC_MIGHT_done = false;
  static get PRAYER_MYSTIC_MIGHT() {
    if (!SpriteID.__f_PRAYER_MYSTIC_MIGHT_done) { SpriteID.__f_PRAYER_MYSTIC_MIGHT_done = true; SpriteID.__f_PRAYER_MYSTIC_MIGHT = 505; }
    return SpriteID.__f_PRAYER_MYSTIC_MIGHT;
  }
  static set PRAYER_MYSTIC_MIGHT(v) { SpriteID.__f_PRAYER_MYSTIC_MIGHT = v; SpriteID.__f_PRAYER_MYSTIC_MIGHT_done = true; }
  static __f_PRAYER_HAWK_EYE_DISABLED_done = false;
  static get PRAYER_HAWK_EYE_DISABLED() {
    if (!SpriteID.__f_PRAYER_HAWK_EYE_DISABLED_done) { SpriteID.__f_PRAYER_HAWK_EYE_DISABLED_done = true; SpriteID.__f_PRAYER_HAWK_EYE_DISABLED = 506; }
    return SpriteID.__f_PRAYER_HAWK_EYE_DISABLED;
  }
  static set PRAYER_HAWK_EYE_DISABLED(v) { SpriteID.__f_PRAYER_HAWK_EYE_DISABLED = v; SpriteID.__f_PRAYER_HAWK_EYE_DISABLED_done = true; }
  static __f_PRAYER_MYSTIC_LORE_DISABLED_done = false;
  static get PRAYER_MYSTIC_LORE_DISABLED() {
    if (!SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED_done) { SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED_done = true; SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED = 507; }
    return SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED;
  }
  static set PRAYER_MYSTIC_LORE_DISABLED(v) { SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED = v; SpriteID.__f_PRAYER_MYSTIC_LORE_DISABLED_done = true; }
  static __f_PRAYER_EAGLE_EYE_DISABLED_done = false;
  static get PRAYER_EAGLE_EYE_DISABLED() {
    if (!SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED_done) { SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED_done = true; SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED = 508; }
    return SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED;
  }
  static set PRAYER_EAGLE_EYE_DISABLED(v) { SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED = v; SpriteID.__f_PRAYER_EAGLE_EYE_DISABLED_done = true; }
  static __f_PRAYER_MYSTIC_MIGHT_DISABLED_done = false;
  static get PRAYER_MYSTIC_MIGHT_DISABLED() {
    if (!SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED_done) { SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED_done = true; SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED = 509; }
    return SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED;
  }
  static set PRAYER_MYSTIC_MIGHT_DISABLED(v) { SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED = v; SpriteID.__f_PRAYER_MYSTIC_MIGHT_DISABLED_done = true; }
  static __f_MINIMAP_MARKER_RED_ITEM_done = false;
  static get MINIMAP_MARKER_RED_ITEM() {
    if (!SpriteID.__f_MINIMAP_MARKER_RED_ITEM_done) { SpriteID.__f_MINIMAP_MARKER_RED_ITEM_done = true; SpriteID.__f_MINIMAP_MARKER_RED_ITEM = 510; }
    return SpriteID.__f_MINIMAP_MARKER_RED_ITEM;
  }
  static set MINIMAP_MARKER_RED_ITEM(v) { SpriteID.__f_MINIMAP_MARKER_RED_ITEM = v; SpriteID.__f_MINIMAP_MARKER_RED_ITEM_done = true; }
  static __f_MINIMAP_MARKER_YELLOW_NPC_done = false;
  static get MINIMAP_MARKER_YELLOW_NPC() {
    if (!SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC_done) { SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC_done = true; SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC = 511; }
    return SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC;
  }
  static set MINIMAP_MARKER_YELLOW_NPC(v) { SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC = v; SpriteID.__f_MINIMAP_MARKER_YELLOW_NPC_done = true; }
  static __f_MINIMAP_MARKER_WHITE_PLAYER_done = false;
  static get MINIMAP_MARKER_WHITE_PLAYER() {
    if (!SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER_done) { SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER_done = true; SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER = 512; }
    return SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER;
  }
  static set MINIMAP_MARKER_WHITE_PLAYER(v) { SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER = v; SpriteID.__f_MINIMAP_MARKER_WHITE_PLAYER_done = true; }
  static __f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND_done = false;
  static get MINIMAP_MARKER_GREEN_PLAYER_FRIEND() {
    if (!SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND_done) { SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND_done = true; SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND = 513; }
    return SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND;
  }
  static set MINIMAP_MARKER_GREEN_PLAYER_FRIEND(v) { SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND = v; SpriteID.__f_MINIMAP_MARKER_GREEN_PLAYER_FRIEND_done = true; }
  static __f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE_done = false;
  static get MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE() {
    if (!SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE_done) { SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE_done = true; SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE = 514; }
    return SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE;
  }
  static set MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE(v) { SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE = v; SpriteID.__f_MINIMAP_MARKER_BLUE_PLAYER_TEAM_CAPE_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_1_done = false;
  static get YELLOW_CLICK_ANIMATION_1() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_1_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_1_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_1 = 515; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_1;
  }
  static set YELLOW_CLICK_ANIMATION_1(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_1 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_1_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_2_done = false;
  static get YELLOW_CLICK_ANIMATION_2() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_2_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_2_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_2 = 516; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_2;
  }
  static set YELLOW_CLICK_ANIMATION_2(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_2 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_2_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_3_done = false;
  static get YELLOW_CLICK_ANIMATION_3() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_3_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_3_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_3 = 517; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_3;
  }
  static set YELLOW_CLICK_ANIMATION_3(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_3 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_3_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_4_done = false;
  static get YELLOW_CLICK_ANIMATION_4() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_4_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_4_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_4 = 518; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_4;
  }
  static set YELLOW_CLICK_ANIMATION_4(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_4 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_4_done = true; }
  static __f_RED_CLICK_ANIMATION_1_done = false;
  static get RED_CLICK_ANIMATION_1() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_1_done) { SpriteID.__f_RED_CLICK_ANIMATION_1_done = true; SpriteID.__f_RED_CLICK_ANIMATION_1 = 519; }
    return SpriteID.__f_RED_CLICK_ANIMATION_1;
  }
  static set RED_CLICK_ANIMATION_1(v) { SpriteID.__f_RED_CLICK_ANIMATION_1 = v; SpriteID.__f_RED_CLICK_ANIMATION_1_done = true; }
  static __f_RED_CLICK_ANIMATION_2_done = false;
  static get RED_CLICK_ANIMATION_2() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_2_done) { SpriteID.__f_RED_CLICK_ANIMATION_2_done = true; SpriteID.__f_RED_CLICK_ANIMATION_2 = 520; }
    return SpriteID.__f_RED_CLICK_ANIMATION_2;
  }
  static set RED_CLICK_ANIMATION_2(v) { SpriteID.__f_RED_CLICK_ANIMATION_2 = v; SpriteID.__f_RED_CLICK_ANIMATION_2_done = true; }
  static __f_RED_CLICK_ANIMATION_3_done = false;
  static get RED_CLICK_ANIMATION_3() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_3_done) { SpriteID.__f_RED_CLICK_ANIMATION_3_done = true; SpriteID.__f_RED_CLICK_ANIMATION_3 = 521; }
    return SpriteID.__f_RED_CLICK_ANIMATION_3;
  }
  static set RED_CLICK_ANIMATION_3(v) { SpriteID.__f_RED_CLICK_ANIMATION_3 = v; SpriteID.__f_RED_CLICK_ANIMATION_3_done = true; }
  static __f_RED_CLICK_ANIMATION_4_done = false;
  static get RED_CLICK_ANIMATION_4() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_4_done) { SpriteID.__f_RED_CLICK_ANIMATION_4_done = true; SpriteID.__f_RED_CLICK_ANIMATION_4 = 522; }
    return SpriteID.__f_RED_CLICK_ANIMATION_4;
  }
  static set RED_CLICK_ANIMATION_4(v) { SpriteID.__f_RED_CLICK_ANIMATION_4 = v; SpriteID.__f_RED_CLICK_ANIMATION_4_done = true; }
  static __f_PLAYER_KILLER_SKULL_523_done = false;
  static get PLAYER_KILLER_SKULL_523() {
    if (!SpriteID.__f_PLAYER_KILLER_SKULL_523_done) { SpriteID.__f_PLAYER_KILLER_SKULL_523_done = true; SpriteID.__f_PLAYER_KILLER_SKULL_523 = 523; }
    return SpriteID.__f_PLAYER_KILLER_SKULL_523;
  }
  static set PLAYER_KILLER_SKULL_523(v) { SpriteID.__f_PLAYER_KILLER_SKULL_523 = v; SpriteID.__f_PLAYER_KILLER_SKULL_523_done = true; }
  static __f_FIGHT_PITS_WINNER_SKULL_RED_done = false;
  static get FIGHT_PITS_WINNER_SKULL_RED() {
    if (!SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED_done) { SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED_done = true; SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED = 524; }
    return SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED;
  }
  static set FIGHT_PITS_WINNER_SKULL_RED(v) { SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED = v; SpriteID.__f_FIGHT_PITS_WINNER_SKULL_RED_done = true; }
  static __f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH_done = false;
  static get BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH() {
    if (!SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH_done) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH_done = true; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH = 525; }
    return SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH;
  }
  static set BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH(v) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH = v; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_5_VERY_HIGH_done = true; }
  static __f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH_done = false;
  static get BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH() {
    if (!SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH_done) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH_done = true; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH = 526; }
    return SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH;
  }
  static set BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH(v) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH = v; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_4_HIGH_done = true; }
  static __f_HOUSE_LOADING_SCREEN_done = false;
  static get HOUSE_LOADING_SCREEN() {
    if (!SpriteID.__f_HOUSE_LOADING_SCREEN_done) { SpriteID.__f_HOUSE_LOADING_SCREEN_done = true; SpriteID.__f_HOUSE_LOADING_SCREEN = 529; }
    return SpriteID.__f_HOUSE_LOADING_SCREEN;
  }
  static set HOUSE_LOADING_SCREEN(v) { SpriteID.__f_HOUSE_LOADING_SCREEN = v; SpriteID.__f_HOUSE_LOADING_SCREEN_done = true; }
  static __f_TEXTURE_ROUGH_STONE_done = false;
  static get TEXTURE_ROUGH_STONE() {
    if (!SpriteID.__f_TEXTURE_ROUGH_STONE_done) { SpriteID.__f_TEXTURE_ROUGH_STONE_done = true; SpriteID.__f_TEXTURE_ROUGH_STONE = 530; }
    return SpriteID.__f_TEXTURE_ROUGH_STONE;
  }
  static set TEXTURE_ROUGH_STONE(v) { SpriteID.__f_TEXTURE_ROUGH_STONE = v; SpriteID.__f_TEXTURE_ROUGH_STONE_done = true; }
  static __f_TEXTURE_WATER_531_done = false;
  static get TEXTURE_WATER_531() {
    if (!SpriteID.__f_TEXTURE_WATER_531_done) { SpriteID.__f_TEXTURE_WATER_531_done = true; SpriteID.__f_TEXTURE_WATER_531 = 531; }
    return SpriteID.__f_TEXTURE_WATER_531;
  }
  static set TEXTURE_WATER_531(v) { SpriteID.__f_TEXTURE_WATER_531 = v; SpriteID.__f_TEXTURE_WATER_531_done = true; }
  static __f_TEXTURE_MARBLE_ROUGH_done = false;
  static get TEXTURE_MARBLE_ROUGH() {
    if (!SpriteID.__f_TEXTURE_MARBLE_ROUGH_done) { SpriteID.__f_TEXTURE_MARBLE_ROUGH_done = true; SpriteID.__f_TEXTURE_MARBLE_ROUGH = 532; }
    return SpriteID.__f_TEXTURE_MARBLE_ROUGH;
  }
  static set TEXTURE_MARBLE_ROUGH(v) { SpriteID.__f_TEXTURE_MARBLE_ROUGH = v; SpriteID.__f_TEXTURE_MARBLE_ROUGH_done = true; }
  static __f_TEXTURE_ROOF_TILES_SLATE_GREY_done = false;
  static get TEXTURE_ROOF_TILES_SLATE_GREY() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY_done) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY = 533; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY;
  }
  static set TEXTURE_ROOF_TILES_SLATE_GREY(v) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY = v; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_GREY_done = true; }
  static __f_UNKNOWN_SMALL_RED_DOWN_ARROW_done = false;
  static get UNKNOWN_SMALL_RED_DOWN_ARROW() {
    if (!SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW_done) { SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW_done = true; SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW = 534; }
    return SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW;
  }
  static set UNKNOWN_SMALL_RED_DOWN_ARROW(v) { SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW = v; SpriteID.__f_UNKNOWN_SMALL_RED_DOWN_ARROW_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_done = false;
  static get WINDOW_CLOSE_BUTTON() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON = 535; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON;
  }
  static set WINDOW_CLOSE_BUTTON(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_HOVERED_done = false;
  static get WINDOW_CLOSE_BUTTON_HOVERED() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED = 536; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED;
  }
  static set WINDOW_CLOSE_BUTTON_HOVERED(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_HOVERED_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_PARCHMENT_done = false;
  static get WINDOW_CLOSE_BUTTON_PARCHMENT() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT = 537; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT;
  }
  static set WINDOW_CLOSE_BUTTON_PARCHMENT(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED_done = false;
  static get WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED = 538; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED;
  }
  static set WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_PARCHMENT_HOVERED_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_RED_X_done = false;
  static get WINDOW_CLOSE_BUTTON_RED_X() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X = 539; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X;
  }
  static set WINDOW_CLOSE_BUTTON_RED_X(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED_done = false;
  static get WINDOW_CLOSE_BUTTON_RED_X_HOVERED() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED = 540; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED;
  }
  static set WINDOW_CLOSE_BUTTON_RED_X_HOVERED(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_RED_X_HOVERED_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_BROWN_X_done = false;
  static get WINDOW_CLOSE_BUTTON_BROWN_X() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X = 541; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X;
  }
  static set WINDOW_CLOSE_BUTTON_BROWN_X(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_done = true; }
  static __f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = false;
  static get WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED() {
    if (!SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done) { SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = true; SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED = 542; }
    return SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED;
  }
  static set WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED(v) { SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED = v; SpriteID.__f_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = true; }
  static __f_SPELL_BAKE_PIE_done = false;
  static get SPELL_BAKE_PIE() {
    if (!SpriteID.__f_SPELL_BAKE_PIE_done) { SpriteID.__f_SPELL_BAKE_PIE_done = true; SpriteID.__f_SPELL_BAKE_PIE = 543; }
    return SpriteID.__f_SPELL_BAKE_PIE;
  }
  static set SPELL_BAKE_PIE(v) { SpriteID.__f_SPELL_BAKE_PIE = v; SpriteID.__f_SPELL_BAKE_PIE_done = true; }
  static __f_SPELL_MOONCLAN_TELEPORT_done = false;
  static get SPELL_MOONCLAN_TELEPORT() {
    if (!SpriteID.__f_SPELL_MOONCLAN_TELEPORT_done) { SpriteID.__f_SPELL_MOONCLAN_TELEPORT_done = true; SpriteID.__f_SPELL_MOONCLAN_TELEPORT = 544; }
    return SpriteID.__f_SPELL_MOONCLAN_TELEPORT;
  }
  static set SPELL_MOONCLAN_TELEPORT(v) { SpriteID.__f_SPELL_MOONCLAN_TELEPORT = v; SpriteID.__f_SPELL_MOONCLAN_TELEPORT_done = true; }
  static __f_SPELL_WATERBIRTH_TELEPORT_done = false;
  static get SPELL_WATERBIRTH_TELEPORT() {
    if (!SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_done) { SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_done = true; SpriteID.__f_SPELL_WATERBIRTH_TELEPORT = 545; }
    return SpriteID.__f_SPELL_WATERBIRTH_TELEPORT;
  }
  static set SPELL_WATERBIRTH_TELEPORT(v) { SpriteID.__f_SPELL_WATERBIRTH_TELEPORT = v; SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_done = true; }
  static __f_UNUSED_SPELL_BOW_AND_ARROW_done = false;
  static get UNUSED_SPELL_BOW_AND_ARROW() {
    if (!SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_done) { SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_done = true; SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW = 546; }
    return SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW;
  }
  static set UNUSED_SPELL_BOW_AND_ARROW(v) { SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW = v; SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_done = true; }
  static __f_SPELL_BARBARIAN_TELEPORT_done = false;
  static get SPELL_BARBARIAN_TELEPORT() {
    if (!SpriteID.__f_SPELL_BARBARIAN_TELEPORT_done) { SpriteID.__f_SPELL_BARBARIAN_TELEPORT_done = true; SpriteID.__f_SPELL_BARBARIAN_TELEPORT = 547; }
    return SpriteID.__f_SPELL_BARBARIAN_TELEPORT;
  }
  static set SPELL_BARBARIAN_TELEPORT(v) { SpriteID.__f_SPELL_BARBARIAN_TELEPORT = v; SpriteID.__f_SPELL_BARBARIAN_TELEPORT_done = true; }
  static __f_SPELL_SUPERGLASS_MAKE_done = false;
  static get SPELL_SUPERGLASS_MAKE() {
    if (!SpriteID.__f_SPELL_SUPERGLASS_MAKE_done) { SpriteID.__f_SPELL_SUPERGLASS_MAKE_done = true; SpriteID.__f_SPELL_SUPERGLASS_MAKE = 548; }
    return SpriteID.__f_SPELL_SUPERGLASS_MAKE;
  }
  static set SPELL_SUPERGLASS_MAKE(v) { SpriteID.__f_SPELL_SUPERGLASS_MAKE = v; SpriteID.__f_SPELL_SUPERGLASS_MAKE_done = true; }
  static __f_SPELL_KHAZARD_TELEPORT_done = false;
  static get SPELL_KHAZARD_TELEPORT() {
    if (!SpriteID.__f_SPELL_KHAZARD_TELEPORT_done) { SpriteID.__f_SPELL_KHAZARD_TELEPORT_done = true; SpriteID.__f_SPELL_KHAZARD_TELEPORT = 549; }
    return SpriteID.__f_SPELL_KHAZARD_TELEPORT;
  }
  static set SPELL_KHAZARD_TELEPORT(v) { SpriteID.__f_SPELL_KHAZARD_TELEPORT = v; SpriteID.__f_SPELL_KHAZARD_TELEPORT_done = true; }
  static __f_SPELL_STRING_JEWELLERY_done = false;
  static get SPELL_STRING_JEWELLERY() {
    if (!SpriteID.__f_SPELL_STRING_JEWELLERY_done) { SpriteID.__f_SPELL_STRING_JEWELLERY_done = true; SpriteID.__f_SPELL_STRING_JEWELLERY = 550; }
    return SpriteID.__f_SPELL_STRING_JEWELLERY;
  }
  static set SPELL_STRING_JEWELLERY(v) { SpriteID.__f_SPELL_STRING_JEWELLERY = v; SpriteID.__f_SPELL_STRING_JEWELLERY_done = true; }
  static __f_SPELL_BOOST_POTION_SHARE_done = false;
  static get SPELL_BOOST_POTION_SHARE() {
    if (!SpriteID.__f_SPELL_BOOST_POTION_SHARE_done) { SpriteID.__f_SPELL_BOOST_POTION_SHARE_done = true; SpriteID.__f_SPELL_BOOST_POTION_SHARE = 551; }
    return SpriteID.__f_SPELL_BOOST_POTION_SHARE;
  }
  static set SPELL_BOOST_POTION_SHARE(v) { SpriteID.__f_SPELL_BOOST_POTION_SHARE = v; SpriteID.__f_SPELL_BOOST_POTION_SHARE_done = true; }
  static __f_SPELL_MAGIC_IMBUE_done = false;
  static get SPELL_MAGIC_IMBUE() {
    if (!SpriteID.__f_SPELL_MAGIC_IMBUE_done) { SpriteID.__f_SPELL_MAGIC_IMBUE_done = true; SpriteID.__f_SPELL_MAGIC_IMBUE = 552; }
    return SpriteID.__f_SPELL_MAGIC_IMBUE;
  }
  static set SPELL_MAGIC_IMBUE(v) { SpriteID.__f_SPELL_MAGIC_IMBUE = v; SpriteID.__f_SPELL_MAGIC_IMBUE_done = true; }
  static __f_SPELL_FERTILE_SOIL_done = false;
  static get SPELL_FERTILE_SOIL() {
    if (!SpriteID.__f_SPELL_FERTILE_SOIL_done) { SpriteID.__f_SPELL_FERTILE_SOIL_done = true; SpriteID.__f_SPELL_FERTILE_SOIL = 553; }
    return SpriteID.__f_SPELL_FERTILE_SOIL;
  }
  static set SPELL_FERTILE_SOIL(v) { SpriteID.__f_SPELL_FERTILE_SOIL = v; SpriteID.__f_SPELL_FERTILE_SOIL_done = true; }
  static __f_SPELL_STAT_RESTORE_POT_SHARE_done = false;
  static get SPELL_STAT_RESTORE_POT_SHARE() {
    if (!SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_done) { SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_done = true; SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE = 554; }
    return SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE;
  }
  static set SPELL_STAT_RESTORE_POT_SHARE(v) { SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE = v; SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_done = true; }
  static __f_SPELL_FISHING_GUILD_TELEPORT_done = false;
  static get SPELL_FISHING_GUILD_TELEPORT() {
    if (!SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_done) { SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_done = true; SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT = 555; }
    return SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT;
  }
  static set SPELL_FISHING_GUILD_TELEPORT(v) { SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT = v; SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_done = true; }
  static __f_SPELL_CATHERBY_TELEPORT_done = false;
  static get SPELL_CATHERBY_TELEPORT() {
    if (!SpriteID.__f_SPELL_CATHERBY_TELEPORT_done) { SpriteID.__f_SPELL_CATHERBY_TELEPORT_done = true; SpriteID.__f_SPELL_CATHERBY_TELEPORT = 556; }
    return SpriteID.__f_SPELL_CATHERBY_TELEPORT;
  }
  static set SPELL_CATHERBY_TELEPORT(v) { SpriteID.__f_SPELL_CATHERBY_TELEPORT = v; SpriteID.__f_SPELL_CATHERBY_TELEPORT_done = true; }
  static __f_SPELL_ICE_PLATEAU_TELEPORT_done = false;
  static get SPELL_ICE_PLATEAU_TELEPORT() {
    if (!SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_done) { SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_done = true; SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT = 557; }
    return SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT;
  }
  static set SPELL_ICE_PLATEAU_TELEPORT(v) { SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT = v; SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_done = true; }
  static __f_SPELL_ENERGY_TRANSFER_done = false;
  static get SPELL_ENERGY_TRANSFER() {
    if (!SpriteID.__f_SPELL_ENERGY_TRANSFER_done) { SpriteID.__f_SPELL_ENERGY_TRANSFER_done = true; SpriteID.__f_SPELL_ENERGY_TRANSFER = 558; }
    return SpriteID.__f_SPELL_ENERGY_TRANSFER;
  }
  static set SPELL_ENERGY_TRANSFER(v) { SpriteID.__f_SPELL_ENERGY_TRANSFER = v; SpriteID.__f_SPELL_ENERGY_TRANSFER_done = true; }
  static __f_SPELL_CURE_OTHER_done = false;
  static get SPELL_CURE_OTHER() {
    if (!SpriteID.__f_SPELL_CURE_OTHER_done) { SpriteID.__f_SPELL_CURE_OTHER_done = true; SpriteID.__f_SPELL_CURE_OTHER = 559; }
    return SpriteID.__f_SPELL_CURE_OTHER;
  }
  static set SPELL_CURE_OTHER(v) { SpriteID.__f_SPELL_CURE_OTHER = v; SpriteID.__f_SPELL_CURE_OTHER_done = true; }
  static __f_SPELL_HEAL_OTHER_done = false;
  static get SPELL_HEAL_OTHER() {
    if (!SpriteID.__f_SPELL_HEAL_OTHER_done) { SpriteID.__f_SPELL_HEAL_OTHER_done = true; SpriteID.__f_SPELL_HEAL_OTHER = 560; }
    return SpriteID.__f_SPELL_HEAL_OTHER;
  }
  static set SPELL_HEAL_OTHER(v) { SpriteID.__f_SPELL_HEAL_OTHER = v; SpriteID.__f_SPELL_HEAL_OTHER_done = true; }
  static __f_SPELL_VENGEANCE_OTHER_done = false;
  static get SPELL_VENGEANCE_OTHER() {
    if (!SpriteID.__f_SPELL_VENGEANCE_OTHER_done) { SpriteID.__f_SPELL_VENGEANCE_OTHER_done = true; SpriteID.__f_SPELL_VENGEANCE_OTHER = 561; }
    return SpriteID.__f_SPELL_VENGEANCE_OTHER;
  }
  static set SPELL_VENGEANCE_OTHER(v) { SpriteID.__f_SPELL_VENGEANCE_OTHER = v; SpriteID.__f_SPELL_VENGEANCE_OTHER_done = true; }
  static __f_SPELL_CURE_ME_done = false;
  static get SPELL_CURE_ME() {
    if (!SpriteID.__f_SPELL_CURE_ME_done) { SpriteID.__f_SPELL_CURE_ME_done = true; SpriteID.__f_SPELL_CURE_ME = 562; }
    return SpriteID.__f_SPELL_CURE_ME;
  }
  static set SPELL_CURE_ME(v) { SpriteID.__f_SPELL_CURE_ME = v; SpriteID.__f_SPELL_CURE_ME_done = true; }
  static __f_SPELL_GEOMANCY_done = false;
  static get SPELL_GEOMANCY() {
    if (!SpriteID.__f_SPELL_GEOMANCY_done) { SpriteID.__f_SPELL_GEOMANCY_done = true; SpriteID.__f_SPELL_GEOMANCY = 563; }
    return SpriteID.__f_SPELL_GEOMANCY;
  }
  static set SPELL_GEOMANCY(v) { SpriteID.__f_SPELL_GEOMANCY = v; SpriteID.__f_SPELL_GEOMANCY_done = true; }
  static __f_SPELL_VENGEANCE_done = false;
  static get SPELL_VENGEANCE() {
    if (!SpriteID.__f_SPELL_VENGEANCE_done) { SpriteID.__f_SPELL_VENGEANCE_done = true; SpriteID.__f_SPELL_VENGEANCE = 564; }
    return SpriteID.__f_SPELL_VENGEANCE;
  }
  static set SPELL_VENGEANCE(v) { SpriteID.__f_SPELL_VENGEANCE = v; SpriteID.__f_SPELL_VENGEANCE_done = true; }
  static __f_SPELL_CURE_GROUP_done = false;
  static get SPELL_CURE_GROUP() {
    if (!SpriteID.__f_SPELL_CURE_GROUP_done) { SpriteID.__f_SPELL_CURE_GROUP_done = true; SpriteID.__f_SPELL_CURE_GROUP = 565; }
    return SpriteID.__f_SPELL_CURE_GROUP;
  }
  static set SPELL_CURE_GROUP(v) { SpriteID.__f_SPELL_CURE_GROUP = v; SpriteID.__f_SPELL_CURE_GROUP_done = true; }
  static __f_SPELL_HEAL_GROUP_done = false;
  static get SPELL_HEAL_GROUP() {
    if (!SpriteID.__f_SPELL_HEAL_GROUP_done) { SpriteID.__f_SPELL_HEAL_GROUP_done = true; SpriteID.__f_SPELL_HEAL_GROUP = 566; }
    return SpriteID.__f_SPELL_HEAL_GROUP;
  }
  static set SPELL_HEAL_GROUP(v) { SpriteID.__f_SPELL_HEAL_GROUP = v; SpriteID.__f_SPELL_HEAL_GROUP_done = true; }
  static __f_SPELL_CURE_PLANT_done = false;
  static get SPELL_CURE_PLANT() {
    if (!SpriteID.__f_SPELL_CURE_PLANT_done) { SpriteID.__f_SPELL_CURE_PLANT_done = true; SpriteID.__f_SPELL_CURE_PLANT = 567; }
    return SpriteID.__f_SPELL_CURE_PLANT;
  }
  static set SPELL_CURE_PLANT(v) { SpriteID.__f_SPELL_CURE_PLANT = v; SpriteID.__f_SPELL_CURE_PLANT_done = true; }
  static __f_SPELL_NPC_CONTACT_done = false;
  static get SPELL_NPC_CONTACT() {
    if (!SpriteID.__f_SPELL_NPC_CONTACT_done) { SpriteID.__f_SPELL_NPC_CONTACT_done = true; SpriteID.__f_SPELL_NPC_CONTACT = 568; }
    return SpriteID.__f_SPELL_NPC_CONTACT;
  }
  static set SPELL_NPC_CONTACT(v) { SpriteID.__f_SPELL_NPC_CONTACT = v; SpriteID.__f_SPELL_NPC_CONTACT_done = true; }
  static __f_SPELL_TELE_GROUP_MOONCLAN_done = false;
  static get SPELL_TELE_GROUP_MOONCLAN() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_done) { SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_done = true; SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN = 569; }
    return SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN;
  }
  static set SPELL_TELE_GROUP_MOONCLAN(v) { SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN = v; SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_done = true; }
  static __f_SPELL_TELE_GROUP_WATERBIRTH_done = false;
  static get SPELL_TELE_GROUP_WATERBIRTH() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_done) { SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_done = true; SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH = 570; }
    return SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH;
  }
  static set SPELL_TELE_GROUP_WATERBIRTH(v) { SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH = v; SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_done = true; }
  static __f_SPELL_TELE_GROUP_BARBARIAN_done = false;
  static get SPELL_TELE_GROUP_BARBARIAN() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_done) { SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_done = true; SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN = 571; }
    return SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN;
  }
  static set SPELL_TELE_GROUP_BARBARIAN(v) { SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN = v; SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_done = true; }
  static __f_SPELL_TELE_GROUP_KHAZARD_done = false;
  static get SPELL_TELE_GROUP_KHAZARD() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_done) { SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_done = true; SpriteID.__f_SPELL_TELE_GROUP_KHAZARD = 572; }
    return SpriteID.__f_SPELL_TELE_GROUP_KHAZARD;
  }
  static set SPELL_TELE_GROUP_KHAZARD(v) { SpriteID.__f_SPELL_TELE_GROUP_KHAZARD = v; SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_done = true; }
  static __f_SPELL_TELE_GROUP_FISHING_GUILD_done = false;
  static get SPELL_TELE_GROUP_FISHING_GUILD() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_done) { SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_done = true; SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD = 573; }
    return SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD;
  }
  static set SPELL_TELE_GROUP_FISHING_GUILD(v) { SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD = v; SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_done = true; }
  static __f_SPELL_TELE_GROUP_CATHERBY_done = false;
  static get SPELL_TELE_GROUP_CATHERBY() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_done) { SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_done = true; SpriteID.__f_SPELL_TELE_GROUP_CATHERBY = 574; }
    return SpriteID.__f_SPELL_TELE_GROUP_CATHERBY;
  }
  static set SPELL_TELE_GROUP_CATHERBY(v) { SpriteID.__f_SPELL_TELE_GROUP_CATHERBY = v; SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_done = true; }
  static __f_SPELL_TELE_GROUP_ICE_PLATEAU_done = false;
  static get SPELL_TELE_GROUP_ICE_PLATEAU() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_done) { SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_done = true; SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU = 575; }
    return SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU;
  }
  static set SPELL_TELE_GROUP_ICE_PLATEAU(v) { SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU = v; SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_done = true; }
  static __f_SPELL_STAT_SPY_done = false;
  static get SPELL_STAT_SPY() {
    if (!SpriteID.__f_SPELL_STAT_SPY_done) { SpriteID.__f_SPELL_STAT_SPY_done = true; SpriteID.__f_SPELL_STAT_SPY = 576; }
    return SpriteID.__f_SPELL_STAT_SPY;
  }
  static set SPELL_STAT_SPY(v) { SpriteID.__f_SPELL_STAT_SPY = v; SpriteID.__f_SPELL_STAT_SPY_done = true; }
  static __f_SPELL_MONSTER_EXAMINE_done = false;
  static get SPELL_MONSTER_EXAMINE() {
    if (!SpriteID.__f_SPELL_MONSTER_EXAMINE_done) { SpriteID.__f_SPELL_MONSTER_EXAMINE_done = true; SpriteID.__f_SPELL_MONSTER_EXAMINE = 577; }
    return SpriteID.__f_SPELL_MONSTER_EXAMINE;
  }
  static set SPELL_MONSTER_EXAMINE(v) { SpriteID.__f_SPELL_MONSTER_EXAMINE = v; SpriteID.__f_SPELL_MONSTER_EXAMINE_done = true; }
  static __f_SPELL_HUMIDIFY_done = false;
  static get SPELL_HUMIDIFY() {
    if (!SpriteID.__f_SPELL_HUMIDIFY_done) { SpriteID.__f_SPELL_HUMIDIFY_done = true; SpriteID.__f_SPELL_HUMIDIFY = 578; }
    return SpriteID.__f_SPELL_HUMIDIFY;
  }
  static set SPELL_HUMIDIFY(v) { SpriteID.__f_SPELL_HUMIDIFY = v; SpriteID.__f_SPELL_HUMIDIFY_done = true; }
  static __f_SPELL_HUNTER_KIT_done = false;
  static get SPELL_HUNTER_KIT() {
    if (!SpriteID.__f_SPELL_HUNTER_KIT_done) { SpriteID.__f_SPELL_HUNTER_KIT_done = true; SpriteID.__f_SPELL_HUNTER_KIT = 579; }
    return SpriteID.__f_SPELL_HUNTER_KIT;
  }
  static set SPELL_HUNTER_KIT(v) { SpriteID.__f_SPELL_HUNTER_KIT = v; SpriteID.__f_SPELL_HUNTER_KIT_done = true; }
  static __f_SPELL_DREAM_done = false;
  static get SPELL_DREAM() {
    if (!SpriteID.__f_SPELL_DREAM_done) { SpriteID.__f_SPELL_DREAM_done = true; SpriteID.__f_SPELL_DREAM = 580; }
    return SpriteID.__f_SPELL_DREAM;
  }
  static set SPELL_DREAM(v) { SpriteID.__f_SPELL_DREAM = v; SpriteID.__f_SPELL_DREAM_done = true; }
  static __f_SPELL_PLANK_MAKE_done = false;
  static get SPELL_PLANK_MAKE() {
    if (!SpriteID.__f_SPELL_PLANK_MAKE_done) { SpriteID.__f_SPELL_PLANK_MAKE_done = true; SpriteID.__f_SPELL_PLANK_MAKE = 581; }
    return SpriteID.__f_SPELL_PLANK_MAKE;
  }
  static set SPELL_PLANK_MAKE(v) { SpriteID.__f_SPELL_PLANK_MAKE = v; SpriteID.__f_SPELL_PLANK_MAKE_done = true; }
  static __f_SPELL_SPELLBOOK_SWAP_done = false;
  static get SPELL_SPELLBOOK_SWAP() {
    if (!SpriteID.__f_SPELL_SPELLBOOK_SWAP_done) { SpriteID.__f_SPELL_SPELLBOOK_SWAP_done = true; SpriteID.__f_SPELL_SPELLBOOK_SWAP = 582; }
    return SpriteID.__f_SPELL_SPELLBOOK_SWAP;
  }
  static set SPELL_SPELLBOOK_SWAP(v) { SpriteID.__f_SPELL_SPELLBOOK_SWAP = v; SpriteID.__f_SPELL_SPELLBOOK_SWAP_done = true; }
  static __f_SPELL_TAN_LEATHER_done = false;
  static get SPELL_TAN_LEATHER() {
    if (!SpriteID.__f_SPELL_TAN_LEATHER_done) { SpriteID.__f_SPELL_TAN_LEATHER_done = true; SpriteID.__f_SPELL_TAN_LEATHER = 583; }
    return SpriteID.__f_SPELL_TAN_LEATHER;
  }
  static set SPELL_TAN_LEATHER(v) { SpriteID.__f_SPELL_TAN_LEATHER = v; SpriteID.__f_SPELL_TAN_LEATHER_done = true; }
  static __f_SPELL_RECHARGE_DRAGONSTONE_done = false;
  static get SPELL_RECHARGE_DRAGONSTONE() {
    if (!SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_done) { SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_done = true; SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE = 584; }
    return SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE;
  }
  static set SPELL_RECHARGE_DRAGONSTONE(v) { SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE = v; SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_done = true; }
  static __f_SPELL_SPIN_FLAX_done = false;
  static get SPELL_SPIN_FLAX() {
    if (!SpriteID.__f_SPELL_SPIN_FLAX_done) { SpriteID.__f_SPELL_SPIN_FLAX_done = true; SpriteID.__f_SPELL_SPIN_FLAX = 585; }
    return SpriteID.__f_SPELL_SPIN_FLAX;
  }
  static set SPELL_SPIN_FLAX(v) { SpriteID.__f_SPELL_SPIN_FLAX = v; SpriteID.__f_SPELL_SPIN_FLAX_done = true; }
  static __f_SPELL_OURANIA_TELEPORT_done = false;
  static get SPELL_OURANIA_TELEPORT() {
    if (!SpriteID.__f_SPELL_OURANIA_TELEPORT_done) { SpriteID.__f_SPELL_OURANIA_TELEPORT_done = true; SpriteID.__f_SPELL_OURANIA_TELEPORT = 586; }
    return SpriteID.__f_SPELL_OURANIA_TELEPORT;
  }
  static set SPELL_OURANIA_TELEPORT(v) { SpriteID.__f_SPELL_OURANIA_TELEPORT = v; SpriteID.__f_SPELL_OURANIA_TELEPORT_done = true; }
  static __f_SPELL_BAKE_PIE_DISABLED_done = false;
  static get SPELL_BAKE_PIE_DISABLED() {
    if (!SpriteID.__f_SPELL_BAKE_PIE_DISABLED_done) { SpriteID.__f_SPELL_BAKE_PIE_DISABLED_done = true; SpriteID.__f_SPELL_BAKE_PIE_DISABLED = 593; }
    return SpriteID.__f_SPELL_BAKE_PIE_DISABLED;
  }
  static set SPELL_BAKE_PIE_DISABLED(v) { SpriteID.__f_SPELL_BAKE_PIE_DISABLED = v; SpriteID.__f_SPELL_BAKE_PIE_DISABLED_done = true; }
  static __f_SPELL_MOONCLAN_TELEPORT_DISABLED_done = false;
  static get SPELL_MOONCLAN_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED = 594; }
    return SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED;
  }
  static set SPELL_MOONCLAN_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_MOONCLAN_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_WATERBIRTH_TELEPORT_DISABLED_done = false;
  static get SPELL_WATERBIRTH_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED = 595; }
    return SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED;
  }
  static set SPELL_WATERBIRTH_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_WATERBIRTH_TELEPORT_DISABLED_done = true; }
  static __f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED_done = false;
  static get UNUSED_SPELL_BOW_AND_ARROW_DISABLED() {
    if (!SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED_done) { SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED_done = true; SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED = 596; }
    return SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED;
  }
  static set UNUSED_SPELL_BOW_AND_ARROW_DISABLED(v) { SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED = v; SpriteID.__f_UNUSED_SPELL_BOW_AND_ARROW_DISABLED_done = true; }
  static __f_SPELL_BARBARIAN_TELEPORT_DISABLED_done = false;
  static get SPELL_BARBARIAN_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED = 597; }
    return SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED;
  }
  static set SPELL_BARBARIAN_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_BARBARIAN_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_SUPERGLASS_MAKE_DISABLED_done = false;
  static get SPELL_SUPERGLASS_MAKE_DISABLED() {
    if (!SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED_done) { SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED_done = true; SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED = 598; }
    return SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED;
  }
  static set SPELL_SUPERGLASS_MAKE_DISABLED(v) { SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED = v; SpriteID.__f_SPELL_SUPERGLASS_MAKE_DISABLED_done = true; }
  static __f_SPELL_KHAZARD_TELEPORT_DISABLED_done = false;
  static get SPELL_KHAZARD_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED = 599; }
    return SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED;
  }
  static set SPELL_KHAZARD_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_KHAZARD_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_STRING_JEWELLERY_DISABLED_done = false;
  static get SPELL_STRING_JEWELLERY_DISABLED() {
    if (!SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED_done) { SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED_done = true; SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED = 600; }
    return SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED;
  }
  static set SPELL_STRING_JEWELLERY_DISABLED(v) { SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED = v; SpriteID.__f_SPELL_STRING_JEWELLERY_DISABLED_done = true; }
  static __f_SPELL_BOOST_POTION_SHARE_DISABLED_done = false;
  static get SPELL_BOOST_POTION_SHARE_DISABLED() {
    if (!SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED_done) { SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED_done = true; SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED = 601; }
    return SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED;
  }
  static set SPELL_BOOST_POTION_SHARE_DISABLED(v) { SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED = v; SpriteID.__f_SPELL_BOOST_POTION_SHARE_DISABLED_done = true; }
  static __f_SPELL_MAGIC_IMBUE_DISABLED_done = false;
  static get SPELL_MAGIC_IMBUE_DISABLED() {
    if (!SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED_done) { SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED_done = true; SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED = 602; }
    return SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED;
  }
  static set SPELL_MAGIC_IMBUE_DISABLED(v) { SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED = v; SpriteID.__f_SPELL_MAGIC_IMBUE_DISABLED_done = true; }
  static __f_SPELL_FERTILE_SOIL_DISABLED_done = false;
  static get SPELL_FERTILE_SOIL_DISABLED() {
    if (!SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED_done) { SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED_done = true; SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED = 603; }
    return SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED;
  }
  static set SPELL_FERTILE_SOIL_DISABLED(v) { SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED = v; SpriteID.__f_SPELL_FERTILE_SOIL_DISABLED_done = true; }
  static __f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED_done = false;
  static get SPELL_STAT_RESTORE_POT_SHARE_DISABLED() {
    if (!SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED_done) { SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED_done = true; SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED = 604; }
    return SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED;
  }
  static set SPELL_STAT_RESTORE_POT_SHARE_DISABLED(v) { SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED = v; SpriteID.__f_SPELL_STAT_RESTORE_POT_SHARE_DISABLED_done = true; }
  static __f_SPELL_FISHING_GUILD_TELEPORT_DISABLED_done = false;
  static get SPELL_FISHING_GUILD_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED = 605; }
    return SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED;
  }
  static set SPELL_FISHING_GUILD_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_FISHING_GUILD_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_CATHERBY_TELEPORT_DISABLED_done = false;
  static get SPELL_CATHERBY_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED = 606; }
    return SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED;
  }
  static set SPELL_CATHERBY_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_CATHERBY_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED_done = false;
  static get SPELL_ICE_PLATEAU_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED = 607; }
    return SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED;
  }
  static set SPELL_ICE_PLATEAU_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_ICE_PLATEAU_TELEPORT_DISABLED_done = true; }
  static __f_SPELL_ENERGY_TRANSFER_DISABLED_done = false;
  static get SPELL_ENERGY_TRANSFER_DISABLED() {
    if (!SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED_done) { SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED_done = true; SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED = 608; }
    return SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED;
  }
  static set SPELL_ENERGY_TRANSFER_DISABLED(v) { SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED = v; SpriteID.__f_SPELL_ENERGY_TRANSFER_DISABLED_done = true; }
  static __f_SPELL_CURE_OTHER_DISABLED_done = false;
  static get SPELL_CURE_OTHER_DISABLED() {
    if (!SpriteID.__f_SPELL_CURE_OTHER_DISABLED_done) { SpriteID.__f_SPELL_CURE_OTHER_DISABLED_done = true; SpriteID.__f_SPELL_CURE_OTHER_DISABLED = 609; }
    return SpriteID.__f_SPELL_CURE_OTHER_DISABLED;
  }
  static set SPELL_CURE_OTHER_DISABLED(v) { SpriteID.__f_SPELL_CURE_OTHER_DISABLED = v; SpriteID.__f_SPELL_CURE_OTHER_DISABLED_done = true; }
  static __f_SPELL_HEAL_OTHER_DISABLED_done = false;
  static get SPELL_HEAL_OTHER_DISABLED() {
    if (!SpriteID.__f_SPELL_HEAL_OTHER_DISABLED_done) { SpriteID.__f_SPELL_HEAL_OTHER_DISABLED_done = true; SpriteID.__f_SPELL_HEAL_OTHER_DISABLED = 610; }
    return SpriteID.__f_SPELL_HEAL_OTHER_DISABLED;
  }
  static set SPELL_HEAL_OTHER_DISABLED(v) { SpriteID.__f_SPELL_HEAL_OTHER_DISABLED = v; SpriteID.__f_SPELL_HEAL_OTHER_DISABLED_done = true; }
  static __f_SPELL_VENGEANCE_OTHER_DISABLED_done = false;
  static get SPELL_VENGEANCE_OTHER_DISABLED() {
    if (!SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED_done) { SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED_done = true; SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED = 611; }
    return SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED;
  }
  static set SPELL_VENGEANCE_OTHER_DISABLED(v) { SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED = v; SpriteID.__f_SPELL_VENGEANCE_OTHER_DISABLED_done = true; }
  static __f_SPELL_CURE_ME_DISABLED_done = false;
  static get SPELL_CURE_ME_DISABLED() {
    if (!SpriteID.__f_SPELL_CURE_ME_DISABLED_done) { SpriteID.__f_SPELL_CURE_ME_DISABLED_done = true; SpriteID.__f_SPELL_CURE_ME_DISABLED = 612; }
    return SpriteID.__f_SPELL_CURE_ME_DISABLED;
  }
  static set SPELL_CURE_ME_DISABLED(v) { SpriteID.__f_SPELL_CURE_ME_DISABLED = v; SpriteID.__f_SPELL_CURE_ME_DISABLED_done = true; }
  static __f_SPELL_GEOMANCY_DISABLED_done = false;
  static get SPELL_GEOMANCY_DISABLED() {
    if (!SpriteID.__f_SPELL_GEOMANCY_DISABLED_done) { SpriteID.__f_SPELL_GEOMANCY_DISABLED_done = true; SpriteID.__f_SPELL_GEOMANCY_DISABLED = 613; }
    return SpriteID.__f_SPELL_GEOMANCY_DISABLED;
  }
  static set SPELL_GEOMANCY_DISABLED(v) { SpriteID.__f_SPELL_GEOMANCY_DISABLED = v; SpriteID.__f_SPELL_GEOMANCY_DISABLED_done = true; }
  static __f_SPELL_VENGEANCE_DISABLED_done = false;
  static get SPELL_VENGEANCE_DISABLED() {
    if (!SpriteID.__f_SPELL_VENGEANCE_DISABLED_done) { SpriteID.__f_SPELL_VENGEANCE_DISABLED_done = true; SpriteID.__f_SPELL_VENGEANCE_DISABLED = 614; }
    return SpriteID.__f_SPELL_VENGEANCE_DISABLED;
  }
  static set SPELL_VENGEANCE_DISABLED(v) { SpriteID.__f_SPELL_VENGEANCE_DISABLED = v; SpriteID.__f_SPELL_VENGEANCE_DISABLED_done = true; }
  static __f_SPELL_CURE_GROUP_DISABLED_done = false;
  static get SPELL_CURE_GROUP_DISABLED() {
    if (!SpriteID.__f_SPELL_CURE_GROUP_DISABLED_done) { SpriteID.__f_SPELL_CURE_GROUP_DISABLED_done = true; SpriteID.__f_SPELL_CURE_GROUP_DISABLED = 615; }
    return SpriteID.__f_SPELL_CURE_GROUP_DISABLED;
  }
  static set SPELL_CURE_GROUP_DISABLED(v) { SpriteID.__f_SPELL_CURE_GROUP_DISABLED = v; SpriteID.__f_SPELL_CURE_GROUP_DISABLED_done = true; }
  static __f_SPELL_HEAL_GROUP_DISABLED_done = false;
  static get SPELL_HEAL_GROUP_DISABLED() {
    if (!SpriteID.__f_SPELL_HEAL_GROUP_DISABLED_done) { SpriteID.__f_SPELL_HEAL_GROUP_DISABLED_done = true; SpriteID.__f_SPELL_HEAL_GROUP_DISABLED = 616; }
    return SpriteID.__f_SPELL_HEAL_GROUP_DISABLED;
  }
  static set SPELL_HEAL_GROUP_DISABLED(v) { SpriteID.__f_SPELL_HEAL_GROUP_DISABLED = v; SpriteID.__f_SPELL_HEAL_GROUP_DISABLED_done = true; }
  static __f_SPELL_CURE_PLANT_DISABLED_done = false;
  static get SPELL_CURE_PLANT_DISABLED() {
    if (!SpriteID.__f_SPELL_CURE_PLANT_DISABLED_done) { SpriteID.__f_SPELL_CURE_PLANT_DISABLED_done = true; SpriteID.__f_SPELL_CURE_PLANT_DISABLED = 617; }
    return SpriteID.__f_SPELL_CURE_PLANT_DISABLED;
  }
  static set SPELL_CURE_PLANT_DISABLED(v) { SpriteID.__f_SPELL_CURE_PLANT_DISABLED = v; SpriteID.__f_SPELL_CURE_PLANT_DISABLED_done = true; }
  static __f_SPELL_NPC_CONTACT_DISABLED_done = false;
  static get SPELL_NPC_CONTACT_DISABLED() {
    if (!SpriteID.__f_SPELL_NPC_CONTACT_DISABLED_done) { SpriteID.__f_SPELL_NPC_CONTACT_DISABLED_done = true; SpriteID.__f_SPELL_NPC_CONTACT_DISABLED = 618; }
    return SpriteID.__f_SPELL_NPC_CONTACT_DISABLED;
  }
  static set SPELL_NPC_CONTACT_DISABLED(v) { SpriteID.__f_SPELL_NPC_CONTACT_DISABLED = v; SpriteID.__f_SPELL_NPC_CONTACT_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_MOONCLAN_DISABLED_done = false;
  static get SPELL_TELE_GROUP_MOONCLAN_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED = 619; }
    return SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED;
  }
  static set SPELL_TELE_GROUP_MOONCLAN_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_MOONCLAN_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED_done = false;
  static get SPELL_TELE_GROUP_WATERBIRTH_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED = 620; }
    return SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED;
  }
  static set SPELL_TELE_GROUP_WATERBIRTH_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_WATERBIRTH_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_BARBARIAN_DISABLED_done = false;
  static get SPELL_TELE_GROUP_BARBARIAN_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED = 621; }
    return SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED;
  }
  static set SPELL_TELE_GROUP_BARBARIAN_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_BARBARIAN_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_KHAZARD_DISABLED_done = false;
  static get SPELL_TELE_GROUP_KHAZARD_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED = 622; }
    return SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED;
  }
  static set SPELL_TELE_GROUP_KHAZARD_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_KHAZARD_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED_done = false;
  static get SPELL_TELE_GROUP_FISHING_GUILD_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED = 623; }
    return SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED;
  }
  static set SPELL_TELE_GROUP_FISHING_GUILD_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_FISHING_GUILD_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_CATHERBY_DISABLED_done = false;
  static get SPELL_TELE_GROUP_CATHERBY_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED = 624; }
    return SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED;
  }
  static set SPELL_TELE_GROUP_CATHERBY_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_CATHERBY_DISABLED_done = true; }
  static __f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED_done = false;
  static get SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED() {
    if (!SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED_done) { SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED_done = true; SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED = 625; }
    return SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED;
  }
  static set SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED(v) { SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED = v; SpriteID.__f_SPELL_TELE_GROUP_ICE_PLATEAU_DISABLED_done = true; }
  static __f_SPELL_STAT_SPY_DISABLED_done = false;
  static get SPELL_STAT_SPY_DISABLED() {
    if (!SpriteID.__f_SPELL_STAT_SPY_DISABLED_done) { SpriteID.__f_SPELL_STAT_SPY_DISABLED_done = true; SpriteID.__f_SPELL_STAT_SPY_DISABLED = 626; }
    return SpriteID.__f_SPELL_STAT_SPY_DISABLED;
  }
  static set SPELL_STAT_SPY_DISABLED(v) { SpriteID.__f_SPELL_STAT_SPY_DISABLED = v; SpriteID.__f_SPELL_STAT_SPY_DISABLED_done = true; }
  static __f_SPELL_MONSTER_EXAMINE_DISABLED_done = false;
  static get SPELL_MONSTER_EXAMINE_DISABLED() {
    if (!SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED_done) { SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED_done = true; SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED = 627; }
    return SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED;
  }
  static set SPELL_MONSTER_EXAMINE_DISABLED(v) { SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED = v; SpriteID.__f_SPELL_MONSTER_EXAMINE_DISABLED_done = true; }
  static __f_SPELL_HUMIDIFY_DISABLED_done = false;
  static get SPELL_HUMIDIFY_DISABLED() {
    if (!SpriteID.__f_SPELL_HUMIDIFY_DISABLED_done) { SpriteID.__f_SPELL_HUMIDIFY_DISABLED_done = true; SpriteID.__f_SPELL_HUMIDIFY_DISABLED = 628; }
    return SpriteID.__f_SPELL_HUMIDIFY_DISABLED;
  }
  static set SPELL_HUMIDIFY_DISABLED(v) { SpriteID.__f_SPELL_HUMIDIFY_DISABLED = v; SpriteID.__f_SPELL_HUMIDIFY_DISABLED_done = true; }
  static __f_SPELL_HUNTER_KIT_DISABLED_done = false;
  static get SPELL_HUNTER_KIT_DISABLED() {
    if (!SpriteID.__f_SPELL_HUNTER_KIT_DISABLED_done) { SpriteID.__f_SPELL_HUNTER_KIT_DISABLED_done = true; SpriteID.__f_SPELL_HUNTER_KIT_DISABLED = 629; }
    return SpriteID.__f_SPELL_HUNTER_KIT_DISABLED;
  }
  static set SPELL_HUNTER_KIT_DISABLED(v) { SpriteID.__f_SPELL_HUNTER_KIT_DISABLED = v; SpriteID.__f_SPELL_HUNTER_KIT_DISABLED_done = true; }
  static __f_SPELL_DREAM_DISABLED_done = false;
  static get SPELL_DREAM_DISABLED() {
    if (!SpriteID.__f_SPELL_DREAM_DISABLED_done) { SpriteID.__f_SPELL_DREAM_DISABLED_done = true; SpriteID.__f_SPELL_DREAM_DISABLED = 630; }
    return SpriteID.__f_SPELL_DREAM_DISABLED;
  }
  static set SPELL_DREAM_DISABLED(v) { SpriteID.__f_SPELL_DREAM_DISABLED = v; SpriteID.__f_SPELL_DREAM_DISABLED_done = true; }
  static __f_SPELL_PLANK_MAKE_DISABLED_done = false;
  static get SPELL_PLANK_MAKE_DISABLED() {
    if (!SpriteID.__f_SPELL_PLANK_MAKE_DISABLED_done) { SpriteID.__f_SPELL_PLANK_MAKE_DISABLED_done = true; SpriteID.__f_SPELL_PLANK_MAKE_DISABLED = 631; }
    return SpriteID.__f_SPELL_PLANK_MAKE_DISABLED;
  }
  static set SPELL_PLANK_MAKE_DISABLED(v) { SpriteID.__f_SPELL_PLANK_MAKE_DISABLED = v; SpriteID.__f_SPELL_PLANK_MAKE_DISABLED_done = true; }
  static __f_SPELL_SPELLBOOK_SWAP_DISABLED_done = false;
  static get SPELL_SPELLBOOK_SWAP_DISABLED() {
    if (!SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED_done) { SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED_done = true; SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED = 632; }
    return SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED;
  }
  static set SPELL_SPELLBOOK_SWAP_DISABLED(v) { SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED = v; SpriteID.__f_SPELL_SPELLBOOK_SWAP_DISABLED_done = true; }
  static __f_SPELL_TAN_LEATHER_DISABLED_done = false;
  static get SPELL_TAN_LEATHER_DISABLED() {
    if (!SpriteID.__f_SPELL_TAN_LEATHER_DISABLED_done) { SpriteID.__f_SPELL_TAN_LEATHER_DISABLED_done = true; SpriteID.__f_SPELL_TAN_LEATHER_DISABLED = 633; }
    return SpriteID.__f_SPELL_TAN_LEATHER_DISABLED;
  }
  static set SPELL_TAN_LEATHER_DISABLED(v) { SpriteID.__f_SPELL_TAN_LEATHER_DISABLED = v; SpriteID.__f_SPELL_TAN_LEATHER_DISABLED_done = true; }
  static __f_SPELL_RECHARGE_DRAGONSTONE_DISABLED_done = false;
  static get SPELL_RECHARGE_DRAGONSTONE_DISABLED() {
    if (!SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED_done) { SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED_done = true; SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED = 634; }
    return SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED;
  }
  static set SPELL_RECHARGE_DRAGONSTONE_DISABLED(v) { SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED = v; SpriteID.__f_SPELL_RECHARGE_DRAGONSTONE_DISABLED_done = true; }
  static __f_SPELL_SPIN_FLAX_DISABLED_done = false;
  static get SPELL_SPIN_FLAX_DISABLED() {
    if (!SpriteID.__f_SPELL_SPIN_FLAX_DISABLED_done) { SpriteID.__f_SPELL_SPIN_FLAX_DISABLED_done = true; SpriteID.__f_SPELL_SPIN_FLAX_DISABLED = 635; }
    return SpriteID.__f_SPELL_SPIN_FLAX_DISABLED;
  }
  static set SPELL_SPIN_FLAX_DISABLED(v) { SpriteID.__f_SPELL_SPIN_FLAX_DISABLED = v; SpriteID.__f_SPELL_SPIN_FLAX_DISABLED_done = true; }
  static __f_SPELL_OURANIA_TELEPORT_DISABLED_done = false;
  static get SPELL_OURANIA_TELEPORT_DISABLED() {
    if (!SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED_done) { SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED_done = true; SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED = 636; }
    return SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED;
  }
  static set SPELL_OURANIA_TELEPORT_DISABLED(v) { SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED = v; SpriteID.__f_SPELL_OURANIA_TELEPORT_DISABLED_done = true; }
  static __f_TEXTURE_ROOF_TILES_SLATE_DIRTY_done = false;
  static get TEXTURE_ROOF_TILES_SLATE_DIRTY() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY_done) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY = 643; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY;
  }
  static set TEXTURE_ROOF_TILES_SLATE_DIRTY(v) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY = v; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DIRTY_done = true; }
  static __f_TEXTURE_POLISHED_TIMBER_done = false;
  static get TEXTURE_POLISHED_TIMBER() {
    if (!SpriteID.__f_TEXTURE_POLISHED_TIMBER_done) { SpriteID.__f_TEXTURE_POLISHED_TIMBER_done = true; SpriteID.__f_TEXTURE_POLISHED_TIMBER = 644; }
    return SpriteID.__f_TEXTURE_POLISHED_TIMBER;
  }
  static set TEXTURE_POLISHED_TIMBER(v) { SpriteID.__f_TEXTURE_POLISHED_TIMBER = v; SpriteID.__f_TEXTURE_POLISHED_TIMBER_done = true; }
  static __f_EQUIPMENT_WEIGHT_done = false;
  static get EQUIPMENT_WEIGHT() {
    if (!SpriteID.__f_EQUIPMENT_WEIGHT_done) { SpriteID.__f_EQUIPMENT_WEIGHT_done = true; SpriteID.__f_EQUIPMENT_WEIGHT = 649; }
    return SpriteID.__f_EQUIPMENT_WEIGHT;
  }
  static set EQUIPMENT_WEIGHT(v) { SpriteID.__f_EQUIPMENT_WEIGHT = v; SpriteID.__f_EQUIPMENT_WEIGHT_done = true; }
  static __f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT_done = false;
  static get WORLD_MAP_KEY_EFFECTS_THUNDERBOLT() {
    if (!SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT_done) { SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT_done = true; SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT = 650; }
    return SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT;
  }
  static set WORLD_MAP_KEY_EFFECTS_THUNDERBOLT(v) { SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT = v; SpriteID.__f_WORLD_MAP_KEY_EFFECTS_THUNDERBOLT_done = true; }
  static __f_UNKNOWN_PRAYER_ICON_done = false;
  static get UNKNOWN_PRAYER_ICON() {
    if (!SpriteID.__f_UNKNOWN_PRAYER_ICON_done) { SpriteID.__f_UNKNOWN_PRAYER_ICON_done = true; SpriteID.__f_UNKNOWN_PRAYER_ICON = 651; }
    return SpriteID.__f_UNKNOWN_PRAYER_ICON;
  }
  static set UNKNOWN_PRAYER_ICON(v) { SpriteID.__f_UNKNOWN_PRAYER_ICON = v; SpriteID.__f_UNKNOWN_PRAYER_ICON_done = true; }
  static __f_UNKNOWN_BUTTON_LONG_NARROW_done = false;
  static get UNKNOWN_BUTTON_LONG_NARROW() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW_done) { SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW_done = true; SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW = 652; }
    return SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW;
  }
  static set UNKNOWN_BUTTON_LONG_NARROW(v) { SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW = v; SpriteID.__f_UNKNOWN_BUTTON_LONG_NARROW_done = true; }
  static __f_COMBAT_STYLE_BUTTON_done = false;
  static get COMBAT_STYLE_BUTTON() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON = 653; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON;
  }
  static set COMBAT_STYLE_BUTTON(v) { SpriteID.__f_COMBAT_STYLE_BUTTON = v; SpriteID.__f_COMBAT_STYLE_BUTTON_done = true; }
  static __f_COMBAT_STYLE_BUTTON_SELECTED_done = false;
  static get COMBAT_STYLE_BUTTON_SELECTED() {
    if (!SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED_done) { SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED_done = true; SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED = 654; }
    return SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED;
  }
  static set COMBAT_STYLE_BUTTON_SELECTED(v) { SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED = v; SpriteID.__f_COMBAT_STYLE_BUTTON_SELECTED_done = true; }
  static __f_COMBAT_AUTO_RETALIATE_BUTTON_done = false;
  static get COMBAT_AUTO_RETALIATE_BUTTON() {
    if (!SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_done) { SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_done = true; SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON = 655; }
    return SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON;
  }
  static set COMBAT_AUTO_RETALIATE_BUTTON(v) { SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON = v; SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_done = true; }
  static __f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED_done = false;
  static get COMBAT_AUTO_RETALIATE_BUTTON_SELECTED() {
    if (!SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED_done) { SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED_done = true; SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED = 656; }
    return SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED;
  }
  static set COMBAT_AUTO_RETALIATE_BUTTON_SELECTED(v) { SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED = v; SpriteID.__f_COMBAT_AUTO_RETALIATE_BUTTON_SELECTED_done = true; }
  static __f_COMBAT_SPECIAL_ATTACK_BUTTON_done = false;
  static get COMBAT_SPECIAL_ATTACK_BUTTON() {
    if (!SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON_done) { SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON_done = true; SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON = 657; }
    return SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON;
  }
  static set COMBAT_SPECIAL_ATTACK_BUTTON(v) { SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON = v; SpriteID.__f_COMBAT_SPECIAL_ATTACK_BUTTON_done = true; }
  static __f_UNKNOWN_COMBAT_BUTTON_done = false;
  static get UNKNOWN_COMBAT_BUTTON() {
    if (!SpriteID.__f_UNKNOWN_COMBAT_BUTTON_done) { SpriteID.__f_UNKNOWN_COMBAT_BUTTON_done = true; SpriteID.__f_UNKNOWN_COMBAT_BUTTON = 658; }
    return SpriteID.__f_UNKNOWN_COMBAT_BUTTON;
  }
  static set UNKNOWN_COMBAT_BUTTON(v) { SpriteID.__f_UNKNOWN_COMBAT_BUTTON = v; SpriteID.__f_UNKNOWN_COMBAT_BUTTON_done = true; }
  static __f_OPTIONS_SCREEN_BRIGHTNESS_done = false;
  static get OPTIONS_SCREEN_BRIGHTNESS() {
    if (!SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS_done) { SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS_done = true; SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS = 659; }
    return SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS;
  }
  static set OPTIONS_SCREEN_BRIGHTNESS(v) { SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS = v; SpriteID.__f_OPTIONS_SCREEN_BRIGHTNESS_done = true; }
  static __f_OPTIONS_MUSIC_VOLUME_done = false;
  static get OPTIONS_MUSIC_VOLUME() {
    if (!SpriteID.__f_OPTIONS_MUSIC_VOLUME_done) { SpriteID.__f_OPTIONS_MUSIC_VOLUME_done = true; SpriteID.__f_OPTIONS_MUSIC_VOLUME = 660; }
    return SpriteID.__f_OPTIONS_MUSIC_VOLUME;
  }
  static set OPTIONS_MUSIC_VOLUME(v) { SpriteID.__f_OPTIONS_MUSIC_VOLUME = v; SpriteID.__f_OPTIONS_MUSIC_VOLUME_done = true; }
  static __f_OPTIONS_SOUND_EFFECT_VOLUME_done = false;
  static get OPTIONS_SOUND_EFFECT_VOLUME() {
    if (!SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME_done) { SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME_done = true; SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME = 661; }
    return SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME;
  }
  static set OPTIONS_SOUND_EFFECT_VOLUME(v) { SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME = v; SpriteID.__f_OPTIONS_SOUND_EFFECT_VOLUME_done = true; }
  static __f_OPTIONS_CHAT_EFFECTS_done = false;
  static get OPTIONS_CHAT_EFFECTS() {
    if (!SpriteID.__f_OPTIONS_CHAT_EFFECTS_done) { SpriteID.__f_OPTIONS_CHAT_EFFECTS_done = true; SpriteID.__f_OPTIONS_CHAT_EFFECTS = 662; }
    return SpriteID.__f_OPTIONS_CHAT_EFFECTS;
  }
  static set OPTIONS_CHAT_EFFECTS(v) { SpriteID.__f_OPTIONS_CHAT_EFFECTS = v; SpriteID.__f_OPTIONS_CHAT_EFFECTS_done = true; }
  static __f_OPTIONS_MOUSE_BUTTONS_done = false;
  static get OPTIONS_MOUSE_BUTTONS() {
    if (!SpriteID.__f_OPTIONS_MOUSE_BUTTONS_done) { SpriteID.__f_OPTIONS_MOUSE_BUTTONS_done = true; SpriteID.__f_OPTIONS_MOUSE_BUTTONS = 663; }
    return SpriteID.__f_OPTIONS_MOUSE_BUTTONS;
  }
  static set OPTIONS_MOUSE_BUTTONS(v) { SpriteID.__f_OPTIONS_MOUSE_BUTTONS = v; SpriteID.__f_OPTIONS_MOUSE_BUTTONS_done = true; }
  static __f_OPTIONS_SPLIT_PRIVATE_CHAT_done = false;
  static get OPTIONS_SPLIT_PRIVATE_CHAT() {
    if (!SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT_done) { SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT_done = true; SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT = 664; }
    return SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT;
  }
  static set OPTIONS_SPLIT_PRIVATE_CHAT(v) { SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT = v; SpriteID.__f_OPTIONS_SPLIT_PRIVATE_CHAT_done = true; }
  static __f_OPTIONS_ACCEPT_AID_done = false;
  static get OPTIONS_ACCEPT_AID() {
    if (!SpriteID.__f_OPTIONS_ACCEPT_AID_done) { SpriteID.__f_OPTIONS_ACCEPT_AID_done = true; SpriteID.__f_OPTIONS_ACCEPT_AID = 665; }
    return SpriteID.__f_OPTIONS_ACCEPT_AID;
  }
  static set OPTIONS_ACCEPT_AID(v) { SpriteID.__f_OPTIONS_ACCEPT_AID = v; SpriteID.__f_OPTIONS_ACCEPT_AID_done = true; }
  static __f_OPTIONS_MUSIC_DISABLED_done = false;
  static get OPTIONS_MUSIC_DISABLED() {
    if (!SpriteID.__f_OPTIONS_MUSIC_DISABLED_done) { SpriteID.__f_OPTIONS_MUSIC_DISABLED_done = true; SpriteID.__f_OPTIONS_MUSIC_DISABLED = 666; }
    return SpriteID.__f_OPTIONS_MUSIC_DISABLED;
  }
  static set OPTIONS_MUSIC_DISABLED(v) { SpriteID.__f_OPTIONS_MUSIC_DISABLED = v; SpriteID.__f_OPTIONS_MUSIC_DISABLED_done = true; }
  static __f_OPTIONS_SOUND_EFFECTS_DISABLED_done = false;
  static get OPTIONS_SOUND_EFFECTS_DISABLED() {
    if (!SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED_done) { SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED_done = true; SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED = 667; }
    return SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED;
  }
  static set OPTIONS_SOUND_EFFECTS_DISABLED(v) { SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED = v; SpriteID.__f_OPTIONS_SOUND_EFFECTS_DISABLED_done = true; }
  static __f_UNKNOWN_SWORD_GRIP_ICON_done = false;
  static get UNKNOWN_SWORD_GRIP_ICON() {
    if (!SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON_done) { SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON_done = true; SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON = 668; }
    return SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON;
  }
  static set UNKNOWN_SWORD_GRIP_ICON(v) { SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON = v; SpriteID.__f_UNKNOWN_SWORD_GRIP_ICON_done = true; }
  static __f_OPTIONS_WALKING_done = false;
  static get OPTIONS_WALKING() {
    if (!SpriteID.__f_OPTIONS_WALKING_done) { SpriteID.__f_OPTIONS_WALKING_done = true; SpriteID.__f_OPTIONS_WALKING = 669; }
    return SpriteID.__f_OPTIONS_WALKING;
  }
  static set OPTIONS_WALKING(v) { SpriteID.__f_OPTIONS_WALKING = v; SpriteID.__f_OPTIONS_WALKING_done = true; }
  static __f_OPTIONS_RUNNING_done = false;
  static get OPTIONS_RUNNING() {
    if (!SpriteID.__f_OPTIONS_RUNNING_done) { SpriteID.__f_OPTIONS_RUNNING_done = true; SpriteID.__f_OPTIONS_RUNNING = 670; }
    return SpriteID.__f_OPTIONS_RUNNING;
  }
  static set OPTIONS_RUNNING(v) { SpriteID.__f_OPTIONS_RUNNING = v; SpriteID.__f_OPTIONS_RUNNING_done = true; }
  static __f_OPTIONS_WALKING_DISABLED_done = false;
  static get OPTIONS_WALKING_DISABLED() {
    if (!SpriteID.__f_OPTIONS_WALKING_DISABLED_done) { SpriteID.__f_OPTIONS_WALKING_DISABLED_done = true; SpriteID.__f_OPTIONS_WALKING_DISABLED = 671; }
    return SpriteID.__f_OPTIONS_WALKING_DISABLED;
  }
  static set OPTIONS_WALKING_DISABLED(v) { SpriteID.__f_OPTIONS_WALKING_DISABLED = v; SpriteID.__f_OPTIONS_WALKING_DISABLED_done = true; }
  static __f_OPTIONS_RUNNING_DISABLED_done = false;
  static get OPTIONS_RUNNING_DISABLED() {
    if (!SpriteID.__f_OPTIONS_RUNNING_DISABLED_done) { SpriteID.__f_OPTIONS_RUNNING_DISABLED_done = true; SpriteID.__f_OPTIONS_RUNNING_DISABLED = 672; }
    return SpriteID.__f_OPTIONS_RUNNING_DISABLED;
  }
  static set OPTIONS_RUNNING_DISABLED(v) { SpriteID.__f_OPTIONS_RUNNING_DISABLED = v; SpriteID.__f_OPTIONS_RUNNING_DISABLED_done = true; }
  static __f_OPTIONS_AREA_SOUND_VOLUME_done = false;
  static get OPTIONS_AREA_SOUND_VOLUME() {
    if (!SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME_done) { SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME_done = true; SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME = 673; }
    return SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME;
  }
  static set OPTIONS_AREA_SOUND_VOLUME(v) { SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME = v; SpriteID.__f_OPTIONS_AREA_SOUND_VOLUME_done = true; }
  static __f_OPTIONS_AREA_SOUND_DISABLED_done = false;
  static get OPTIONS_AREA_SOUND_DISABLED() {
    if (!SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED_done) { SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED_done = true; SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED = 674; }
    return SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED;
  }
  static set OPTIONS_AREA_SOUND_DISABLED(v) { SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED = v; SpriteID.__f_OPTIONS_AREA_SOUND_DISABLED_done = true; }
  static __f_EQUIPMENT_EQUIPMENT_STATS_done = false;
  static get EQUIPMENT_EQUIPMENT_STATS() {
    if (!SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS_done) { SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS_done = true; SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS = 675; }
    return SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS;
  }
  static set EQUIPMENT_EQUIPMENT_STATS(v) { SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS = v; SpriteID.__f_EQUIPMENT_EQUIPMENT_STATS_done = true; }
  static __f_OPTIONS_HOUSE_OPTIONS_done = false;
  static get OPTIONS_HOUSE_OPTIONS() {
    if (!SpriteID.__f_OPTIONS_HOUSE_OPTIONS_done) { SpriteID.__f_OPTIONS_HOUSE_OPTIONS_done = true; SpriteID.__f_OPTIONS_HOUSE_OPTIONS = 676; }
    return SpriteID.__f_OPTIONS_HOUSE_OPTIONS;
  }
  static set OPTIONS_HOUSE_OPTIONS(v) { SpriteID.__f_OPTIONS_HOUSE_OPTIONS = v; SpriteID.__f_OPTIONS_HOUSE_OPTIONS_done = true; }
  static __f_OPTIONS_RUN_ENERGY_done = false;
  static get OPTIONS_RUN_ENERGY() {
    if (!SpriteID.__f_OPTIONS_RUN_ENERGY_done) { SpriteID.__f_OPTIONS_RUN_ENERGY_done = true; SpriteID.__f_OPTIONS_RUN_ENERGY = 677; }
    return SpriteID.__f_OPTIONS_RUN_ENERGY;
  }
  static set OPTIONS_RUN_ENERGY(v) { SpriteID.__f_OPTIONS_RUN_ENERGY = v; SpriteID.__f_OPTIONS_RUN_ENERGY_done = true; }
  static __f_OPTIONS_HOUSE_VIEWER_done = false;
  static get OPTIONS_HOUSE_VIEWER() {
    if (!SpriteID.__f_OPTIONS_HOUSE_VIEWER_done) { SpriteID.__f_OPTIONS_HOUSE_VIEWER_done = true; SpriteID.__f_OPTIONS_HOUSE_VIEWER = 678; }
    return SpriteID.__f_OPTIONS_HOUSE_VIEWER;
  }
  static set OPTIONS_HOUSE_VIEWER(v) { SpriteID.__f_OPTIONS_HOUSE_VIEWER = v; SpriteID.__f_OPTIONS_HOUSE_VIEWER_done = true; }
  static __f_OPTIONS_SLIDER_1_OF_4_done = false;
  static get OPTIONS_SLIDER_1_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_1_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_1_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_1_OF_4 = 679; }
    return SpriteID.__f_OPTIONS_SLIDER_1_OF_4;
  }
  static set OPTIONS_SLIDER_1_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_1_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_1_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_2_OF_4_done = false;
  static get OPTIONS_SLIDER_2_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_2_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_2_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_2_OF_4 = 680; }
    return SpriteID.__f_OPTIONS_SLIDER_2_OF_4;
  }
  static set OPTIONS_SLIDER_2_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_2_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_2_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_3_OF_4_done = false;
  static get OPTIONS_SLIDER_3_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_3_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_3_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_3_OF_4 = 681; }
    return SpriteID.__f_OPTIONS_SLIDER_3_OF_4;
  }
  static set OPTIONS_SLIDER_3_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_3_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_3_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_4_OF_4_done = false;
  static get OPTIONS_SLIDER_4_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_4_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_4_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_4_OF_4 = 682; }
    return SpriteID.__f_OPTIONS_SLIDER_4_OF_4;
  }
  static set OPTIONS_SLIDER_4_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_4_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_4_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_1_OF_4_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_1_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4 = 683; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4;
  }
  static set OPTIONS_SLIDER_AND_THUMB_1_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_2_OF_4_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_2_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4 = 684; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4;
  }
  static set OPTIONS_SLIDER_AND_THUMB_2_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_3_OF_4_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_3_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4 = 685; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4;
  }
  static set OPTIONS_SLIDER_AND_THUMB_3_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_4_OF_4_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_4_OF_4() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4 = 686; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4;
  }
  static set OPTIONS_SLIDER_AND_THUMB_4_OF_4(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_4_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_1_OF_5_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_1_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5 = 687; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5;
  }
  static set OPTIONS_SLIDER_AND_THUMB_1_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_1_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_2_OF_5_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_2_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5 = 688; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5;
  }
  static set OPTIONS_SLIDER_AND_THUMB_2_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_2_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_3_OF_5_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_3_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5 = 689; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5;
  }
  static set OPTIONS_SLIDER_AND_THUMB_3_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_3_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_4_OF_5_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_4_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5 = 690; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5;
  }
  static set OPTIONS_SLIDER_AND_THUMB_4_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_4_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_AND_THUMB_5_OF_5_done = false;
  static get OPTIONS_SLIDER_AND_THUMB_5_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5 = 691; }
    return SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5;
  }
  static set OPTIONS_SLIDER_AND_THUMB_5_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_AND_THUMB_5_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_1_OF_5_done = false;
  static get OPTIONS_SLIDER_1_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_1_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_1_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_1_OF_5 = 692; }
    return SpriteID.__f_OPTIONS_SLIDER_1_OF_5;
  }
  static set OPTIONS_SLIDER_1_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_1_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_1_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_2_OF_5_done = false;
  static get OPTIONS_SLIDER_2_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_2_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_2_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_2_OF_5 = 693; }
    return SpriteID.__f_OPTIONS_SLIDER_2_OF_5;
  }
  static set OPTIONS_SLIDER_2_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_2_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_2_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_3_OF_5_done = false;
  static get OPTIONS_SLIDER_3_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_3_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_3_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_3_OF_5 = 694; }
    return SpriteID.__f_OPTIONS_SLIDER_3_OF_5;
  }
  static set OPTIONS_SLIDER_3_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_3_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_3_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_4_OF_5_done = false;
  static get OPTIONS_SLIDER_4_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_4_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_4_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_4_OF_5 = 695; }
    return SpriteID.__f_OPTIONS_SLIDER_4_OF_5;
  }
  static set OPTIONS_SLIDER_4_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_4_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_4_OF_5_done = true; }
  static __f_OPTIONS_SLIDER_5_OF_5_done = false;
  static get OPTIONS_SLIDER_5_OF_5() {
    if (!SpriteID.__f_OPTIONS_SLIDER_5_OF_5_done) { SpriteID.__f_OPTIONS_SLIDER_5_OF_5_done = true; SpriteID.__f_OPTIONS_SLIDER_5_OF_5 = 696; }
    return SpriteID.__f_OPTIONS_SLIDER_5_OF_5;
  }
  static set OPTIONS_SLIDER_5_OF_5(v) { SpriteID.__f_OPTIONS_SLIDER_5_OF_5 = v; SpriteID.__f_OPTIONS_SLIDER_5_OF_5_done = true; }
  static __f_OPTIONS_ROUND_CHECK_BOX_done = false;
  static get OPTIONS_ROUND_CHECK_BOX() {
    if (!SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_done) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_done = true; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX = 697; }
    return SpriteID.__f_OPTIONS_ROUND_CHECK_BOX;
  }
  static set OPTIONS_ROUND_CHECK_BOX(v) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX = v; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_done = true; }
  static __f_OPTIONS_ROUND_CHECK_BOX_CROSSED_done = false;
  static get OPTIONS_ROUND_CHECK_BOX_CROSSED() {
    if (!SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED_done) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED_done = true; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED = 698; }
    return SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED;
  }
  static set OPTIONS_ROUND_CHECK_BOX_CROSSED(v) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED = v; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CROSSED_done = true; }
  static __f_OPTIONS_ROUND_CHECK_BOX_CHECKED_done = false;
  static get OPTIONS_ROUND_CHECK_BOX_CHECKED() {
    if (!SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED_done) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED_done = true; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED = 699; }
    return SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED;
  }
  static set OPTIONS_ROUND_CHECK_BOX_CHECKED(v) { SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED = v; SpriteID.__f_OPTIONS_ROUND_CHECK_BOX_CHECKED_done = true; }
  static __f_EMOTE_YES_done = false;
  static get EMOTE_YES() {
    if (!SpriteID.__f_EMOTE_YES_done) { SpriteID.__f_EMOTE_YES_done = true; SpriteID.__f_EMOTE_YES = 700; }
    return SpriteID.__f_EMOTE_YES;
  }
  static set EMOTE_YES(v) { SpriteID.__f_EMOTE_YES = v; SpriteID.__f_EMOTE_YES_done = true; }
  static __f_EMOTE_NO_done = false;
  static get EMOTE_NO() {
    if (!SpriteID.__f_EMOTE_NO_done) { SpriteID.__f_EMOTE_NO_done = true; SpriteID.__f_EMOTE_NO = 701; }
    return SpriteID.__f_EMOTE_NO;
  }
  static set EMOTE_NO(v) { SpriteID.__f_EMOTE_NO = v; SpriteID.__f_EMOTE_NO_done = true; }
  static __f_EMOTE_THINK_done = false;
  static get EMOTE_THINK() {
    if (!SpriteID.__f_EMOTE_THINK_done) { SpriteID.__f_EMOTE_THINK_done = true; SpriteID.__f_EMOTE_THINK = 702; }
    return SpriteID.__f_EMOTE_THINK;
  }
  static set EMOTE_THINK(v) { SpriteID.__f_EMOTE_THINK = v; SpriteID.__f_EMOTE_THINK_done = true; }
  static __f_EMOTE_BOW_done = false;
  static get EMOTE_BOW() {
    if (!SpriteID.__f_EMOTE_BOW_done) { SpriteID.__f_EMOTE_BOW_done = true; SpriteID.__f_EMOTE_BOW = 703; }
    return SpriteID.__f_EMOTE_BOW;
  }
  static set EMOTE_BOW(v) { SpriteID.__f_EMOTE_BOW = v; SpriteID.__f_EMOTE_BOW_done = true; }
  static __f_EMOTE_ANGRY_done = false;
  static get EMOTE_ANGRY() {
    if (!SpriteID.__f_EMOTE_ANGRY_done) { SpriteID.__f_EMOTE_ANGRY_done = true; SpriteID.__f_EMOTE_ANGRY = 704; }
    return SpriteID.__f_EMOTE_ANGRY;
  }
  static set EMOTE_ANGRY(v) { SpriteID.__f_EMOTE_ANGRY = v; SpriteID.__f_EMOTE_ANGRY_done = true; }
  static __f_EMOTE_CRY_done = false;
  static get EMOTE_CRY() {
    if (!SpriteID.__f_EMOTE_CRY_done) { SpriteID.__f_EMOTE_CRY_done = true; SpriteID.__f_EMOTE_CRY = 705; }
    return SpriteID.__f_EMOTE_CRY;
  }
  static set EMOTE_CRY(v) { SpriteID.__f_EMOTE_CRY = v; SpriteID.__f_EMOTE_CRY_done = true; }
  static __f_EMOTE_LAUGH_done = false;
  static get EMOTE_LAUGH() {
    if (!SpriteID.__f_EMOTE_LAUGH_done) { SpriteID.__f_EMOTE_LAUGH_done = true; SpriteID.__f_EMOTE_LAUGH = 706; }
    return SpriteID.__f_EMOTE_LAUGH;
  }
  static set EMOTE_LAUGH(v) { SpriteID.__f_EMOTE_LAUGH = v; SpriteID.__f_EMOTE_LAUGH_done = true; }
  static __f_EMOTE_CHEER_done = false;
  static get EMOTE_CHEER() {
    if (!SpriteID.__f_EMOTE_CHEER_done) { SpriteID.__f_EMOTE_CHEER_done = true; SpriteID.__f_EMOTE_CHEER = 707; }
    return SpriteID.__f_EMOTE_CHEER;
  }
  static set EMOTE_CHEER(v) { SpriteID.__f_EMOTE_CHEER = v; SpriteID.__f_EMOTE_CHEER_done = true; }
  static __f_EMOTE_WAVE_done = false;
  static get EMOTE_WAVE() {
    if (!SpriteID.__f_EMOTE_WAVE_done) { SpriteID.__f_EMOTE_WAVE_done = true; SpriteID.__f_EMOTE_WAVE = 708; }
    return SpriteID.__f_EMOTE_WAVE;
  }
  static set EMOTE_WAVE(v) { SpriteID.__f_EMOTE_WAVE = v; SpriteID.__f_EMOTE_WAVE_done = true; }
  static __f_EMOTE_BECKON_done = false;
  static get EMOTE_BECKON() {
    if (!SpriteID.__f_EMOTE_BECKON_done) { SpriteID.__f_EMOTE_BECKON_done = true; SpriteID.__f_EMOTE_BECKON = 709; }
    return SpriteID.__f_EMOTE_BECKON;
  }
  static set EMOTE_BECKON(v) { SpriteID.__f_EMOTE_BECKON = v; SpriteID.__f_EMOTE_BECKON_done = true; }
  static __f_EMOTE_DANCE_done = false;
  static get EMOTE_DANCE() {
    if (!SpriteID.__f_EMOTE_DANCE_done) { SpriteID.__f_EMOTE_DANCE_done = true; SpriteID.__f_EMOTE_DANCE = 710; }
    return SpriteID.__f_EMOTE_DANCE;
  }
  static set EMOTE_DANCE(v) { SpriteID.__f_EMOTE_DANCE = v; SpriteID.__f_EMOTE_DANCE_done = true; }
  static __f_EMOTE_CLAP_done = false;
  static get EMOTE_CLAP() {
    if (!SpriteID.__f_EMOTE_CLAP_done) { SpriteID.__f_EMOTE_CLAP_done = true; SpriteID.__f_EMOTE_CLAP = 711; }
    return SpriteID.__f_EMOTE_CLAP;
  }
  static set EMOTE_CLAP(v) { SpriteID.__f_EMOTE_CLAP = v; SpriteID.__f_EMOTE_CLAP_done = true; }
  static __f_EMOTE_PANIC_done = false;
  static get EMOTE_PANIC() {
    if (!SpriteID.__f_EMOTE_PANIC_done) { SpriteID.__f_EMOTE_PANIC_done = true; SpriteID.__f_EMOTE_PANIC = 712; }
    return SpriteID.__f_EMOTE_PANIC;
  }
  static set EMOTE_PANIC(v) { SpriteID.__f_EMOTE_PANIC = v; SpriteID.__f_EMOTE_PANIC_done = true; }
  static __f_EMOTE_JIG_done = false;
  static get EMOTE_JIG() {
    if (!SpriteID.__f_EMOTE_JIG_done) { SpriteID.__f_EMOTE_JIG_done = true; SpriteID.__f_EMOTE_JIG = 713; }
    return SpriteID.__f_EMOTE_JIG;
  }
  static set EMOTE_JIG(v) { SpriteID.__f_EMOTE_JIG = v; SpriteID.__f_EMOTE_JIG_done = true; }
  static __f_EMOTE_SPIN_done = false;
  static get EMOTE_SPIN() {
    if (!SpriteID.__f_EMOTE_SPIN_done) { SpriteID.__f_EMOTE_SPIN_done = true; SpriteID.__f_EMOTE_SPIN = 714; }
    return SpriteID.__f_EMOTE_SPIN;
  }
  static set EMOTE_SPIN(v) { SpriteID.__f_EMOTE_SPIN = v; SpriteID.__f_EMOTE_SPIN_done = true; }
  static __f_EMOTE_HEADBANG_done = false;
  static get EMOTE_HEADBANG() {
    if (!SpriteID.__f_EMOTE_HEADBANG_done) { SpriteID.__f_EMOTE_HEADBANG_done = true; SpriteID.__f_EMOTE_HEADBANG = 715; }
    return SpriteID.__f_EMOTE_HEADBANG;
  }
  static set EMOTE_HEADBANG(v) { SpriteID.__f_EMOTE_HEADBANG = v; SpriteID.__f_EMOTE_HEADBANG_done = true; }
  static __f_EMOTE_JUMP_FOR_JOY_done = false;
  static get EMOTE_JUMP_FOR_JOY() {
    if (!SpriteID.__f_EMOTE_JUMP_FOR_JOY_done) { SpriteID.__f_EMOTE_JUMP_FOR_JOY_done = true; SpriteID.__f_EMOTE_JUMP_FOR_JOY = 716; }
    return SpriteID.__f_EMOTE_JUMP_FOR_JOY;
  }
  static set EMOTE_JUMP_FOR_JOY(v) { SpriteID.__f_EMOTE_JUMP_FOR_JOY = v; SpriteID.__f_EMOTE_JUMP_FOR_JOY_done = true; }
  static __f_EMOTE_RASPBERRY_done = false;
  static get EMOTE_RASPBERRY() {
    if (!SpriteID.__f_EMOTE_RASPBERRY_done) { SpriteID.__f_EMOTE_RASPBERRY_done = true; SpriteID.__f_EMOTE_RASPBERRY = 717; }
    return SpriteID.__f_EMOTE_RASPBERRY;
  }
  static set EMOTE_RASPBERRY(v) { SpriteID.__f_EMOTE_RASPBERRY = v; SpriteID.__f_EMOTE_RASPBERRY_done = true; }
  static __f_EMOTE_YAWN_done = false;
  static get EMOTE_YAWN() {
    if (!SpriteID.__f_EMOTE_YAWN_done) { SpriteID.__f_EMOTE_YAWN_done = true; SpriteID.__f_EMOTE_YAWN = 718; }
    return SpriteID.__f_EMOTE_YAWN;
  }
  static set EMOTE_YAWN(v) { SpriteID.__f_EMOTE_YAWN = v; SpriteID.__f_EMOTE_YAWN_done = true; }
  static __f_EMOTE_SALUTE_done = false;
  static get EMOTE_SALUTE() {
    if (!SpriteID.__f_EMOTE_SALUTE_done) { SpriteID.__f_EMOTE_SALUTE_done = true; SpriteID.__f_EMOTE_SALUTE = 719; }
    return SpriteID.__f_EMOTE_SALUTE;
  }
  static set EMOTE_SALUTE(v) { SpriteID.__f_EMOTE_SALUTE = v; SpriteID.__f_EMOTE_SALUTE_done = true; }
  static __f_EMOTE_SHRUG_done = false;
  static get EMOTE_SHRUG() {
    if (!SpriteID.__f_EMOTE_SHRUG_done) { SpriteID.__f_EMOTE_SHRUG_done = true; SpriteID.__f_EMOTE_SHRUG = 720; }
    return SpriteID.__f_EMOTE_SHRUG;
  }
  static set EMOTE_SHRUG(v) { SpriteID.__f_EMOTE_SHRUG = v; SpriteID.__f_EMOTE_SHRUG_done = true; }
  static __f_EMOTE_BLOW_KISS_done = false;
  static get EMOTE_BLOW_KISS() {
    if (!SpriteID.__f_EMOTE_BLOW_KISS_done) { SpriteID.__f_EMOTE_BLOW_KISS_done = true; SpriteID.__f_EMOTE_BLOW_KISS = 721; }
    return SpriteID.__f_EMOTE_BLOW_KISS;
  }
  static set EMOTE_BLOW_KISS(v) { SpriteID.__f_EMOTE_BLOW_KISS = v; SpriteID.__f_EMOTE_BLOW_KISS_done = true; }
  static __f_EMOTE_GLASS_BOX_done = false;
  static get EMOTE_GLASS_BOX() {
    if (!SpriteID.__f_EMOTE_GLASS_BOX_done) { SpriteID.__f_EMOTE_GLASS_BOX_done = true; SpriteID.__f_EMOTE_GLASS_BOX = 722; }
    return SpriteID.__f_EMOTE_GLASS_BOX;
  }
  static set EMOTE_GLASS_BOX(v) { SpriteID.__f_EMOTE_GLASS_BOX = v; SpriteID.__f_EMOTE_GLASS_BOX_done = true; }
  static __f_EMOTE_CLIMB_ROPE_done = false;
  static get EMOTE_CLIMB_ROPE() {
    if (!SpriteID.__f_EMOTE_CLIMB_ROPE_done) { SpriteID.__f_EMOTE_CLIMB_ROPE_done = true; SpriteID.__f_EMOTE_CLIMB_ROPE = 723; }
    return SpriteID.__f_EMOTE_CLIMB_ROPE;
  }
  static set EMOTE_CLIMB_ROPE(v) { SpriteID.__f_EMOTE_CLIMB_ROPE = v; SpriteID.__f_EMOTE_CLIMB_ROPE_done = true; }
  static __f_EMOTE_LEAN_done = false;
  static get EMOTE_LEAN() {
    if (!SpriteID.__f_EMOTE_LEAN_done) { SpriteID.__f_EMOTE_LEAN_done = true; SpriteID.__f_EMOTE_LEAN = 724; }
    return SpriteID.__f_EMOTE_LEAN;
  }
  static set EMOTE_LEAN(v) { SpriteID.__f_EMOTE_LEAN = v; SpriteID.__f_EMOTE_LEAN_done = true; }
  static __f_EMOTE_GLASS_WALL_done = false;
  static get EMOTE_GLASS_WALL() {
    if (!SpriteID.__f_EMOTE_GLASS_WALL_done) { SpriteID.__f_EMOTE_GLASS_WALL_done = true; SpriteID.__f_EMOTE_GLASS_WALL = 725; }
    return SpriteID.__f_EMOTE_GLASS_WALL;
  }
  static set EMOTE_GLASS_WALL(v) { SpriteID.__f_EMOTE_GLASS_WALL = v; SpriteID.__f_EMOTE_GLASS_WALL_done = true; }
  static __f_EMOTE_GOBLIN_BOW_done = false;
  static get EMOTE_GOBLIN_BOW() {
    if (!SpriteID.__f_EMOTE_GOBLIN_BOW_done) { SpriteID.__f_EMOTE_GOBLIN_BOW_done = true; SpriteID.__f_EMOTE_GOBLIN_BOW = 726; }
    return SpriteID.__f_EMOTE_GOBLIN_BOW;
  }
  static set EMOTE_GOBLIN_BOW(v) { SpriteID.__f_EMOTE_GOBLIN_BOW = v; SpriteID.__f_EMOTE_GOBLIN_BOW_done = true; }
  static __f_EMOTE_GOBLIN_SALUTE_done = false;
  static get EMOTE_GOBLIN_SALUTE() {
    if (!SpriteID.__f_EMOTE_GOBLIN_SALUTE_done) { SpriteID.__f_EMOTE_GOBLIN_SALUTE_done = true; SpriteID.__f_EMOTE_GOBLIN_SALUTE = 727; }
    return SpriteID.__f_EMOTE_GOBLIN_SALUTE;
  }
  static set EMOTE_GOBLIN_SALUTE(v) { SpriteID.__f_EMOTE_GOBLIN_SALUTE = v; SpriteID.__f_EMOTE_GOBLIN_SALUTE_done = true; }
  static __f_EMOTE_SCARED_done = false;
  static get EMOTE_SCARED() {
    if (!SpriteID.__f_EMOTE_SCARED_done) { SpriteID.__f_EMOTE_SCARED_done = true; SpriteID.__f_EMOTE_SCARED = 728; }
    return SpriteID.__f_EMOTE_SCARED;
  }
  static set EMOTE_SCARED(v) { SpriteID.__f_EMOTE_SCARED = v; SpriteID.__f_EMOTE_SCARED_done = true; }
  static __f_EMOTE_SLAP_HEAD_done = false;
  static get EMOTE_SLAP_HEAD() {
    if (!SpriteID.__f_EMOTE_SLAP_HEAD_done) { SpriteID.__f_EMOTE_SLAP_HEAD_done = true; SpriteID.__f_EMOTE_SLAP_HEAD = 729; }
    return SpriteID.__f_EMOTE_SLAP_HEAD;
  }
  static set EMOTE_SLAP_HEAD(v) { SpriteID.__f_EMOTE_SLAP_HEAD = v; SpriteID.__f_EMOTE_SLAP_HEAD_done = true; }
  static __f_EMOTE_STAMP_done = false;
  static get EMOTE_STAMP() {
    if (!SpriteID.__f_EMOTE_STAMP_done) { SpriteID.__f_EMOTE_STAMP_done = true; SpriteID.__f_EMOTE_STAMP = 730; }
    return SpriteID.__f_EMOTE_STAMP;
  }
  static set EMOTE_STAMP(v) { SpriteID.__f_EMOTE_STAMP = v; SpriteID.__f_EMOTE_STAMP_done = true; }
  static __f_EMOTE_FLAP_done = false;
  static get EMOTE_FLAP() {
    if (!SpriteID.__f_EMOTE_FLAP_done) { SpriteID.__f_EMOTE_FLAP_done = true; SpriteID.__f_EMOTE_FLAP = 731; }
    return SpriteID.__f_EMOTE_FLAP;
  }
  static set EMOTE_FLAP(v) { SpriteID.__f_EMOTE_FLAP = v; SpriteID.__f_EMOTE_FLAP_done = true; }
  static __f_EMOTE_IDEA_done = false;
  static get EMOTE_IDEA() {
    if (!SpriteID.__f_EMOTE_IDEA_done) { SpriteID.__f_EMOTE_IDEA_done = true; SpriteID.__f_EMOTE_IDEA = 732; }
    return SpriteID.__f_EMOTE_IDEA;
  }
  static set EMOTE_IDEA(v) { SpriteID.__f_EMOTE_IDEA = v; SpriteID.__f_EMOTE_IDEA_done = true; }
  static __f_EMOTE_ZOMBIE_WALK_done = false;
  static get EMOTE_ZOMBIE_WALK() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_WALK_done) { SpriteID.__f_EMOTE_ZOMBIE_WALK_done = true; SpriteID.__f_EMOTE_ZOMBIE_WALK = 733; }
    return SpriteID.__f_EMOTE_ZOMBIE_WALK;
  }
  static set EMOTE_ZOMBIE_WALK(v) { SpriteID.__f_EMOTE_ZOMBIE_WALK = v; SpriteID.__f_EMOTE_ZOMBIE_WALK_done = true; }
  static __f_EMOTE_ZOMBIE_DANCE_done = false;
  static get EMOTE_ZOMBIE_DANCE() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_DANCE_done) { SpriteID.__f_EMOTE_ZOMBIE_DANCE_done = true; SpriteID.__f_EMOTE_ZOMBIE_DANCE = 734; }
    return SpriteID.__f_EMOTE_ZOMBIE_DANCE;
  }
  static set EMOTE_ZOMBIE_DANCE(v) { SpriteID.__f_EMOTE_ZOMBIE_DANCE = v; SpriteID.__f_EMOTE_ZOMBIE_DANCE_done = true; }
  static __f_EMOTE_RABBIT_HOP_done = false;
  static get EMOTE_RABBIT_HOP() {
    if (!SpriteID.__f_EMOTE_RABBIT_HOP_done) { SpriteID.__f_EMOTE_RABBIT_HOP_done = true; SpriteID.__f_EMOTE_RABBIT_HOP = 735; }
    return SpriteID.__f_EMOTE_RABBIT_HOP;
  }
  static set EMOTE_RABBIT_HOP(v) { SpriteID.__f_EMOTE_RABBIT_HOP = v; SpriteID.__f_EMOTE_RABBIT_HOP_done = true; }
  static __f_EMOTE_SKILLCAPE_done = false;
  static get EMOTE_SKILLCAPE() {
    if (!SpriteID.__f_EMOTE_SKILLCAPE_done) { SpriteID.__f_EMOTE_SKILLCAPE_done = true; SpriteID.__f_EMOTE_SKILLCAPE = 736; }
    return SpriteID.__f_EMOTE_SKILLCAPE;
  }
  static set EMOTE_SKILLCAPE(v) { SpriteID.__f_EMOTE_SKILLCAPE = v; SpriteID.__f_EMOTE_SKILLCAPE_done = true; }
  static __f_EMOTE_ZOMBIE_HAND_done = false;
  static get EMOTE_ZOMBIE_HAND() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_HAND_done) { SpriteID.__f_EMOTE_ZOMBIE_HAND_done = true; SpriteID.__f_EMOTE_ZOMBIE_HAND = 737; }
    return SpriteID.__f_EMOTE_ZOMBIE_HAND;
  }
  static set EMOTE_ZOMBIE_HAND(v) { SpriteID.__f_EMOTE_ZOMBIE_HAND = v; SpriteID.__f_EMOTE_ZOMBIE_HAND_done = true; }
  static __f_EMOTE_AIR_GUITAR_done = false;
  static get EMOTE_AIR_GUITAR() {
    if (!SpriteID.__f_EMOTE_AIR_GUITAR_done) { SpriteID.__f_EMOTE_AIR_GUITAR_done = true; SpriteID.__f_EMOTE_AIR_GUITAR = 738; }
    return SpriteID.__f_EMOTE_AIR_GUITAR;
  }
  static set EMOTE_AIR_GUITAR(v) { SpriteID.__f_EMOTE_AIR_GUITAR = v; SpriteID.__f_EMOTE_AIR_GUITAR_done = true; }
  static __f_EMOTE_JOG_done = false;
  static get EMOTE_JOG() {
    if (!SpriteID.__f_EMOTE_JOG_done) { SpriteID.__f_EMOTE_JOG_done = true; SpriteID.__f_EMOTE_JOG = 739; }
    return SpriteID.__f_EMOTE_JOG;
  }
  static set EMOTE_JOG(v) { SpriteID.__f_EMOTE_JOG = v; SpriteID.__f_EMOTE_JOG_done = true; }
  static __f_EMOTE_SHRUG_LOCKED_done = false;
  static get EMOTE_SHRUG_LOCKED() {
    if (!SpriteID.__f_EMOTE_SHRUG_LOCKED_done) { SpriteID.__f_EMOTE_SHRUG_LOCKED_done = true; SpriteID.__f_EMOTE_SHRUG_LOCKED = 740; }
    return SpriteID.__f_EMOTE_SHRUG_LOCKED;
  }
  static set EMOTE_SHRUG_LOCKED(v) { SpriteID.__f_EMOTE_SHRUG_LOCKED = v; SpriteID.__f_EMOTE_SHRUG_LOCKED_done = true; }
  static __f_EMOTE_BLOW_KISS_LOCKED_done = false;
  static get EMOTE_BLOW_KISS_LOCKED() {
    if (!SpriteID.__f_EMOTE_BLOW_KISS_LOCKED_done) { SpriteID.__f_EMOTE_BLOW_KISS_LOCKED_done = true; SpriteID.__f_EMOTE_BLOW_KISS_LOCKED = 741; }
    return SpriteID.__f_EMOTE_BLOW_KISS_LOCKED;
  }
  static set EMOTE_BLOW_KISS_LOCKED(v) { SpriteID.__f_EMOTE_BLOW_KISS_LOCKED = v; SpriteID.__f_EMOTE_BLOW_KISS_LOCKED_done = true; }
  static __f_EMOTE_GLASS_BOX_LOCKED_done = false;
  static get EMOTE_GLASS_BOX_LOCKED() {
    if (!SpriteID.__f_EMOTE_GLASS_BOX_LOCKED_done) { SpriteID.__f_EMOTE_GLASS_BOX_LOCKED_done = true; SpriteID.__f_EMOTE_GLASS_BOX_LOCKED = 742; }
    return SpriteID.__f_EMOTE_GLASS_BOX_LOCKED;
  }
  static set EMOTE_GLASS_BOX_LOCKED(v) { SpriteID.__f_EMOTE_GLASS_BOX_LOCKED = v; SpriteID.__f_EMOTE_GLASS_BOX_LOCKED_done = true; }
  static __f_EMOTE_CLIMB_ROPE_LOCKED_done = false;
  static get EMOTE_CLIMB_ROPE_LOCKED() {
    if (!SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED_done) { SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED_done = true; SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED = 743; }
    return SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED;
  }
  static set EMOTE_CLIMB_ROPE_LOCKED(v) { SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED = v; SpriteID.__f_EMOTE_CLIMB_ROPE_LOCKED_done = true; }
  static __f_EMOTE_LEAN_LOCKED_done = false;
  static get EMOTE_LEAN_LOCKED() {
    if (!SpriteID.__f_EMOTE_LEAN_LOCKED_done) { SpriteID.__f_EMOTE_LEAN_LOCKED_done = true; SpriteID.__f_EMOTE_LEAN_LOCKED = 744; }
    return SpriteID.__f_EMOTE_LEAN_LOCKED;
  }
  static set EMOTE_LEAN_LOCKED(v) { SpriteID.__f_EMOTE_LEAN_LOCKED = v; SpriteID.__f_EMOTE_LEAN_LOCKED_done = true; }
  static __f_EMOTE_GLASS_WALL_LOCKED_done = false;
  static get EMOTE_GLASS_WALL_LOCKED() {
    if (!SpriteID.__f_EMOTE_GLASS_WALL_LOCKED_done) { SpriteID.__f_EMOTE_GLASS_WALL_LOCKED_done = true; SpriteID.__f_EMOTE_GLASS_WALL_LOCKED = 745; }
    return SpriteID.__f_EMOTE_GLASS_WALL_LOCKED;
  }
  static set EMOTE_GLASS_WALL_LOCKED(v) { SpriteID.__f_EMOTE_GLASS_WALL_LOCKED = v; SpriteID.__f_EMOTE_GLASS_WALL_LOCKED_done = true; }
  static __f_EMOTE_GOBLIN_BOW_LOCKED_done = false;
  static get EMOTE_GOBLIN_BOW_LOCKED() {
    if (!SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED_done) { SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED_done = true; SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED = 746; }
    return SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED;
  }
  static set EMOTE_GOBLIN_BOW_LOCKED(v) { SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED = v; SpriteID.__f_EMOTE_GOBLIN_BOW_LOCKED_done = true; }
  static __f_EMOTE_GOBLIN_SALUTE_LOCKED_done = false;
  static get EMOTE_GOBLIN_SALUTE_LOCKED() {
    if (!SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED_done) { SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED_done = true; SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED = 747; }
    return SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED;
  }
  static set EMOTE_GOBLIN_SALUTE_LOCKED(v) { SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED = v; SpriteID.__f_EMOTE_GOBLIN_SALUTE_LOCKED_done = true; }
  static __f_EMOTE_SCARED_LOCKED_done = false;
  static get EMOTE_SCARED_LOCKED() {
    if (!SpriteID.__f_EMOTE_SCARED_LOCKED_done) { SpriteID.__f_EMOTE_SCARED_LOCKED_done = true; SpriteID.__f_EMOTE_SCARED_LOCKED = 748; }
    return SpriteID.__f_EMOTE_SCARED_LOCKED;
  }
  static set EMOTE_SCARED_LOCKED(v) { SpriteID.__f_EMOTE_SCARED_LOCKED = v; SpriteID.__f_EMOTE_SCARED_LOCKED_done = true; }
  static __f_EMOTE_SLAP_HEAD_LOCKED_done = false;
  static get EMOTE_SLAP_HEAD_LOCKED() {
    if (!SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED_done) { SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED_done = true; SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED = 749; }
    return SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED;
  }
  static set EMOTE_SLAP_HEAD_LOCKED(v) { SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED = v; SpriteID.__f_EMOTE_SLAP_HEAD_LOCKED_done = true; }
  static __f_EMOTE_STAMP_LOCKED_done = false;
  static get EMOTE_STAMP_LOCKED() {
    if (!SpriteID.__f_EMOTE_STAMP_LOCKED_done) { SpriteID.__f_EMOTE_STAMP_LOCKED_done = true; SpriteID.__f_EMOTE_STAMP_LOCKED = 750; }
    return SpriteID.__f_EMOTE_STAMP_LOCKED;
  }
  static set EMOTE_STAMP_LOCKED(v) { SpriteID.__f_EMOTE_STAMP_LOCKED = v; SpriteID.__f_EMOTE_STAMP_LOCKED_done = true; }
  static __f_EMOTE_FLAP_LOCKED_done = false;
  static get EMOTE_FLAP_LOCKED() {
    if (!SpriteID.__f_EMOTE_FLAP_LOCKED_done) { SpriteID.__f_EMOTE_FLAP_LOCKED_done = true; SpriteID.__f_EMOTE_FLAP_LOCKED = 751; }
    return SpriteID.__f_EMOTE_FLAP_LOCKED;
  }
  static set EMOTE_FLAP_LOCKED(v) { SpriteID.__f_EMOTE_FLAP_LOCKED = v; SpriteID.__f_EMOTE_FLAP_LOCKED_done = true; }
  static __f_EMOTE_IDEA_LOCKED_done = false;
  static get EMOTE_IDEA_LOCKED() {
    if (!SpriteID.__f_EMOTE_IDEA_LOCKED_done) { SpriteID.__f_EMOTE_IDEA_LOCKED_done = true; SpriteID.__f_EMOTE_IDEA_LOCKED = 752; }
    return SpriteID.__f_EMOTE_IDEA_LOCKED;
  }
  static set EMOTE_IDEA_LOCKED(v) { SpriteID.__f_EMOTE_IDEA_LOCKED = v; SpriteID.__f_EMOTE_IDEA_LOCKED_done = true; }
  static __f_EMOTE_ZOMBIE_WALK_LOCKED_done = false;
  static get EMOTE_ZOMBIE_WALK_LOCKED() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED_done) { SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED_done = true; SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED = 753; }
    return SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED;
  }
  static set EMOTE_ZOMBIE_WALK_LOCKED(v) { SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED = v; SpriteID.__f_EMOTE_ZOMBIE_WALK_LOCKED_done = true; }
  static __f_EMOTE_ZOMBIE_DANCE_LOCKED_done = false;
  static get EMOTE_ZOMBIE_DANCE_LOCKED() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED_done) { SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED_done = true; SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED = 754; }
    return SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED;
  }
  static set EMOTE_ZOMBIE_DANCE_LOCKED(v) { SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED = v; SpriteID.__f_EMOTE_ZOMBIE_DANCE_LOCKED_done = true; }
  static __f_EMOTE_RABBIT_HOP_LOCKED_done = false;
  static get EMOTE_RABBIT_HOP_LOCKED() {
    if (!SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED_done) { SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED_done = true; SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED = 755; }
    return SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED;
  }
  static set EMOTE_RABBIT_HOP_LOCKED(v) { SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED = v; SpriteID.__f_EMOTE_RABBIT_HOP_LOCKED_done = true; }
  static __f_EMOTE_SKILLCAPE_LOCKED_done = false;
  static get EMOTE_SKILLCAPE_LOCKED() {
    if (!SpriteID.__f_EMOTE_SKILLCAPE_LOCKED_done) { SpriteID.__f_EMOTE_SKILLCAPE_LOCKED_done = true; SpriteID.__f_EMOTE_SKILLCAPE_LOCKED = 756; }
    return SpriteID.__f_EMOTE_SKILLCAPE_LOCKED;
  }
  static set EMOTE_SKILLCAPE_LOCKED(v) { SpriteID.__f_EMOTE_SKILLCAPE_LOCKED = v; SpriteID.__f_EMOTE_SKILLCAPE_LOCKED_done = true; }
  static __f_EMOTE_ZOMBIE_HAND_LOCKED_done = false;
  static get EMOTE_ZOMBIE_HAND_LOCKED() {
    if (!SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED_done) { SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED_done = true; SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED = 757; }
    return SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED;
  }
  static set EMOTE_ZOMBIE_HAND_LOCKED(v) { SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED = v; SpriteID.__f_EMOTE_ZOMBIE_HAND_LOCKED_done = true; }
  static __f_EMOTE_AIR_GUITAR_LOCKED_done = false;
  static get EMOTE_AIR_GUITAR_LOCKED() {
    if (!SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED_done) { SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED_done = true; SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED = 758; }
    return SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED;
  }
  static set EMOTE_AIR_GUITAR_LOCKED(v) { SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED = v; SpriteID.__f_EMOTE_AIR_GUITAR_LOCKED_done = true; }
  static __f_EMOTE_JOG_LOCKED_done = false;
  static get EMOTE_JOG_LOCKED() {
    if (!SpriteID.__f_EMOTE_JOG_LOCKED_done) { SpriteID.__f_EMOTE_JOG_LOCKED_done = true; SpriteID.__f_EMOTE_JOG_LOCKED = 759; }
    return SpriteID.__f_EMOTE_JOG_LOCKED;
  }
  static set EMOTE_JOG_LOCKED(v) { SpriteID.__f_EMOTE_JOG_LOCKED = v; SpriteID.__f_EMOTE_JOG_LOCKED_done = true; }
  static __f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD_done = false;
  static get COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD() {
    if (!SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD_done) { SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD_done = true; SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD = 760; }
    return SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD;
  }
  static set COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD(v) { SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD = v; SpriteID.__f_COMBAT_STYLE_DEFENSIVE_CASTING_SHIELD_done = true; }
  static __f_OPTIONS_SQUARE_BUTTON_done = false;
  static get OPTIONS_SQUARE_BUTTON() {
    if (!SpriteID.__f_OPTIONS_SQUARE_BUTTON_done) { SpriteID.__f_OPTIONS_SQUARE_BUTTON_done = true; SpriteID.__f_OPTIONS_SQUARE_BUTTON = 761; }
    return SpriteID.__f_OPTIONS_SQUARE_BUTTON;
  }
  static set OPTIONS_SQUARE_BUTTON(v) { SpriteID.__f_OPTIONS_SQUARE_BUTTON = v; SpriteID.__f_OPTIONS_SQUARE_BUTTON_done = true; }
  static __f_OPTIONS_SQUARE_BUTTON_SELECTED_done = false;
  static get OPTIONS_SQUARE_BUTTON_SELECTED() {
    if (!SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED_done) { SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED_done = true; SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED = 762; }
    return SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED;
  }
  static set OPTIONS_SQUARE_BUTTON_SELECTED(v) { SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED = v; SpriteID.__f_OPTIONS_SQUARE_BUTTON_SELECTED_done = true; }
  static __f_TEXTURE_FALLING_SNOW_EFFECT_done = false;
  static get TEXTURE_FALLING_SNOW_EFFECT() {
    if (!SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT_done) { SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT_done = true; SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT = 763; }
    return SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT;
  }
  static set TEXTURE_FALLING_SNOW_EFFECT(v) { SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT = v; SpriteID.__f_TEXTURE_FALLING_SNOW_EFFECT_done = true; }
  static __f_BARBARIAN_ASSAULT_WAVE_ICON_done = false;
  static get BARBARIAN_ASSAULT_WAVE_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON = 765; }
    return SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON;
  }
  static set BARBARIAN_ASSAULT_WAVE_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_WAVE_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_EAR_ICON_done = false;
  static get BARBARIAN_ASSAULT_EAR_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON = 766; }
    return SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON;
  }
  static set BARBARIAN_ASSAULT_EAR_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_EAR_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_MOUTH_ICON_done = false;
  static get BARBARIAN_ASSAULT_MOUTH_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON = 767; }
    return SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON;
  }
  static set BARBARIAN_ASSAULT_MOUTH_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_MOUTH_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON_done = false;
  static get BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON = 768; }
    return SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON;
  }
  static set BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_ATTACKER_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON_done = false;
  static get BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON = 769; }
    return SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON;
  }
  static set BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_DEFENDER_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON_done = false;
  static get BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON = 770; }
    return SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON;
  }
  static set BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_COLLECTOR_ICON_done = true; }
  static __f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON_done = false;
  static get BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON() {
    if (!SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON_done) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON_done = true; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON = 771; }
    return SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON;
  }
  static set BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON(v) { SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON = v; SpriteID.__f_BARBARIAN_ASSAULT_HORN_FOR_HEALER_ICON_done = true; }
  static __f_UNKNOWN_ARROW_RIGHT_YELLOW_done = false;
  static get UNKNOWN_ARROW_RIGHT_YELLOW() {
    if (!SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW_done) { SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW_done = true; SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW = 772; }
    return SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW;
  }
  static set UNKNOWN_ARROW_RIGHT_YELLOW(v) { SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW = v; SpriteID.__f_UNKNOWN_ARROW_RIGHT_YELLOW_done = true; }
  static __f_SCROLLBAR_ARROW_UP_done = false;
  static get SCROLLBAR_ARROW_UP() {
    if (!SpriteID.__f_SCROLLBAR_ARROW_UP_done) { SpriteID.__f_SCROLLBAR_ARROW_UP_done = true; SpriteID.__f_SCROLLBAR_ARROW_UP = 773; }
    return SpriteID.__f_SCROLLBAR_ARROW_UP;
  }
  static set SCROLLBAR_ARROW_UP(v) { SpriteID.__f_SCROLLBAR_ARROW_UP = v; SpriteID.__f_SCROLLBAR_ARROW_UP_done = true; }
  static __f_RS2_TAB_COMBAT_done = false;
  static get RS2_TAB_COMBAT() {
    if (!SpriteID.__f_RS2_TAB_COMBAT_done) { SpriteID.__f_RS2_TAB_COMBAT_done = true; SpriteID.__f_RS2_TAB_COMBAT = 774; }
    return SpriteID.__f_RS2_TAB_COMBAT;
  }
  static set RS2_TAB_COMBAT(v) { SpriteID.__f_RS2_TAB_COMBAT = v; SpriteID.__f_RS2_TAB_COMBAT_done = true; }
  static __f_RS2_TAB_STATS_done = false;
  static get RS2_TAB_STATS() {
    if (!SpriteID.__f_RS2_TAB_STATS_done) { SpriteID.__f_RS2_TAB_STATS_done = true; SpriteID.__f_RS2_TAB_STATS = 775; }
    return SpriteID.__f_RS2_TAB_STATS;
  }
  static set RS2_TAB_STATS(v) { SpriteID.__f_RS2_TAB_STATS = v; SpriteID.__f_RS2_TAB_STATS_done = true; }
  static __f_TAB_QUESTS_done = false;
  static get TAB_QUESTS() {
    if (!SpriteID.__f_TAB_QUESTS_done) { SpriteID.__f_TAB_QUESTS_done = true; SpriteID.__f_TAB_QUESTS = 776; }
    return SpriteID.__f_TAB_QUESTS;
  }
  static set TAB_QUESTS(v) { SpriteID.__f_TAB_QUESTS = v; SpriteID.__f_TAB_QUESTS_done = true; }
  static __f_RS2_TAB_INVENTORY_done = false;
  static get RS2_TAB_INVENTORY() {
    if (!SpriteID.__f_RS2_TAB_INVENTORY_done) { SpriteID.__f_RS2_TAB_INVENTORY_done = true; SpriteID.__f_RS2_TAB_INVENTORY = 777; }
    return SpriteID.__f_RS2_TAB_INVENTORY;
  }
  static set RS2_TAB_INVENTORY(v) { SpriteID.__f_RS2_TAB_INVENTORY = v; SpriteID.__f_RS2_TAB_INVENTORY_done = true; }
  static __f_RS2_TAB_EQUIPMENT_done = false;
  static get RS2_TAB_EQUIPMENT() {
    if (!SpriteID.__f_RS2_TAB_EQUIPMENT_done) { SpriteID.__f_RS2_TAB_EQUIPMENT_done = true; SpriteID.__f_RS2_TAB_EQUIPMENT = 778; }
    return SpriteID.__f_RS2_TAB_EQUIPMENT;
  }
  static set RS2_TAB_EQUIPMENT(v) { SpriteID.__f_RS2_TAB_EQUIPMENT = v; SpriteID.__f_RS2_TAB_EQUIPMENT_done = true; }
  static __f_TAB_PRAYER_done = false;
  static get TAB_PRAYER() {
    if (!SpriteID.__f_TAB_PRAYER_done) { SpriteID.__f_TAB_PRAYER_done = true; SpriteID.__f_TAB_PRAYER = 779; }
    return SpriteID.__f_TAB_PRAYER;
  }
  static set TAB_PRAYER(v) { SpriteID.__f_TAB_PRAYER = v; SpriteID.__f_TAB_PRAYER_done = true; }
  static __f_TAB_MAGIC_done = false;
  static get TAB_MAGIC() {
    if (!SpriteID.__f_TAB_MAGIC_done) { SpriteID.__f_TAB_MAGIC_done = true; SpriteID.__f_TAB_MAGIC = 780; }
    return SpriteID.__f_TAB_MAGIC;
  }
  static set TAB_MAGIC(v) { SpriteID.__f_TAB_MAGIC = v; SpriteID.__f_TAB_MAGIC_done = true; }
  static __f_RS2_TAB_FRIENDS_CHAT_done = false;
  static get RS2_TAB_FRIENDS_CHAT() {
    if (!SpriteID.__f_RS2_TAB_FRIENDS_CHAT_done) { SpriteID.__f_RS2_TAB_FRIENDS_CHAT_done = true; SpriteID.__f_RS2_TAB_FRIENDS_CHAT = 781; }
    return SpriteID.__f_RS2_TAB_FRIENDS_CHAT;
  }
  static set RS2_TAB_FRIENDS_CHAT(v) { SpriteID.__f_RS2_TAB_FRIENDS_CHAT = v; SpriteID.__f_RS2_TAB_FRIENDS_CHAT_done = true; }
  static __f_TAB_FRIENDS_done = false;
  static get TAB_FRIENDS() {
    if (!SpriteID.__f_TAB_FRIENDS_done) { SpriteID.__f_TAB_FRIENDS_done = true; SpriteID.__f_TAB_FRIENDS = 782; }
    return SpriteID.__f_TAB_FRIENDS;
  }
  static set TAB_FRIENDS(v) { SpriteID.__f_TAB_FRIENDS = v; SpriteID.__f_TAB_FRIENDS_done = true; }
  static __f_TAB_IGNORES_done = false;
  static get TAB_IGNORES() {
    if (!SpriteID.__f_TAB_IGNORES_done) { SpriteID.__f_TAB_IGNORES_done = true; SpriteID.__f_TAB_IGNORES = 783; }
    return SpriteID.__f_TAB_IGNORES;
  }
  static set TAB_IGNORES(v) { SpriteID.__f_TAB_IGNORES = v; SpriteID.__f_TAB_IGNORES_done = true; }
  static __f_RS2_TAB_LOGOUT_done = false;
  static get RS2_TAB_LOGOUT() {
    if (!SpriteID.__f_RS2_TAB_LOGOUT_done) { SpriteID.__f_RS2_TAB_LOGOUT_done = true; SpriteID.__f_RS2_TAB_LOGOUT = 784; }
    return SpriteID.__f_RS2_TAB_LOGOUT;
  }
  static set RS2_TAB_LOGOUT(v) { SpriteID.__f_RS2_TAB_LOGOUT = v; SpriteID.__f_RS2_TAB_LOGOUT_done = true; }
  static __f_RS2_TAB_OPTIONS_done = false;
  static get RS2_TAB_OPTIONS() {
    if (!SpriteID.__f_RS2_TAB_OPTIONS_done) { SpriteID.__f_RS2_TAB_OPTIONS_done = true; SpriteID.__f_RS2_TAB_OPTIONS = 785; }
    return SpriteID.__f_RS2_TAB_OPTIONS;
  }
  static set RS2_TAB_OPTIONS(v) { SpriteID.__f_RS2_TAB_OPTIONS = v; SpriteID.__f_RS2_TAB_OPTIONS_done = true; }
  static __f_RS2_TAB_EMOTES_done = false;
  static get RS2_TAB_EMOTES() {
    if (!SpriteID.__f_RS2_TAB_EMOTES_done) { SpriteID.__f_RS2_TAB_EMOTES_done = true; SpriteID.__f_RS2_TAB_EMOTES = 786; }
    return SpriteID.__f_RS2_TAB_EMOTES;
  }
  static set RS2_TAB_EMOTES(v) { SpriteID.__f_RS2_TAB_EMOTES = v; SpriteID.__f_RS2_TAB_EMOTES_done = true; }
  static __f_RS2_TAB_MUSIC_done = false;
  static get RS2_TAB_MUSIC() {
    if (!SpriteID.__f_RS2_TAB_MUSIC_done) { SpriteID.__f_RS2_TAB_MUSIC_done = true; SpriteID.__f_RS2_TAB_MUSIC = 787; }
    return SpriteID.__f_RS2_TAB_MUSIC;
  }
  static set RS2_TAB_MUSIC(v) { SpriteID.__f_RS2_TAB_MUSIC = v; SpriteID.__f_RS2_TAB_MUSIC_done = true; }
  static __f_SCROLLBAR_ARROW_DOWN_done = false;
  static get SCROLLBAR_ARROW_DOWN() {
    if (!SpriteID.__f_SCROLLBAR_ARROW_DOWN_done) { SpriteID.__f_SCROLLBAR_ARROW_DOWN_done = true; SpriteID.__f_SCROLLBAR_ARROW_DOWN = 788; }
    return SpriteID.__f_SCROLLBAR_ARROW_DOWN;
  }
  static set SCROLLBAR_ARROW_DOWN(v) { SpriteID.__f_SCROLLBAR_ARROW_DOWN = v; SpriteID.__f_SCROLLBAR_ARROW_DOWN_done = true; }
  static __f_SCROLLBAR_THUMB_TOP_done = false;
  static get SCROLLBAR_THUMB_TOP() {
    if (!SpriteID.__f_SCROLLBAR_THUMB_TOP_done) { SpriteID.__f_SCROLLBAR_THUMB_TOP_done = true; SpriteID.__f_SCROLLBAR_THUMB_TOP = 789; }
    return SpriteID.__f_SCROLLBAR_THUMB_TOP;
  }
  static set SCROLLBAR_THUMB_TOP(v) { SpriteID.__f_SCROLLBAR_THUMB_TOP = v; SpriteID.__f_SCROLLBAR_THUMB_TOP_done = true; }
  static __f_SCROLLBAR_THUMB_MIDDLE_done = false;
  static get SCROLLBAR_THUMB_MIDDLE() {
    if (!SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_done) { SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_done = true; SpriteID.__f_SCROLLBAR_THUMB_MIDDLE = 790; }
    return SpriteID.__f_SCROLLBAR_THUMB_MIDDLE;
  }
  static set SCROLLBAR_THUMB_MIDDLE(v) { SpriteID.__f_SCROLLBAR_THUMB_MIDDLE = v; SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_done = true; }
  static __f_SCROLLBAR_THUMB_BOTTOM_done = false;
  static get SCROLLBAR_THUMB_BOTTOM() {
    if (!SpriteID.__f_SCROLLBAR_THUMB_BOTTOM_done) { SpriteID.__f_SCROLLBAR_THUMB_BOTTOM_done = true; SpriteID.__f_SCROLLBAR_THUMB_BOTTOM = 791; }
    return SpriteID.__f_SCROLLBAR_THUMB_BOTTOM;
  }
  static set SCROLLBAR_THUMB_BOTTOM(v) { SpriteID.__f_SCROLLBAR_THUMB_BOTTOM = v; SpriteID.__f_SCROLLBAR_THUMB_BOTTOM_done = true; }
  static __f_SCROLLBAR_THUMB_MIDDLE_DARK_done = false;
  static get SCROLLBAR_THUMB_MIDDLE_DARK() {
    if (!SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK_done) { SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK_done = true; SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK = 792; }
    return SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK;
  }
  static set SCROLLBAR_THUMB_MIDDLE_DARK(v) { SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK = v; SpriteID.__f_SCROLLBAR_THUMB_MIDDLE_DARK_done = true; }
  static __f_UNKNOWN_DECORATED_ARROW_UP_done = false;
  static get UNKNOWN_DECORATED_ARROW_UP() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP_done) { SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP_done = true; SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP = 793; }
    return SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP;
  }
  static set UNKNOWN_DECORATED_ARROW_UP(v) { SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP = v; SpriteID.__f_UNKNOWN_DECORATED_ARROW_UP_done = true; }
  static __f_UNKNOWN_DECORATED_ARROW_DOWN_done = false;
  static get UNKNOWN_DECORATED_ARROW_DOWN() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN_done) { SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN_done = true; SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN = 794; }
    return SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN;
  }
  static set UNKNOWN_DECORATED_ARROW_DOWN(v) { SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN = v; SpriteID.__f_UNKNOWN_DECORATED_ARROW_DOWN_done = true; }
  static __f_UNKNOWN_DECORATED_FRAME_TOP_done = false;
  static get UNKNOWN_DECORATED_FRAME_TOP() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP_done) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP_done = true; SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP = 795; }
    return SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP;
  }
  static set UNKNOWN_DECORATED_FRAME_TOP(v) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP = v; SpriteID.__f_UNKNOWN_DECORATED_FRAME_TOP_done = true; }
  static __f_UNKNOWN_DECORATED_FRAME_MIDDLE_done = false;
  static get UNKNOWN_DECORATED_FRAME_MIDDLE() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE_done) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE_done = true; SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE = 796; }
    return SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE;
  }
  static set UNKNOWN_DECORATED_FRAME_MIDDLE(v) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE = v; SpriteID.__f_UNKNOWN_DECORATED_FRAME_MIDDLE_done = true; }
  static __f_UNKNOWN_DECORATED_FRAME_BOTTOM_done = false;
  static get UNKNOWN_DECORATED_FRAME_BOTTOM() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM_done) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM_done = true; SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM = 797; }
    return SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM;
  }
  static set UNKNOWN_DECORATED_FRAME_BOTTOM(v) { SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM = v; SpriteID.__f_UNKNOWN_DECORATED_FRAME_BOTTOM_done = true; }
  static __f_UNKNOWN_DECORATED_MIDDLE_done = false;
  static get UNKNOWN_DECORATED_MIDDLE() {
    if (!SpriteID.__f_UNKNOWN_DECORATED_MIDDLE_done) { SpriteID.__f_UNKNOWN_DECORATED_MIDDLE_done = true; SpriteID.__f_UNKNOWN_DECORATED_MIDDLE = 798; }
    return SpriteID.__f_UNKNOWN_DECORATED_MIDDLE;
  }
  static set UNKNOWN_DECORATED_MIDDLE(v) { SpriteID.__f_UNKNOWN_DECORATED_MIDDLE = v; SpriteID.__f_UNKNOWN_DECORATED_MIDDLE_done = true; }
  static __f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_done = false;
  static get UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X() {
    if (!SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_done) { SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_done = true; SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X = 799; }
    return SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X;
  }
  static set UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X(v) { SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X = v; SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_done = true; }
  static __f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = false;
  static get UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done) { SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = true; SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED = 800; }
    return SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED;
  }
  static set UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED(v) { SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED = v; SpriteID.__f_UNKNOWN_WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED_done = true; }
  static __f_RS2_SCROLLBAR_ARROW_UP_801_done = false;
  static get RS2_SCROLLBAR_ARROW_UP_801() {
    if (!SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801_done) { SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801_done = true; SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801 = 801; }
    return SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801;
  }
  static set RS2_SCROLLBAR_ARROW_UP_801(v) { SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801 = v; SpriteID.__f_RS2_SCROLLBAR_ARROW_UP_801_done = true; }
  static __f_RS2_SCROLLBAR_ARROW_DOWN_done = false;
  static get RS2_SCROLLBAR_ARROW_DOWN() {
    if (!SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN_done) { SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN_done = true; SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN = 802; }
    return SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN;
  }
  static set RS2_SCROLLBAR_ARROW_DOWN(v) { SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN = v; SpriteID.__f_RS2_SCROLLBAR_ARROW_DOWN_done = true; }
  static __f_EMOTE_PENGUIN_SHIVER_done = false;
  static get EMOTE_PENGUIN_SHIVER() {
    if (!SpriteID.__f_EMOTE_PENGUIN_SHIVER_done) { SpriteID.__f_EMOTE_PENGUIN_SHIVER_done = true; SpriteID.__f_EMOTE_PENGUIN_SHIVER = 803; }
    return SpriteID.__f_EMOTE_PENGUIN_SHIVER;
  }
  static set EMOTE_PENGUIN_SHIVER(v) { SpriteID.__f_EMOTE_PENGUIN_SHIVER = v; SpriteID.__f_EMOTE_PENGUIN_SHIVER_done = true; }
  static __f_EMOTE_PENGUIN_SPIN_done = false;
  static get EMOTE_PENGUIN_SPIN() {
    if (!SpriteID.__f_EMOTE_PENGUIN_SPIN_done) { SpriteID.__f_EMOTE_PENGUIN_SPIN_done = true; SpriteID.__f_EMOTE_PENGUIN_SPIN = 804; }
    return SpriteID.__f_EMOTE_PENGUIN_SPIN;
  }
  static set EMOTE_PENGUIN_SPIN(v) { SpriteID.__f_EMOTE_PENGUIN_SPIN = v; SpriteID.__f_EMOTE_PENGUIN_SPIN_done = true; }
  static __f_EMOTE_PENGUIN_CLAP_done = false;
  static get EMOTE_PENGUIN_CLAP() {
    if (!SpriteID.__f_EMOTE_PENGUIN_CLAP_done) { SpriteID.__f_EMOTE_PENGUIN_CLAP_done = true; SpriteID.__f_EMOTE_PENGUIN_CLAP = 805; }
    return SpriteID.__f_EMOTE_PENGUIN_CLAP;
  }
  static set EMOTE_PENGUIN_CLAP(v) { SpriteID.__f_EMOTE_PENGUIN_CLAP = v; SpriteID.__f_EMOTE_PENGUIN_CLAP_done = true; }
  static __f_EMOTE_PENGUIN_BOW_done = false;
  static get EMOTE_PENGUIN_BOW() {
    if (!SpriteID.__f_EMOTE_PENGUIN_BOW_done) { SpriteID.__f_EMOTE_PENGUIN_BOW_done = true; SpriteID.__f_EMOTE_PENGUIN_BOW = 806; }
    return SpriteID.__f_EMOTE_PENGUIN_BOW;
  }
  static set EMOTE_PENGUIN_BOW(v) { SpriteID.__f_EMOTE_PENGUIN_BOW = v; SpriteID.__f_EMOTE_PENGUIN_BOW_done = true; }
  static __f_EMOTE_PENGUIN_CHEER_done = false;
  static get EMOTE_PENGUIN_CHEER() {
    if (!SpriteID.__f_EMOTE_PENGUIN_CHEER_done) { SpriteID.__f_EMOTE_PENGUIN_CHEER_done = true; SpriteID.__f_EMOTE_PENGUIN_CHEER = 807; }
    return SpriteID.__f_EMOTE_PENGUIN_CHEER;
  }
  static set EMOTE_PENGUIN_CHEER(v) { SpriteID.__f_EMOTE_PENGUIN_CHEER = v; SpriteID.__f_EMOTE_PENGUIN_CHEER_done = true; }
  static __f_EMOTE_PENGUIN_WAVE_done = false;
  static get EMOTE_PENGUIN_WAVE() {
    if (!SpriteID.__f_EMOTE_PENGUIN_WAVE_done) { SpriteID.__f_EMOTE_PENGUIN_WAVE_done = true; SpriteID.__f_EMOTE_PENGUIN_WAVE = 808; }
    return SpriteID.__f_EMOTE_PENGUIN_WAVE;
  }
  static set EMOTE_PENGUIN_WAVE(v) { SpriteID.__f_EMOTE_PENGUIN_WAVE = v; SpriteID.__f_EMOTE_PENGUIN_WAVE_done = true; }
  static __f_EMOTE_PENGUIN_PREEN_done = false;
  static get EMOTE_PENGUIN_PREEN() {
    if (!SpriteID.__f_EMOTE_PENGUIN_PREEN_done) { SpriteID.__f_EMOTE_PENGUIN_PREEN_done = true; SpriteID.__f_EMOTE_PENGUIN_PREEN = 809; }
    return SpriteID.__f_EMOTE_PENGUIN_PREEN;
  }
  static set EMOTE_PENGUIN_PREEN(v) { SpriteID.__f_EMOTE_PENGUIN_PREEN = v; SpriteID.__f_EMOTE_PENGUIN_PREEN_done = true; }
  static __f_EMOTE_PENGUIN_FLAP_done = false;
  static get EMOTE_PENGUIN_FLAP() {
    if (!SpriteID.__f_EMOTE_PENGUIN_FLAP_done) { SpriteID.__f_EMOTE_PENGUIN_FLAP_done = true; SpriteID.__f_EMOTE_PENGUIN_FLAP = 810; }
    return SpriteID.__f_EMOTE_PENGUIN_FLAP;
  }
  static set EMOTE_PENGUIN_FLAP(v) { SpriteID.__f_EMOTE_PENGUIN_FLAP = v; SpriteID.__f_EMOTE_PENGUIN_FLAP_done = true; }
  static __f_LOGIN_SCREEN_MUSIC_BUTTON_done = false;
  static get LOGIN_SCREEN_MUSIC_BUTTON() {
    if (!SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON_done) { SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON_done = true; SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON = 811; }
    return SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON;
  }
  static set LOGIN_SCREEN_MUSIC_BUTTON(v) { SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON = v; SpriteID.__f_LOGIN_SCREEN_MUSIC_BUTTON_done = true; }
  static __f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_done = false;
  static get SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON() {
    if (!SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_done) { SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_done = true; SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON = 812; }
    return SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON;
  }
  static set SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON(v) { SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON = v; SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_done = true; }
  static __f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED_done = false;
  static get SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED() {
    if (!SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED_done) { SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED_done = true; SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED = 813; }
    return SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED;
  }
  static set SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED(v) { SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED = v; SpriteID.__f_SLAYER_REWARDS_AND_POLL_HISTORY_BUTTON_SELECTED_done = true; }
  static __f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND_done = false;
  static get LOGIN_SCREEN_FREE_WORLD_BACKGROUND() {
    if (!SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND_done) { SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND_done = true; SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND = 814; }
    return SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND;
  }
  static set LOGIN_SCREEN_FREE_WORLD_BACKGROUND(v) { SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND = v; SpriteID.__f_LOGIN_SCREEN_FREE_WORLD_BACKGROUND_done = true; }
  static __f_LOGIN_SCREEN_REGION_USA_done = false;
  static get LOGIN_SCREEN_REGION_USA() {
    if (!SpriteID.__f_LOGIN_SCREEN_REGION_USA_done) { SpriteID.__f_LOGIN_SCREEN_REGION_USA_done = true; SpriteID.__f_LOGIN_SCREEN_REGION_USA = 815; }
    return SpriteID.__f_LOGIN_SCREEN_REGION_USA;
  }
  static set LOGIN_SCREEN_REGION_USA(v) { SpriteID.__f_LOGIN_SCREEN_REGION_USA = v; SpriteID.__f_LOGIN_SCREEN_REGION_USA_done = true; }
  static __f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED_done = false;
  static get LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED() {
    if (!SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED_done) { SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED_done = true; SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED = 816; }
    return SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED;
  }
  static set LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED(v) { SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED = v; SpriteID.__f_LOGIN_SCREEN_SORTING_ARROW_UP_DISABLED_done = true; }
  static __f_LOGIN_SCREEN_WORLD_STAR_FREE_done = false;
  static get LOGIN_SCREEN_WORLD_STAR_FREE() {
    if (!SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE_done) { SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE_done = true; SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE = 817; }
    return SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE;
  }
  static set LOGIN_SCREEN_WORLD_STAR_FREE(v) { SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE = v; SpriteID.__f_LOGIN_SCREEN_WORLD_STAR_FREE_done = true; }
  static __f_LOGIN_SCREEN_WORLD_SELECT_BUTTON_done = false;
  static get LOGIN_SCREEN_WORLD_SELECT_BUTTON() {
    if (!SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON_done) { SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON_done = true; SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON = 818; }
    return SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON;
  }
  static set LOGIN_SCREEN_WORLD_SELECT_BUTTON(v) { SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON = v; SpriteID.__f_LOGIN_SCREEN_WORLD_SELECT_BUTTON_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP = 820; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT = 821; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM = 822; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT = 823; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT = 824; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT = 825; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT = 826; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT = 827; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL = 828; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_HORIZONTAL_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT = 829; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT = 830; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_done = false;
  static get BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_done) { SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_done = true; SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL = 831; }
    return SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL;
  }
  static set BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL(v) { SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL = v; SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_done = true; }
  static __f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED_done = false;
  static get BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED_done) { SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED_done = true; SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED = 832; }
    return SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED;
  }
  static set BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED(v) { SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED = v; SpriteID.__f_BOTTOM_LINE_MODE_WINDOW_CLOSE_BUTTON_SMALL_HOVERED_done = true; }
  static __f_UNKNOWN_BUTTON_METAL_CORNERED_done = false;
  static get UNKNOWN_BUTTON_METAL_CORNERED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_done) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_done = true; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED = 833; }
    return SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED;
  }
  static set UNKNOWN_BUTTON_METAL_CORNERED(v) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED = v; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_done = true; }
  static __f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED_done = false;
  static get UNKNOWN_BUTTON_METAL_CORNERED_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED_done) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED_done = true; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED = 834; }
    return SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED;
  }
  static set UNKNOWN_BUTTON_METAL_CORNERED_HOVERED(v) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED = v; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERED_HOVERED_done = true; }
  static __f_QUESTS_PAGE_ICON_BLUE_QUESTS_done = false;
  static get QUESTS_PAGE_ICON_BLUE_QUESTS() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS_done) { SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS_done = true; SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS = 835; }
    return SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS;
  }
  static set QUESTS_PAGE_ICON_BLUE_QUESTS(v) { SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS = v; SpriteID.__f_QUESTS_PAGE_ICON_BLUE_QUESTS_done = true; }
  static __f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES_done = false;
  static get QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES_done) { SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES_done = true; SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES = 836; }
    return SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES;
  }
  static set QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES(v) { SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES = v; SpriteID.__f_QUESTS_PAGE_ICON_GREEN_ACHIEVEMENT_DIARIES_done = true; }
  static __f_CYRISUS_CHEST_done = false;
  static get CYRISUS_CHEST() {
    if (!SpriteID.__f_CYRISUS_CHEST_done) { SpriteID.__f_CYRISUS_CHEST_done = true; SpriteID.__f_CYRISUS_CHEST = 837; }
    return SpriteID.__f_CYRISUS_CHEST;
  }
  static set CYRISUS_CHEST(v) { SpriteID.__f_CYRISUS_CHEST = v; SpriteID.__f_CYRISUS_CHEST_done = true; }
  static __f_MONSTER_EXAMINE_STATS_ICON_done = false;
  static get MONSTER_EXAMINE_STATS_ICON() {
    if (!SpriteID.__f_MONSTER_EXAMINE_STATS_ICON_done) { SpriteID.__f_MONSTER_EXAMINE_STATS_ICON_done = true; SpriteID.__f_MONSTER_EXAMINE_STATS_ICON = 838; }
    return SpriteID.__f_MONSTER_EXAMINE_STATS_ICON;
  }
  static set MONSTER_EXAMINE_STATS_ICON(v) { SpriteID.__f_MONSTER_EXAMINE_STATS_ICON = v; SpriteID.__f_MONSTER_EXAMINE_STATS_ICON_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM = 839; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = true; }
  static __f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = false;
  static get BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = true; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP = 840; }
    return SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP;
  }
  static set BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP(v) { SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP = v; SpriteID.__f_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = true; }
  static __f_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = false;
  static get BOTTOM_LINE_MODE_EDGE_VERTICAL() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL_done) { SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = true; SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL = 841; }
    return SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL;
  }
  static set BOTTOM_LINE_MODE_EDGE_VERTICAL(v) { SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL = v; SpriteID.__f_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = true; }
  static __f_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = false;
  static get BOTTOM_LINE_MODE_INTERSECTION_TOP() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP_done) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = true; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP = 842; }
    return SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP;
  }
  static set BOTTOM_LINE_MODE_INTERSECTION_TOP(v) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP = v; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = true; }
  static __f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = false;
  static get BOTTOM_LINE_MODE_INTERSECTION_BOTTOM() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = true; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM = 843; }
    return SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM;
  }
  static set BOTTOM_LINE_MODE_INTERSECTION_BOTTOM(v) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM = v; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = true; }
  static __f_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = false;
  static get BOTTOM_LINE_MODE_INTERSECTION_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT = 844; }
    return SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT;
  }
  static set BOTTOM_LINE_MODE_INTERSECTION_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_INTERSECTION_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT = 845; }
    return SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT;
  }
  static set BOTTOM_LINE_MODE_INTERSECTION_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = false;
  static get BOTTOM_LINE_MODE_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT = 846; }
    return SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT;
  }
  static set BOTTOM_LINE_MODE_CORNER_TOP_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT = 847; }
    return SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT;
  }
  static set BOTTOM_LINE_MODE_CORNER_TOP_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = false;
  static get BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT = 848; }
    return SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT;
  }
  static set BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT = v; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = true; }
  static __f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = false;
  static get BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT = 849; }
    return SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT;
  }
  static set BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = false;
  static get BOTTOM_LINE_MODE_INTERSECTION_MIDDLE() {
    if (!SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = true; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE = 850; }
    return SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE;
  }
  static set BOTTOM_LINE_MODE_INTERSECTION_MIDDLE(v) { SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE = v; SpriteID.__f_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = true; }
  static __f_UNKNOWN_GLASS_STREAKS_done = false;
  static get UNKNOWN_GLASS_STREAKS() {
    if (!SpriteID.__f_UNKNOWN_GLASS_STREAKS_done) { SpriteID.__f_UNKNOWN_GLASS_STREAKS_done = true; SpriteID.__f_UNKNOWN_GLASS_STREAKS = 861; }
    return SpriteID.__f_UNKNOWN_GLASS_STREAKS;
  }
  static set UNKNOWN_GLASS_STREAKS(v) { SpriteID.__f_UNKNOWN_GLASS_STREAKS = v; SpriteID.__f_UNKNOWN_GLASS_STREAKS_done = true; }
  static __f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED_done = false;
  static get WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED() {
    if (!SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED_done) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED_done = true; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED = 862; }
    return SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED;
  }
  static set WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED(v) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED = v; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTES_BEAMED_done = true; }
  static __f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET_done = false;
  static get WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET() {
    if (!SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET_done) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET_done = true; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET = 863; }
    return SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET;
  }
  static set WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET(v) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET = v; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_CROTCHET_done = true; }
  static __f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM_done = false;
  static get WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM() {
    if (!SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM_done) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM_done = true; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM = 864; }
    return SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM;
  }
  static set WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM(v) { SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM = v; SpriteID.__f_WITCHS_HOUSE_PIANO_MUSICAL_NOTE_MINIM_done = true; }
  static __f_WITCHS_HOUSE_PIANO_TREBLE_CLEF_done = false;
  static get WITCHS_HOUSE_PIANO_TREBLE_CLEF() {
    if (!SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF_done) { SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF_done = true; SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF = 865; }
    return SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF;
  }
  static set WITCHS_HOUSE_PIANO_TREBLE_CLEF(v) { SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF = v; SpriteID.__f_WITCHS_HOUSE_PIANO_TREBLE_CLEF_done = true; }
  static __f_TEXTURE_ROOF_TILES_SLATE_DARK_done = false;
  static get TEXTURE_ROOF_TILES_SLATE_DARK() {
    if (!SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK_done) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK_done = true; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK = 866; }
    return SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK;
  }
  static set TEXTURE_ROOF_TILES_SLATE_DARK(v) { SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK = v; SpriteID.__f_TEXTURE_ROOF_TILES_SLATE_DARK_done = true; }
  static __f_PURO_PURO_GOURMET_IMPLING_done = false;
  static get PURO_PURO_GOURMET_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_GOURMET_IMPLING_done) { SpriteID.__f_PURO_PURO_GOURMET_IMPLING_done = true; SpriteID.__f_PURO_PURO_GOURMET_IMPLING = 867; }
    return SpriteID.__f_PURO_PURO_GOURMET_IMPLING;
  }
  static set PURO_PURO_GOURMET_IMPLING(v) { SpriteID.__f_PURO_PURO_GOURMET_IMPLING = v; SpriteID.__f_PURO_PURO_GOURMET_IMPLING_done = true; }
  static __f_PURO_PURO_BABY_IMPLING_done = false;
  static get PURO_PURO_BABY_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_BABY_IMPLING_done) { SpriteID.__f_PURO_PURO_BABY_IMPLING_done = true; SpriteID.__f_PURO_PURO_BABY_IMPLING = 868; }
    return SpriteID.__f_PURO_PURO_BABY_IMPLING;
  }
  static set PURO_PURO_BABY_IMPLING(v) { SpriteID.__f_PURO_PURO_BABY_IMPLING = v; SpriteID.__f_PURO_PURO_BABY_IMPLING_done = true; }
  static __f_PURO_PURO_DRAGON_IMPLING_done = false;
  static get PURO_PURO_DRAGON_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_DRAGON_IMPLING_done) { SpriteID.__f_PURO_PURO_DRAGON_IMPLING_done = true; SpriteID.__f_PURO_PURO_DRAGON_IMPLING = 869; }
    return SpriteID.__f_PURO_PURO_DRAGON_IMPLING;
  }
  static set PURO_PURO_DRAGON_IMPLING(v) { SpriteID.__f_PURO_PURO_DRAGON_IMPLING = v; SpriteID.__f_PURO_PURO_DRAGON_IMPLING_done = true; }
  static __f_PURO_PURO_NATURE_IMPLING_done = false;
  static get PURO_PURO_NATURE_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_NATURE_IMPLING_done) { SpriteID.__f_PURO_PURO_NATURE_IMPLING_done = true; SpriteID.__f_PURO_PURO_NATURE_IMPLING = 870; }
    return SpriteID.__f_PURO_PURO_NATURE_IMPLING;
  }
  static set PURO_PURO_NATURE_IMPLING(v) { SpriteID.__f_PURO_PURO_NATURE_IMPLING = v; SpriteID.__f_PURO_PURO_NATURE_IMPLING_done = true; }
  static __f_PURO_PURO_ECLECTIC_IMPLING_done = false;
  static get PURO_PURO_ECLECTIC_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING_done) { SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING_done = true; SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING = 871; }
    return SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING;
  }
  static set PURO_PURO_ECLECTIC_IMPLING(v) { SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING = v; SpriteID.__f_PURO_PURO_ECLECTIC_IMPLING_done = true; }
  static __f_PURO_PURO_IMPLING_IN_JAR_done = false;
  static get PURO_PURO_IMPLING_IN_JAR() {
    if (!SpriteID.__f_PURO_PURO_IMPLING_IN_JAR_done) { SpriteID.__f_PURO_PURO_IMPLING_IN_JAR_done = true; SpriteID.__f_PURO_PURO_IMPLING_IN_JAR = 872; }
    return SpriteID.__f_PURO_PURO_IMPLING_IN_JAR;
  }
  static set PURO_PURO_IMPLING_IN_JAR(v) { SpriteID.__f_PURO_PURO_IMPLING_IN_JAR = v; SpriteID.__f_PURO_PURO_IMPLING_IN_JAR_done = true; }
  static __f_PURO_PURO_YOUNG_IMPLING_done = false;
  static get PURO_PURO_YOUNG_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_YOUNG_IMPLING_done) { SpriteID.__f_PURO_PURO_YOUNG_IMPLING_done = true; SpriteID.__f_PURO_PURO_YOUNG_IMPLING = 873; }
    return SpriteID.__f_PURO_PURO_YOUNG_IMPLING;
  }
  static set PURO_PURO_YOUNG_IMPLING(v) { SpriteID.__f_PURO_PURO_YOUNG_IMPLING = v; SpriteID.__f_PURO_PURO_YOUNG_IMPLING_done = true; }
  static __f_PURO_PURO_MAGPIE_IMPLING_done = false;
  static get PURO_PURO_MAGPIE_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_MAGPIE_IMPLING_done) { SpriteID.__f_PURO_PURO_MAGPIE_IMPLING_done = true; SpriteID.__f_PURO_PURO_MAGPIE_IMPLING = 874; }
    return SpriteID.__f_PURO_PURO_MAGPIE_IMPLING;
  }
  static set PURO_PURO_MAGPIE_IMPLING(v) { SpriteID.__f_PURO_PURO_MAGPIE_IMPLING = v; SpriteID.__f_PURO_PURO_MAGPIE_IMPLING_done = true; }
  static __f_PURO_PURO_ESSENCE_IMPLING_done = false;
  static get PURO_PURO_ESSENCE_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_ESSENCE_IMPLING_done) { SpriteID.__f_PURO_PURO_ESSENCE_IMPLING_done = true; SpriteID.__f_PURO_PURO_ESSENCE_IMPLING = 875; }
    return SpriteID.__f_PURO_PURO_ESSENCE_IMPLING;
  }
  static set PURO_PURO_ESSENCE_IMPLING(v) { SpriteID.__f_PURO_PURO_ESSENCE_IMPLING = v; SpriteID.__f_PURO_PURO_ESSENCE_IMPLING_done = true; }
  static __f_PURO_PURO_EARTH_IMPLING_done = false;
  static get PURO_PURO_EARTH_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_EARTH_IMPLING_done) { SpriteID.__f_PURO_PURO_EARTH_IMPLING_done = true; SpriteID.__f_PURO_PURO_EARTH_IMPLING = 876; }
    return SpriteID.__f_PURO_PURO_EARTH_IMPLING;
  }
  static set PURO_PURO_EARTH_IMPLING(v) { SpriteID.__f_PURO_PURO_EARTH_IMPLING = v; SpriteID.__f_PURO_PURO_EARTH_IMPLING_done = true; }
  static __f_PURO_PURO_NINJA_IMPLING_done = false;
  static get PURO_PURO_NINJA_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_NINJA_IMPLING_done) { SpriteID.__f_PURO_PURO_NINJA_IMPLING_done = true; SpriteID.__f_PURO_PURO_NINJA_IMPLING = 877; }
    return SpriteID.__f_PURO_PURO_NINJA_IMPLING;
  }
  static set PURO_PURO_NINJA_IMPLING(v) { SpriteID.__f_PURO_PURO_NINJA_IMPLING = v; SpriteID.__f_PURO_PURO_NINJA_IMPLING_done = true; }
  static __f_PURO_PURO_LUCKY_IMPLING_done = false;
  static get PURO_PURO_LUCKY_IMPLING() {
    if (!SpriteID.__f_PURO_PURO_LUCKY_IMPLING_done) { SpriteID.__f_PURO_PURO_LUCKY_IMPLING_done = true; SpriteID.__f_PURO_PURO_LUCKY_IMPLING = 878; }
    return SpriteID.__f_PURO_PURO_LUCKY_IMPLING;
  }
  static set PURO_PURO_LUCKY_IMPLING(v) { SpriteID.__f_PURO_PURO_LUCKY_IMPLING = v; SpriteID.__f_PURO_PURO_LUCKY_IMPLING_done = true; }
  static __f_PURO_PURO_THUMB_UP_BUTTON_done = false;
  static get PURO_PURO_THUMB_UP_BUTTON() {
    if (!SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_done) { SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_done = true; SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON = 879; }
    return SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON;
  }
  static set PURO_PURO_THUMB_UP_BUTTON(v) { SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON = v; SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_done = true; }
  static __f_PURO_PURO_THUMB_UP_BUTTON_HOVERED_done = false;
  static get PURO_PURO_THUMB_UP_BUTTON_HOVERED() {
    if (!SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED_done) { SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED_done = true; SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED = 880; }
    return SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED;
  }
  static set PURO_PURO_THUMB_UP_BUTTON_HOVERED(v) { SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED = v; SpriteID.__f_PURO_PURO_THUMB_UP_BUTTON_HOVERED_done = true; }
  static __f_UNUSED_TAB_COMBAT_done = false;
  static get UNUSED_TAB_COMBAT() {
    if (!SpriteID.__f_UNUSED_TAB_COMBAT_done) { SpriteID.__f_UNUSED_TAB_COMBAT_done = true; SpriteID.__f_UNUSED_TAB_COMBAT = 881; }
    return SpriteID.__f_UNUSED_TAB_COMBAT;
  }
  static set UNUSED_TAB_COMBAT(v) { SpriteID.__f_UNUSED_TAB_COMBAT = v; SpriteID.__f_UNUSED_TAB_COMBAT_done = true; }
  static __f_UNUSED_TAB_STATS_done = false;
  static get UNUSED_TAB_STATS() {
    if (!SpriteID.__f_UNUSED_TAB_STATS_done) { SpriteID.__f_UNUSED_TAB_STATS_done = true; SpriteID.__f_UNUSED_TAB_STATS = 882; }
    return SpriteID.__f_UNUSED_TAB_STATS;
  }
  static set UNUSED_TAB_STATS(v) { SpriteID.__f_UNUSED_TAB_STATS = v; SpriteID.__f_UNUSED_TAB_STATS_done = true; }
  static __f_UNUSED_TAB_QUESTS_done = false;
  static get UNUSED_TAB_QUESTS() {
    if (!SpriteID.__f_UNUSED_TAB_QUESTS_done) { SpriteID.__f_UNUSED_TAB_QUESTS_done = true; SpriteID.__f_UNUSED_TAB_QUESTS = 883; }
    return SpriteID.__f_UNUSED_TAB_QUESTS;
  }
  static set UNUSED_TAB_QUESTS(v) { SpriteID.__f_UNUSED_TAB_QUESTS = v; SpriteID.__f_UNUSED_TAB_QUESTS_done = true; }
  static __f_UNUSED_TAB_EQUIPMENT_done = false;
  static get UNUSED_TAB_EQUIPMENT() {
    if (!SpriteID.__f_UNUSED_TAB_EQUIPMENT_done) { SpriteID.__f_UNUSED_TAB_EQUIPMENT_done = true; SpriteID.__f_UNUSED_TAB_EQUIPMENT = 885; }
    return SpriteID.__f_UNUSED_TAB_EQUIPMENT;
  }
  static set UNUSED_TAB_EQUIPMENT(v) { SpriteID.__f_UNUSED_TAB_EQUIPMENT = v; SpriteID.__f_UNUSED_TAB_EQUIPMENT_done = true; }
  static __f_UNUSED_TAB_PRAYER_done = false;
  static get UNUSED_TAB_PRAYER() {
    if (!SpriteID.__f_UNUSED_TAB_PRAYER_done) { SpriteID.__f_UNUSED_TAB_PRAYER_done = true; SpriteID.__f_UNUSED_TAB_PRAYER = 886; }
    return SpriteID.__f_UNUSED_TAB_PRAYER;
  }
  static set UNUSED_TAB_PRAYER(v) { SpriteID.__f_UNUSED_TAB_PRAYER = v; SpriteID.__f_UNUSED_TAB_PRAYER_done = true; }
  static __f_UNUSED_TAB_MAGIC_done = false;
  static get UNUSED_TAB_MAGIC() {
    if (!SpriteID.__f_UNUSED_TAB_MAGIC_done) { SpriteID.__f_UNUSED_TAB_MAGIC_done = true; SpriteID.__f_UNUSED_TAB_MAGIC = 887; }
    return SpriteID.__f_UNUSED_TAB_MAGIC;
  }
  static set UNUSED_TAB_MAGIC(v) { SpriteID.__f_UNUSED_TAB_MAGIC = v; SpriteID.__f_UNUSED_TAB_MAGIC_done = true; }
  static __f_UNUSED_TAB_FRIENDS_done = false;
  static get UNUSED_TAB_FRIENDS() {
    if (!SpriteID.__f_UNUSED_TAB_FRIENDS_done) { SpriteID.__f_UNUSED_TAB_FRIENDS_done = true; SpriteID.__f_UNUSED_TAB_FRIENDS = 888; }
    return SpriteID.__f_UNUSED_TAB_FRIENDS;
  }
  static set UNUSED_TAB_FRIENDS(v) { SpriteID.__f_UNUSED_TAB_FRIENDS = v; SpriteID.__f_UNUSED_TAB_FRIENDS_done = true; }
  static __f_UNUSED_TAB_IGNORES_done = false;
  static get UNUSED_TAB_IGNORES() {
    if (!SpriteID.__f_UNUSED_TAB_IGNORES_done) { SpriteID.__f_UNUSED_TAB_IGNORES_done = true; SpriteID.__f_UNUSED_TAB_IGNORES = 889; }
    return SpriteID.__f_UNUSED_TAB_IGNORES;
  }
  static set UNUSED_TAB_IGNORES(v) { SpriteID.__f_UNUSED_TAB_IGNORES = v; SpriteID.__f_UNUSED_TAB_IGNORES_done = true; }
  static __f_UNUSED_TAB_LOGOUT_done = false;
  static get UNUSED_TAB_LOGOUT() {
    if (!SpriteID.__f_UNUSED_TAB_LOGOUT_done) { SpriteID.__f_UNUSED_TAB_LOGOUT_done = true; SpriteID.__f_UNUSED_TAB_LOGOUT = 890; }
    return SpriteID.__f_UNUSED_TAB_LOGOUT;
  }
  static set UNUSED_TAB_LOGOUT(v) { SpriteID.__f_UNUSED_TAB_LOGOUT = v; SpriteID.__f_UNUSED_TAB_LOGOUT_done = true; }
  static __f_UNUSED_TAB_OPTIONS_done = false;
  static get UNUSED_TAB_OPTIONS() {
    if (!SpriteID.__f_UNUSED_TAB_OPTIONS_done) { SpriteID.__f_UNUSED_TAB_OPTIONS_done = true; SpriteID.__f_UNUSED_TAB_OPTIONS = 891; }
    return SpriteID.__f_UNUSED_TAB_OPTIONS;
  }
  static set UNUSED_TAB_OPTIONS(v) { SpriteID.__f_UNUSED_TAB_OPTIONS = v; SpriteID.__f_UNUSED_TAB_OPTIONS_done = true; }
  static __f_UNUSED_TAB_EMOTES_done = false;
  static get UNUSED_TAB_EMOTES() {
    if (!SpriteID.__f_UNUSED_TAB_EMOTES_done) { SpriteID.__f_UNUSED_TAB_EMOTES_done = true; SpriteID.__f_UNUSED_TAB_EMOTES = 892; }
    return SpriteID.__f_UNUSED_TAB_EMOTES;
  }
  static set UNUSED_TAB_EMOTES(v) { SpriteID.__f_UNUSED_TAB_EMOTES = v; SpriteID.__f_UNUSED_TAB_EMOTES_done = true; }
  static __f_UNUSED_TAB_MUSIC_done = false;
  static get UNUSED_TAB_MUSIC() {
    if (!SpriteID.__f_UNUSED_TAB_MUSIC_done) { SpriteID.__f_UNUSED_TAB_MUSIC_done = true; SpriteID.__f_UNUSED_TAB_MUSIC = 893; }
    return SpriteID.__f_UNUSED_TAB_MUSIC;
  }
  static set UNUSED_TAB_MUSIC(v) { SpriteID.__f_UNUSED_TAB_MUSIC = v; SpriteID.__f_UNUSED_TAB_MUSIC_done = true; }
  static __f_UNUSED_TAB_HOUSE_done = false;
  static get UNUSED_TAB_HOUSE() {
    if (!SpriteID.__f_UNUSED_TAB_HOUSE_done) { SpriteID.__f_UNUSED_TAB_HOUSE_done = true; SpriteID.__f_UNUSED_TAB_HOUSE = 894; }
    return SpriteID.__f_UNUSED_TAB_HOUSE;
  }
  static set UNUSED_TAB_HOUSE(v) { SpriteID.__f_UNUSED_TAB_HOUSE = v; SpriteID.__f_UNUSED_TAB_HOUSE_done = true; }
  static __f_UNUSED_TAB_SUMMONING_done = false;
  static get UNUSED_TAB_SUMMONING() {
    if (!SpriteID.__f_UNUSED_TAB_SUMMONING_done) { SpriteID.__f_UNUSED_TAB_SUMMONING_done = true; SpriteID.__f_UNUSED_TAB_SUMMONING = 896; }
    return SpriteID.__f_UNUSED_TAB_SUMMONING;
  }
  static set UNUSED_TAB_SUMMONING(v) { SpriteID.__f_UNUSED_TAB_SUMMONING = v; SpriteID.__f_UNUSED_TAB_SUMMONING_done = true; }
  static __f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND_done = false;
  static get RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND() {
    if (!SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND_done) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND_done = true; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND = 897; }
    return SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND;
  }
  static set RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND(v) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND = v; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_BACKGROUND_done = true; }
  static __f_TAB_STATS_done = false;
  static get TAB_STATS() {
    if (!SpriteID.__f_TAB_STATS_done) { SpriteID.__f_TAB_STATS_done = true; SpriteID.__f_TAB_STATS = 898; }
    return SpriteID.__f_TAB_STATS;
  }
  static set TAB_STATS(v) { SpriteID.__f_TAB_STATS = v; SpriteID.__f_TAB_STATS_done = true; }
  static __f_UNUSED_TAB_QUESTS_899_done = false;
  static get UNUSED_TAB_QUESTS_899() {
    if (!SpriteID.__f_UNUSED_TAB_QUESTS_899_done) { SpriteID.__f_UNUSED_TAB_QUESTS_899_done = true; SpriteID.__f_UNUSED_TAB_QUESTS_899 = 899; }
    return SpriteID.__f_UNUSED_TAB_QUESTS_899;
  }
  static set UNUSED_TAB_QUESTS_899(v) { SpriteID.__f_UNUSED_TAB_QUESTS_899 = v; SpriteID.__f_UNUSED_TAB_QUESTS_899_done = true; }
  static __f_TAB_INVENTORY_done = false;
  static get TAB_INVENTORY() {
    if (!SpriteID.__f_TAB_INVENTORY_done) { SpriteID.__f_TAB_INVENTORY_done = true; SpriteID.__f_TAB_INVENTORY = 900; }
    return SpriteID.__f_TAB_INVENTORY;
  }
  static set TAB_INVENTORY(v) { SpriteID.__f_TAB_INVENTORY = v; SpriteID.__f_TAB_INVENTORY_done = true; }
  static __f_TAB_EQUIPMENT_done = false;
  static get TAB_EQUIPMENT() {
    if (!SpriteID.__f_TAB_EQUIPMENT_done) { SpriteID.__f_TAB_EQUIPMENT_done = true; SpriteID.__f_TAB_EQUIPMENT = 901; }
    return SpriteID.__f_TAB_EQUIPMENT;
  }
  static set TAB_EQUIPMENT(v) { SpriteID.__f_TAB_EQUIPMENT = v; SpriteID.__f_TAB_EQUIPMENT_done = true; }
  static __f_UNUSED_TAB_MAGIC_903_done = false;
  static get UNUSED_TAB_MAGIC_903() {
    if (!SpriteID.__f_UNUSED_TAB_MAGIC_903_done) { SpriteID.__f_UNUSED_TAB_MAGIC_903_done = true; SpriteID.__f_UNUSED_TAB_MAGIC_903 = 903; }
    return SpriteID.__f_UNUSED_TAB_MAGIC_903;
  }
  static set UNUSED_TAB_MAGIC_903(v) { SpriteID.__f_UNUSED_TAB_MAGIC_903 = v; SpriteID.__f_UNUSED_TAB_MAGIC_903_done = true; }
  static __f_TAB_FRIENDS_CHAT_done = false;
  static get TAB_FRIENDS_CHAT() {
    if (!SpriteID.__f_TAB_FRIENDS_CHAT_done) { SpriteID.__f_TAB_FRIENDS_CHAT_done = true; SpriteID.__f_TAB_FRIENDS_CHAT = 904; }
    return SpriteID.__f_TAB_FRIENDS_CHAT;
  }
  static set TAB_FRIENDS_CHAT(v) { SpriteID.__f_TAB_FRIENDS_CHAT = v; SpriteID.__f_TAB_FRIENDS_CHAT_done = true; }
  static __f_TAB_LOGOUT_done = false;
  static get TAB_LOGOUT() {
    if (!SpriteID.__f_TAB_LOGOUT_done) { SpriteID.__f_TAB_LOGOUT_done = true; SpriteID.__f_TAB_LOGOUT = 907; }
    return SpriteID.__f_TAB_LOGOUT;
  }
  static set TAB_LOGOUT(v) { SpriteID.__f_TAB_LOGOUT = v; SpriteID.__f_TAB_LOGOUT_done = true; }
  static __f_TAB_OPTIONS_done = false;
  static get TAB_OPTIONS() {
    if (!SpriteID.__f_TAB_OPTIONS_done) { SpriteID.__f_TAB_OPTIONS_done = true; SpriteID.__f_TAB_OPTIONS = 908; }
    return SpriteID.__f_TAB_OPTIONS;
  }
  static set TAB_OPTIONS(v) { SpriteID.__f_TAB_OPTIONS = v; SpriteID.__f_TAB_OPTIONS_done = true; }
  static __f_TAB_EMOTES_done = false;
  static get TAB_EMOTES() {
    if (!SpriteID.__f_TAB_EMOTES_done) { SpriteID.__f_TAB_EMOTES_done = true; SpriteID.__f_TAB_EMOTES = 909; }
    return SpriteID.__f_TAB_EMOTES;
  }
  static set TAB_EMOTES(v) { SpriteID.__f_TAB_EMOTES = v; SpriteID.__f_TAB_EMOTES_done = true; }
  static __f_TAB_MUSIC_done = false;
  static get TAB_MUSIC() {
    if (!SpriteID.__f_TAB_MUSIC_done) { SpriteID.__f_TAB_MUSIC_done = true; SpriteID.__f_TAB_MUSIC = 910; }
    return SpriteID.__f_TAB_MUSIC;
  }
  static set TAB_MUSIC(v) { SpriteID.__f_TAB_MUSIC = v; SpriteID.__f_TAB_MUSIC_done = true; }
  static __f_UNUSED_TAB_COMBAT_911_done = false;
  static get UNUSED_TAB_COMBAT_911() {
    if (!SpriteID.__f_UNUSED_TAB_COMBAT_911_done) { SpriteID.__f_UNUSED_TAB_COMBAT_911_done = true; SpriteID.__f_UNUSED_TAB_COMBAT_911 = 911; }
    return SpriteID.__f_UNUSED_TAB_COMBAT_911;
  }
  static set UNUSED_TAB_COMBAT_911(v) { SpriteID.__f_UNUSED_TAB_COMBAT_911 = v; SpriteID.__f_UNUSED_TAB_COMBAT_911_done = true; }
  static __f_EQUIPMENT_ITEMS_LOST_ON_DEATH_done = false;
  static get EQUIPMENT_ITEMS_LOST_ON_DEATH() {
    if (!SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH_done) { SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH_done = true; SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH = 912; }
    return SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH;
  }
  static set EQUIPMENT_ITEMS_LOST_ON_DEATH(v) { SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH = v; SpriteID.__f_EQUIPMENT_ITEMS_LOST_ON_DEATH_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT = 913; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT = 914; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT = 915; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT = 916; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_LEFT_done = false;
  static get EQUIPMENT_BUTTON_EDGE_LEFT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT = 917; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT;
  }
  static set EQUIPMENT_BUTTON_EDGE_LEFT(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_TOP_done = false;
  static get EQUIPMENT_BUTTON_EDGE_TOP() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP = 918; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP;
  }
  static set EQUIPMENT_BUTTON_EDGE_TOP(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_RIGHT_done = false;
  static get EQUIPMENT_BUTTON_EDGE_RIGHT() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT = 919; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT;
  }
  static set EQUIPMENT_BUTTON_EDGE_RIGHT(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_BOTTOM_done = false;
  static get EQUIPMENT_BUTTON_EDGE_BOTTOM() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM = 920; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM;
  }
  static set EQUIPMENT_BUTTON_EDGE_BOTTOM(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED = 921; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED = 922; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED = 923; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED = 924; }
    return SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED = 925; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_LEFT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_EDGE_TOP_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED = 926; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED;
  }
  static set EQUIPMENT_BUTTON_EDGE_TOP_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_TOP_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED = 927; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED;
  }
  static set EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_RIGHT_HOVERED_done = true; }
  static __f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED_done = false;
  static get EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED() {
    if (!SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED_done) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED_done = true; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED = 928; }
    return SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED;
  }
  static set EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED(v) { SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED = v; SpriteID.__f_EQUIPMENT_BUTTON_EDGE_BOTTOM_HOVERED_done = true; }
  static __f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT_done = false;
  static get WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT_done) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT = 929; }
    return SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT;
  }
  static set WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT(v) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT = v; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_LEFT_done = true; }
  static __f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT_done = false;
  static get WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT_done) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT = 930; }
    return SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT;
  }
  static set WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT(v) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT = v; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; }
  static __f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = false;
  static get WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT = 931; }
    return SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT;
  }
  static set WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT = v; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; }
  static __f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = false;
  static get WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT = 932; }
    return SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT;
  }
  static set WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_WORLD_MAP_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_WORLD_MAP_BUTTON_EDGE_LEFT_done = false;
  static get WORLD_MAP_BUTTON_EDGE_LEFT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT_done) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT = 933; }
    return SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT;
  }
  static set WORLD_MAP_BUTTON_EDGE_LEFT(v) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT = v; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_LEFT_done = true; }
  static __f_WORLD_MAP_BUTTON_EDGE_TOP_done = false;
  static get WORLD_MAP_BUTTON_EDGE_TOP() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP_done) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP_done = true; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP = 934; }
    return SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP;
  }
  static set WORLD_MAP_BUTTON_EDGE_TOP(v) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP = v; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_TOP_done = true; }
  static __f_WORLD_MAP_BUTTON_EDGE_RIGHT_done = false;
  static get WORLD_MAP_BUTTON_EDGE_RIGHT() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT_done) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT_done = true; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT = 935; }
    return SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT;
  }
  static set WORLD_MAP_BUTTON_EDGE_RIGHT(v) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT = v; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_RIGHT_done = true; }
  static __f_WORLD_MAP_BUTTON_EDGE_BOTTOM_done = false;
  static get WORLD_MAP_BUTTON_EDGE_BOTTOM() {
    if (!SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM_done) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM_done = true; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM = 936; }
    return SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM;
  }
  static set WORLD_MAP_BUTTON_EDGE_BOTTOM(v) { SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM = v; SpriteID.__f_WORLD_MAP_BUTTON_EDGE_BOTTOM_done = true; }
  static __f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING_done = false;
  static get TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING() {
    if (!SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING_done) { SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING_done = true; SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING = 937; }
    return SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING;
  }
  static set TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING(v) { SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING = v; SpriteID.__f_TRADE_EXCLAMATION_MARK_ITEM_REMOVAL_WARNING_done = true; }
  static __f_UNKNOWN_PURO_PURO_THUMB_UP_done = false;
  static get UNKNOWN_PURO_PURO_THUMB_UP() {
    if (!SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_done) { SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_done = true; SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP = 938; }
    return SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP;
  }
  static set UNKNOWN_PURO_PURO_THUMB_UP(v) { SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP = v; SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_done = true; }
  static __f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED_done = false;
  static get UNKNOWN_PURO_PURO_THUMB_UP_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED_done) { SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED_done = true; SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED = 939; }
    return SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED;
  }
  static set UNKNOWN_PURO_PURO_THUMB_UP_HOVERED(v) { SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED = v; SpriteID.__f_UNKNOWN_PURO_PURO_THUMB_UP_HOVERED_done = true; }
  static __f_UNKNOWN_DISABLED_ICON_done = false;
  static get UNKNOWN_DISABLED_ICON() {
    if (!SpriteID.__f_UNKNOWN_DISABLED_ICON_done) { SpriteID.__f_UNKNOWN_DISABLED_ICON_done = true; SpriteID.__f_UNKNOWN_DISABLED_ICON = 940; }
    return SpriteID.__f_UNKNOWN_DISABLED_ICON;
  }
  static set UNKNOWN_DISABLED_ICON(v) { SpriteID.__f_UNKNOWN_DISABLED_ICON = v; SpriteID.__f_UNKNOWN_DISABLED_ICON_done = true; }
  static __f_UNKNOWN_ROUND_CHECK_BUTTON_done = false;
  static get UNKNOWN_ROUND_CHECK_BUTTON() {
    if (!SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_done) { SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_done = true; SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON = 941; }
    return SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON;
  }
  static set UNKNOWN_ROUND_CHECK_BUTTON(v) { SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON = v; SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_done = true; }
  static __f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED_done = false;
  static get UNKNOWN_ROUND_CHECK_BUTTON_CHECKED() {
    if (!SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED_done) { SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED_done = true; SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED = 942; }
    return SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED;
  }
  static set UNKNOWN_ROUND_CHECK_BUTTON_CHECKED(v) { SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED = v; SpriteID.__f_UNKNOWN_ROUND_CHECK_BUTTON_CHECKED_done = true; }
  static __f_UNKNOWN_LARGE_BUTTON_WITH_RED_X_done = false;
  static get UNKNOWN_LARGE_BUTTON_WITH_RED_X() {
    if (!SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X_done) { SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X_done = true; SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X = 943; }
    return SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X;
  }
  static set UNKNOWN_LARGE_BUTTON_WITH_RED_X(v) { SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X = v; SpriteID.__f_UNKNOWN_LARGE_BUTTON_WITH_RED_X_done = true; }
  static __f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_done = false;
  static get UNUSED_PRAYER_PROTECT_FROM_SUMMONING() {
    if (!SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_done) { SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_done = true; SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING = 944; }
    return SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING;
  }
  static set UNUSED_PRAYER_PROTECT_FROM_SUMMONING(v) { SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING = v; SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_done = true; }
  static __f_PRAYER_CHIVALRY_done = false;
  static get PRAYER_CHIVALRY() {
    if (!SpriteID.__f_PRAYER_CHIVALRY_done) { SpriteID.__f_PRAYER_CHIVALRY_done = true; SpriteID.__f_PRAYER_CHIVALRY = 945; }
    return SpriteID.__f_PRAYER_CHIVALRY;
  }
  static set PRAYER_CHIVALRY(v) { SpriteID.__f_PRAYER_CHIVALRY = v; SpriteID.__f_PRAYER_CHIVALRY_done = true; }
  static __f_PRAYER_PIETY_done = false;
  static get PRAYER_PIETY() {
    if (!SpriteID.__f_PRAYER_PIETY_done) { SpriteID.__f_PRAYER_PIETY_done = true; SpriteID.__f_PRAYER_PIETY = 946; }
    return SpriteID.__f_PRAYER_PIETY;
  }
  static set PRAYER_PIETY(v) { SpriteID.__f_PRAYER_PIETY = v; SpriteID.__f_PRAYER_PIETY_done = true; }
  static __f_PRAYER_PRESERVE_done = false;
  static get PRAYER_PRESERVE() {
    if (!SpriteID.__f_PRAYER_PRESERVE_done) { SpriteID.__f_PRAYER_PRESERVE_done = true; SpriteID.__f_PRAYER_PRESERVE = 947; }
    return SpriteID.__f_PRAYER_PRESERVE;
  }
  static set PRAYER_PRESERVE(v) { SpriteID.__f_PRAYER_PRESERVE = v; SpriteID.__f_PRAYER_PRESERVE_done = true; }
  static __f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED_done = false;
  static get UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED() {
    if (!SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED_done) { SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED_done = true; SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED = 948; }
    return SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED;
  }
  static set UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED(v) { SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED = v; SpriteID.__f_UNUSED_PRAYER_PROTECT_FROM_SUMMONING_DISABLED_done = true; }
  static __f_PRAYER_CHIVALRY_DISABLED_done = false;
  static get PRAYER_CHIVALRY_DISABLED() {
    if (!SpriteID.__f_PRAYER_CHIVALRY_DISABLED_done) { SpriteID.__f_PRAYER_CHIVALRY_DISABLED_done = true; SpriteID.__f_PRAYER_CHIVALRY_DISABLED = 949; }
    return SpriteID.__f_PRAYER_CHIVALRY_DISABLED;
  }
  static set PRAYER_CHIVALRY_DISABLED(v) { SpriteID.__f_PRAYER_CHIVALRY_DISABLED = v; SpriteID.__f_PRAYER_CHIVALRY_DISABLED_done = true; }
  static __f_PRAYER_PIETY_DISABLED_done = false;
  static get PRAYER_PIETY_DISABLED() {
    if (!SpriteID.__f_PRAYER_PIETY_DISABLED_done) { SpriteID.__f_PRAYER_PIETY_DISABLED_done = true; SpriteID.__f_PRAYER_PIETY_DISABLED = 950; }
    return SpriteID.__f_PRAYER_PIETY_DISABLED;
  }
  static set PRAYER_PIETY_DISABLED(v) { SpriteID.__f_PRAYER_PIETY_DISABLED = v; SpriteID.__f_PRAYER_PIETY_DISABLED_done = true; }
  static __f_PRAYER_PRESERVE_DISABLED_done = false;
  static get PRAYER_PRESERVE_DISABLED() {
    if (!SpriteID.__f_PRAYER_PRESERVE_DISABLED_done) { SpriteID.__f_PRAYER_PRESERVE_DISABLED_done = true; SpriteID.__f_PRAYER_PRESERVE_DISABLED = 951; }
    return SpriteID.__f_PRAYER_PRESERVE_DISABLED;
  }
  static set PRAYER_PRESERVE_DISABLED(v) { SpriteID.__f_PRAYER_PRESERVE_DISABLED = v; SpriteID.__f_PRAYER_PRESERVE_DISABLED_done = true; }
  static __f_UNKNOWN_SLANTED_TAB_done = false;
  static get UNKNOWN_SLANTED_TAB() {
    if (!SpriteID.__f_UNKNOWN_SLANTED_TAB_done) { SpriteID.__f_UNKNOWN_SLANTED_TAB_done = true; SpriteID.__f_UNKNOWN_SLANTED_TAB = 952; }
    return SpriteID.__f_UNKNOWN_SLANTED_TAB;
  }
  static set UNKNOWN_SLANTED_TAB(v) { SpriteID.__f_UNKNOWN_SLANTED_TAB = v; SpriteID.__f_UNKNOWN_SLANTED_TAB_done = true; }
  static __f_UNKNOWN_SLANTED_TAB_HOVERED_done = false;
  static get UNKNOWN_SLANTED_TAB_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED_done) { SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED_done = true; SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED = 953; }
    return SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED;
  }
  static set UNKNOWN_SLANTED_TAB_HOVERED(v) { SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED = v; SpriteID.__f_UNKNOWN_SLANTED_TAB_HOVERED_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP = 954; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_TOP_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT = 955; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM = 956; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_BOTTOM_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT = 957; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT = 958; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT = 959; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_TOP_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT = 960; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT = 961; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL = 962; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL;
  }
  static set UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_HORIZONTAL_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT = 963; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT = 964; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM = 965; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_BOTTOM_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP = 966; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP;
  }
  static set UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_SIDE_PANEL_INTERSECTION_TOP_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL = 967; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL;
  }
  static set UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_EDGE_VERTICAL_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP = 968; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP;
  }
  static set UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_TOP_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM = 969; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM;
  }
  static set UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_BOTTOM_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT = 970; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT = 971; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT = 972; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT = 973; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_TOP_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT = 974; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_LEFT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT = 975; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT;
  }
  static set UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = false;
  static get UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE() {
    if (!SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = true; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE = 976; }
    return SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE;
  }
  static set UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE(v) { SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE = v; SpriteID.__f_UNUSED_BOTTOM_LINE_MODE_INTERSECTION_MIDDLE_done = true; }
  static __f_UNKNOWN_BORDER_EDGE_HORIZONTAL_done = false;
  static get UNKNOWN_BORDER_EDGE_HORIZONTAL() {
    if (!SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_done) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_done = true; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL = 987; }
    return SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL;
  }
  static set UNKNOWN_BORDER_EDGE_HORIZONTAL(v) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL = v; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_done = true; }
  static __f_UNKNOWN_BORDER_EDGE_VERTICAL_done = false;
  static get UNKNOWN_BORDER_EDGE_VERTICAL() {
    if (!SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_done) { SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_done = true; SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL = 988; }
    return SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL;
  }
  static set UNKNOWN_BORDER_EDGE_VERTICAL(v) { SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL = v; SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_done = true; }
  static __f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989_done = false;
  static get UNKNOWN_BORDER_EDGE_HORIZONTAL_989() {
    if (!SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989_done) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989_done = true; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989 = 989; }
    return SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989;
  }
  static set UNKNOWN_BORDER_EDGE_HORIZONTAL_989(v) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989 = v; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_989_done = true; }
  static __f_UNKNOWN_BORDER_EDGE_VERTICAL_990_done = false;
  static get UNKNOWN_BORDER_EDGE_VERTICAL_990() {
    if (!SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990_done) { SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990_done = true; SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990 = 990; }
    return SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990;
  }
  static set UNKNOWN_BORDER_EDGE_VERTICAL_990(v) { SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990 = v; SpriteID.__f_UNKNOWN_BORDER_EDGE_VERTICAL_990_done = true; }
  static __f_UNKNOWN_BORDER_CORNER_TOP_LEFT_done = false;
  static get UNKNOWN_BORDER_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT_done) { SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT_done = true; SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT = 991; }
    return SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT;
  }
  static set UNKNOWN_BORDER_CORNER_TOP_LEFT(v) { SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT = v; SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_LEFT_done = true; }
  static __f_UNKNOWN_BORDER_CORNER_TOP_RIGHT_done = false;
  static get UNKNOWN_BORDER_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT_done) { SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT_done = true; SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT = 992; }
    return SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT;
  }
  static set UNKNOWN_BORDER_CORNER_TOP_RIGHT(v) { SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT = v; SpriteID.__f_UNKNOWN_BORDER_CORNER_TOP_RIGHT_done = true; }
  static __f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT_done = false;
  static get UNKNOWN_BORDER_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT = 993; }
    return SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT;
  }
  static set UNKNOWN_BORDER_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT = v; SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_LEFT_done = true; }
  static __f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT_done = false;
  static get UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT = 994; }
    return SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT;
  }
  static set UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_UNKNOWN_BORDER_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995_done = false;
  static get UNKNOWN_BORDER_EDGE_HORIZONTAL_995() {
    if (!SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995_done) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995_done = true; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995 = 995; }
    return SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995;
  }
  static set UNKNOWN_BORDER_EDGE_HORIZONTAL_995(v) { SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995 = v; SpriteID.__f_UNKNOWN_BORDER_EDGE_HORIZONTAL_995_done = true; }
  static __f_UNKNOWN_BORDER_INTERSECTION_LEFT_done = false;
  static get UNKNOWN_BORDER_INTERSECTION_LEFT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT_done) { SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT_done = true; SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT = 996; }
    return SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT;
  }
  static set UNKNOWN_BORDER_INTERSECTION_LEFT(v) { SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT = v; SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_LEFT_done = true; }
  static __f_UNKNOWN_BORDER_INTERSECTION_RIGHT_done = false;
  static get UNKNOWN_BORDER_INTERSECTION_RIGHT() {
    if (!SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT_done) { SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT_done = true; SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT = 997; }
    return SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT;
  }
  static set UNKNOWN_BORDER_INTERSECTION_RIGHT(v) { SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT = v; SpriteID.__f_UNKNOWN_BORDER_INTERSECTION_RIGHT_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_done = false;
  static get STASH_UNITS_SLANTED_TAB_EDGE_LEFT() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT = 998; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT;
  }
  static set STASH_UNITS_SLANTED_TAB_EDGE_LEFT(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_MIDDLE_done = false;
  static get STASH_UNITS_SLANTED_TAB_MIDDLE() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE = 999; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE;
  }
  static set STASH_UNITS_SLANTED_TAB_MIDDLE(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_done = false;
  static get STASH_UNITS_SLANTED_TAB_EDGE_RIGHT() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT = 1000; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT;
  }
  static set STASH_UNITS_SLANTED_TAB_EDGE_RIGHT(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED_done = false;
  static get STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED = 1001; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED;
  }
  static set STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_LEFT_HOVERED_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED_done = false;
  static get STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED = 1002; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED;
  }
  static set STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_MIDDLE_HOVERED_done = true; }
  static __f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED_done = false;
  static get STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED() {
    if (!SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED_done) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED_done = true; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED = 1003; }
    return SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED;
  }
  static set STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED(v) { SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED = v; SpriteID.__f_STASH_UNITS_SLANTED_TAB_EDGE_RIGHT_HOVERED_done = true; }
  static __f_UNKNOWN_BUTTON_METAL_CORNERS_done = false;
  static get UNKNOWN_BUTTON_METAL_CORNERS() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_done) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_done = true; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS = 1013; }
    return SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS;
  }
  static set UNKNOWN_BUTTON_METAL_CORNERS(v) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS = v; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_done = true; }
  static __f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED_done = false;
  static get UNKNOWN_BUTTON_METAL_CORNERS_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED_done) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED_done = true; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED = 1014; }
    return SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED;
  }
  static set UNKNOWN_BUTTON_METAL_CORNERS_HOVERED(v) { SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED = v; SpriteID.__f_UNKNOWN_BUTTON_METAL_CORNERS_HOVERED_done = true; }
  static __f_UNKNOWN_SLANTED_TAB_LONG_done = false;
  static get UNKNOWN_SLANTED_TAB_LONG() {
    if (!SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_done) { SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_done = true; SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG = 1015; }
    return SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG;
  }
  static set UNKNOWN_SLANTED_TAB_LONG(v) { SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG = v; SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_done = true; }
  static __f_UNKNOWN_SLANTED_TAB_LONG_HOVERED_done = false;
  static get UNKNOWN_SLANTED_TAB_LONG_HOVERED() {
    if (!SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED_done) { SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED_done = true; SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED = 1016; }
    return SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED;
  }
  static set UNKNOWN_SLANTED_TAB_LONG_HOVERED(v) { SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED = v; SpriteID.__f_UNKNOWN_SLANTED_TAB_LONG_HOVERED_done = true; }
  static __f_CHATBOX_done = false;
  static get CHATBOX() {
    if (!SpriteID.__f_CHATBOX_done) { SpriteID.__f_CHATBOX_done = true; SpriteID.__f_CHATBOX = 1017; }
    return SpriteID.__f_CHATBOX;
  }
  static set CHATBOX(v) { SpriteID.__f_CHATBOX = v; SpriteID.__f_CHATBOX_done = true; }
  static __f_CHATBOX_BUTTONS_BACKGROUND_STONES_done = false;
  static get CHATBOX_BUTTONS_BACKGROUND_STONES() {
    if (!SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES_done) { SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES_done = true; SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES = 1018; }
    return SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES;
  }
  static set CHATBOX_BUTTONS_BACKGROUND_STONES(v) { SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES = v; SpriteID.__f_CHATBOX_BUTTONS_BACKGROUND_STONES_done = true; }
  static __f_CHATBOX_BUTTON_done = false;
  static get CHATBOX_BUTTON() {
    if (!SpriteID.__f_CHATBOX_BUTTON_done) { SpriteID.__f_CHATBOX_BUTTON_done = true; SpriteID.__f_CHATBOX_BUTTON = 3051; }
    return SpriteID.__f_CHATBOX_BUTTON;
  }
  static set CHATBOX_BUTTON(v) { SpriteID.__f_CHATBOX_BUTTON = v; SpriteID.__f_CHATBOX_BUTTON_done = true; }
  static __f_CHATBOX_BUTTON_HOVERED_done = false;
  static get CHATBOX_BUTTON_HOVERED() {
    if (!SpriteID.__f_CHATBOX_BUTTON_HOVERED_done) { SpriteID.__f_CHATBOX_BUTTON_HOVERED_done = true; SpriteID.__f_CHATBOX_BUTTON_HOVERED = 3052; }
    return SpriteID.__f_CHATBOX_BUTTON_HOVERED;
  }
  static set CHATBOX_BUTTON_HOVERED(v) { SpriteID.__f_CHATBOX_BUTTON_HOVERED = v; SpriteID.__f_CHATBOX_BUTTON_HOVERED_done = true; }
  static __f_CHATBOX_BUTTON_NEW_MESSAGES_done = false;
  static get CHATBOX_BUTTON_NEW_MESSAGES() {
    if (!SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES_done) { SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES_done = true; SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES = 3055; }
    return SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES;
  }
  static set CHATBOX_BUTTON_NEW_MESSAGES(v) { SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES = v; SpriteID.__f_CHATBOX_BUTTON_NEW_MESSAGES_done = true; }
  static __f_CHATBOX_BUTTON_SELECTED_done = false;
  static get CHATBOX_BUTTON_SELECTED() {
    if (!SpriteID.__f_CHATBOX_BUTTON_SELECTED_done) { SpriteID.__f_CHATBOX_BUTTON_SELECTED_done = true; SpriteID.__f_CHATBOX_BUTTON_SELECTED = 3053; }
    return SpriteID.__f_CHATBOX_BUTTON_SELECTED;
  }
  static set CHATBOX_BUTTON_SELECTED(v) { SpriteID.__f_CHATBOX_BUTTON_SELECTED = v; SpriteID.__f_CHATBOX_BUTTON_SELECTED_done = true; }
  static __f_CHATBOX_BUTTON_SELECTED_HOVERED_done = false;
  static get CHATBOX_BUTTON_SELECTED_HOVERED() {
    if (!SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED_done) { SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED_done = true; SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED = 3054; }
    return SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED;
  }
  static set CHATBOX_BUTTON_SELECTED_HOVERED(v) { SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED = v; SpriteID.__f_CHATBOX_BUTTON_SELECTED_HOVERED_done = true; }
  static __f_CHATBOX_REPORT_BUTTON_done = false;
  static get CHATBOX_REPORT_BUTTON() {
    if (!SpriteID.__f_CHATBOX_REPORT_BUTTON_done) { SpriteID.__f_CHATBOX_REPORT_BUTTON_done = true; SpriteID.__f_CHATBOX_REPORT_BUTTON = 3057; }
    return SpriteID.__f_CHATBOX_REPORT_BUTTON;
  }
  static set CHATBOX_REPORT_BUTTON(v) { SpriteID.__f_CHATBOX_REPORT_BUTTON = v; SpriteID.__f_CHATBOX_REPORT_BUTTON_done = true; }
  static __f_CHATBOX_REPORT_BUTTON_HOVERED_done = false;
  static get CHATBOX_REPORT_BUTTON_HOVERED() {
    if (!SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED_done) { SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED_done = true; SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED = 3058; }
    return SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED;
  }
  static set CHATBOX_REPORT_BUTTON_HOVERED(v) { SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED = v; SpriteID.__f_CHATBOX_REPORT_BUTTON_HOVERED_done = true; }
  static __f_TAB_STONE_TOP_LEFT_SELECTED_done = false;
  static get TAB_STONE_TOP_LEFT_SELECTED() {
    if (!SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED_done) { SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED_done = true; SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED = 1026; }
    return SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED;
  }
  static set TAB_STONE_TOP_LEFT_SELECTED(v) { SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED = v; SpriteID.__f_TAB_STONE_TOP_LEFT_SELECTED_done = true; }
  static __f_TAB_STONE_TOP_RIGHT_SELECTED_done = false;
  static get TAB_STONE_TOP_RIGHT_SELECTED() {
    if (!SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED_done) { SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED_done = true; SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED = 1027; }
    return SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED;
  }
  static set TAB_STONE_TOP_RIGHT_SELECTED(v) { SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED = v; SpriteID.__f_TAB_STONE_TOP_RIGHT_SELECTED_done = true; }
  static __f_TAB_STONE_BOTTOM_LEFT_SELECTED_done = false;
  static get TAB_STONE_BOTTOM_LEFT_SELECTED() {
    if (!SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED_done) { SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED_done = true; SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED = 1028; }
    return SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED;
  }
  static set TAB_STONE_BOTTOM_LEFT_SELECTED(v) { SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED = v; SpriteID.__f_TAB_STONE_BOTTOM_LEFT_SELECTED_done = true; }
  static __f_TAB_STONE_BOTTOM_RIGHT_SELECTED_done = false;
  static get TAB_STONE_BOTTOM_RIGHT_SELECTED() {
    if (!SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED_done) { SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED_done = true; SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED = 1029; }
    return SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED;
  }
  static set TAB_STONE_BOTTOM_RIGHT_SELECTED(v) { SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED = v; SpriteID.__f_TAB_STONE_BOTTOM_RIGHT_SELECTED_done = true; }
  static __f_TAB_STONE_MIDDLE_SELECTED_done = false;
  static get TAB_STONE_MIDDLE_SELECTED() {
    if (!SpriteID.__f_TAB_STONE_MIDDLE_SELECTED_done) { SpriteID.__f_TAB_STONE_MIDDLE_SELECTED_done = true; SpriteID.__f_TAB_STONE_MIDDLE_SELECTED = 1030; }
    return SpriteID.__f_TAB_STONE_MIDDLE_SELECTED;
  }
  static set TAB_STONE_MIDDLE_SELECTED(v) { SpriteID.__f_TAB_STONE_MIDDLE_SELECTED = v; SpriteID.__f_TAB_STONE_MIDDLE_SELECTED_done = true; }
  static __f_FIXED_MODE_SIDE_PANEL_BACKGROUND_done = false;
  static get FIXED_MODE_SIDE_PANEL_BACKGROUND() {
    if (!SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND_done) { SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND_done = true; SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND = 1031; }
    return SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND;
  }
  static set FIXED_MODE_SIDE_PANEL_BACKGROUND(v) { SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND = v; SpriteID.__f_FIXED_MODE_SIDE_PANEL_BACKGROUND_done = true; }
  static __f_FIXED_MODE_TABS_ROW_BOTTOM_done = false;
  static get FIXED_MODE_TABS_ROW_BOTTOM() {
    if (!SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM_done) { SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM_done = true; SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM = 1032; }
    return SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM;
  }
  static set FIXED_MODE_TABS_ROW_BOTTOM(v) { SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM = v; SpriteID.__f_FIXED_MODE_TABS_ROW_BOTTOM_done = true; }
  static __f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER_done = false;
  static get OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER() {
    if (!SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER_done) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER_done = true; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER = 1033; }
    return SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER;
  }
  static set OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER(v) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER = v; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER_done = true; }
  static __f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER_done = false;
  static get OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER() {
    if (!SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER_done) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER_done = true; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER = 1034; }
    return SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER;
  }
  static set OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER(v) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER = v; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER_done = true; }
  static __f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT_done = false;
  static get OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT() {
    if (!SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT_done) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT = 1035; }
    return SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT;
  }
  static set OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT(v) { SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT = v; SpriteID.__f_OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; }
  static __f_FIXED_MODE_TABS_TOP_ROW_done = false;
  static get FIXED_MODE_TABS_TOP_ROW() {
    if (!SpriteID.__f_FIXED_MODE_TABS_TOP_ROW_done) { SpriteID.__f_FIXED_MODE_TABS_TOP_ROW_done = true; SpriteID.__f_FIXED_MODE_TABS_TOP_ROW = 1036; }
    return SpriteID.__f_FIXED_MODE_TABS_TOP_ROW;
  }
  static set FIXED_MODE_TABS_TOP_ROW(v) { SpriteID.__f_FIXED_MODE_TABS_TOP_ROW = v; SpriteID.__f_FIXED_MODE_TABS_TOP_ROW_done = true; }
  static __f_FIXED_MODE_MINIMAP_LEFT_EDGE_done = false;
  static get FIXED_MODE_MINIMAP_LEFT_EDGE() {
    if (!SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE_done) { SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE_done = true; SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE = 1037; }
    return SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE;
  }
  static set FIXED_MODE_MINIMAP_LEFT_EDGE(v) { SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE = v; SpriteID.__f_FIXED_MODE_MINIMAP_LEFT_EDGE_done = true; }
  static __f_FIXED_MODE_MINIMAP_RIGHT_EDGE_done = false;
  static get FIXED_MODE_MINIMAP_RIGHT_EDGE() {
    if (!SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE_done) { SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE_done = true; SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE = 1038; }
    return SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE;
  }
  static set FIXED_MODE_MINIMAP_RIGHT_EDGE(v) { SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE = v; SpriteID.__f_FIXED_MODE_MINIMAP_RIGHT_EDGE_done = true; }
  static __f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP_done = false;
  static get FIXED_MODE_WINDOW_FRAME_EDGE_TOP() {
    if (!SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP_done) { SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP_done = true; SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP = 1039; }
    return SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP;
  }
  static set FIXED_MODE_WINDOW_FRAME_EDGE_TOP(v) { SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP = v; SpriteID.__f_FIXED_MODE_WINDOW_FRAME_EDGE_TOP_done = true; }
  static __f_DIALOG_BACKGROUND_BRIGHTER_done = false;
  static get DIALOG_BACKGROUND_BRIGHTER() {
    if (!SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER_done) { SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER_done = true; SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER = 1040; }
    return SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER;
  }
  static set DIALOG_BACKGROUND_BRIGHTER(v) { SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER = v; SpriteID.__f_DIALOG_BACKGROUND_BRIGHTER_done = true; }
  static __f_BANK_DEPOSIT_INVENTORY_done = false;
  static get BANK_DEPOSIT_INVENTORY() {
    if (!SpriteID.__f_BANK_DEPOSIT_INVENTORY_done) { SpriteID.__f_BANK_DEPOSIT_INVENTORY_done = true; SpriteID.__f_BANK_DEPOSIT_INVENTORY = 1041; }
    return SpriteID.__f_BANK_DEPOSIT_INVENTORY;
  }
  static set BANK_DEPOSIT_INVENTORY(v) { SpriteID.__f_BANK_DEPOSIT_INVENTORY = v; SpriteID.__f_BANK_DEPOSIT_INVENTORY_done = true; }
  static __f_BANK_DEPOSIT_EQUIPMENT_done = false;
  static get BANK_DEPOSIT_EQUIPMENT() {
    if (!SpriteID.__f_BANK_DEPOSIT_EQUIPMENT_done) { SpriteID.__f_BANK_DEPOSIT_EQUIPMENT_done = true; SpriteID.__f_BANK_DEPOSIT_EQUIPMENT = 1042; }
    return SpriteID.__f_BANK_DEPOSIT_EQUIPMENT;
  }
  static set BANK_DEPOSIT_EQUIPMENT(v) { SpriteID.__f_BANK_DEPOSIT_EQUIPMENT = v; SpriteID.__f_BANK_DEPOSIT_EQUIPMENT_done = true; }
  static __f_BANK_SEARCH_done = false;
  static get BANK_SEARCH() {
    if (!SpriteID.__f_BANK_SEARCH_done) { SpriteID.__f_BANK_SEARCH_done = true; SpriteID.__f_BANK_SEARCH = 1043; }
    return SpriteID.__f_BANK_SEARCH;
  }
  static set BANK_SEARCH(v) { SpriteID.__f_BANK_SEARCH = v; SpriteID.__f_BANK_SEARCH_done = true; }
  static __f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT_done = false;
  static get MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT() {
    if (!SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT_done) { SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT_done = true; SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT = 1044; }
    return SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT;
  }
  static set MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT(v) { SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT = v; SpriteID.__f_MINIMAP_MARKER_PURPLE_PLAYER_FRIENDS_CHAT_done = true; }
  static __f_OPTIONS_PROFANITY_FILTER_done = false;
  static get OPTIONS_PROFANITY_FILTER() {
    if (!SpriteID.__f_OPTIONS_PROFANITY_FILTER_done) { SpriteID.__f_OPTIONS_PROFANITY_FILTER_done = true; SpriteID.__f_OPTIONS_PROFANITY_FILTER = 1045; }
    return SpriteID.__f_OPTIONS_PROFANITY_FILTER;
  }
  static set OPTIONS_PROFANITY_FILTER(v) { SpriteID.__f_OPTIONS_PROFANITY_FILTER = v; SpriteID.__f_OPTIONS_PROFANITY_FILTER_done = true; }
  static __f_PLAYER_KILLER_SKULL_1046_done = false;
  static get PLAYER_KILLER_SKULL_1046() {
    if (!SpriteID.__f_PLAYER_KILLER_SKULL_1046_done) { SpriteID.__f_PLAYER_KILLER_SKULL_1046_done = true; SpriteID.__f_PLAYER_KILLER_SKULL_1046 = 1046; }
    return SpriteID.__f_PLAYER_KILLER_SKULL_1046;
  }
  static set PLAYER_KILLER_SKULL_1046(v) { SpriteID.__f_PLAYER_KILLER_SKULL_1046 = v; SpriteID.__f_PLAYER_KILLER_SKULL_1046_done = true; }
  static __f_PLAYER_KILLING_DISABLED_OVERLAY_done = false;
  static get PLAYER_KILLING_DISABLED_OVERLAY() {
    if (!SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY_done) { SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY_done = true; SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY = 1047; }
    return SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY;
  }
  static set PLAYER_KILLING_DISABLED_OVERLAY(v) { SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY = v; SpriteID.__f_PLAYER_KILLING_DISABLED_OVERLAY_done = true; }
  static __f_UNKNOWN_BUTTON_MIDDLE_done = false;
  static get UNKNOWN_BUTTON_MIDDLE() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_done) { SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_done = true; SpriteID.__f_UNKNOWN_BUTTON_MIDDLE = 1048; }
    return SpriteID.__f_UNKNOWN_BUTTON_MIDDLE;
  }
  static set UNKNOWN_BUTTON_MIDDLE(v) { SpriteID.__f_UNKNOWN_BUTTON_MIDDLE = v; SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_done = true; }
  static __f_UNKNOWN_BUTTON_MIDDLE_SELECTED_done = false;
  static get UNKNOWN_BUTTON_MIDDLE_SELECTED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED_done) { SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED_done = true; SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED = 1049; }
    return SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED;
  }
  static set UNKNOWN_BUTTON_MIDDLE_SELECTED(v) { SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED = v; SpriteID.__f_UNKNOWN_BUTTON_MIDDLE_SELECTED_done = true; }
  static __f_LIST_SORTING_ARROW_ASCENDING_done = false;
  static get LIST_SORTING_ARROW_ASCENDING() {
    if (!SpriteID.__f_LIST_SORTING_ARROW_ASCENDING_done) { SpriteID.__f_LIST_SORTING_ARROW_ASCENDING_done = true; SpriteID.__f_LIST_SORTING_ARROW_ASCENDING = 1050; }
    return SpriteID.__f_LIST_SORTING_ARROW_ASCENDING;
  }
  static set LIST_SORTING_ARROW_ASCENDING(v) { SpriteID.__f_LIST_SORTING_ARROW_ASCENDING = v; SpriteID.__f_LIST_SORTING_ARROW_ASCENDING_done = true; }
  static __f_LIST_SORTING_ARROW_DESCENDING_done = false;
  static get LIST_SORTING_ARROW_DESCENDING() {
    if (!SpriteID.__f_LIST_SORTING_ARROW_DESCENDING_done) { SpriteID.__f_LIST_SORTING_ARROW_DESCENDING_done = true; SpriteID.__f_LIST_SORTING_ARROW_DESCENDING = 1051; }
    return SpriteID.__f_LIST_SORTING_ARROW_DESCENDING;
  }
  static set LIST_SORTING_ARROW_DESCENDING(v) { SpriteID.__f_LIST_SORTING_ARROW_DESCENDING = v; SpriteID.__f_LIST_SORTING_ARROW_DESCENDING_done = true; }
  static __f_TAB_HOUSE_UNUSED_done = false;
  static get TAB_HOUSE_UNUSED() {
    if (!SpriteID.__f_TAB_HOUSE_UNUSED_done) { SpriteID.__f_TAB_HOUSE_UNUSED_done = true; SpriteID.__f_TAB_HOUSE_UNUSED = 1052; }
    return SpriteID.__f_TAB_HOUSE_UNUSED;
  }
  static set TAB_HOUSE_UNUSED(v) { SpriteID.__f_TAB_HOUSE_UNUSED = v; SpriteID.__f_TAB_HOUSE_UNUSED_done = true; }
  static __f_TAB_QUESTS_RED_MINIGAMES_done = false;
  static get TAB_QUESTS_RED_MINIGAMES() {
    if (!SpriteID.__f_TAB_QUESTS_RED_MINIGAMES_done) { SpriteID.__f_TAB_QUESTS_RED_MINIGAMES_done = true; SpriteID.__f_TAB_QUESTS_RED_MINIGAMES = 1053; }
    return SpriteID.__f_TAB_QUESTS_RED_MINIGAMES;
  }
  static set TAB_QUESTS_RED_MINIGAMES(v) { SpriteID.__f_TAB_QUESTS_RED_MINIGAMES = v; SpriteID.__f_TAB_QUESTS_RED_MINIGAMES_done = true; }
  static __f_QUESTS_PAGE_ICON_RED_MINIGAMES_done = false;
  static get QUESTS_PAGE_ICON_RED_MINIGAMES() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES_done) { SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES_done = true; SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES = 1054; }
    return SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES;
  }
  static set QUESTS_PAGE_ICON_RED_MINIGAMES(v) { SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES = v; SpriteID.__f_QUESTS_PAGE_ICON_RED_MINIGAMES_done = true; }
  static __f_TAB_HOUSE_UNUSED_1055_done = false;
  static get TAB_HOUSE_UNUSED_1055() {
    if (!SpriteID.__f_TAB_HOUSE_UNUSED_1055_done) { SpriteID.__f_TAB_HOUSE_UNUSED_1055_done = true; SpriteID.__f_TAB_HOUSE_UNUSED_1055 = 1055; }
    return SpriteID.__f_TAB_HOUSE_UNUSED_1055;
  }
  static set TAB_HOUSE_UNUSED_1055(v) { SpriteID.__f_TAB_HOUSE_UNUSED_1055 = v; SpriteID.__f_TAB_HOUSE_UNUSED_1055_done = true; }
  static __f_UNUSED_TAB_QUESTS_RED_MINIGAMES_done = false;
  static get UNUSED_TAB_QUESTS_RED_MINIGAMES() {
    if (!SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES_done) { SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES_done = true; SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES = 1056; }
    return SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES;
  }
  static set UNUSED_TAB_QUESTS_RED_MINIGAMES(v) { SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES = v; SpriteID.__f_UNUSED_TAB_QUESTS_RED_MINIGAMES_done = true; }
  static __f_OPTIONS_DATA_ORBS_done = false;
  static get OPTIONS_DATA_ORBS() {
    if (!SpriteID.__f_OPTIONS_DATA_ORBS_done) { SpriteID.__f_OPTIONS_DATA_ORBS_done = true; SpriteID.__f_OPTIONS_DATA_ORBS = 1057; }
    return SpriteID.__f_OPTIONS_DATA_ORBS;
  }
  static set OPTIONS_DATA_ORBS(v) { SpriteID.__f_OPTIONS_DATA_ORBS = v; SpriteID.__f_OPTIONS_DATA_ORBS_done = true; }
  static __f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED_done = false;
  static get MINIMAP_ORB_PRAYER_ICON_ACTIVATED() {
    if (!SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED_done) { SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED_done = true; SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED = 1058; }
    return SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED;
  }
  static set MINIMAP_ORB_PRAYER_ICON_ACTIVATED(v) { SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED = v; SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_ACTIVATED_done = true; }
  static __f_MINIMAP_ORB_EMPTY_done = false;
  static get MINIMAP_ORB_EMPTY() {
    if (!SpriteID.__f_MINIMAP_ORB_EMPTY_done) { SpriteID.__f_MINIMAP_ORB_EMPTY_done = true; SpriteID.__f_MINIMAP_ORB_EMPTY = 1059; }
    return SpriteID.__f_MINIMAP_ORB_EMPTY;
  }
  static set MINIMAP_ORB_EMPTY(v) { SpriteID.__f_MINIMAP_ORB_EMPTY = v; SpriteID.__f_MINIMAP_ORB_EMPTY_done = true; }
  static __f_MINIMAP_ORB_HITPOINTS_done = false;
  static get MINIMAP_ORB_HITPOINTS() {
    if (!SpriteID.__f_MINIMAP_ORB_HITPOINTS_done) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_done = true; SpriteID.__f_MINIMAP_ORB_HITPOINTS = 1060; }
    return SpriteID.__f_MINIMAP_ORB_HITPOINTS;
  }
  static set MINIMAP_ORB_HITPOINTS(v) { SpriteID.__f_MINIMAP_ORB_HITPOINTS = v; SpriteID.__f_MINIMAP_ORB_HITPOINTS_done = true; }
  static __f_MINIMAP_ORB_HITPOINTS_POISON_done = false;
  static get MINIMAP_ORB_HITPOINTS_POISON() {
    if (!SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON_done) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON_done = true; SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON = 1061; }
    return SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON;
  }
  static set MINIMAP_ORB_HITPOINTS_POISON(v) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON = v; SpriteID.__f_MINIMAP_ORB_HITPOINTS_POISON_done = true; }
  static __f_MINIMAP_ORB_HITPOINTS_DISEASE_done = false;
  static get MINIMAP_ORB_HITPOINTS_DISEASE() {
    if (!SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE_done) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE_done = true; SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE = 1062; }
    return SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE;
  }
  static set MINIMAP_ORB_HITPOINTS_DISEASE(v) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE = v; SpriteID.__f_MINIMAP_ORB_HITPOINTS_DISEASE_done = true; }
  static __f_MINIMAP_ORB_PRAYER_done = false;
  static get MINIMAP_ORB_PRAYER() {
    if (!SpriteID.__f_MINIMAP_ORB_PRAYER_done) { SpriteID.__f_MINIMAP_ORB_PRAYER_done = true; SpriteID.__f_MINIMAP_ORB_PRAYER = 1063; }
    return SpriteID.__f_MINIMAP_ORB_PRAYER;
  }
  static set MINIMAP_ORB_PRAYER(v) { SpriteID.__f_MINIMAP_ORB_PRAYER = v; SpriteID.__f_MINIMAP_ORB_PRAYER_done = true; }
  static __f_MINIMAP_ORB_RUN_done = false;
  static get MINIMAP_ORB_RUN() {
    if (!SpriteID.__f_MINIMAP_ORB_RUN_done) { SpriteID.__f_MINIMAP_ORB_RUN_done = true; SpriteID.__f_MINIMAP_ORB_RUN = 1064; }
    return SpriteID.__f_MINIMAP_ORB_RUN;
  }
  static set MINIMAP_ORB_RUN(v) { SpriteID.__f_MINIMAP_ORB_RUN = v; SpriteID.__f_MINIMAP_ORB_RUN_done = true; }
  static __f_MINIMAP_ORB_RUN_ACTIVATED_done = false;
  static get MINIMAP_ORB_RUN_ACTIVATED() {
    if (!SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED_done) { SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED_done = true; SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED = 1065; }
    return SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED;
  }
  static set MINIMAP_ORB_RUN_ACTIVATED(v) { SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED = v; SpriteID.__f_MINIMAP_ORB_RUN_ACTIVATED_done = true; }
  static __f_MINIMAP_ORB_PRAYER_ACTIVATED_done = false;
  static get MINIMAP_ORB_PRAYER_ACTIVATED() {
    if (!SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED_done) { SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED_done = true; SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED = 1066; }
    return SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED;
  }
  static set MINIMAP_ORB_PRAYER_ACTIVATED(v) { SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED = v; SpriteID.__f_MINIMAP_ORB_PRAYER_ACTIVATED_done = true; }
  static __f_MINIMAP_ORB_HITPOINTS_ICON_done = false;
  static get MINIMAP_ORB_HITPOINTS_ICON() {
    if (!SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON_done) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON_done = true; SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON = 1067; }
    return SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON;
  }
  static set MINIMAP_ORB_HITPOINTS_ICON(v) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON = v; SpriteID.__f_MINIMAP_ORB_HITPOINTS_ICON_done = true; }
  static __f_MINIMAP_ORB_PRAYER_ICON_done = false;
  static get MINIMAP_ORB_PRAYER_ICON() {
    if (!SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_done) { SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_done = true; SpriteID.__f_MINIMAP_ORB_PRAYER_ICON = 1068; }
    return SpriteID.__f_MINIMAP_ORB_PRAYER_ICON;
  }
  static set MINIMAP_ORB_PRAYER_ICON(v) { SpriteID.__f_MINIMAP_ORB_PRAYER_ICON = v; SpriteID.__f_MINIMAP_ORB_PRAYER_ICON_done = true; }
  static __f_MINIMAP_ORB_WALK_ICON_done = false;
  static get MINIMAP_ORB_WALK_ICON() {
    if (!SpriteID.__f_MINIMAP_ORB_WALK_ICON_done) { SpriteID.__f_MINIMAP_ORB_WALK_ICON_done = true; SpriteID.__f_MINIMAP_ORB_WALK_ICON = 1069; }
    return SpriteID.__f_MINIMAP_ORB_WALK_ICON;
  }
  static set MINIMAP_ORB_WALK_ICON(v) { SpriteID.__f_MINIMAP_ORB_WALK_ICON = v; SpriteID.__f_MINIMAP_ORB_WALK_ICON_done = true; }
  static __f_MINIMAP_ORB_RUN_ICON_done = false;
  static get MINIMAP_ORB_RUN_ICON() {
    if (!SpriteID.__f_MINIMAP_ORB_RUN_ICON_done) { SpriteID.__f_MINIMAP_ORB_RUN_ICON_done = true; SpriteID.__f_MINIMAP_ORB_RUN_ICON = 1070; }
    return SpriteID.__f_MINIMAP_ORB_RUN_ICON;
  }
  static set MINIMAP_ORB_RUN_ICON(v) { SpriteID.__f_MINIMAP_ORB_RUN_ICON = v; SpriteID.__f_MINIMAP_ORB_RUN_ICON_done = true; }
  static __f_MINIMAP_ORB_FRAME_done = false;
  static get MINIMAP_ORB_FRAME() {
    if (!SpriteID.__f_MINIMAP_ORB_FRAME_done) { SpriteID.__f_MINIMAP_ORB_FRAME_done = true; SpriteID.__f_MINIMAP_ORB_FRAME = 1071; }
    return SpriteID.__f_MINIMAP_ORB_FRAME;
  }
  static set MINIMAP_ORB_FRAME(v) { SpriteID.__f_MINIMAP_ORB_FRAME = v; SpriteID.__f_MINIMAP_ORB_FRAME_done = true; }
  static __f_MINIMAP_ORB_FRAME_HOVERED_done = false;
  static get MINIMAP_ORB_FRAME_HOVERED() {
    if (!SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED_done) { SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED_done = true; SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED = 1072; }
    return SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED;
  }
  static set MINIMAP_ORB_FRAME_HOVERED(v) { SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED = v; SpriteID.__f_MINIMAP_ORB_FRAME_HOVERED_done = true; }
  static __f_OPTIONS_CAMERA_done = false;
  static get OPTIONS_CAMERA() {
    if (!SpriteID.__f_OPTIONS_CAMERA_done) { SpriteID.__f_OPTIONS_CAMERA_done = true; SpriteID.__f_OPTIONS_CAMERA = 1073; }
    return SpriteID.__f_OPTIONS_CAMERA;
  }
  static set OPTIONS_CAMERA(v) { SpriteID.__f_OPTIONS_CAMERA = v; SpriteID.__f_OPTIONS_CAMERA_done = true; }
  static __f_BANK_DEPOSIT_LOOTING_BAG_done = false;
  static get BANK_DEPOSIT_LOOTING_BAG() {
    if (!SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG_done) { SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG_done = true; SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG = 1074; }
    return SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG;
  }
  static set BANK_DEPOSIT_LOOTING_BAG(v) { SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG = v; SpriteID.__f_BANK_DEPOSIT_LOOTING_BAG_done = true; }
  static __f_TEXTURE_LAVA_RED_done = false;
  static get TEXTURE_LAVA_RED() {
    if (!SpriteID.__f_TEXTURE_LAVA_RED_done) { SpriteID.__f_TEXTURE_LAVA_RED_done = true; SpriteID.__f_TEXTURE_LAVA_RED = 1075; }
    return SpriteID.__f_TEXTURE_LAVA_RED;
  }
  static set TEXTURE_LAVA_RED(v) { SpriteID.__f_TEXTURE_LAVA_RED = v; SpriteID.__f_TEXTURE_LAVA_RED_done = true; }
  static __f_TEXTURE_LAVA_WHITE_done = false;
  static get TEXTURE_LAVA_WHITE() {
    if (!SpriteID.__f_TEXTURE_LAVA_WHITE_done) { SpriteID.__f_TEXTURE_LAVA_WHITE_done = true; SpriteID.__f_TEXTURE_LAVA_WHITE = 1076; }
    return SpriteID.__f_TEXTURE_LAVA_WHITE;
  }
  static set TEXTURE_LAVA_WHITE(v) { SpriteID.__f_TEXTURE_LAVA_WHITE = v; SpriteID.__f_TEXTURE_LAVA_WHITE_done = true; }
  static __f_BANK_TAB_done = false;
  static get BANK_TAB() {
    if (!SpriteID.__f_BANK_TAB_done) { SpriteID.__f_BANK_TAB_done = true; SpriteID.__f_BANK_TAB = 1077; }
    return SpriteID.__f_BANK_TAB;
  }
  static set BANK_TAB(v) { SpriteID.__f_BANK_TAB = v; SpriteID.__f_BANK_TAB_done = true; }
  static __f_BANK_TAB_HOVERED_done = false;
  static get BANK_TAB_HOVERED() {
    if (!SpriteID.__f_BANK_TAB_HOVERED_done) { SpriteID.__f_BANK_TAB_HOVERED_done = true; SpriteID.__f_BANK_TAB_HOVERED = 1078; }
    return SpriteID.__f_BANK_TAB_HOVERED;
  }
  static set BANK_TAB_HOVERED(v) { SpriteID.__f_BANK_TAB_HOVERED = v; SpriteID.__f_BANK_TAB_HOVERED_done = true; }
  static __f_BANK_TAB_SELECTED_done = false;
  static get BANK_TAB_SELECTED() {
    if (!SpriteID.__f_BANK_TAB_SELECTED_done) { SpriteID.__f_BANK_TAB_SELECTED_done = true; SpriteID.__f_BANK_TAB_SELECTED = 1079; }
    return SpriteID.__f_BANK_TAB_SELECTED;
  }
  static set BANK_TAB_SELECTED(v) { SpriteID.__f_BANK_TAB_SELECTED = v; SpriteID.__f_BANK_TAB_SELECTED_done = true; }
  static __f_BANK_TAB_EMPTY_done = false;
  static get BANK_TAB_EMPTY() {
    if (!SpriteID.__f_BANK_TAB_EMPTY_done) { SpriteID.__f_BANK_TAB_EMPTY_done = true; SpriteID.__f_BANK_TAB_EMPTY = 1080; }
    return SpriteID.__f_BANK_TAB_EMPTY;
  }
  static set BANK_TAB_EMPTY(v) { SpriteID.__f_BANK_TAB_EMPTY = v; SpriteID.__f_BANK_TAB_EMPTY_done = true; }
  static __f_BANK_ALL_ITEMS_TAB_ICON_done = false;
  static get BANK_ALL_ITEMS_TAB_ICON() {
    if (!SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON_done) { SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON_done = true; SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON = 1081; }
    return SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON;
  }
  static set BANK_ALL_ITEMS_TAB_ICON(v) { SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON = v; SpriteID.__f_BANK_ALL_ITEMS_TAB_ICON_done = true; }
  static __f_BANK_ADD_TAB_ICON_done = false;
  static get BANK_ADD_TAB_ICON() {
    if (!SpriteID.__f_BANK_ADD_TAB_ICON_done) { SpriteID.__f_BANK_ADD_TAB_ICON_done = true; SpriteID.__f_BANK_ADD_TAB_ICON = 1082; }
    return SpriteID.__f_BANK_ADD_TAB_ICON;
  }
  static set BANK_ADD_TAB_ICON(v) { SpriteID.__f_BANK_ADD_TAB_ICON = v; SpriteID.__f_BANK_ADD_TAB_ICON_done = true; }
  static __f_BANK_SHOW_MENU_ICON_done = false;
  static get BANK_SHOW_MENU_ICON() {
    if (!SpriteID.__f_BANK_SHOW_MENU_ICON_done) { SpriteID.__f_BANK_SHOW_MENU_ICON_done = true; SpriteID.__f_BANK_SHOW_MENU_ICON = 1083; }
    return SpriteID.__f_BANK_SHOW_MENU_ICON;
  }
  static set BANK_SHOW_MENU_ICON(v) { SpriteID.__f_BANK_SHOW_MENU_ICON = v; SpriteID.__f_BANK_SHOW_MENU_ICON_done = true; }
  static __f_OPTIONS_DISPLAY_done = false;
  static get OPTIONS_DISPLAY() {
    if (!SpriteID.__f_OPTIONS_DISPLAY_done) { SpriteID.__f_OPTIONS_DISPLAY_done = true; SpriteID.__f_OPTIONS_DISPLAY = 1084; }
    return SpriteID.__f_OPTIONS_DISPLAY;
  }
  static set OPTIONS_DISPLAY(v) { SpriteID.__f_OPTIONS_DISPLAY = v; SpriteID.__f_OPTIONS_DISPLAY_done = true; }
  static __f_OPTIONS_CHAT_done = false;
  static get OPTIONS_CHAT() {
    if (!SpriteID.__f_OPTIONS_CHAT_done) { SpriteID.__f_OPTIONS_CHAT_done = true; SpriteID.__f_OPTIONS_CHAT = 1085; }
    return SpriteID.__f_OPTIONS_CHAT;
  }
  static set OPTIONS_CHAT(v) { SpriteID.__f_OPTIONS_CHAT = v; SpriteID.__f_OPTIONS_CHAT_done = true; }
  static __f_OPTIONS_ROOFS_done = false;
  static get OPTIONS_ROOFS() {
    if (!SpriteID.__f_OPTIONS_ROOFS_done) { SpriteID.__f_OPTIONS_ROOFS_done = true; SpriteID.__f_OPTIONS_ROOFS = 1086; }
    return SpriteID.__f_OPTIONS_ROOFS;
  }
  static set OPTIONS_ROOFS(v) { SpriteID.__f_OPTIONS_ROOFS = v; SpriteID.__f_OPTIONS_ROOFS_done = true; }
  static __f_OPTIONS_XP_TO_NEXT_LEVEL_done = false;
  static get OPTIONS_XP_TO_NEXT_LEVEL() {
    if (!SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL_done) { SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL_done = true; SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL = 1087; }
    return SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL;
  }
  static set OPTIONS_XP_TO_NEXT_LEVEL(v) { SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL = v; SpriteID.__f_OPTIONS_XP_TO_NEXT_LEVEL_done = true; }
  static __f_OPTIONS_CONTROLS_done = false;
  static get OPTIONS_CONTROLS() {
    if (!SpriteID.__f_OPTIONS_CONTROLS_done) { SpriteID.__f_OPTIONS_CONTROLS_done = true; SpriteID.__f_OPTIONS_CONTROLS = 1088; }
    return SpriteID.__f_OPTIONS_CONTROLS;
  }
  static set OPTIONS_CONTROLS(v) { SpriteID.__f_OPTIONS_CONTROLS = v; SpriteID.__f_OPTIONS_CONTROLS_done = true; }
  static __f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT_done = false;
  static get OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT() {
    if (!SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT_done) { SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT_done = true; SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT = 1089; }
    return SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT;
  }
  static set OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT(v) { SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT = v; SpriteID.__f_OPTIONS_LOGIN_LOGOUT_NOTIFICATION_TIMEOUT_done = true; }
  static __f_EQUIPMENT_GUIDE_PRICES_done = false;
  static get EQUIPMENT_GUIDE_PRICES() {
    if (!SpriteID.__f_EQUIPMENT_GUIDE_PRICES_done) { SpriteID.__f_EQUIPMENT_GUIDE_PRICES_done = true; SpriteID.__f_EQUIPMENT_GUIDE_PRICES = 1090; }
    return SpriteID.__f_EQUIPMENT_GUIDE_PRICES;
  }
  static set EQUIPMENT_GUIDE_PRICES(v) { SpriteID.__f_EQUIPMENT_GUIDE_PRICES = v; SpriteID.__f_EQUIPMENT_GUIDE_PRICES_done = true; }
  static __f_OPTIONS_SIDE_PANELS_done = false;
  static get OPTIONS_SIDE_PANELS() {
    if (!SpriteID.__f_OPTIONS_SIDE_PANELS_done) { SpriteID.__f_OPTIONS_SIDE_PANELS_done = true; SpriteID.__f_OPTIONS_SIDE_PANELS = 1091; }
    return SpriteID.__f_OPTIONS_SIDE_PANELS;
  }
  static set OPTIONS_SIDE_PANELS(v) { SpriteID.__f_OPTIONS_SIDE_PANELS = v; SpriteID.__f_OPTIONS_SIDE_PANELS_done = true; }
  static __f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION_done = false;
  static get MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION() {
    if (!SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION_done) { SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION_done = true; SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION = 1092; }
    return SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION;
  }
  static set MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION(v) { SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION = v; SpriteID.__f_MINIMAP_ORB_RUN_ICON_SLOWED_DEPLETION_done = true; }
  static __f_FRIENDS_PREVIOUS_USERNAME_done = false;
  static get FRIENDS_PREVIOUS_USERNAME() {
    if (!SpriteID.__f_FRIENDS_PREVIOUS_USERNAME_done) { SpriteID.__f_FRIENDS_PREVIOUS_USERNAME_done = true; SpriteID.__f_FRIENDS_PREVIOUS_USERNAME = 1093; }
    return SpriteID.__f_FRIENDS_PREVIOUS_USERNAME;
  }
  static set FRIENDS_PREVIOUS_USERNAME(v) { SpriteID.__f_FRIENDS_PREVIOUS_USERNAME = v; SpriteID.__f_FRIENDS_PREVIOUS_USERNAME_done = true; }
  static __f_UNKNOWN_MAP_ICON_INFORMATION_I_done = false;
  static get UNKNOWN_MAP_ICON_INFORMATION_I() {
    if (!SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_done) { SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_done = true; SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I = 1094; }
    return SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I;
  }
  static set UNKNOWN_MAP_ICON_INFORMATION_I(v) { SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I = v; SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_done = true; }
  static __f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW_done = false;
  static get BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW() {
    if (!SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW_done) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW_done = true; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW = 1096; }
    return SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW;
  }
  static set BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW(v) { SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW = v; SpriteID.__f_BOUNTY_HUNTER_TARGET_WEALTH_1_VERY_LOW_done = true; }
  static __f_DEADMAN_BANK_KEYS_5_done = false;
  static get DEADMAN_BANK_KEYS_5() {
    if (!SpriteID.__f_DEADMAN_BANK_KEYS_5_done) { SpriteID.__f_DEADMAN_BANK_KEYS_5_done = true; SpriteID.__f_DEADMAN_BANK_KEYS_5 = 1097; }
    return SpriteID.__f_DEADMAN_BANK_KEYS_5;
  }
  static set DEADMAN_BANK_KEYS_5(v) { SpriteID.__f_DEADMAN_BANK_KEYS_5 = v; SpriteID.__f_DEADMAN_BANK_KEYS_5_done = true; }
  static __f_ABLEGAMERS_PROMO_BANNER_done = false;
  static get ABLEGAMERS_PROMO_BANNER() {
    if (!SpriteID.__f_ABLEGAMERS_PROMO_BANNER_done) { SpriteID.__f_ABLEGAMERS_PROMO_BANNER_done = true; SpriteID.__f_ABLEGAMERS_PROMO_BANNER = 1098; }
    return SpriteID.__f_ABLEGAMERS_PROMO_BANNER;
  }
  static set ABLEGAMERS_PROMO_BANNER(v) { SpriteID.__f_ABLEGAMERS_PROMO_BANNER = v; SpriteID.__f_ABLEGAMERS_PROMO_BANNER_done = true; }
  static __f_YOUNGMINDS_PROMO_BANNER_done = false;
  static get YOUNGMINDS_PROMO_BANNER() {
    if (!SpriteID.__f_YOUNGMINDS_PROMO_BANNER_done) { SpriteID.__f_YOUNGMINDS_PROMO_BANNER_done = true; SpriteID.__f_YOUNGMINDS_PROMO_BANNER = 1099; }
    return SpriteID.__f_YOUNGMINDS_PROMO_BANNER;
  }
  static set YOUNGMINDS_PROMO_BANNER(v) { SpriteID.__f_YOUNGMINDS_PROMO_BANNER = v; SpriteID.__f_YOUNGMINDS_PROMO_BANNER_done = true; }
  static __f_DONATEGAMES_PROMO_BANNER_done = false;
  static get DONATEGAMES_PROMO_BANNER() {
    if (!SpriteID.__f_DONATEGAMES_PROMO_BANNER_done) { SpriteID.__f_DONATEGAMES_PROMO_BANNER_done = true; SpriteID.__f_DONATEGAMES_PROMO_BANNER = 1100; }
    return SpriteID.__f_DONATEGAMES_PROMO_BANNER;
  }
  static set DONATEGAMES_PROMO_BANNER(v) { SpriteID.__f_DONATEGAMES_PROMO_BANNER = v; SpriteID.__f_DONATEGAMES_PROMO_BANNER_done = true; }
  static __f_MINIMAP_ORB_HITPOINTS_VENOM_done = false;
  static get MINIMAP_ORB_HITPOINTS_VENOM() {
    if (!SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM_done) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM_done = true; SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM = 1102; }
    return SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM;
  }
  static set MINIMAP_ORB_HITPOINTS_VENOM(v) { SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM = v; SpriteID.__f_MINIMAP_ORB_HITPOINTS_VENOM_done = true; }
  static __f_PAYPAL_DONATE_BUTTON_done = false;
  static get PAYPAL_DONATE_BUTTON() {
    if (!SpriteID.__f_PAYPAL_DONATE_BUTTON_done) { SpriteID.__f_PAYPAL_DONATE_BUTTON_done = true; SpriteID.__f_PAYPAL_DONATE_BUTTON = 1103; }
    return SpriteID.__f_PAYPAL_DONATE_BUTTON;
  }
  static set PAYPAL_DONATE_BUTTON(v) { SpriteID.__f_PAYPAL_DONATE_BUTTON = v; SpriteID.__f_PAYPAL_DONATE_BUTTON_done = true; }
  static __f_GAMEBLAST15_PROMO_BANNER_done = false;
  static get GAMEBLAST15_PROMO_BANNER() {
    if (!SpriteID.__f_GAMEBLAST15_PROMO_BANNER_done) { SpriteID.__f_GAMEBLAST15_PROMO_BANNER_done = true; SpriteID.__f_GAMEBLAST15_PROMO_BANNER = 1104; }
    return SpriteID.__f_GAMEBLAST15_PROMO_BANNER;
  }
  static set GAMEBLAST15_PROMO_BANNER(v) { SpriteID.__f_GAMEBLAST15_PROMO_BANNER = v; SpriteID.__f_GAMEBLAST15_PROMO_BANNER_done = true; }
  static __f_SPECIALEFFECT_PROMO_BANNER_done = false;
  static get SPECIALEFFECT_PROMO_BANNER() {
    if (!SpriteID.__f_SPECIALEFFECT_PROMO_BANNER_done) { SpriteID.__f_SPECIALEFFECT_PROMO_BANNER_done = true; SpriteID.__f_SPECIALEFFECT_PROMO_BANNER = 1105; }
    return SpriteID.__f_SPECIALEFFECT_PROMO_BANNER;
  }
  static set SPECIALEFFECT_PROMO_BANNER(v) { SpriteID.__f_SPECIALEFFECT_PROMO_BANNER = v; SpriteID.__f_SPECIALEFFECT_PROMO_BANNER_done = true; }
  static __f_GE_MAKE_OFFER_SELL_done = false;
  static get GE_MAKE_OFFER_SELL() {
    if (!SpriteID.__f_GE_MAKE_OFFER_SELL_done) { SpriteID.__f_GE_MAKE_OFFER_SELL_done = true; SpriteID.__f_GE_MAKE_OFFER_SELL = 1106; }
    return SpriteID.__f_GE_MAKE_OFFER_SELL;
  }
  static set GE_MAKE_OFFER_SELL(v) { SpriteID.__f_GE_MAKE_OFFER_SELL = v; SpriteID.__f_GE_MAKE_OFFER_SELL_done = true; }
  static __f_GE_MAKE_OFFER_SELL_HOVERED_done = false;
  static get GE_MAKE_OFFER_SELL_HOVERED() {
    if (!SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED_done) { SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED_done = true; SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED = 1107; }
    return SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED;
  }
  static set GE_MAKE_OFFER_SELL_HOVERED(v) { SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED = v; SpriteID.__f_GE_MAKE_OFFER_SELL_HOVERED_done = true; }
  static __f_GE_MAKE_OFFER_BUY_done = false;
  static get GE_MAKE_OFFER_BUY() {
    if (!SpriteID.__f_GE_MAKE_OFFER_BUY_done) { SpriteID.__f_GE_MAKE_OFFER_BUY_done = true; SpriteID.__f_GE_MAKE_OFFER_BUY = 1108; }
    return SpriteID.__f_GE_MAKE_OFFER_BUY;
  }
  static set GE_MAKE_OFFER_BUY(v) { SpriteID.__f_GE_MAKE_OFFER_BUY = v; SpriteID.__f_GE_MAKE_OFFER_BUY_done = true; }
  static __f_GE_MAKE_OFFER_BUY_HOVERED_done = false;
  static get GE_MAKE_OFFER_BUY_HOVERED() {
    if (!SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED_done) { SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED_done = true; SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED = 1109; }
    return SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED;
  }
  static set GE_MAKE_OFFER_BUY_HOVERED(v) { SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED = v; SpriteID.__f_GE_MAKE_OFFER_BUY_HOVERED_done = true; }
  static __f_GE_BUTTON_done = false;
  static get GE_BUTTON() {
    if (!SpriteID.__f_GE_BUTTON_done) { SpriteID.__f_GE_BUTTON_done = true; SpriteID.__f_GE_BUTTON = 1110; }
    return SpriteID.__f_GE_BUTTON;
  }
  static set GE_BUTTON(v) { SpriteID.__f_GE_BUTTON = v; SpriteID.__f_GE_BUTTON_done = true; }
  static __f_GE_BUTTON_HOVERED_done = false;
  static get GE_BUTTON_HOVERED() {
    if (!SpriteID.__f_GE_BUTTON_HOVERED_done) { SpriteID.__f_GE_BUTTON_HOVERED_done = true; SpriteID.__f_GE_BUTTON_HOVERED = 1111; }
    return SpriteID.__f_GE_BUTTON_HOVERED;
  }
  static set GE_BUTTON_HOVERED(v) { SpriteID.__f_GE_BUTTON_HOVERED = v; SpriteID.__f_GE_BUTTON_HOVERED_done = true; }
  static __f_GE_GUIDE_PRICE_done = false;
  static get GE_GUIDE_PRICE() {
    if (!SpriteID.__f_GE_GUIDE_PRICE_done) { SpriteID.__f_GE_GUIDE_PRICE_done = true; SpriteID.__f_GE_GUIDE_PRICE = 1112; }
    return SpriteID.__f_GE_GUIDE_PRICE;
  }
  static set GE_GUIDE_PRICE(v) { SpriteID.__f_GE_GUIDE_PRICE = v; SpriteID.__f_GE_GUIDE_PRICE_done = true; }
  static __f_GE_SEARCH_done = false;
  static get GE_SEARCH() {
    if (!SpriteID.__f_GE_SEARCH_done) { SpriteID.__f_GE_SEARCH_done = true; SpriteID.__f_GE_SEARCH = 1113; }
    return SpriteID.__f_GE_SEARCH;
  }
  static set GE_SEARCH(v) { SpriteID.__f_GE_SEARCH = v; SpriteID.__f_GE_SEARCH_done = true; }
  static __f_GE_FAST_DECREMENT_ARROW_done = false;
  static get GE_FAST_DECREMENT_ARROW() {
    if (!SpriteID.__f_GE_FAST_DECREMENT_ARROW_done) { SpriteID.__f_GE_FAST_DECREMENT_ARROW_done = true; SpriteID.__f_GE_FAST_DECREMENT_ARROW = 1114; }
    return SpriteID.__f_GE_FAST_DECREMENT_ARROW;
  }
  static set GE_FAST_DECREMENT_ARROW(v) { SpriteID.__f_GE_FAST_DECREMENT_ARROW = v; SpriteID.__f_GE_FAST_DECREMENT_ARROW_done = true; }
  static __f_GE_FAST_INCREMENT_ARROW_done = false;
  static get GE_FAST_INCREMENT_ARROW() {
    if (!SpriteID.__f_GE_FAST_INCREMENT_ARROW_done) { SpriteID.__f_GE_FAST_INCREMENT_ARROW_done = true; SpriteID.__f_GE_FAST_INCREMENT_ARROW = 1115; }
    return SpriteID.__f_GE_FAST_INCREMENT_ARROW;
  }
  static set GE_FAST_INCREMENT_ARROW(v) { SpriteID.__f_GE_FAST_INCREMENT_ARROW = v; SpriteID.__f_GE_FAST_INCREMENT_ARROW_done = true; }
  static __f_GE_DECREMENT_BUTTON_done = false;
  static get GE_DECREMENT_BUTTON() {
    if (!SpriteID.__f_GE_DECREMENT_BUTTON_done) { SpriteID.__f_GE_DECREMENT_BUTTON_done = true; SpriteID.__f_GE_DECREMENT_BUTTON = 1116; }
    return SpriteID.__f_GE_DECREMENT_BUTTON;
  }
  static set GE_DECREMENT_BUTTON(v) { SpriteID.__f_GE_DECREMENT_BUTTON = v; SpriteID.__f_GE_DECREMENT_BUTTON_done = true; }
  static __f_GE_INCREMENT_BUTTON_done = false;
  static get GE_INCREMENT_BUTTON() {
    if (!SpriteID.__f_GE_INCREMENT_BUTTON_done) { SpriteID.__f_GE_INCREMENT_BUTTON_done = true; SpriteID.__f_GE_INCREMENT_BUTTON = 1117; }
    return SpriteID.__f_GE_INCREMENT_BUTTON;
  }
  static set GE_INCREMENT_BUTTON(v) { SpriteID.__f_GE_INCREMENT_BUTTON = v; SpriteID.__f_GE_INCREMENT_BUTTON_done = true; }
  static __f_GE_COLLECTION_BOX_OFFER_BUY_done = false;
  static get GE_COLLECTION_BOX_OFFER_BUY() {
    if (!SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY_done) { SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY_done = true; SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY = 1118; }
    return SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY;
  }
  static set GE_COLLECTION_BOX_OFFER_BUY(v) { SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY = v; SpriteID.__f_GE_COLLECTION_BOX_OFFER_BUY_done = true; }
  static __f_GE_COLLECTION_BOX_OFFER_SELL_done = false;
  static get GE_COLLECTION_BOX_OFFER_SELL() {
    if (!SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL_done) { SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL_done = true; SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL = 1119; }
    return SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL;
  }
  static set GE_COLLECTION_BOX_OFFER_SELL(v) { SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL = v; SpriteID.__f_GE_COLLECTION_BOX_OFFER_SELL_done = true; }
  static __f_GE_SELECTED_ITEM_BOX_done = false;
  static get GE_SELECTED_ITEM_BOX() {
    if (!SpriteID.__f_GE_SELECTED_ITEM_BOX_done) { SpriteID.__f_GE_SELECTED_ITEM_BOX_done = true; SpriteID.__f_GE_SELECTED_ITEM_BOX = 1120; }
    return SpriteID.__f_GE_SELECTED_ITEM_BOX;
  }
  static set GE_SELECTED_ITEM_BOX(v) { SpriteID.__f_GE_SELECTED_ITEM_BOX = v; SpriteID.__f_GE_SELECTED_ITEM_BOX_done = true; }
  static __f_GE_SELECTED_ITEM_BOX_GLOWING_done = false;
  static get GE_SELECTED_ITEM_BOX_GLOWING() {
    if (!SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING_done) { SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING_done = true; SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING = 1121; }
    return SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING;
  }
  static set GE_SELECTED_ITEM_BOX_GLOWING(v) { SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING = v; SpriteID.__f_GE_SELECTED_ITEM_BOX_GLOWING_done = true; }
  static __f_GE_BACK_ARROW_BUTTON_done = false;
  static get GE_BACK_ARROW_BUTTON() {
    if (!SpriteID.__f_GE_BACK_ARROW_BUTTON_done) { SpriteID.__f_GE_BACK_ARROW_BUTTON_done = true; SpriteID.__f_GE_BACK_ARROW_BUTTON = 1122; }
    return SpriteID.__f_GE_BACK_ARROW_BUTTON;
  }
  static set GE_BACK_ARROW_BUTTON(v) { SpriteID.__f_GE_BACK_ARROW_BUTTON = v; SpriteID.__f_GE_BACK_ARROW_BUTTON_done = true; }
  static __f_GE_NUMBER_FIELD_EDGE_LEFT_done = false;
  static get GE_NUMBER_FIELD_EDGE_LEFT() {
    if (!SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT_done) { SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT_done = true; SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT = 1123; }
    return SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT;
  }
  static set GE_NUMBER_FIELD_EDGE_LEFT(v) { SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT = v; SpriteID.__f_GE_NUMBER_FIELD_EDGE_LEFT_done = true; }
  static __f_GE_NUMBER_FIELD_MIDDLE_done = false;
  static get GE_NUMBER_FIELD_MIDDLE() {
    if (!SpriteID.__f_GE_NUMBER_FIELD_MIDDLE_done) { SpriteID.__f_GE_NUMBER_FIELD_MIDDLE_done = true; SpriteID.__f_GE_NUMBER_FIELD_MIDDLE = 1124; }
    return SpriteID.__f_GE_NUMBER_FIELD_MIDDLE;
  }
  static set GE_NUMBER_FIELD_MIDDLE(v) { SpriteID.__f_GE_NUMBER_FIELD_MIDDLE = v; SpriteID.__f_GE_NUMBER_FIELD_MIDDLE_done = true; }
  static __f_GE_NUMBER_FIELD_EDGE_RIGHT_done = false;
  static get GE_NUMBER_FIELD_EDGE_RIGHT() {
    if (!SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT_done) { SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT_done = true; SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT = 1125; }
    return SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT;
  }
  static set GE_NUMBER_FIELD_EDGE_RIGHT(v) { SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT = v; SpriteID.__f_GE_NUMBER_FIELD_EDGE_RIGHT_done = true; }
  static __f_GE_CANCEL_OFFER_BUTTON_done = false;
  static get GE_CANCEL_OFFER_BUTTON() {
    if (!SpriteID.__f_GE_CANCEL_OFFER_BUTTON_done) { SpriteID.__f_GE_CANCEL_OFFER_BUTTON_done = true; SpriteID.__f_GE_CANCEL_OFFER_BUTTON = 1126; }
    return SpriteID.__f_GE_CANCEL_OFFER_BUTTON;
  }
  static set GE_CANCEL_OFFER_BUTTON(v) { SpriteID.__f_GE_CANCEL_OFFER_BUTTON = v; SpriteID.__f_GE_CANCEL_OFFER_BUTTON_done = true; }
  static __f_GE_CANCEL_OFFER_BUTTON_HOVERED_done = false;
  static get GE_CANCEL_OFFER_BUTTON_HOVERED() {
    if (!SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED_done) { SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED_done = true; SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED = 1127; }
    return SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED;
  }
  static set GE_CANCEL_OFFER_BUTTON_HOVERED(v) { SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED = v; SpriteID.__f_GE_CANCEL_OFFER_BUTTON_HOVERED_done = true; }
  static __f_DIALOG_BONDS_MEMBERSHIP_JEWEL_done = false;
  static get DIALOG_BONDS_MEMBERSHIP_JEWEL() {
    if (!SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_done) { SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_done = true; SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL = 1128; }
    return SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL;
  }
  static set DIALOG_BONDS_MEMBERSHIP_JEWEL(v) { SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL = v; SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_done = true; }
  static __f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL_done = false;
  static get DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL() {
    if (!SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL_done) { SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL_done = true; SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL = 1129; }
    return SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL;
  }
  static set DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL(v) { SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL = v; SpriteID.__f_DIALOG_BONDS_MEMBERSHIP_JEWEL_SMALL_done = true; }
  static __f_WORLD_SWITCHER_STAR_FREE_done = false;
  static get WORLD_SWITCHER_STAR_FREE() {
    if (!SpriteID.__f_WORLD_SWITCHER_STAR_FREE_done) { SpriteID.__f_WORLD_SWITCHER_STAR_FREE_done = true; SpriteID.__f_WORLD_SWITCHER_STAR_FREE = 1130; }
    return SpriteID.__f_WORLD_SWITCHER_STAR_FREE;
  }
  static set WORLD_SWITCHER_STAR_FREE(v) { SpriteID.__f_WORLD_SWITCHER_STAR_FREE = v; SpriteID.__f_WORLD_SWITCHER_STAR_FREE_done = true; }
  static __f_WORLD_SWITCHER_STAR_MEMBERS_done = false;
  static get WORLD_SWITCHER_STAR_MEMBERS() {
    if (!SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS_done) { SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS_done = true; SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS = 1131; }
    return SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS;
  }
  static set WORLD_SWITCHER_STAR_MEMBERS(v) { SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS = v; SpriteID.__f_WORLD_SWITCHER_STAR_MEMBERS_done = true; }
  static __f_WORLD_SWITCHER_REGION_NONE_done = false;
  static get WORLD_SWITCHER_REGION_NONE() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_NONE_done) { SpriteID.__f_WORLD_SWITCHER_REGION_NONE_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_NONE = 1132; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_NONE;
  }
  static set WORLD_SWITCHER_REGION_NONE(v) { SpriteID.__f_WORLD_SWITCHER_REGION_NONE = v; SpriteID.__f_WORLD_SWITCHER_REGION_NONE_done = true; }
  static __f_WORLD_SWITCHER_REGION_USA_done = false;
  static get WORLD_SWITCHER_REGION_USA() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_USA_done) { SpriteID.__f_WORLD_SWITCHER_REGION_USA_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_USA = 1133; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_USA;
  }
  static set WORLD_SWITCHER_REGION_USA(v) { SpriteID.__f_WORLD_SWITCHER_REGION_USA = v; SpriteID.__f_WORLD_SWITCHER_REGION_USA_done = true; }
  static __f_WORLD_SWITCHER_REGION_CANADA_done = false;
  static get WORLD_SWITCHER_REGION_CANADA() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_CANADA_done) { SpriteID.__f_WORLD_SWITCHER_REGION_CANADA_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_CANADA = 1134; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_CANADA;
  }
  static set WORLD_SWITCHER_REGION_CANADA(v) { SpriteID.__f_WORLD_SWITCHER_REGION_CANADA = v; SpriteID.__f_WORLD_SWITCHER_REGION_CANADA_done = true; }
  static __f_WORLD_SWITCHER_REGION_UK_done = false;
  static get WORLD_SWITCHER_REGION_UK() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_UK_done) { SpriteID.__f_WORLD_SWITCHER_REGION_UK_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_UK = 1135; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_UK;
  }
  static set WORLD_SWITCHER_REGION_UK(v) { SpriteID.__f_WORLD_SWITCHER_REGION_UK = v; SpriteID.__f_WORLD_SWITCHER_REGION_UK_done = true; }
  static __f_WORLD_SWITCHER_REGION_NETHERLANDS_done = false;
  static get WORLD_SWITCHER_REGION_NETHERLANDS() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS_done) { SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS = 1136; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS;
  }
  static set WORLD_SWITCHER_REGION_NETHERLANDS(v) { SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS = v; SpriteID.__f_WORLD_SWITCHER_REGION_NETHERLANDS_done = true; }
  static __f_WORLD_SWITCHER_REGION_AUSTRALIA_done = false;
  static get WORLD_SWITCHER_REGION_AUSTRALIA() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA_done) { SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA = 1137; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA;
  }
  static set WORLD_SWITCHER_REGION_AUSTRALIA(v) { SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA = v; SpriteID.__f_WORLD_SWITCHER_REGION_AUSTRALIA_done = true; }
  static __f_WORLD_SWITCHER_REGION_SWEDEN_done = false;
  static get WORLD_SWITCHER_REGION_SWEDEN() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN_done) { SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN = 1138; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN;
  }
  static set WORLD_SWITCHER_REGION_SWEDEN(v) { SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN = v; SpriteID.__f_WORLD_SWITCHER_REGION_SWEDEN_done = true; }
  static __f_WORLD_SWITCHER_REGION_FINLAND_done = false;
  static get WORLD_SWITCHER_REGION_FINLAND() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND_done) { SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND = 1139; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND;
  }
  static set WORLD_SWITCHER_REGION_FINLAND(v) { SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND = v; SpriteID.__f_WORLD_SWITCHER_REGION_FINLAND_done = true; }
  static __f_WORLD_SWITCHER_REGION_GERMANY_done = false;
  static get WORLD_SWITCHER_REGION_GERMANY() {
    if (!SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY_done) { SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY_done = true; SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY = 1140; }
    return SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY;
  }
  static set WORLD_SWITCHER_REGION_GERMANY(v) { SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY = v; SpriteID.__f_WORLD_SWITCHER_REGION_GERMANY_done = true; }
  static __f_BUTTON_CORNER_TOP_LEFT_done = false;
  static get BUTTON_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_BUTTON_CORNER_TOP_LEFT_done) { SpriteID.__f_BUTTON_CORNER_TOP_LEFT_done = true; SpriteID.__f_BUTTON_CORNER_TOP_LEFT = 1141; }
    return SpriteID.__f_BUTTON_CORNER_TOP_LEFT;
  }
  static set BUTTON_CORNER_TOP_LEFT(v) { SpriteID.__f_BUTTON_CORNER_TOP_LEFT = v; SpriteID.__f_BUTTON_CORNER_TOP_LEFT_done = true; }
  static __f_BUTTON_EDGE_TOP_done = false;
  static get BUTTON_EDGE_TOP() {
    if (!SpriteID.__f_BUTTON_EDGE_TOP_done) { SpriteID.__f_BUTTON_EDGE_TOP_done = true; SpriteID.__f_BUTTON_EDGE_TOP = 1142; }
    return SpriteID.__f_BUTTON_EDGE_TOP;
  }
  static set BUTTON_EDGE_TOP(v) { SpriteID.__f_BUTTON_EDGE_TOP = v; SpriteID.__f_BUTTON_EDGE_TOP_done = true; }
  static __f_BUTTON_CORNER_TOP_RIGHT_done = false;
  static get BUTTON_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_done) { SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_done = true; SpriteID.__f_BUTTON_CORNER_TOP_RIGHT = 1143; }
    return SpriteID.__f_BUTTON_CORNER_TOP_RIGHT;
  }
  static set BUTTON_CORNER_TOP_RIGHT(v) { SpriteID.__f_BUTTON_CORNER_TOP_RIGHT = v; SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_done = true; }
  static __f_BUTTON_EDGE_LEFT_done = false;
  static get BUTTON_EDGE_LEFT() {
    if (!SpriteID.__f_BUTTON_EDGE_LEFT_done) { SpriteID.__f_BUTTON_EDGE_LEFT_done = true; SpriteID.__f_BUTTON_EDGE_LEFT = 1144; }
    return SpriteID.__f_BUTTON_EDGE_LEFT;
  }
  static set BUTTON_EDGE_LEFT(v) { SpriteID.__f_BUTTON_EDGE_LEFT = v; SpriteID.__f_BUTTON_EDGE_LEFT_done = true; }
  static __f_BUTTON_MIDDLE_done = false;
  static get BUTTON_MIDDLE() {
    if (!SpriteID.__f_BUTTON_MIDDLE_done) { SpriteID.__f_BUTTON_MIDDLE_done = true; SpriteID.__f_BUTTON_MIDDLE = 1145; }
    return SpriteID.__f_BUTTON_MIDDLE;
  }
  static set BUTTON_MIDDLE(v) { SpriteID.__f_BUTTON_MIDDLE = v; SpriteID.__f_BUTTON_MIDDLE_done = true; }
  static __f_BUTTON_EDGE_RIGHT_done = false;
  static get BUTTON_EDGE_RIGHT() {
    if (!SpriteID.__f_BUTTON_EDGE_RIGHT_done) { SpriteID.__f_BUTTON_EDGE_RIGHT_done = true; SpriteID.__f_BUTTON_EDGE_RIGHT = 1146; }
    return SpriteID.__f_BUTTON_EDGE_RIGHT;
  }
  static set BUTTON_EDGE_RIGHT(v) { SpriteID.__f_BUTTON_EDGE_RIGHT = v; SpriteID.__f_BUTTON_EDGE_RIGHT_done = true; }
  static __f_BUTTON_CORNER_BOTTOM_LEFT_done = false;
  static get BUTTON_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT = 1147; }
    return SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT;
  }
  static set BUTTON_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT = v; SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_done = true; }
  static __f_BUTTON_EDGE_BOTTOM_done = false;
  static get BUTTON_EDGE_BOTTOM() {
    if (!SpriteID.__f_BUTTON_EDGE_BOTTOM_done) { SpriteID.__f_BUTTON_EDGE_BOTTOM_done = true; SpriteID.__f_BUTTON_EDGE_BOTTOM = 1148; }
    return SpriteID.__f_BUTTON_EDGE_BOTTOM;
  }
  static set BUTTON_EDGE_BOTTOM(v) { SpriteID.__f_BUTTON_EDGE_BOTTOM = v; SpriteID.__f_BUTTON_EDGE_BOTTOM_done = true; }
  static __f_BUTTON_CORNER_BOTTOM_RIGHT_done = false;
  static get BUTTON_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT = 1149; }
    return SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT;
  }
  static set BUTTON_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_BUTTON_CORNER_TOP_LEFT_SELECTED_done = false;
  static get BUTTON_CORNER_TOP_LEFT_SELECTED() {
    if (!SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED_done) { SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED_done = true; SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED = 1150; }
    return SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED;
  }
  static set BUTTON_CORNER_TOP_LEFT_SELECTED(v) { SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED = v; SpriteID.__f_BUTTON_CORNER_TOP_LEFT_SELECTED_done = true; }
  static __f_BUTTON_EDGE_TOP_SELECTED_done = false;
  static get BUTTON_EDGE_TOP_SELECTED() {
    if (!SpriteID.__f_BUTTON_EDGE_TOP_SELECTED_done) { SpriteID.__f_BUTTON_EDGE_TOP_SELECTED_done = true; SpriteID.__f_BUTTON_EDGE_TOP_SELECTED = 1151; }
    return SpriteID.__f_BUTTON_EDGE_TOP_SELECTED;
  }
  static set BUTTON_EDGE_TOP_SELECTED(v) { SpriteID.__f_BUTTON_EDGE_TOP_SELECTED = v; SpriteID.__f_BUTTON_EDGE_TOP_SELECTED_done = true; }
  static __f_BUTTON_CORNER_TOP_RIGHT_SELECTED_done = false;
  static get BUTTON_CORNER_TOP_RIGHT_SELECTED() {
    if (!SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED_done) { SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED_done = true; SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED = 1152; }
    return SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED;
  }
  static set BUTTON_CORNER_TOP_RIGHT_SELECTED(v) { SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED = v; SpriteID.__f_BUTTON_CORNER_TOP_RIGHT_SELECTED_done = true; }
  static __f_BUTTON_EDGE_LEFT_SELECTED_done = false;
  static get BUTTON_EDGE_LEFT_SELECTED() {
    if (!SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED_done) { SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED_done = true; SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED = 1153; }
    return SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED;
  }
  static set BUTTON_EDGE_LEFT_SELECTED(v) { SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED = v; SpriteID.__f_BUTTON_EDGE_LEFT_SELECTED_done = true; }
  static __f_BUTTON_MIDDLE_SELECTED_done = false;
  static get BUTTON_MIDDLE_SELECTED() {
    if (!SpriteID.__f_BUTTON_MIDDLE_SELECTED_done) { SpriteID.__f_BUTTON_MIDDLE_SELECTED_done = true; SpriteID.__f_BUTTON_MIDDLE_SELECTED = 1154; }
    return SpriteID.__f_BUTTON_MIDDLE_SELECTED;
  }
  static set BUTTON_MIDDLE_SELECTED(v) { SpriteID.__f_BUTTON_MIDDLE_SELECTED = v; SpriteID.__f_BUTTON_MIDDLE_SELECTED_done = true; }
  static __f_BUTTON_EDGE_RIGHT_SELECTED_done = false;
  static get BUTTON_EDGE_RIGHT_SELECTED() {
    if (!SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED_done) { SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED_done = true; SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED = 1155; }
    return SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED;
  }
  static set BUTTON_EDGE_RIGHT_SELECTED(v) { SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED = v; SpriteID.__f_BUTTON_EDGE_RIGHT_SELECTED_done = true; }
  static __f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED_done = false;
  static get BUTTON_CORNER_BOTTOM_LEFT_SELECTED() {
    if (!SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED_done) { SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED_done = true; SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED = 1156; }
    return SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED;
  }
  static set BUTTON_CORNER_BOTTOM_LEFT_SELECTED(v) { SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED = v; SpriteID.__f_BUTTON_CORNER_BOTTOM_LEFT_SELECTED_done = true; }
  static __f_BUTTON_EDGE_BOTTOM_SELECTED_done = false;
  static get BUTTON_EDGE_BOTTOM_SELECTED() {
    if (!SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED_done) { SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED_done = true; SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED = 1157; }
    return SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED;
  }
  static set BUTTON_EDGE_BOTTOM_SELECTED(v) { SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED = v; SpriteID.__f_BUTTON_EDGE_BOTTOM_SELECTED_done = true; }
  static __f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED_done = false;
  static get BUTTON_CORNER_BOTTOM_RIGHT_SELECTED() {
    if (!SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED_done) { SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED_done = true; SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED = 1158; }
    return SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED;
  }
  static set BUTTON_CORNER_BOTTOM_RIGHT_SELECTED(v) { SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED = v; SpriteID.__f_BUTTON_CORNER_BOTTOM_RIGHT_SELECTED_done = true; }
  static __f_OPTIONS_TRANSPARENT_CHATBOX_done = false;
  static get OPTIONS_TRANSPARENT_CHATBOX() {
    if (!SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX_done) { SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX_done = true; SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX = 1159; }
    return SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX;
  }
  static set OPTIONS_TRANSPARENT_CHATBOX(v) { SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX = v; SpriteID.__f_OPTIONS_TRANSPARENT_CHATBOX_done = true; }
  static __f_OPTIONS_TRANSPARENT_SIDE_PANEL_done = false;
  static get OPTIONS_TRANSPARENT_SIDE_PANEL() {
    if (!SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL_done) { SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL_done = true; SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL = 1160; }
    return SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL;
  }
  static set OPTIONS_TRANSPARENT_SIDE_PANEL(v) { SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL = v; SpriteID.__f_OPTIONS_TRANSPARENT_SIDE_PANEL_done = true; }
  static __f_OPTIONS_KEYBINDINGS_done = false;
  static get OPTIONS_KEYBINDINGS() {
    if (!SpriteID.__f_OPTIONS_KEYBINDINGS_done) { SpriteID.__f_OPTIONS_KEYBINDINGS_done = true; SpriteID.__f_OPTIONS_KEYBINDINGS = 1161; }
    return SpriteID.__f_OPTIONS_KEYBINDINGS;
  }
  static set OPTIONS_KEYBINDINGS(v) { SpriteID.__f_OPTIONS_KEYBINDINGS = v; SpriteID.__f_OPTIONS_KEYBINDINGS_done = true; }
  static __f_OPTIONS_SCROLL_WHEEL_ZOOM_done = false;
  static get OPTIONS_SCROLL_WHEEL_ZOOM() {
    if (!SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM_done) { SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM_done = true; SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM = 1162; }
    return SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM;
  }
  static set OPTIONS_SCROLL_WHEEL_ZOOM(v) { SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM = v; SpriteID.__f_OPTIONS_SCROLL_WHEEL_ZOOM_done = true; }
  static __f_OPTIONS_HIDE_PRIVATE_CHAT_done = false;
  static get OPTIONS_HIDE_PRIVATE_CHAT() {
    if (!SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT_done) { SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT_done = true; SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT = 1163; }
    return SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT;
  }
  static set OPTIONS_HIDE_PRIVATE_CHAT(v) { SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT = v; SpriteID.__f_OPTIONS_HIDE_PRIVATE_CHAT_done = true; }
  static __f_OPTIONS_NOTIFICATIONS_done = false;
  static get OPTIONS_NOTIFICATIONS() {
    if (!SpriteID.__f_OPTIONS_NOTIFICATIONS_done) { SpriteID.__f_OPTIONS_NOTIFICATIONS_done = true; SpriteID.__f_OPTIONS_NOTIFICATIONS = 1164; }
    return SpriteID.__f_OPTIONS_NOTIFICATIONS;
  }
  static set OPTIONS_NOTIFICATIONS(v) { SpriteID.__f_OPTIONS_NOTIFICATIONS = v; SpriteID.__f_OPTIONS_NOTIFICATIONS_done = true; }
  static __f_OPTIONS_SHIFT_CLICK_DROP_done = false;
  static get OPTIONS_SHIFT_CLICK_DROP() {
    if (!SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP_done) { SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP_done = true; SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP = 1165; }
    return SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP;
  }
  static set OPTIONS_SHIFT_CLICK_DROP(v) { SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP = v; SpriteID.__f_OPTIONS_SHIFT_CLICK_DROP_done = true; }
  static __f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU_done = false;
  static get OPTIONS_FOLLOWER_RIGHT_CLICK_MENU() {
    if (!SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU_done) { SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU_done = true; SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU = 1166; }
    return SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU;
  }
  static set OPTIONS_FOLLOWER_RIGHT_CLICK_MENU(v) { SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU = v; SpriteID.__f_OPTIONS_FOLLOWER_RIGHT_CLICK_MENU_done = true; }
  static __f_OPTIONS_PRAYER_TOOLTIPS_done = false;
  static get OPTIONS_PRAYER_TOOLTIPS() {
    if (!SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS_done) { SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS_done = true; SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS = 1167; }
    return SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS;
  }
  static set OPTIONS_PRAYER_TOOLTIPS(v) { SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS = v; SpriteID.__f_OPTIONS_PRAYER_TOOLTIPS_done = true; }
  static __f_OPTIONS_SPECIAL_ATTACK_TOOLTIP_done = false;
  static get OPTIONS_SPECIAL_ATTACK_TOOLTIP() {
    if (!SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP_done) { SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP_done = true; SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP = 1168; }
    return SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP;
  }
  static set OPTIONS_SPECIAL_ATTACK_TOOLTIP(v) { SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP = v; SpriteID.__f_OPTIONS_SPECIAL_ATTACK_TOOLTIP_done = true; }
  static __f_OPTIONS_FIXED_MODE_DISABLED_done = false;
  static get OPTIONS_FIXED_MODE_DISABLED() {
    if (!SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_done) { SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_done = true; SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED = 1169; }
    return SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED;
  }
  static set OPTIONS_FIXED_MODE_DISABLED(v) { SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED = v; SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_done = true; }
  static __f_OPTIONS_RESIZEABLE_MODE_DISABLED_done = false;
  static get OPTIONS_RESIZEABLE_MODE_DISABLED() {
    if (!SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_done) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_done = true; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED = 1170; }
    return SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED;
  }
  static set OPTIONS_RESIZEABLE_MODE_DISABLED(v) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED = v; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_done = true; }
  static __f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL_done = false;
  static get OPTIONS_FIXED_MODE_DISABLED_VERTICAL() {
    if (!SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL_done) { SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL_done = true; SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL = 1171; }
    return SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL;
  }
  static set OPTIONS_FIXED_MODE_DISABLED_VERTICAL(v) { SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL = v; SpriteID.__f_OPTIONS_FIXED_MODE_DISABLED_VERTICAL_done = true; }
  static __f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL_done = false;
  static get OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL() {
    if (!SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL_done) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL_done = true; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL = 1172; }
    return SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL;
  }
  static set OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL(v) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL = v; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_DISABLED_VERTICAL_done = true; }
  static __f_RESIZEABLE_MODE_TABS_TOP_ROW_done = false;
  static get RESIZEABLE_MODE_TABS_TOP_ROW() {
    if (!SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW_done) { SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW_done = true; SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW = 1173; }
    return SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW;
  }
  static set RESIZEABLE_MODE_TABS_TOP_ROW(v) { SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW = v; SpriteID.__f_RESIZEABLE_MODE_TABS_TOP_ROW_done = true; }
  static __f_RESIZEABLE_MODE_TABS_BOTTOM_ROW_done = false;
  static get RESIZEABLE_MODE_TABS_BOTTOM_ROW() {
    if (!SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW_done) { SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW_done = true; SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW = 1174; }
    return SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW;
  }
  static set RESIZEABLE_MODE_TABS_BOTTOM_ROW(v) { SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW = v; SpriteID.__f_RESIZEABLE_MODE_TABS_BOTTOM_ROW_done = true; }
  static __f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT_done = false;
  static get RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT() {
    if (!SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT_done) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT = 1175; }
    return SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT;
  }
  static set RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT(v) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT = v; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT_done = true; }
  static __f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT_done = false;
  static get RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT() {
    if (!SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT_done) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT = 1176; }
    return SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT;
  }
  static set RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT(v) { SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT = v; SpriteID.__f_RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT_done = true; }
  static __f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME_done = false;
  static get RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME() {
    if (!SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME_done) { SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME_done = true; SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME = 1177; }
    return SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME;
  }
  static set RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME(v) { SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME = v; SpriteID.__f_RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME_done = true; }
  static __f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK_done = false;
  static get RESIZEABLE_MODE_MINIMAP_ALPHA_MASK() {
    if (!SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK_done) { SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK_done = true; SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK = 1178; }
    return SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK;
  }
  static set RESIZEABLE_MODE_MINIMAP_ALPHA_MASK(v) { SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK = v; SpriteID.__f_RESIZEABLE_MODE_MINIMAP_ALPHA_MASK_done = true; }
  static __f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK_done = false;
  static get RESIZEABLE_MODE_COMPASS_ALPHA_MASK() {
    if (!SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK_done) { SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK_done = true; SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK = 1179; }
    return SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK;
  }
  static set RESIZEABLE_MODE_COMPASS_ALPHA_MASK(v) { SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK = v; SpriteID.__f_RESIZEABLE_MODE_COMPASS_ALPHA_MASK_done = true; }
  static __f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_done = false;
  static get RESIZEABLE_MODE_TAB_STONE_MIDDLE() {
    if (!SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_done) { SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_done = true; SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE = 1180; }
    return SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE;
  }
  static set RESIZEABLE_MODE_TAB_STONE_MIDDLE(v) { SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE = v; SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_done = true; }
  static __f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED_done = false;
  static get RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED() {
    if (!SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED_done) { SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED_done = true; SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED = 1181; }
    return SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED;
  }
  static set RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED(v) { SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED = v; SpriteID.__f_RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED_done = true; }
  static __f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME_done = false;
  static get FIXED_MODE_MINIMAP_AND_COMPASS_FRAME() {
    if (!SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME_done) { SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME_done = true; SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME = 1182; }
    return SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME;
  }
  static set FIXED_MODE_MINIMAP_AND_COMPASS_FRAME(v) { SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME = v; SpriteID.__f_FIXED_MODE_MINIMAP_AND_COMPASS_FRAME_done = true; }
  static __f_FIXED_MODE_MINIMAP_ALPHA_MASK_done = false;
  static get FIXED_MODE_MINIMAP_ALPHA_MASK() {
    if (!SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK_done) { SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK_done = true; SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK = 1183; }
    return SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK;
  }
  static set FIXED_MODE_MINIMAP_ALPHA_MASK(v) { SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK = v; SpriteID.__f_FIXED_MODE_MINIMAP_ALPHA_MASK_done = true; }
  static __f_FIXED_MODE_COMPASS_ALPHA_MASK_done = false;
  static get FIXED_MODE_COMPASS_ALPHA_MASK() {
    if (!SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK_done) { SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK_done = true; SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK = 1184; }
    return SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK;
  }
  static set FIXED_MODE_COMPASS_ALPHA_MASK(v) { SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK = v; SpriteID.__f_FIXED_MODE_COMPASS_ALPHA_MASK_done = true; }
  static __f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP_done = false;
  static get CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP() {
    if (!SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP_done) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP_done = true; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP = 1185; }
    return SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP;
  }
  static set CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP(v) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP = v; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_UP_done = true; }
  static __f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN_done = false;
  static get CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN() {
    if (!SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN_done) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN_done = true; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN = 1186; }
    return SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN;
  }
  static set CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN(v) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN = v; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_ARROW_DOWN_done = true; }
  static __f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP_done = false;
  static get CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP() {
    if (!SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP_done) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP_done = true; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP = 1187; }
    return SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP;
  }
  static set CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP(v) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP = v; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_TOP_done = true; }
  static __f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE_done = false;
  static get CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE() {
    if (!SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE_done) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE_done = true; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE = 1188; }
    return SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE;
  }
  static set CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE(v) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE = v; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_MIDDLE_done = true; }
  static __f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM_done = false;
  static get CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM() {
    if (!SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM_done) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM_done = true; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM = 1190; }
    return SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM;
  }
  static set CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM(v) { SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM = v; SpriteID.__f_CHATBOX_TRANSPARENT_SCROLLBAR_THUMB_BOTTOM_done = true; }
  static __f_UNUSED_TAB_LOGOUT_1191_done = false;
  static get UNUSED_TAB_LOGOUT_1191() {
    if (!SpriteID.__f_UNUSED_TAB_LOGOUT_1191_done) { SpriteID.__f_UNUSED_TAB_LOGOUT_1191_done = true; SpriteID.__f_UNUSED_TAB_LOGOUT_1191 = 1191; }
    return SpriteID.__f_UNUSED_TAB_LOGOUT_1191;
  }
  static set UNUSED_TAB_LOGOUT_1191(v) { SpriteID.__f_UNUSED_TAB_LOGOUT_1191 = v; SpriteID.__f_UNUSED_TAB_LOGOUT_1191_done = true; }
  static __f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED_done = false;
  static get ROUND_CHECK_BOX_CHECKED_RED_HOVERED() {
    if (!SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED_done) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED_done = true; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED = 1192; }
    return SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED;
  }
  static set ROUND_CHECK_BOX_CHECKED_RED_HOVERED(v) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED = v; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_HOVERED_done = true; }
  static __f_OPTIONS_DISABLED_OPTION_OVERLAY_done = false;
  static get OPTIONS_DISABLED_OPTION_OVERLAY() {
    if (!SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY_done) { SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY_done = true; SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY = 1193; }
    return SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY;
  }
  static set OPTIONS_DISABLED_OPTION_OVERLAY(v) { SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY = v; SpriteID.__f_OPTIONS_DISABLED_OPTION_OVERLAY_done = true; }
  static __f_DUEL_ARENA_SAVE_PRESET_done = false;
  static get DUEL_ARENA_SAVE_PRESET() {
    if (!SpriteID.__f_DUEL_ARENA_SAVE_PRESET_done) { SpriteID.__f_DUEL_ARENA_SAVE_PRESET_done = true; SpriteID.__f_DUEL_ARENA_SAVE_PRESET = 1194; }
    return SpriteID.__f_DUEL_ARENA_SAVE_PRESET;
  }
  static set DUEL_ARENA_SAVE_PRESET(v) { SpriteID.__f_DUEL_ARENA_SAVE_PRESET = v; SpriteID.__f_DUEL_ARENA_SAVE_PRESET_done = true; }
  static __f_DUEL_ARENA_LOAD_PRESET_done = false;
  static get DUEL_ARENA_LOAD_PRESET() {
    if (!SpriteID.__f_DUEL_ARENA_LOAD_PRESET_done) { SpriteID.__f_DUEL_ARENA_LOAD_PRESET_done = true; SpriteID.__f_DUEL_ARENA_LOAD_PRESET = 1195; }
    return SpriteID.__f_DUEL_ARENA_LOAD_PRESET;
  }
  static set DUEL_ARENA_LOAD_PRESET(v) { SpriteID.__f_DUEL_ARENA_LOAD_PRESET = v; SpriteID.__f_DUEL_ARENA_LOAD_PRESET_done = true; }
  static __f_MINIMAP_ORB_XP_done = false;
  static get MINIMAP_ORB_XP() {
    if (!SpriteID.__f_MINIMAP_ORB_XP_done) { SpriteID.__f_MINIMAP_ORB_XP_done = true; SpriteID.__f_MINIMAP_ORB_XP = 1196; }
    return SpriteID.__f_MINIMAP_ORB_XP;
  }
  static set MINIMAP_ORB_XP(v) { SpriteID.__f_MINIMAP_ORB_XP = v; SpriteID.__f_MINIMAP_ORB_XP_done = true; }
  static __f_MINIMAP_ORB_XP_ACTIVATED_done = false;
  static get MINIMAP_ORB_XP_ACTIVATED() {
    if (!SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_done) { SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_done = true; SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED = 1197; }
    return SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED;
  }
  static set MINIMAP_ORB_XP_ACTIVATED(v) { SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED = v; SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_done = true; }
  static __f_MINIMAP_ORB_XP_HOVERED_done = false;
  static get MINIMAP_ORB_XP_HOVERED() {
    if (!SpriteID.__f_MINIMAP_ORB_XP_HOVERED_done) { SpriteID.__f_MINIMAP_ORB_XP_HOVERED_done = true; SpriteID.__f_MINIMAP_ORB_XP_HOVERED = 1198; }
    return SpriteID.__f_MINIMAP_ORB_XP_HOVERED;
  }
  static set MINIMAP_ORB_XP_HOVERED(v) { SpriteID.__f_MINIMAP_ORB_XP_HOVERED = v; SpriteID.__f_MINIMAP_ORB_XP_HOVERED_done = true; }
  static __f_MINIMAP_ORB_XP_ACTIVATED_HOVERED_done = false;
  static get MINIMAP_ORB_XP_ACTIVATED_HOVERED() {
    if (!SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED_done) { SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED_done = true; SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED = 1199; }
    return SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED;
  }
  static set MINIMAP_ORB_XP_ACTIVATED_HOVERED(v) { SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED = v; SpriteID.__f_MINIMAP_ORB_XP_ACTIVATED_HOVERED_done = true; }
  static __f_MINIMAP_CLICK_MASK_done = false;
  static get MINIMAP_CLICK_MASK() {
    if (!SpriteID.__f_MINIMAP_CLICK_MASK_done) { SpriteID.__f_MINIMAP_CLICK_MASK_done = true; SpriteID.__f_MINIMAP_CLICK_MASK = 1200; }
    return SpriteID.__f_MINIMAP_CLICK_MASK;
  }
  static set MINIMAP_CLICK_MASK(v) { SpriteID.__f_MINIMAP_CLICK_MASK = v; SpriteID.__f_MINIMAP_CLICK_MASK_done = true; }
  static __f_OPTIONS_ZOOM_SLIDER_THUMB_done = false;
  static get OPTIONS_ZOOM_SLIDER_THUMB() {
    if (!SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB_done) { SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB_done = true; SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB = 1201; }
    return SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB;
  }
  static set OPTIONS_ZOOM_SLIDER_THUMB(v) { SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB = v; SpriteID.__f_OPTIONS_ZOOM_SLIDER_THUMB_done = true; }
  static __f_EMOTE_SIT_UP_done = false;
  static get EMOTE_SIT_UP() {
    if (!SpriteID.__f_EMOTE_SIT_UP_done) { SpriteID.__f_EMOTE_SIT_UP_done = true; SpriteID.__f_EMOTE_SIT_UP = 1202; }
    return SpriteID.__f_EMOTE_SIT_UP;
  }
  static set EMOTE_SIT_UP(v) { SpriteID.__f_EMOTE_SIT_UP = v; SpriteID.__f_EMOTE_SIT_UP_done = true; }
  static __f_EMOTE_STAR_JUMP_done = false;
  static get EMOTE_STAR_JUMP() {
    if (!SpriteID.__f_EMOTE_STAR_JUMP_done) { SpriteID.__f_EMOTE_STAR_JUMP_done = true; SpriteID.__f_EMOTE_STAR_JUMP = 1203; }
    return SpriteID.__f_EMOTE_STAR_JUMP;
  }
  static set EMOTE_STAR_JUMP(v) { SpriteID.__f_EMOTE_STAR_JUMP = v; SpriteID.__f_EMOTE_STAR_JUMP_done = true; }
  static __f_EMOTE_PUSH_UP_done = false;
  static get EMOTE_PUSH_UP() {
    if (!SpriteID.__f_EMOTE_PUSH_UP_done) { SpriteID.__f_EMOTE_PUSH_UP_done = true; SpriteID.__f_EMOTE_PUSH_UP = 1204; }
    return SpriteID.__f_EMOTE_PUSH_UP;
  }
  static set EMOTE_PUSH_UP(v) { SpriteID.__f_EMOTE_PUSH_UP = v; SpriteID.__f_EMOTE_PUSH_UP_done = true; }
  static __f_EMOTE_HYPERMOBILE_DRINKER_done = false;
  static get EMOTE_HYPERMOBILE_DRINKER() {
    if (!SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_done) { SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_done = true; SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER = 1205; }
    return SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER;
  }
  static set EMOTE_HYPERMOBILE_DRINKER(v) { SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER = v; SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_done = true; }
  static __f_EMOTE_SIT_UP_LOCKED_done = false;
  static get EMOTE_SIT_UP_LOCKED() {
    if (!SpriteID.__f_EMOTE_SIT_UP_LOCKED_done) { SpriteID.__f_EMOTE_SIT_UP_LOCKED_done = true; SpriteID.__f_EMOTE_SIT_UP_LOCKED = 1206; }
    return SpriteID.__f_EMOTE_SIT_UP_LOCKED;
  }
  static set EMOTE_SIT_UP_LOCKED(v) { SpriteID.__f_EMOTE_SIT_UP_LOCKED = v; SpriteID.__f_EMOTE_SIT_UP_LOCKED_done = true; }
  static __f_EMOTE_STAR_JUMP_LOCKED_done = false;
  static get EMOTE_STAR_JUMP_LOCKED() {
    if (!SpriteID.__f_EMOTE_STAR_JUMP_LOCKED_done) { SpriteID.__f_EMOTE_STAR_JUMP_LOCKED_done = true; SpriteID.__f_EMOTE_STAR_JUMP_LOCKED = 1207; }
    return SpriteID.__f_EMOTE_STAR_JUMP_LOCKED;
  }
  static set EMOTE_STAR_JUMP_LOCKED(v) { SpriteID.__f_EMOTE_STAR_JUMP_LOCKED = v; SpriteID.__f_EMOTE_STAR_JUMP_LOCKED_done = true; }
  static __f_EMOTE_PUSH_UP_LOCKED_done = false;
  static get EMOTE_PUSH_UP_LOCKED() {
    if (!SpriteID.__f_EMOTE_PUSH_UP_LOCKED_done) { SpriteID.__f_EMOTE_PUSH_UP_LOCKED_done = true; SpriteID.__f_EMOTE_PUSH_UP_LOCKED = 1208; }
    return SpriteID.__f_EMOTE_PUSH_UP_LOCKED;
  }
  static set EMOTE_PUSH_UP_LOCKED(v) { SpriteID.__f_EMOTE_PUSH_UP_LOCKED = v; SpriteID.__f_EMOTE_PUSH_UP_LOCKED_done = true; }
  static __f_EMOTE_HYPERMOBILE_DRINKER_LOCKED_done = false;
  static get EMOTE_HYPERMOBILE_DRINKER_LOCKED() {
    if (!SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED_done) { SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED_done = true; SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED = 1209; }
    return SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED;
  }
  static set EMOTE_HYPERMOBILE_DRINKER_LOCKED(v) { SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED = v; SpriteID.__f_EMOTE_HYPERMOBILE_DRINKER_LOCKED_done = true; }
  static __f_STASH_UNITS_GREEN_CHECK_MARK_done = false;
  static get STASH_UNITS_GREEN_CHECK_MARK() {
    if (!SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK_done) { SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK_done = true; SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK = 1210; }
    return SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK;
  }
  static set STASH_UNITS_GREEN_CHECK_MARK(v) { SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK = v; SpriteID.__f_STASH_UNITS_GREEN_CHECK_MARK_done = true; }
  static __f_ROUND_CHECK_BOX_done = false;
  static get ROUND_CHECK_BOX() {
    if (!SpriteID.__f_ROUND_CHECK_BOX_done) { SpriteID.__f_ROUND_CHECK_BOX_done = true; SpriteID.__f_ROUND_CHECK_BOX = 1211; }
    return SpriteID.__f_ROUND_CHECK_BOX;
  }
  static set ROUND_CHECK_BOX(v) { SpriteID.__f_ROUND_CHECK_BOX = v; SpriteID.__f_ROUND_CHECK_BOX_done = true; }
  static __f_ROUND_CHECK_BOX_CROSSED_done = false;
  static get ROUND_CHECK_BOX_CROSSED() {
    if (!SpriteID.__f_ROUND_CHECK_BOX_CROSSED_done) { SpriteID.__f_ROUND_CHECK_BOX_CROSSED_done = true; SpriteID.__f_ROUND_CHECK_BOX_CROSSED = 1212; }
    return SpriteID.__f_ROUND_CHECK_BOX_CROSSED;
  }
  static set ROUND_CHECK_BOX_CROSSED(v) { SpriteID.__f_ROUND_CHECK_BOX_CROSSED = v; SpriteID.__f_ROUND_CHECK_BOX_CROSSED_done = true; }
  static __f_ROUND_CHECK_BOX_CHECKED_GREEN_done = false;
  static get ROUND_CHECK_BOX_CHECKED_GREEN() {
    if (!SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN_done) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN_done = true; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN = 1213; }
    return SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN;
  }
  static set ROUND_CHECK_BOX_CHECKED_GREEN(v) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN = v; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_GREEN_done = true; }
  static __f_ROUND_CHECK_BOX_CHECKED_RED_done = false;
  static get ROUND_CHECK_BOX_CHECKED_RED() {
    if (!SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_done) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_done = true; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED = 1214; }
    return SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED;
  }
  static set ROUND_CHECK_BOX_CHECKED_RED(v) { SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED = v; SpriteID.__f_ROUND_CHECK_BOX_CHECKED_RED_done = true; }
  static __f_SQUARE_CHECK_BOX_done = false;
  static get SQUARE_CHECK_BOX() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_done) { SpriteID.__f_SQUARE_CHECK_BOX_done = true; SpriteID.__f_SQUARE_CHECK_BOX = 1215; }
    return SpriteID.__f_SQUARE_CHECK_BOX;
  }
  static set SQUARE_CHECK_BOX(v) { SpriteID.__f_SQUARE_CHECK_BOX = v; SpriteID.__f_SQUARE_CHECK_BOX_done = true; }
  static __f_SQUARE_CHECK_BOX_CROSSED_done = false;
  static get SQUARE_CHECK_BOX_CROSSED() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_done) { SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_done = true; SpriteID.__f_SQUARE_CHECK_BOX_CROSSED = 1216; }
    return SpriteID.__f_SQUARE_CHECK_BOX_CROSSED;
  }
  static set SQUARE_CHECK_BOX_CROSSED(v) { SpriteID.__f_SQUARE_CHECK_BOX_CROSSED = v; SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_done = true; }
  static __f_SQUARE_CHECK_BOX_CHECKED_done = false;
  static get SQUARE_CHECK_BOX_CHECKED() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_done) { SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_done = true; SpriteID.__f_SQUARE_CHECK_BOX_CHECKED = 1217; }
    return SpriteID.__f_SQUARE_CHECK_BOX_CHECKED;
  }
  static set SQUARE_CHECK_BOX_CHECKED(v) { SpriteID.__f_SQUARE_CHECK_BOX_CHECKED = v; SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_done = true; }
  static __f_SQUARE_CHECK_BOX_HOVERED_done = false;
  static get SQUARE_CHECK_BOX_HOVERED() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_HOVERED_done) { SpriteID.__f_SQUARE_CHECK_BOX_HOVERED_done = true; SpriteID.__f_SQUARE_CHECK_BOX_HOVERED = 1218; }
    return SpriteID.__f_SQUARE_CHECK_BOX_HOVERED;
  }
  static set SQUARE_CHECK_BOX_HOVERED(v) { SpriteID.__f_SQUARE_CHECK_BOX_HOVERED = v; SpriteID.__f_SQUARE_CHECK_BOX_HOVERED_done = true; }
  static __f_SQUARE_CHECK_BOX_CROSSED_HOVERED_done = false;
  static get SQUARE_CHECK_BOX_CROSSED_HOVERED() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED_done) { SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED_done = true; SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED = 1219; }
    return SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED;
  }
  static set SQUARE_CHECK_BOX_CROSSED_HOVERED(v) { SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED = v; SpriteID.__f_SQUARE_CHECK_BOX_CROSSED_HOVERED_done = true; }
  static __f_SQUARE_CHECK_BOX_CHECKED_HOVERED_done = false;
  static get SQUARE_CHECK_BOX_CHECKED_HOVERED() {
    if (!SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED_done) { SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED_done = true; SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED = 1220; }
    return SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED;
  }
  static set SQUARE_CHECK_BOX_CHECKED_HOVERED(v) { SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED = v; SpriteID.__f_SQUARE_CHECK_BOX_CHECKED_HOVERED_done = true; }
  static __f_DEADMAN_BANK_KEYS_4_done = false;
  static get DEADMAN_BANK_KEYS_4() {
    if (!SpriteID.__f_DEADMAN_BANK_KEYS_4_done) { SpriteID.__f_DEADMAN_BANK_KEYS_4_done = true; SpriteID.__f_DEADMAN_BANK_KEYS_4 = 1221; }
    return SpriteID.__f_DEADMAN_BANK_KEYS_4;
  }
  static set DEADMAN_BANK_KEYS_4(v) { SpriteID.__f_DEADMAN_BANK_KEYS_4 = v; SpriteID.__f_DEADMAN_BANK_KEYS_4_done = true; }
  static __f_DEADMAN_BANK_KEYS_3_done = false;
  static get DEADMAN_BANK_KEYS_3() {
    if (!SpriteID.__f_DEADMAN_BANK_KEYS_3_done) { SpriteID.__f_DEADMAN_BANK_KEYS_3_done = true; SpriteID.__f_DEADMAN_BANK_KEYS_3 = 1222; }
    return SpriteID.__f_DEADMAN_BANK_KEYS_3;
  }
  static set DEADMAN_BANK_KEYS_3(v) { SpriteID.__f_DEADMAN_BANK_KEYS_3 = v; SpriteID.__f_DEADMAN_BANK_KEYS_3_done = true; }
  static __f_DEADMAN_BANK_KEYS_2_done = false;
  static get DEADMAN_BANK_KEYS_2() {
    if (!SpriteID.__f_DEADMAN_BANK_KEYS_2_done) { SpriteID.__f_DEADMAN_BANK_KEYS_2_done = true; SpriteID.__f_DEADMAN_BANK_KEYS_2 = 1223; }
    return SpriteID.__f_DEADMAN_BANK_KEYS_2;
  }
  static set DEADMAN_BANK_KEYS_2(v) { SpriteID.__f_DEADMAN_BANK_KEYS_2 = v; SpriteID.__f_DEADMAN_BANK_KEYS_2_done = true; }
  static __f_DEADMAN_BANK_KEYS_1_done = false;
  static get DEADMAN_BANK_KEYS_1() {
    if (!SpriteID.__f_DEADMAN_BANK_KEYS_1_done) { SpriteID.__f_DEADMAN_BANK_KEYS_1_done = true; SpriteID.__f_DEADMAN_BANK_KEYS_1 = 1224; }
    return SpriteID.__f_DEADMAN_BANK_KEYS_1;
  }
  static set DEADMAN_BANK_KEYS_1(v) { SpriteID.__f_DEADMAN_BANK_KEYS_1 = v; SpriteID.__f_DEADMAN_BANK_KEYS_1_done = true; }
  static __f_BANK_RAID_SEND_TO_INVENTORY_done = false;
  static get BANK_RAID_SEND_TO_INVENTORY() {
    if (!SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY_done) { SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY_done = true; SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY = 1226; }
    return SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY;
  }
  static set BANK_RAID_SEND_TO_INVENTORY(v) { SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY = v; SpriteID.__f_BANK_RAID_SEND_TO_INVENTORY_done = true; }
  static __f_BANK_RAID_SEND_TO_BANK_done = false;
  static get BANK_RAID_SEND_TO_BANK() {
    if (!SpriteID.__f_BANK_RAID_SEND_TO_BANK_done) { SpriteID.__f_BANK_RAID_SEND_TO_BANK_done = true; SpriteID.__f_BANK_RAID_SEND_TO_BANK = 1227; }
    return SpriteID.__f_BANK_RAID_SEND_TO_BANK;
  }
  static set BANK_RAID_SEND_TO_BANK(v) { SpriteID.__f_BANK_RAID_SEND_TO_BANK = v; SpriteID.__f_BANK_RAID_SEND_TO_BANK_done = true; }
  static __f_LOGIN_SCREEN_DEADMAN_MODE_LOGO_done = false;
  static get LOGIN_SCREEN_DEADMAN_MODE_LOGO() {
    if (!SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO_done) { SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO_done = true; SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO = 1228; }
    return SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO;
  }
  static set LOGIN_SCREEN_DEADMAN_MODE_LOGO(v) { SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO = v; SpriteID.__f_LOGIN_SCREEN_DEADMAN_MODE_LOGO_done = true; }
  static __f_NARROW_BUTTON_EDGE_LEFT_done = false;
  static get NARROW_BUTTON_EDGE_LEFT() {
    if (!SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_done) { SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_done = true; SpriteID.__f_NARROW_BUTTON_EDGE_LEFT = 1229; }
    return SpriteID.__f_NARROW_BUTTON_EDGE_LEFT;
  }
  static set NARROW_BUTTON_EDGE_LEFT(v) { SpriteID.__f_NARROW_BUTTON_EDGE_LEFT = v; SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_done = true; }
  static __f_NARROW_BUTTON_MIDDLE_done = false;
  static get NARROW_BUTTON_MIDDLE() {
    if (!SpriteID.__f_NARROW_BUTTON_MIDDLE_done) { SpriteID.__f_NARROW_BUTTON_MIDDLE_done = true; SpriteID.__f_NARROW_BUTTON_MIDDLE = 1230; }
    return SpriteID.__f_NARROW_BUTTON_MIDDLE;
  }
  static set NARROW_BUTTON_MIDDLE(v) { SpriteID.__f_NARROW_BUTTON_MIDDLE = v; SpriteID.__f_NARROW_BUTTON_MIDDLE_done = true; }
  static __f_NARROW_BUTTON_EDGE_RIGHT_done = false;
  static get NARROW_BUTTON_EDGE_RIGHT() {
    if (!SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_done) { SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_done = true; SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT = 1231; }
    return SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT;
  }
  static set NARROW_BUTTON_EDGE_RIGHT(v) { SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT = v; SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_done = true; }
  static __f_NARROW_BUTTON_EDGE_LEFT_SELECTED_done = false;
  static get NARROW_BUTTON_EDGE_LEFT_SELECTED() {
    if (!SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED_done) { SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED_done = true; SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED = 1232; }
    return SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED;
  }
  static set NARROW_BUTTON_EDGE_LEFT_SELECTED(v) { SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED = v; SpriteID.__f_NARROW_BUTTON_EDGE_LEFT_SELECTED_done = true; }
  static __f_NARROW_BUTTON_MIDDLE_SELECTED_done = false;
  static get NARROW_BUTTON_MIDDLE_SELECTED() {
    if (!SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED_done) { SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED_done = true; SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED = 1233; }
    return SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED;
  }
  static set NARROW_BUTTON_MIDDLE_SELECTED(v) { SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED = v; SpriteID.__f_NARROW_BUTTON_MIDDLE_SELECTED_done = true; }
  static __f_NARROW_BUTTON_EDGE_RIGHT_SELECTED_done = false;
  static get NARROW_BUTTON_EDGE_RIGHT_SELECTED() {
    if (!SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED_done) { SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED_done = true; SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED = 1234; }
    return SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED;
  }
  static set NARROW_BUTTON_EDGE_RIGHT_SELECTED(v) { SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED = v; SpriteID.__f_NARROW_BUTTON_EDGE_RIGHT_SELECTED_done = true; }
  static __f_BANK_RAID_SEND_TO_TRASH_done = false;
  static get BANK_RAID_SEND_TO_TRASH() {
    if (!SpriteID.__f_BANK_RAID_SEND_TO_TRASH_done) { SpriteID.__f_BANK_RAID_SEND_TO_TRASH_done = true; SpriteID.__f_BANK_RAID_SEND_TO_TRASH = 1235; }
    return SpriteID.__f_BANK_RAID_SEND_TO_TRASH;
  }
  static set BANK_RAID_SEND_TO_TRASH(v) { SpriteID.__f_BANK_RAID_SEND_TO_TRASH = v; SpriteID.__f_BANK_RAID_SEND_TO_TRASH_done = true; }
  static __f_UNKNOWN_INFORMATION_I_done = false;
  static get UNKNOWN_INFORMATION_I() {
    if (!SpriteID.__f_UNKNOWN_INFORMATION_I_done) { SpriteID.__f_UNKNOWN_INFORMATION_I_done = true; SpriteID.__f_UNKNOWN_INFORMATION_I = 1236; }
    return SpriteID.__f_UNKNOWN_INFORMATION_I;
  }
  static set UNKNOWN_INFORMATION_I(v) { SpriteID.__f_UNKNOWN_INFORMATION_I = v; SpriteID.__f_UNKNOWN_INFORMATION_I_done = true; }
  static __f_WORLD_SWITCHER_WORLD_STAR_PVP_done = false;
  static get WORLD_SWITCHER_WORLD_STAR_PVP() {
    if (!SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP_done) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP_done = true; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP = 1237; }
    return SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP;
  }
  static set WORLD_SWITCHER_WORLD_STAR_PVP(v) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP = v; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_PVP_done = true; }
  static __f_WORLD_SWITCHER_WORLD_STAR_DEADMAN_done = false;
  static get WORLD_SWITCHER_WORLD_STAR_DEADMAN() {
    if (!SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN_done) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN_done = true; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN = 1238; }
    return SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN;
  }
  static set WORLD_SWITCHER_WORLD_STAR_DEADMAN(v) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN = v; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_DEADMAN_done = true; }
  static __f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING_done = false;
  static get DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING() {
    if (!SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING_done) { SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING_done = true; SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING = 1239; }
    return SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING;
  }
  static set DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING(v) { SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING = v; SpriteID.__f_DEADMAN_EXCLAMATION_MARK_SKULLED_WARNING_done = true; }
  static __f_KOUREND_FAVOUR_OPEN_TASK_LIST_done = false;
  static get KOUREND_FAVOUR_OPEN_TASK_LIST() {
    if (!SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_done) { SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_done = true; SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST = 1240; }
    return SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST;
  }
  static set KOUREND_FAVOUR_OPEN_TASK_LIST(v) { SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST = v; SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_done = true; }
  static __f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED_done = false;
  static get KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED() {
    if (!SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED_done) { SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED_done = true; SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED = 1241; }
    return SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED;
  }
  static set KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED(v) { SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED = v; SpriteID.__f_KOUREND_FAVOUR_OPEN_TASK_LIST_HOVERED_done = true; }
  static __f_KOUREND_FAVOUR_ARCEUUS_ICON_done = false;
  static get KOUREND_FAVOUR_ARCEUUS_ICON() {
    if (!SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON_done) { SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON_done = true; SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON = 1242; }
    return SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON;
  }
  static set KOUREND_FAVOUR_ARCEUUS_ICON(v) { SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON = v; SpriteID.__f_KOUREND_FAVOUR_ARCEUUS_ICON_done = true; }
  static __f_KOUREND_FAVOUR_HOSIDIUS_ICON_done = false;
  static get KOUREND_FAVOUR_HOSIDIUS_ICON() {
    if (!SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON_done) { SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON_done = true; SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON = 1243; }
    return SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON;
  }
  static set KOUREND_FAVOUR_HOSIDIUS_ICON(v) { SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON = v; SpriteID.__f_KOUREND_FAVOUR_HOSIDIUS_ICON_done = true; }
  static __f_KOUREND_FAVOUR_LOVAKENGJ_ICON_done = false;
  static get KOUREND_FAVOUR_LOVAKENGJ_ICON() {
    if (!SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON_done) { SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON_done = true; SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON = 1244; }
    return SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON;
  }
  static set KOUREND_FAVOUR_LOVAKENGJ_ICON(v) { SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON = v; SpriteID.__f_KOUREND_FAVOUR_LOVAKENGJ_ICON_done = true; }
  static __f_KOUREND_FAVOUR_PISCARILIUS_ICON_done = false;
  static get KOUREND_FAVOUR_PISCARILIUS_ICON() {
    if (!SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON_done) { SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON_done = true; SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON = 1245; }
    return SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON;
  }
  static set KOUREND_FAVOUR_PISCARILIUS_ICON(v) { SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON = v; SpriteID.__f_KOUREND_FAVOUR_PISCARILIUS_ICON_done = true; }
  static __f_KOUREND_FAVOUR_SHAYZIEN_ICON_done = false;
  static get KOUREND_FAVOUR_SHAYZIEN_ICON() {
    if (!SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON_done) { SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON_done = true; SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON = 1246; }
    return SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON;
  }
  static set KOUREND_FAVOUR_SHAYZIEN_ICON(v) { SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON = v; SpriteID.__f_KOUREND_FAVOUR_SHAYZIEN_ICON_done = true; }
  static __f_SPELL_BASIC_REANIMATION_done = false;
  static get SPELL_BASIC_REANIMATION() {
    if (!SpriteID.__f_SPELL_BASIC_REANIMATION_done) { SpriteID.__f_SPELL_BASIC_REANIMATION_done = true; SpriteID.__f_SPELL_BASIC_REANIMATION = 1247; }
    return SpriteID.__f_SPELL_BASIC_REANIMATION;
  }
  static set SPELL_BASIC_REANIMATION(v) { SpriteID.__f_SPELL_BASIC_REANIMATION = v; SpriteID.__f_SPELL_BASIC_REANIMATION_done = true; }
  static __f_SPELL_ADEPT_REANIMATION_done = false;
  static get SPELL_ADEPT_REANIMATION() {
    if (!SpriteID.__f_SPELL_ADEPT_REANIMATION_done) { SpriteID.__f_SPELL_ADEPT_REANIMATION_done = true; SpriteID.__f_SPELL_ADEPT_REANIMATION = 1248; }
    return SpriteID.__f_SPELL_ADEPT_REANIMATION;
  }
  static set SPELL_ADEPT_REANIMATION(v) { SpriteID.__f_SPELL_ADEPT_REANIMATION = v; SpriteID.__f_SPELL_ADEPT_REANIMATION_done = true; }
  static __f_SPELL_EXPERT_REANIMATION_done = false;
  static get SPELL_EXPERT_REANIMATION() {
    if (!SpriteID.__f_SPELL_EXPERT_REANIMATION_done) { SpriteID.__f_SPELL_EXPERT_REANIMATION_done = true; SpriteID.__f_SPELL_EXPERT_REANIMATION = 1249; }
    return SpriteID.__f_SPELL_EXPERT_REANIMATION;
  }
  static set SPELL_EXPERT_REANIMATION(v) { SpriteID.__f_SPELL_EXPERT_REANIMATION = v; SpriteID.__f_SPELL_EXPERT_REANIMATION_done = true; }
  static __f_SPELL_MASTER_REANIMATION_done = false;
  static get SPELL_MASTER_REANIMATION() {
    if (!SpriteID.__f_SPELL_MASTER_REANIMATION_done) { SpriteID.__f_SPELL_MASTER_REANIMATION_done = true; SpriteID.__f_SPELL_MASTER_REANIMATION = 1250; }
    return SpriteID.__f_SPELL_MASTER_REANIMATION;
  }
  static set SPELL_MASTER_REANIMATION(v) { SpriteID.__f_SPELL_MASTER_REANIMATION = v; SpriteID.__f_SPELL_MASTER_REANIMATION_done = true; }
  static __f_SPELL_ARCEUUS_LIBRARY_TELEPORT_done = false;
  static get SPELL_ARCEUUS_LIBRARY_TELEPORT() {
    if (!SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT_done) { SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT_done = true; SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT = 1252; }
    return SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT;
  }
  static set SPELL_ARCEUUS_LIBRARY_TELEPORT(v) { SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT = v; SpriteID.__f_SPELL_ARCEUUS_LIBRARY_TELEPORT_done = true; }
  static __f_SPELL_DRAYNOR_MANOR_TELEPORT_done = false;
  static get SPELL_DRAYNOR_MANOR_TELEPORT() {
    if (!SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT_done) { SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT_done = true; SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT = 1253; }
    return SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT;
  }
  static set SPELL_DRAYNOR_MANOR_TELEPORT(v) { SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT = v; SpriteID.__f_SPELL_DRAYNOR_MANOR_TELEPORT_done = true; }
  static __f_SPELL_SALVE_GRAVEYARD_TELEPORT_done = false;
  static get SPELL_SALVE_GRAVEYARD_TELEPORT() {
    if (!SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT_done) { SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT_done = true; SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT = 1254; }
    return SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT;
  }
  static set SPELL_SALVE_GRAVEYARD_TELEPORT(v) { SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT = v; SpriteID.__f_SPELL_SALVE_GRAVEYARD_TELEPORT_done = true; }
  static __f_SPELL_MIND_ALTAR_TELEPORT_done = false;
  static get SPELL_MIND_ALTAR_TELEPORT() {
    if (!SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT_done) { SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT_done = true; SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT = 1256; }
    return SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT;
  }
  static set SPELL_MIND_ALTAR_TELEPORT(v) { SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT = v; SpriteID.__f_SPELL_MIND_ALTAR_TELEPORT_done = true; }
  static __f_SPELL_RESPAWN_TELEPORT_done = false;
  static get SPELL_RESPAWN_TELEPORT() {
    if (!SpriteID.__f_SPELL_RESPAWN_TELEPORT_done) { SpriteID.__f_SPELL_RESPAWN_TELEPORT_done = true; SpriteID.__f_SPELL_RESPAWN_TELEPORT = 1257; }
    return SpriteID.__f_SPELL_RESPAWN_TELEPORT;
  }
  static set SPELL_RESPAWN_TELEPORT(v) { SpriteID.__f_SPELL_RESPAWN_TELEPORT = v; SpriteID.__f_SPELL_RESPAWN_TELEPORT_done = true; }
  static __f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT_done = false;
  static get SPELL_FENKENSTRAINS_CASTLE_TELEPORT() {
    if (!SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT_done) { SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT_done = true; SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT = 1259; }
    return SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT;
  }
  static set SPELL_FENKENSTRAINS_CASTLE_TELEPORT(v) { SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT = v; SpriteID.__f_SPELL_FENKENSTRAINS_CASTLE_TELEPORT_done = true; }
  static __f_SPELL_WEST_ARDOUGNE_TELEPORT_done = false;
  static get SPELL_WEST_ARDOUGNE_TELEPORT() {
    if (!SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT_done) { SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT_done = true; SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT = 1260; }
    return SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT;
  }
  static set SPELL_WEST_ARDOUGNE_TELEPORT(v) { SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT = v; SpriteID.__f_SPELL_WEST_ARDOUGNE_TELEPORT_done = true; }
  static __f_SPELL_HARMONY_ISLAND_TELEPORT_done = false;
  static get SPELL_HARMONY_ISLAND_TELEPORT() {
    if (!SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT_done) { SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT_done = true; SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT = 1261; }
    return SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT;
  }
  static set SPELL_HARMONY_ISLAND_TELEPORT(v) { SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT = v; SpriteID.__f_SPELL_HARMONY_ISLAND_TELEPORT_done = true; }
  static __f_SPELL_BARROWS_TELEPORT_done = false;
  static get SPELL_BARROWS_TELEPORT() {
    if (!SpriteID.__f_SPELL_BARROWS_TELEPORT_done) { SpriteID.__f_SPELL_BARROWS_TELEPORT_done = true; SpriteID.__f_SPELL_BARROWS_TELEPORT = 1262; }
    return SpriteID.__f_SPELL_BARROWS_TELEPORT;
  }
  static set SPELL_BARROWS_TELEPORT(v) { SpriteID.__f_SPELL_BARROWS_TELEPORT = v; SpriteID.__f_SPELL_BARROWS_TELEPORT_done = true; }
  static __f_SPELL_APE_ATOLL_TELEPORT_done = false;
  static get SPELL_APE_ATOLL_TELEPORT() {
    if (!SpriteID.__f_SPELL_APE_ATOLL_TELEPORT_done) { SpriteID.__f_SPELL_APE_ATOLL_TELEPORT_done = true; SpriteID.__f_SPELL_APE_ATOLL_TELEPORT = 1263; }
    return SpriteID.__f_SPELL_APE_ATOLL_TELEPORT;
  }
  static set SPELL_APE_ATOLL_TELEPORT(v) { SpriteID.__f_SPELL_APE_ATOLL_TELEPORT = v; SpriteID.__f_SPELL_APE_ATOLL_TELEPORT_done = true; }
  static __f_SPELL_CEMETERY_TELEPORT_done = false;
  static get SPELL_CEMETERY_TELEPORT() {
    if (!SpriteID.__f_SPELL_CEMETERY_TELEPORT_done) { SpriteID.__f_SPELL_CEMETERY_TELEPORT_done = true; SpriteID.__f_SPELL_CEMETERY_TELEPORT = 1264; }
    return SpriteID.__f_SPELL_CEMETERY_TELEPORT;
  }
  static set SPELL_CEMETERY_TELEPORT(v) { SpriteID.__f_SPELL_CEMETERY_TELEPORT = v; SpriteID.__f_SPELL_CEMETERY_TELEPORT_done = true; }
  static __f_SPELL_RESURRECT_CROPS_done = false;
  static get SPELL_RESURRECT_CROPS() {
    if (!SpriteID.__f_SPELL_RESURRECT_CROPS_done) { SpriteID.__f_SPELL_RESURRECT_CROPS_done = true; SpriteID.__f_SPELL_RESURRECT_CROPS = 1266; }
    return SpriteID.__f_SPELL_RESURRECT_CROPS;
  }
  static set SPELL_RESURRECT_CROPS(v) { SpriteID.__f_SPELL_RESURRECT_CROPS = v; SpriteID.__f_SPELL_RESURRECT_CROPS_done = true; }
  static __f_SPELL_GHOSTLY_GRASP_done = false;
  static get SPELL_GHOSTLY_GRASP() {
    if (!SpriteID.__f_SPELL_GHOSTLY_GRASP_done) { SpriteID.__f_SPELL_GHOSTLY_GRASP_done = true; SpriteID.__f_SPELL_GHOSTLY_GRASP = 1267; }
    return SpriteID.__f_SPELL_GHOSTLY_GRASP;
  }
  static set SPELL_GHOSTLY_GRASP(v) { SpriteID.__f_SPELL_GHOSTLY_GRASP = v; SpriteID.__f_SPELL_GHOSTLY_GRASP_done = true; }
  static __f_SPELL_SKELETAL_GRASP_done = false;
  static get SPELL_SKELETAL_GRASP() {
    if (!SpriteID.__f_SPELL_SKELETAL_GRASP_done) { SpriteID.__f_SPELL_SKELETAL_GRASP_done = true; SpriteID.__f_SPELL_SKELETAL_GRASP = 1268; }
    return SpriteID.__f_SPELL_SKELETAL_GRASP;
  }
  static set SPELL_SKELETAL_GRASP(v) { SpriteID.__f_SPELL_SKELETAL_GRASP = v; SpriteID.__f_SPELL_SKELETAL_GRASP_done = true; }
  static __f_SPELL_UNDEAD_GRASP_done = false;
  static get SPELL_UNDEAD_GRASP() {
    if (!SpriteID.__f_SPELL_UNDEAD_GRASP_done) { SpriteID.__f_SPELL_UNDEAD_GRASP_done = true; SpriteID.__f_SPELL_UNDEAD_GRASP = 1269; }
    return SpriteID.__f_SPELL_UNDEAD_GRASP;
  }
  static set SPELL_UNDEAD_GRASP(v) { SpriteID.__f_SPELL_UNDEAD_GRASP = v; SpriteID.__f_SPELL_UNDEAD_GRASP_done = true; }
  static __f_SPELL_RESURRECT_LESSER_GHOST_done = false;
  static get SPELL_RESURRECT_LESSER_GHOST() {
    if (!SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST_done) { SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST_done = true; SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST = 1270; }
    return SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST;
  }
  static set SPELL_RESURRECT_LESSER_GHOST(v) { SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST = v; SpriteID.__f_SPELL_RESURRECT_LESSER_GHOST_done = true; }
  static __f_QUESTS_PAGE_ICON_PURPLE_KOUREND_done = false;
  static get QUESTS_PAGE_ICON_PURPLE_KOUREND() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND_done) { SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND_done = true; SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND = 1297; }
    return SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND;
  }
  static set QUESTS_PAGE_ICON_PURPLE_KOUREND(v) { SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND = v; SpriteID.__f_QUESTS_PAGE_ICON_PURPLE_KOUREND_done = true; }
  static __f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = false;
  static get UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES() {
    if (!SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done) { SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = true; SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES = 1298; }
    return SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES;
  }
  static set UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES(v) { SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES = v; SpriteID.__f_UNUSED_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = true; }
  static __f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = false;
  static get TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES() {
    if (!SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done) { SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = true; SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES = 1299; }
    return SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES;
  }
  static set TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES(v) { SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES = v; SpriteID.__f_TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES_done = true; }
  static __f_SPELL_INFERIOR_DEMONBANE_done = false;
  static get SPELL_INFERIOR_DEMONBANE() {
    if (!SpriteID.__f_SPELL_INFERIOR_DEMONBANE_done) { SpriteID.__f_SPELL_INFERIOR_DEMONBANE_done = true; SpriteID.__f_SPELL_INFERIOR_DEMONBANE = 1302; }
    return SpriteID.__f_SPELL_INFERIOR_DEMONBANE;
  }
  static set SPELL_INFERIOR_DEMONBANE(v) { SpriteID.__f_SPELL_INFERIOR_DEMONBANE = v; SpriteID.__f_SPELL_INFERIOR_DEMONBANE_done = true; }
  static __f_SPELL_SUPERIOR_DEMONBANE_done = false;
  static get SPELL_SUPERIOR_DEMONBANE() {
    if (!SpriteID.__f_SPELL_SUPERIOR_DEMONBANE_done) { SpriteID.__f_SPELL_SUPERIOR_DEMONBANE_done = true; SpriteID.__f_SPELL_SUPERIOR_DEMONBANE = 1303; }
    return SpriteID.__f_SPELL_SUPERIOR_DEMONBANE;
  }
  static set SPELL_SUPERIOR_DEMONBANE(v) { SpriteID.__f_SPELL_SUPERIOR_DEMONBANE = v; SpriteID.__f_SPELL_SUPERIOR_DEMONBANE_done = true; }
  static __f_SPELL_DARK_DEMONBANE_done = false;
  static get SPELL_DARK_DEMONBANE() {
    if (!SpriteID.__f_SPELL_DARK_DEMONBANE_done) { SpriteID.__f_SPELL_DARK_DEMONBANE_done = true; SpriteID.__f_SPELL_DARK_DEMONBANE = 1304; }
    return SpriteID.__f_SPELL_DARK_DEMONBANE;
  }
  static set SPELL_DARK_DEMONBANE(v) { SpriteID.__f_SPELL_DARK_DEMONBANE = v; SpriteID.__f_SPELL_DARK_DEMONBANE_done = true; }
  static __f_SPELL_MARK_OF_DARKNESS_done = false;
  static get SPELL_MARK_OF_DARKNESS() {
    if (!SpriteID.__f_SPELL_MARK_OF_DARKNESS_done) { SpriteID.__f_SPELL_MARK_OF_DARKNESS_done = true; SpriteID.__f_SPELL_MARK_OF_DARKNESS = 1305; }
    return SpriteID.__f_SPELL_MARK_OF_DARKNESS;
  }
  static set SPELL_MARK_OF_DARKNESS(v) { SpriteID.__f_SPELL_MARK_OF_DARKNESS = v; SpriteID.__f_SPELL_MARK_OF_DARKNESS_done = true; }
  static __f_SPELL_WARD_OF_ARCEUUS_done = false;
  static get SPELL_WARD_OF_ARCEUUS() {
    if (!SpriteID.__f_SPELL_WARD_OF_ARCEUUS_done) { SpriteID.__f_SPELL_WARD_OF_ARCEUUS_done = true; SpriteID.__f_SPELL_WARD_OF_ARCEUUS = 1306; }
    return SpriteID.__f_SPELL_WARD_OF_ARCEUUS;
  }
  static set SPELL_WARD_OF_ARCEUUS(v) { SpriteID.__f_SPELL_WARD_OF_ARCEUUS = v; SpriteID.__f_SPELL_WARD_OF_ARCEUUS_done = true; }
  static __f_SPELL_LESSER_CORRUPTION_done = false;
  static get SPELL_LESSER_CORRUPTION() {
    if (!SpriteID.__f_SPELL_LESSER_CORRUPTION_done) { SpriteID.__f_SPELL_LESSER_CORRUPTION_done = true; SpriteID.__f_SPELL_LESSER_CORRUPTION = 1307; }
    return SpriteID.__f_SPELL_LESSER_CORRUPTION;
  }
  static set SPELL_LESSER_CORRUPTION(v) { SpriteID.__f_SPELL_LESSER_CORRUPTION = v; SpriteID.__f_SPELL_LESSER_CORRUPTION_done = true; }
  static __f_SPELL_GREATER_CORRUPTION_done = false;
  static get SPELL_GREATER_CORRUPTION() {
    if (!SpriteID.__f_SPELL_GREATER_CORRUPTION_done) { SpriteID.__f_SPELL_GREATER_CORRUPTION_done = true; SpriteID.__f_SPELL_GREATER_CORRUPTION = 1308; }
    return SpriteID.__f_SPELL_GREATER_CORRUPTION;
  }
  static set SPELL_GREATER_CORRUPTION(v) { SpriteID.__f_SPELL_GREATER_CORRUPTION = v; SpriteID.__f_SPELL_GREATER_CORRUPTION_done = true; }
  static __f_SPELL_DEATH_CHARGE_done = false;
  static get SPELL_DEATH_CHARGE() {
    if (!SpriteID.__f_SPELL_DEATH_CHARGE_done) { SpriteID.__f_SPELL_DEATH_CHARGE_done = true; SpriteID.__f_SPELL_DEATH_CHARGE = 1310; }
    return SpriteID.__f_SPELL_DEATH_CHARGE;
  }
  static set SPELL_DEATH_CHARGE(v) { SpriteID.__f_SPELL_DEATH_CHARGE = v; SpriteID.__f_SPELL_DEATH_CHARGE_done = true; }
  static __f_SPELL_DEMONIC_OFFERING_done = false;
  static get SPELL_DEMONIC_OFFERING() {
    if (!SpriteID.__f_SPELL_DEMONIC_OFFERING_done) { SpriteID.__f_SPELL_DEMONIC_OFFERING_done = true; SpriteID.__f_SPELL_DEMONIC_OFFERING = 1311; }
    return SpriteID.__f_SPELL_DEMONIC_OFFERING;
  }
  static set SPELL_DEMONIC_OFFERING(v) { SpriteID.__f_SPELL_DEMONIC_OFFERING = v; SpriteID.__f_SPELL_DEMONIC_OFFERING_done = true; }
  static __f_SPELL_SINISTER_OFFERING_done = false;
  static get SPELL_SINISTER_OFFERING() {
    if (!SpriteID.__f_SPELL_SINISTER_OFFERING_done) { SpriteID.__f_SPELL_SINISTER_OFFERING_done = true; SpriteID.__f_SPELL_SINISTER_OFFERING = 1312; }
    return SpriteID.__f_SPELL_SINISTER_OFFERING;
  }
  static set SPELL_SINISTER_OFFERING(v) { SpriteID.__f_SPELL_SINISTER_OFFERING = v; SpriteID.__f_SPELL_SINISTER_OFFERING_done = true; }
  static __f_SPELL_SHADOW_VEIL_done = false;
  static get SPELL_SHADOW_VEIL() {
    if (!SpriteID.__f_SPELL_SHADOW_VEIL_done) { SpriteID.__f_SPELL_SHADOW_VEIL_done = true; SpriteID.__f_SPELL_SHADOW_VEIL = 1315; }
    return SpriteID.__f_SPELL_SHADOW_VEIL;
  }
  static set SPELL_SHADOW_VEIL(v) { SpriteID.__f_SPELL_SHADOW_VEIL = v; SpriteID.__f_SPELL_SHADOW_VEIL_done = true; }
  static __f_SPELL_DARK_LURE_done = false;
  static get SPELL_DARK_LURE() {
    if (!SpriteID.__f_SPELL_DARK_LURE_done) { SpriteID.__f_SPELL_DARK_LURE_done = true; SpriteID.__f_SPELL_DARK_LURE = 1316; }
    return SpriteID.__f_SPELL_DARK_LURE;
  }
  static set SPELL_DARK_LURE(v) { SpriteID.__f_SPELL_DARK_LURE = v; SpriteID.__f_SPELL_DARK_LURE_done = true; }
  static __f_SPELL_VILE_VIGOUR_done = false;
  static get SPELL_VILE_VIGOUR() {
    if (!SpriteID.__f_SPELL_VILE_VIGOUR_done) { SpriteID.__f_SPELL_VILE_VIGOUR_done = true; SpriteID.__f_SPELL_VILE_VIGOUR = 1317; }
    return SpriteID.__f_SPELL_VILE_VIGOUR;
  }
  static set SPELL_VILE_VIGOUR(v) { SpriteID.__f_SPELL_VILE_VIGOUR = v; SpriteID.__f_SPELL_VILE_VIGOUR_done = true; }
  static __f_SPELL_DEGRIME_done = false;
  static get SPELL_DEGRIME() {
    if (!SpriteID.__f_SPELL_DEGRIME_done) { SpriteID.__f_SPELL_DEGRIME_done = true; SpriteID.__f_SPELL_DEGRIME = 1318; }
    return SpriteID.__f_SPELL_DEGRIME;
  }
  static set SPELL_DEGRIME(v) { SpriteID.__f_SPELL_DEGRIME = v; SpriteID.__f_SPELL_DEGRIME_done = true; }
  static __f_SPELL_MARK_OF_DARKNESS_DISABLED_done = false;
  static get SPELL_MARK_OF_DARKNESS_DISABLED() {
    if (!SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED_done) { SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED_done = true; SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED = 1324; }
    return SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED;
  }
  static set SPELL_MARK_OF_DARKNESS_DISABLED(v) { SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED = v; SpriteID.__f_SPELL_MARK_OF_DARKNESS_DISABLED_done = true; }
  static __f_SPELL_WARD_OF_ARCEUUS_DISABLED_done = false;
  static get SPELL_WARD_OF_ARCEUUS_DISABLED() {
    if (!SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED_done) { SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED_done = true; SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED = 1325; }
    return SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED;
  }
  static set SPELL_WARD_OF_ARCEUUS_DISABLED(v) { SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED = v; SpriteID.__f_SPELL_WARD_OF_ARCEUUS_DISABLED_done = true; }
  static __f_SPELL_GREATER_CORRUPTION_DISABLED_done = false;
  static get SPELL_GREATER_CORRUPTION_DISABLED() {
    if (!SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED_done) { SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED_done = true; SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED = 1327; }
    return SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED;
  }
  static set SPELL_GREATER_CORRUPTION_DISABLED(v) { SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED = v; SpriteID.__f_SPELL_GREATER_CORRUPTION_DISABLED_done = true; }
  static __f_SPELL_DEATH_CHARGE_DISABLED_done = false;
  static get SPELL_DEATH_CHARGE_DISABLED() {
    if (!SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED_done) { SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED_done = true; SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED = 1329; }
    return SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED;
  }
  static set SPELL_DEATH_CHARGE_DISABLED(v) { SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED = v; SpriteID.__f_SPELL_DEATH_CHARGE_DISABLED_done = true; }
  static __f_SPELL_SHADOW_VEIL_DISABLED_done = false;
  static get SPELL_SHADOW_VEIL_DISABLED() {
    if (!SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED_done) { SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED_done = true; SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED = 1334; }
    return SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED;
  }
  static set SPELL_SHADOW_VEIL_DISABLED(v) { SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED = v; SpriteID.__f_SPELL_SHADOW_VEIL_DISABLED_done = true; }
  static __f_WORLD_SWITCHER_WORLD_STAR_BLUE_done = false;
  static get WORLD_SWITCHER_WORLD_STAR_BLUE() {
    if (!SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE_done) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE_done = true; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE = 1338; }
    return SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE;
  }
  static set WORLD_SWITCHER_WORLD_STAR_BLUE(v) { SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE = v; SpriteID.__f_WORLD_SWITCHER_WORLD_STAR_BLUE_done = true; }
  static __f_FAIRY_RING_REMOVE_FAVOURITE_done = false;
  static get FAIRY_RING_REMOVE_FAVOURITE() {
    if (!SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE_done) { SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE_done = true; SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE = 1340; }
    return SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE;
  }
  static set FAIRY_RING_REMOVE_FAVOURITE(v) { SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE = v; SpriteID.__f_FAIRY_RING_REMOVE_FAVOURITE_done = true; }
  static __f_FAIRY_RING_ADD_FAVOURITE_done = false;
  static get FAIRY_RING_ADD_FAVOURITE() {
    if (!SpriteID.__f_FAIRY_RING_ADD_FAVOURITE_done) { SpriteID.__f_FAIRY_RING_ADD_FAVOURITE_done = true; SpriteID.__f_FAIRY_RING_ADD_FAVOURITE = 1341; }
    return SpriteID.__f_FAIRY_RING_ADD_FAVOURITE;
  }
  static set FAIRY_RING_ADD_FAVOURITE(v) { SpriteID.__f_FAIRY_RING_ADD_FAVOURITE = v; SpriteID.__f_FAIRY_RING_ADD_FAVOURITE_done = true; }
  static __f_BANK_PLACEHOLDERS_LOCK_done = false;
  static get BANK_PLACEHOLDERS_LOCK() {
    if (!SpriteID.__f_BANK_PLACEHOLDERS_LOCK_done) { SpriteID.__f_BANK_PLACEHOLDERS_LOCK_done = true; SpriteID.__f_BANK_PLACEHOLDERS_LOCK = 1342; }
    return SpriteID.__f_BANK_PLACEHOLDERS_LOCK;
  }
  static set BANK_PLACEHOLDERS_LOCK(v) { SpriteID.__f_BANK_PLACEHOLDERS_LOCK = v; SpriteID.__f_BANK_PLACEHOLDERS_LOCK_done = true; }
  static __f_EQUIPMENT_CALL_FOLLOWER_done = false;
  static get EQUIPMENT_CALL_FOLLOWER() {
    if (!SpriteID.__f_EQUIPMENT_CALL_FOLLOWER_done) { SpriteID.__f_EQUIPMENT_CALL_FOLLOWER_done = true; SpriteID.__f_EQUIPMENT_CALL_FOLLOWER = 1343; }
    return SpriteID.__f_EQUIPMENT_CALL_FOLLOWER;
  }
  static set EQUIPMENT_CALL_FOLLOWER(v) { SpriteID.__f_EQUIPMENT_CALL_FOLLOWER = v; SpriteID.__f_EQUIPMENT_CALL_FOLLOWER_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_TOP_done = false;
  static get UNKNOWN_BUTTON_HALF_TOP() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP = 1344; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP;
  }
  static set UNKNOWN_BUTTON_HALF_TOP(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_TOP_1345_done = false;
  static get UNKNOWN_BUTTON_HALF_TOP_1345() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345 = 1345; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345;
  }
  static set UNKNOWN_BUTTON_HALF_TOP_1345(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345 = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_TOP_1345_done = true; }
  static __f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM_done = false;
  static get DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM() {
    if (!SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM_done) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM_done = true; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM = 1346; }
    return SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM;
  }
  static set DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM(v) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM = v; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVM_done = true; }
  static __f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP_done = false;
  static get DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP() {
    if (!SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP_done) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP_done = true; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP = 1347; }
    return SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP;
  }
  static set DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP(v) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP = v; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_TO_PVP_done = true; }
  static __f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_done = false;
  static get DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED() {
    if (!SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_done) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_done = true; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED = 1348; }
    return SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED;
  }
  static set DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED(v) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED = v; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_done = true; }
  static __f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE_done = false;
  static get DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE() {
    if (!SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE_done) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE_done = true; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE = 1349; }
    return SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE;
  }
  static set DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE(v) { SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE = v; SpriteID.__f_DEADMAN_TAB_ITEMS_LOST_ON_DEATH_WHILE_SKULLED_IN_SAFE_ZONE_done = true; }
  static __f_EMOTE_URI_TRANSFORM_done = false;
  static get EMOTE_URI_TRANSFORM() {
    if (!SpriteID.__f_EMOTE_URI_TRANSFORM_done) { SpriteID.__f_EMOTE_URI_TRANSFORM_done = true; SpriteID.__f_EMOTE_URI_TRANSFORM = 1350; }
    return SpriteID.__f_EMOTE_URI_TRANSFORM;
  }
  static set EMOTE_URI_TRANSFORM(v) { SpriteID.__f_EMOTE_URI_TRANSFORM = v; SpriteID.__f_EMOTE_URI_TRANSFORM_done = true; }
  static __f_EMOTE_SMOOTH_DANCE_done = false;
  static get EMOTE_SMOOTH_DANCE() {
    if (!SpriteID.__f_EMOTE_SMOOTH_DANCE_done) { SpriteID.__f_EMOTE_SMOOTH_DANCE_done = true; SpriteID.__f_EMOTE_SMOOTH_DANCE = 1351; }
    return SpriteID.__f_EMOTE_SMOOTH_DANCE;
  }
  static set EMOTE_SMOOTH_DANCE(v) { SpriteID.__f_EMOTE_SMOOTH_DANCE = v; SpriteID.__f_EMOTE_SMOOTH_DANCE_done = true; }
  static __f_EMOTE_CRAZY_DANCE_done = false;
  static get EMOTE_CRAZY_DANCE() {
    if (!SpriteID.__f_EMOTE_CRAZY_DANCE_done) { SpriteID.__f_EMOTE_CRAZY_DANCE_done = true; SpriteID.__f_EMOTE_CRAZY_DANCE = 1352; }
    return SpriteID.__f_EMOTE_CRAZY_DANCE;
  }
  static set EMOTE_CRAZY_DANCE(v) { SpriteID.__f_EMOTE_CRAZY_DANCE = v; SpriteID.__f_EMOTE_CRAZY_DANCE_done = true; }
  static __f_EMOTE_PREMIER_SHIELD_done = false;
  static get EMOTE_PREMIER_SHIELD() {
    if (!SpriteID.__f_EMOTE_PREMIER_SHIELD_done) { SpriteID.__f_EMOTE_PREMIER_SHIELD_done = true; SpriteID.__f_EMOTE_PREMIER_SHIELD = 1353; }
    return SpriteID.__f_EMOTE_PREMIER_SHIELD;
  }
  static set EMOTE_PREMIER_SHIELD(v) { SpriteID.__f_EMOTE_PREMIER_SHIELD = v; SpriteID.__f_EMOTE_PREMIER_SHIELD_done = true; }
  static __f_EMOTE_URI_TRANSFORM_LOCKED_done = false;
  static get EMOTE_URI_TRANSFORM_LOCKED() {
    if (!SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED_done) { SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED_done = true; SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED = 1354; }
    return SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED;
  }
  static set EMOTE_URI_TRANSFORM_LOCKED(v) { SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED = v; SpriteID.__f_EMOTE_URI_TRANSFORM_LOCKED_done = true; }
  static __f_EMOTE_SMOOTH_DANCE_LOCKED_done = false;
  static get EMOTE_SMOOTH_DANCE_LOCKED() {
    if (!SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED_done) { SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED_done = true; SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED = 1355; }
    return SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED;
  }
  static set EMOTE_SMOOTH_DANCE_LOCKED(v) { SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED = v; SpriteID.__f_EMOTE_SMOOTH_DANCE_LOCKED_done = true; }
  static __f_EMOTE_CRAZY_DANCE_LOCKED_done = false;
  static get EMOTE_CRAZY_DANCE_LOCKED() {
    if (!SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED_done) { SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED_done = true; SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED = 1356; }
    return SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED;
  }
  static set EMOTE_CRAZY_DANCE_LOCKED(v) { SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED = v; SpriteID.__f_EMOTE_CRAZY_DANCE_LOCKED_done = true; }
  static __f_EMOTE_PREMIER_SHIELD_LOCKED_done = false;
  static get EMOTE_PREMIER_SHIELD_LOCKED() {
    if (!SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED_done) { SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED_done = true; SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED = 1357; }
    return SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED;
  }
  static set EMOTE_PREMIER_SHIELD_LOCKED(v) { SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED = v; SpriteID.__f_EMOTE_PREMIER_SHIELD_LOCKED_done = true; }
  static __f_HITSPLAT_BLUE_MISS_done = false;
  static get HITSPLAT_BLUE_MISS() {
    if (!SpriteID.__f_HITSPLAT_BLUE_MISS_done) { SpriteID.__f_HITSPLAT_BLUE_MISS_done = true; SpriteID.__f_HITSPLAT_BLUE_MISS = 1358; }
    return SpriteID.__f_HITSPLAT_BLUE_MISS;
  }
  static set HITSPLAT_BLUE_MISS(v) { SpriteID.__f_HITSPLAT_BLUE_MISS = v; SpriteID.__f_HITSPLAT_BLUE_MISS_done = true; }
  static __f_HITSPLAT_GREEN_POISON_done = false;
  static get HITSPLAT_GREEN_POISON() {
    if (!SpriteID.__f_HITSPLAT_GREEN_POISON_done) { SpriteID.__f_HITSPLAT_GREEN_POISON_done = true; SpriteID.__f_HITSPLAT_GREEN_POISON = 1360; }
    return SpriteID.__f_HITSPLAT_GREEN_POISON;
  }
  static set HITSPLAT_GREEN_POISON(v) { SpriteID.__f_HITSPLAT_GREEN_POISON = v; SpriteID.__f_HITSPLAT_GREEN_POISON_done = true; }
  static __f_BOUNTY_HUNTER_SKIP_TARGET_done = false;
  static get BOUNTY_HUNTER_SKIP_TARGET() {
    if (!SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_done) { SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_done = true; SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET = 1364; }
    return SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET;
  }
  static set BOUNTY_HUNTER_SKIP_TARGET(v) { SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET = v; SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_done = true; }
  static __f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED_done = false;
  static get BOUNTY_HUNTER_SKIP_TARGET_HOVERED() {
    if (!SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED_done) { SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED_done = true; SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED = 1365; }
    return SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED;
  }
  static set BOUNTY_HUNTER_SKIP_TARGET_HOVERED(v) { SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED = v; SpriteID.__f_BOUNTY_HUNTER_SKIP_TARGET_HOVERED_done = true; }
  static __f_HOUSE_VIEWER_ROTATE_CLOCKWISE_done = false;
  static get HOUSE_VIEWER_ROTATE_CLOCKWISE() {
    if (!SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE_done) { SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE_done = true; SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE = 1366; }
    return SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE;
  }
  static set HOUSE_VIEWER_ROTATE_CLOCKWISE(v) { SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE = v; SpriteID.__f_HOUSE_VIEWER_ROTATE_CLOCKWISE_done = true; }
  static __f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE_done = false;
  static get HOUSE_VIEWER_ROTATE_ANTICLOCKWISE() {
    if (!SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE_done) { SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE_done = true; SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE = 1367; }
    return SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE;
  }
  static set HOUSE_VIEWER_ROTATE_ANTICLOCKWISE(v) { SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE = v; SpriteID.__f_HOUSE_VIEWER_ROTATE_ANTICLOCKWISE_done = true; }
  static __f_HOUSE_VIEWER_PARLOUR_done = false;
  static get HOUSE_VIEWER_PARLOUR() {
    if (!SpriteID.__f_HOUSE_VIEWER_PARLOUR_done) { SpriteID.__f_HOUSE_VIEWER_PARLOUR_done = true; SpriteID.__f_HOUSE_VIEWER_PARLOUR = 1368; }
    return SpriteID.__f_HOUSE_VIEWER_PARLOUR;
  }
  static set HOUSE_VIEWER_PARLOUR(v) { SpriteID.__f_HOUSE_VIEWER_PARLOUR = v; SpriteID.__f_HOUSE_VIEWER_PARLOUR_done = true; }
  static __f_HOUSE_VIEWER_GARDEN_done = false;
  static get HOUSE_VIEWER_GARDEN() {
    if (!SpriteID.__f_HOUSE_VIEWER_GARDEN_done) { SpriteID.__f_HOUSE_VIEWER_GARDEN_done = true; SpriteID.__f_HOUSE_VIEWER_GARDEN = 1369; }
    return SpriteID.__f_HOUSE_VIEWER_GARDEN;
  }
  static set HOUSE_VIEWER_GARDEN(v) { SpriteID.__f_HOUSE_VIEWER_GARDEN = v; SpriteID.__f_HOUSE_VIEWER_GARDEN_done = true; }
  static __f_HOUSE_VIEWER_KITCHEN_done = false;
  static get HOUSE_VIEWER_KITCHEN() {
    if (!SpriteID.__f_HOUSE_VIEWER_KITCHEN_done) { SpriteID.__f_HOUSE_VIEWER_KITCHEN_done = true; SpriteID.__f_HOUSE_VIEWER_KITCHEN = 1370; }
    return SpriteID.__f_HOUSE_VIEWER_KITCHEN;
  }
  static set HOUSE_VIEWER_KITCHEN(v) { SpriteID.__f_HOUSE_VIEWER_KITCHEN = v; SpriteID.__f_HOUSE_VIEWER_KITCHEN_done = true; }
  static __f_HOUSE_VIEWER_DINING_ROOM_done = false;
  static get HOUSE_VIEWER_DINING_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_DINING_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_DINING_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_DINING_ROOM = 1371; }
    return SpriteID.__f_HOUSE_VIEWER_DINING_ROOM;
  }
  static set HOUSE_VIEWER_DINING_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_DINING_ROOM = v; SpriteID.__f_HOUSE_VIEWER_DINING_ROOM_done = true; }
  static __f_HOUSE_VIEWER_BEDROOM_done = false;
  static get HOUSE_VIEWER_BEDROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_BEDROOM_done) { SpriteID.__f_HOUSE_VIEWER_BEDROOM_done = true; SpriteID.__f_HOUSE_VIEWER_BEDROOM = 1372; }
    return SpriteID.__f_HOUSE_VIEWER_BEDROOM;
  }
  static set HOUSE_VIEWER_BEDROOM(v) { SpriteID.__f_HOUSE_VIEWER_BEDROOM = v; SpriteID.__f_HOUSE_VIEWER_BEDROOM_done = true; }
  static __f_HOUSE_VIEWER_GAMES_ROOM_done = false;
  static get HOUSE_VIEWER_GAMES_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM = 1373; }
    return SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM;
  }
  static set HOUSE_VIEWER_GAMES_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM = v; SpriteID.__f_HOUSE_VIEWER_GAMES_ROOM_done = true; }
  static __f_HOUSE_VIEWER_SKILL_HALL_done = false;
  static get HOUSE_VIEWER_SKILL_HALL() {
    if (!SpriteID.__f_HOUSE_VIEWER_SKILL_HALL_done) { SpriteID.__f_HOUSE_VIEWER_SKILL_HALL_done = true; SpriteID.__f_HOUSE_VIEWER_SKILL_HALL = 1374; }
    return SpriteID.__f_HOUSE_VIEWER_SKILL_HALL;
  }
  static set HOUSE_VIEWER_SKILL_HALL(v) { SpriteID.__f_HOUSE_VIEWER_SKILL_HALL = v; SpriteID.__f_HOUSE_VIEWER_SKILL_HALL_done = true; }
  static __f_HOUSE_VIEWER_QUEST_HALL_done = false;
  static get HOUSE_VIEWER_QUEST_HALL() {
    if (!SpriteID.__f_HOUSE_VIEWER_QUEST_HALL_done) { SpriteID.__f_HOUSE_VIEWER_QUEST_HALL_done = true; SpriteID.__f_HOUSE_VIEWER_QUEST_HALL = 1375; }
    return SpriteID.__f_HOUSE_VIEWER_QUEST_HALL;
  }
  static set HOUSE_VIEWER_QUEST_HALL(v) { SpriteID.__f_HOUSE_VIEWER_QUEST_HALL = v; SpriteID.__f_HOUSE_VIEWER_QUEST_HALL_done = true; }
  static __f_HOUSE_VIEWER_CHAPEL_done = false;
  static get HOUSE_VIEWER_CHAPEL() {
    if (!SpriteID.__f_HOUSE_VIEWER_CHAPEL_done) { SpriteID.__f_HOUSE_VIEWER_CHAPEL_done = true; SpriteID.__f_HOUSE_VIEWER_CHAPEL = 1376; }
    return SpriteID.__f_HOUSE_VIEWER_CHAPEL;
  }
  static set HOUSE_VIEWER_CHAPEL(v) { SpriteID.__f_HOUSE_VIEWER_CHAPEL = v; SpriteID.__f_HOUSE_VIEWER_CHAPEL_done = true; }
  static __f_HOUSE_VIEWER_WORKSHOP_done = false;
  static get HOUSE_VIEWER_WORKSHOP() {
    if (!SpriteID.__f_HOUSE_VIEWER_WORKSHOP_done) { SpriteID.__f_HOUSE_VIEWER_WORKSHOP_done = true; SpriteID.__f_HOUSE_VIEWER_WORKSHOP = 1377; }
    return SpriteID.__f_HOUSE_VIEWER_WORKSHOP;
  }
  static set HOUSE_VIEWER_WORKSHOP(v) { SpriteID.__f_HOUSE_VIEWER_WORKSHOP = v; SpriteID.__f_HOUSE_VIEWER_WORKSHOP_done = true; }
  static __f_HOUSE_VIEWER_STUDY_done = false;
  static get HOUSE_VIEWER_STUDY() {
    if (!SpriteID.__f_HOUSE_VIEWER_STUDY_done) { SpriteID.__f_HOUSE_VIEWER_STUDY_done = true; SpriteID.__f_HOUSE_VIEWER_STUDY = 1378; }
    return SpriteID.__f_HOUSE_VIEWER_STUDY;
  }
  static set HOUSE_VIEWER_STUDY(v) { SpriteID.__f_HOUSE_VIEWER_STUDY = v; SpriteID.__f_HOUSE_VIEWER_STUDY_done = true; }
  static __f_HOUSE_VIEWER_PORTAL_CHAMBER_done = false;
  static get HOUSE_VIEWER_PORTAL_CHAMBER() {
    if (!SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER_done) { SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER_done = true; SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER = 1379; }
    return SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER;
  }
  static set HOUSE_VIEWER_PORTAL_CHAMBER(v) { SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER = v; SpriteID.__f_HOUSE_VIEWER_PORTAL_CHAMBER_done = true; }
  static __f_HOUSE_VIEWER_THRONE_ROOM_done = false;
  static get HOUSE_VIEWER_THRONE_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM = 1380; }
    return SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM;
  }
  static set HOUSE_VIEWER_THRONE_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM = v; SpriteID.__f_HOUSE_VIEWER_THRONE_ROOM_done = true; }
  static __f_HOUSE_VIEWER_OUBLIETTE_done = false;
  static get HOUSE_VIEWER_OUBLIETTE() {
    if (!SpriteID.__f_HOUSE_VIEWER_OUBLIETTE_done) { SpriteID.__f_HOUSE_VIEWER_OUBLIETTE_done = true; SpriteID.__f_HOUSE_VIEWER_OUBLIETTE = 1381; }
    return SpriteID.__f_HOUSE_VIEWER_OUBLIETTE;
  }
  static set HOUSE_VIEWER_OUBLIETTE(v) { SpriteID.__f_HOUSE_VIEWER_OUBLIETTE = v; SpriteID.__f_HOUSE_VIEWER_OUBLIETTE_done = true; }
  static __f_HOUSE_VIEWER_DUNGEON_CORRIDOR_done = false;
  static get HOUSE_VIEWER_DUNGEON_CORRIDOR() {
    if (!SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR_done) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR_done = true; SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR = 1382; }
    return SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR;
  }
  static set HOUSE_VIEWER_DUNGEON_CORRIDOR(v) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR = v; SpriteID.__f_HOUSE_VIEWER_DUNGEON_CORRIDOR_done = true; }
  static __f_HOUSE_VIEWER_DUNGEON_JUNCTION_done = false;
  static get HOUSE_VIEWER_DUNGEON_JUNCTION() {
    if (!SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION_done) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION_done = true; SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION = 1383; }
    return SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION;
  }
  static set HOUSE_VIEWER_DUNGEON_JUNCTION(v) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION = v; SpriteID.__f_HOUSE_VIEWER_DUNGEON_JUNCTION_done = true; }
  static __f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM_done = false;
  static get HOUSE_VIEWER_DUNGEON_STAIRS_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM = 1384; }
    return SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM;
  }
  static set HOUSE_VIEWER_DUNGEON_STAIRS_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM = v; SpriteID.__f_HOUSE_VIEWER_DUNGEON_STAIRS_ROOM_done = true; }
  static __f_HOUSE_VIEWER_TREASURE_ROOM_done = false;
  static get HOUSE_VIEWER_TREASURE_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM = 1385; }
    return SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM;
  }
  static set HOUSE_VIEWER_TREASURE_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM = v; SpriteID.__f_HOUSE_VIEWER_TREASURE_ROOM_done = true; }
  static __f_HOUSE_VIEWER_FORMAL_GARDEN_done = false;
  static get HOUSE_VIEWER_FORMAL_GARDEN() {
    if (!SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN_done) { SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN_done = true; SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN = 1386; }
    return SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN;
  }
  static set HOUSE_VIEWER_FORMAL_GARDEN(v) { SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN = v; SpriteID.__f_HOUSE_VIEWER_FORMAL_GARDEN_done = true; }
  static __f_HOUSE_VIEWER_COMBAT_ROOM_done = false;
  static get HOUSE_VIEWER_COMBAT_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM = 1387; }
    return SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM;
  }
  static set HOUSE_VIEWER_COMBAT_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM = v; SpriteID.__f_HOUSE_VIEWER_COMBAT_ROOM_done = true; }
  static __f_HOUSE_VIEWER_COSTUME_ROOM_done = false;
  static get HOUSE_VIEWER_COSTUME_ROOM() {
    if (!SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM_done) { SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM_done = true; SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM = 1388; }
    return SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM;
  }
  static set HOUSE_VIEWER_COSTUME_ROOM(v) { SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM = v; SpriteID.__f_HOUSE_VIEWER_COSTUME_ROOM_done = true; }
  static __f_HOUSE_VIEWER_MENAGERIE_INDOORS_done = false;
  static get HOUSE_VIEWER_MENAGERIE_INDOORS() {
    if (!SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS_done) { SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS_done = true; SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS = 1389; }
    return SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS;
  }
  static set HOUSE_VIEWER_MENAGERIE_INDOORS(v) { SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS = v; SpriteID.__f_HOUSE_VIEWER_MENAGERIE_INDOORS_done = true; }
  static __f_HOUSE_VIEWER_MENAGERIE_OUTDOORS_done = false;
  static get HOUSE_VIEWER_MENAGERIE_OUTDOORS() {
    if (!SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS_done) { SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS_done = true; SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS = 1390; }
    return SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS;
  }
  static set HOUSE_VIEWER_MENAGERIE_OUTDOORS(v) { SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS = v; SpriteID.__f_HOUSE_VIEWER_MENAGERIE_OUTDOORS_done = true; }
  static __f_HOUSE_VIEWER_SUPERIOR_GARDEN_done = false;
  static get HOUSE_VIEWER_SUPERIOR_GARDEN() {
    if (!SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN_done) { SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN_done = true; SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN = 1391; }
    return SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN;
  }
  static set HOUSE_VIEWER_SUPERIOR_GARDEN(v) { SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN = v; SpriteID.__f_HOUSE_VIEWER_SUPERIOR_GARDEN_done = true; }
  static __f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY_done = false;
  static get HOUSE_VIEWER_ACHIEVEMENT_GALLERY() {
    if (!SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY_done) { SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY_done = true; SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY = 1392; }
    return SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY;
  }
  static set HOUSE_VIEWER_ACHIEVEMENT_GALLERY(v) { SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY = v; SpriteID.__f_HOUSE_VIEWER_ACHIEVEMENT_GALLERY_done = true; }
  static __f_UNUSED_TEXTURE_LEAVES_WITH_RED_X_done = false;
  static get UNUSED_TEXTURE_LEAVES_WITH_RED_X() {
    if (!SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X_done) { SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X_done = true; SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X = 1396; }
    return SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X;
  }
  static set UNUSED_TEXTURE_LEAVES_WITH_RED_X(v) { SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X = v; SpriteID.__f_UNUSED_TEXTURE_LEAVES_WITH_RED_X_done = true; }
  static __f_SKILL_CRAFTING_1397_done = false;
  static get SKILL_CRAFTING_1397() {
    if (!SpriteID.__f_SKILL_CRAFTING_1397_done) { SpriteID.__f_SKILL_CRAFTING_1397_done = true; SpriteID.__f_SKILL_CRAFTING_1397 = 1397; }
    return SpriteID.__f_SKILL_CRAFTING_1397;
  }
  static set SKILL_CRAFTING_1397(v) { SpriteID.__f_SKILL_CRAFTING_1397 = v; SpriteID.__f_SKILL_CRAFTING_1397_done = true; }
  static __f_SKILL_FIREMAKING_LOGS_done = false;
  static get SKILL_FIREMAKING_LOGS() {
    if (!SpriteID.__f_SKILL_FIREMAKING_LOGS_done) { SpriteID.__f_SKILL_FIREMAKING_LOGS_done = true; SpriteID.__f_SKILL_FIREMAKING_LOGS = 1398; }
    return SpriteID.__f_SKILL_FIREMAKING_LOGS;
  }
  static set SKILL_FIREMAKING_LOGS(v) { SpriteID.__f_SKILL_FIREMAKING_LOGS = v; SpriteID.__f_SKILL_FIREMAKING_LOGS_done = true; }
  static __f_SKILL_FIREMAKING_1399_done = false;
  static get SKILL_FIREMAKING_1399() {
    if (!SpriteID.__f_SKILL_FIREMAKING_1399_done) { SpriteID.__f_SKILL_FIREMAKING_1399_done = true; SpriteID.__f_SKILL_FIREMAKING_1399 = 1399; }
    return SpriteID.__f_SKILL_FIREMAKING_1399;
  }
  static set SKILL_FIREMAKING_1399(v) { SpriteID.__f_SKILL_FIREMAKING_1399 = v; SpriteID.__f_SKILL_FIREMAKING_1399_done = true; }
  static __f_SKILL_MAGIC_RED_done = false;
  static get SKILL_MAGIC_RED() {
    if (!SpriteID.__f_SKILL_MAGIC_RED_done) { SpriteID.__f_SKILL_MAGIC_RED_done = true; SpriteID.__f_SKILL_MAGIC_RED = 1400; }
    return SpriteID.__f_SKILL_MAGIC_RED;
  }
  static set SKILL_MAGIC_RED(v) { SpriteID.__f_SKILL_MAGIC_RED = v; SpriteID.__f_SKILL_MAGIC_RED_done = true; }
  static __f_SKILL_ATTACK_SQUASHED_done = false;
  static get SKILL_ATTACK_SQUASHED() {
    if (!SpriteID.__f_SKILL_ATTACK_SQUASHED_done) { SpriteID.__f_SKILL_ATTACK_SQUASHED_done = true; SpriteID.__f_SKILL_ATTACK_SQUASHED = 1401; }
    return SpriteID.__f_SKILL_ATTACK_SQUASHED;
  }
  static set SKILL_ATTACK_SQUASHED(v) { SpriteID.__f_SKILL_ATTACK_SQUASHED = v; SpriteID.__f_SKILL_ATTACK_SQUASHED_done = true; }
  static __f_SKILL_STRENGTH_SQUASHED_done = false;
  static get SKILL_STRENGTH_SQUASHED() {
    if (!SpriteID.__f_SKILL_STRENGTH_SQUASHED_done) { SpriteID.__f_SKILL_STRENGTH_SQUASHED_done = true; SpriteID.__f_SKILL_STRENGTH_SQUASHED = 1402; }
    return SpriteID.__f_SKILL_STRENGTH_SQUASHED;
  }
  static set SKILL_STRENGTH_SQUASHED(v) { SpriteID.__f_SKILL_STRENGTH_SQUASHED = v; SpriteID.__f_SKILL_STRENGTH_SQUASHED_done = true; }
  static __f_SKILL_DEFENCE_SQUASHED_done = false;
  static get SKILL_DEFENCE_SQUASHED() {
    if (!SpriteID.__f_SKILL_DEFENCE_SQUASHED_done) { SpriteID.__f_SKILL_DEFENCE_SQUASHED_done = true; SpriteID.__f_SKILL_DEFENCE_SQUASHED = 1403; }
    return SpriteID.__f_SKILL_DEFENCE_SQUASHED;
  }
  static set SKILL_DEFENCE_SQUASHED(v) { SpriteID.__f_SKILL_DEFENCE_SQUASHED = v; SpriteID.__f_SKILL_DEFENCE_SQUASHED_done = true; }
  static __f_SKILL_RANGED_SQUASHED_done = false;
  static get SKILL_RANGED_SQUASHED() {
    if (!SpriteID.__f_SKILL_RANGED_SQUASHED_done) { SpriteID.__f_SKILL_RANGED_SQUASHED_done = true; SpriteID.__f_SKILL_RANGED_SQUASHED = 1404; }
    return SpriteID.__f_SKILL_RANGED_SQUASHED;
  }
  static set SKILL_RANGED_SQUASHED(v) { SpriteID.__f_SKILL_RANGED_SQUASHED = v; SpriteID.__f_SKILL_RANGED_SQUASHED_done = true; }
  static __f_SKILL_PRAYER_SQUASHED_done = false;
  static get SKILL_PRAYER_SQUASHED() {
    if (!SpriteID.__f_SKILL_PRAYER_SQUASHED_done) { SpriteID.__f_SKILL_PRAYER_SQUASHED_done = true; SpriteID.__f_SKILL_PRAYER_SQUASHED = 1405; }
    return SpriteID.__f_SKILL_PRAYER_SQUASHED;
  }
  static set SKILL_PRAYER_SQUASHED(v) { SpriteID.__f_SKILL_PRAYER_SQUASHED = v; SpriteID.__f_SKILL_PRAYER_SQUASHED_done = true; }
  static __f_SKILL_MAGIC_SQUASHED_done = false;
  static get SKILL_MAGIC_SQUASHED() {
    if (!SpriteID.__f_SKILL_MAGIC_SQUASHED_done) { SpriteID.__f_SKILL_MAGIC_SQUASHED_done = true; SpriteID.__f_SKILL_MAGIC_SQUASHED = 1406; }
    return SpriteID.__f_SKILL_MAGIC_SQUASHED;
  }
  static set SKILL_MAGIC_SQUASHED(v) { SpriteID.__f_SKILL_MAGIC_SQUASHED = v; SpriteID.__f_SKILL_MAGIC_SQUASHED_done = true; }
  static __f_SKILL_HITPOINTS_SQUASHED_done = false;
  static get SKILL_HITPOINTS_SQUASHED() {
    if (!SpriteID.__f_SKILL_HITPOINTS_SQUASHED_done) { SpriteID.__f_SKILL_HITPOINTS_SQUASHED_done = true; SpriteID.__f_SKILL_HITPOINTS_SQUASHED = 1407; }
    return SpriteID.__f_SKILL_HITPOINTS_SQUASHED;
  }
  static set SKILL_HITPOINTS_SQUASHED(v) { SpriteID.__f_SKILL_HITPOINTS_SQUASHED = v; SpriteID.__f_SKILL_HITPOINTS_SQUASHED_done = true; }
  static __f_PREMIER_CLUB_BRONZE_done = false;
  static get PREMIER_CLUB_BRONZE() {
    if (!SpriteID.__f_PREMIER_CLUB_BRONZE_done) { SpriteID.__f_PREMIER_CLUB_BRONZE_done = true; SpriteID.__f_PREMIER_CLUB_BRONZE = 1408; }
    return SpriteID.__f_PREMIER_CLUB_BRONZE;
  }
  static set PREMIER_CLUB_BRONZE(v) { SpriteID.__f_PREMIER_CLUB_BRONZE = v; SpriteID.__f_PREMIER_CLUB_BRONZE_done = true; }
  static __f_PREMIER_CLUB_SILVER_done = false;
  static get PREMIER_CLUB_SILVER() {
    if (!SpriteID.__f_PREMIER_CLUB_SILVER_done) { SpriteID.__f_PREMIER_CLUB_SILVER_done = true; SpriteID.__f_PREMIER_CLUB_SILVER = 1409; }
    return SpriteID.__f_PREMIER_CLUB_SILVER;
  }
  static set PREMIER_CLUB_SILVER(v) { SpriteID.__f_PREMIER_CLUB_SILVER = v; SpriteID.__f_PREMIER_CLUB_SILVER_done = true; }
  static __f_PREMIER_CLUB_GOLD_done = false;
  static get PREMIER_CLUB_GOLD() {
    if (!SpriteID.__f_PREMIER_CLUB_GOLD_done) { SpriteID.__f_PREMIER_CLUB_GOLD_done = true; SpriteID.__f_PREMIER_CLUB_GOLD = 1410; }
    return SpriteID.__f_PREMIER_CLUB_GOLD;
  }
  static set PREMIER_CLUB_GOLD(v) { SpriteID.__f_PREMIER_CLUB_GOLD = v; SpriteID.__f_PREMIER_CLUB_GOLD_done = true; }
  static __f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT_done = false;
  static get UNKNOWN_DIAGONAL_COMING_SOON_TEXT() {
    if (!SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT_done) { SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT_done = true; SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT = 1411; }
    return SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT;
  }
  static set UNKNOWN_DIAGONAL_COMING_SOON_TEXT(v) { SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT = v; SpriteID.__f_UNKNOWN_DIAGONAL_COMING_SOON_TEXT_done = true; }
  static __f_UNKNOWN_WHITE_REFRESH_ARROWS_done = false;
  static get UNKNOWN_WHITE_REFRESH_ARROWS() {
    if (!SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS_done) { SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS_done = true; SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS = 1412; }
    return SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS;
  }
  static set UNKNOWN_WHITE_REFRESH_ARROWS(v) { SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS = v; SpriteID.__f_UNKNOWN_WHITE_REFRESH_ARROWS_done = true; }
  static __f_TAB_QUESTS_PURPLE_KOUREND_UNUSED_done = false;
  static get TAB_QUESTS_PURPLE_KOUREND_UNUSED() {
    if (!SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED_done) { SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED_done = true; SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED = 1413; }
    return SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED;
  }
  static set TAB_QUESTS_PURPLE_KOUREND_UNUSED(v) { SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED = v; SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_UNUSED_done = true; }
  static __f_TAB_QUESTS_PURPLE_KOUREND_done = false;
  static get TAB_QUESTS_PURPLE_KOUREND() {
    if (!SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_done) { SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_done = true; SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND = 1414; }
    return SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND;
  }
  static set TAB_QUESTS_PURPLE_KOUREND(v) { SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND = v; SpriteID.__f_TAB_QUESTS_PURPLE_KOUREND_done = true; }
  static __f_HEALTHBAR_COX_GREEN_done = false;
  static get HEALTHBAR_COX_GREEN() {
    if (!SpriteID.__f_HEALTHBAR_COX_GREEN_done) { SpriteID.__f_HEALTHBAR_COX_GREEN_done = true; SpriteID.__f_HEALTHBAR_COX_GREEN = 1415; }
    return SpriteID.__f_HEALTHBAR_COX_GREEN;
  }
  static set HEALTHBAR_COX_GREEN(v) { SpriteID.__f_HEALTHBAR_COX_GREEN = v; SpriteID.__f_HEALTHBAR_COX_GREEN_done = true; }
  static __f_HEALTHBAR_COX_BLUE_done = false;
  static get HEALTHBAR_COX_BLUE() {
    if (!SpriteID.__f_HEALTHBAR_COX_BLUE_done) { SpriteID.__f_HEALTHBAR_COX_BLUE_done = true; SpriteID.__f_HEALTHBAR_COX_BLUE = 1416; }
    return SpriteID.__f_HEALTHBAR_COX_BLUE;
  }
  static set HEALTHBAR_COX_BLUE(v) { SpriteID.__f_HEALTHBAR_COX_BLUE = v; SpriteID.__f_HEALTHBAR_COX_BLUE_done = true; }
  static __f_HEALTHBAR_COX_YELLOW_done = false;
  static get HEALTHBAR_COX_YELLOW() {
    if (!SpriteID.__f_HEALTHBAR_COX_YELLOW_done) { SpriteID.__f_HEALTHBAR_COX_YELLOW_done = true; SpriteID.__f_HEALTHBAR_COX_YELLOW = 1417; }
    return SpriteID.__f_HEALTHBAR_COX_YELLOW;
  }
  static set HEALTHBAR_COX_YELLOW(v) { SpriteID.__f_HEALTHBAR_COX_YELLOW = v; SpriteID.__f_HEALTHBAR_COX_YELLOW_done = true; }
  static __f_HEALTHBAR_COX_RED_done = false;
  static get HEALTHBAR_COX_RED() {
    if (!SpriteID.__f_HEALTHBAR_COX_RED_done) { SpriteID.__f_HEALTHBAR_COX_RED_done = true; SpriteID.__f_HEALTHBAR_COX_RED = 1418; }
    return SpriteID.__f_HEALTHBAR_COX_RED;
  }
  static set HEALTHBAR_COX_RED(v) { SpriteID.__f_HEALTHBAR_COX_RED = v; SpriteID.__f_HEALTHBAR_COX_RED_done = true; }
  static __f_PRAYER_RIGOUR_done = false;
  static get PRAYER_RIGOUR() {
    if (!SpriteID.__f_PRAYER_RIGOUR_done) { SpriteID.__f_PRAYER_RIGOUR_done = true; SpriteID.__f_PRAYER_RIGOUR = 1420; }
    return SpriteID.__f_PRAYER_RIGOUR;
  }
  static set PRAYER_RIGOUR(v) { SpriteID.__f_PRAYER_RIGOUR = v; SpriteID.__f_PRAYER_RIGOUR_done = true; }
  static __f_PRAYER_AUGURY_done = false;
  static get PRAYER_AUGURY() {
    if (!SpriteID.__f_PRAYER_AUGURY_done) { SpriteID.__f_PRAYER_AUGURY_done = true; SpriteID.__f_PRAYER_AUGURY = 1421; }
    return SpriteID.__f_PRAYER_AUGURY;
  }
  static set PRAYER_AUGURY(v) { SpriteID.__f_PRAYER_AUGURY = v; SpriteID.__f_PRAYER_AUGURY_done = true; }
  static __f_PRAYER_DEADEYE_done = false;
  static get PRAYER_DEADEYE() {
    if (!SpriteID.__f_PRAYER_DEADEYE_done) { SpriteID.__f_PRAYER_DEADEYE_done = true; SpriteID.__f_PRAYER_DEADEYE = 1422; }
    return SpriteID.__f_PRAYER_DEADEYE;
  }
  static set PRAYER_DEADEYE(v) { SpriteID.__f_PRAYER_DEADEYE = v; SpriteID.__f_PRAYER_DEADEYE_done = true; }
  static __f_PRAYER_MYSTIC_VIGOUR_done = false;
  static get PRAYER_MYSTIC_VIGOUR() {
    if (!SpriteID.__f_PRAYER_MYSTIC_VIGOUR_done) { SpriteID.__f_PRAYER_MYSTIC_VIGOUR_done = true; SpriteID.__f_PRAYER_MYSTIC_VIGOUR = 1423; }
    return SpriteID.__f_PRAYER_MYSTIC_VIGOUR;
  }
  static set PRAYER_MYSTIC_VIGOUR(v) { SpriteID.__f_PRAYER_MYSTIC_VIGOUR = v; SpriteID.__f_PRAYER_MYSTIC_VIGOUR_done = true; }
  static __f_PRAYER_RIGOUR_DISABLED_done = false;
  static get PRAYER_RIGOUR_DISABLED() {
    if (!SpriteID.__f_PRAYER_RIGOUR_DISABLED_done) { SpriteID.__f_PRAYER_RIGOUR_DISABLED_done = true; SpriteID.__f_PRAYER_RIGOUR_DISABLED = 1424; }
    return SpriteID.__f_PRAYER_RIGOUR_DISABLED;
  }
  static set PRAYER_RIGOUR_DISABLED(v) { SpriteID.__f_PRAYER_RIGOUR_DISABLED = v; SpriteID.__f_PRAYER_RIGOUR_DISABLED_done = true; }
  static __f_PRAYER_AUGURY_DISABLED_done = false;
  static get PRAYER_AUGURY_DISABLED() {
    if (!SpriteID.__f_PRAYER_AUGURY_DISABLED_done) { SpriteID.__f_PRAYER_AUGURY_DISABLED_done = true; SpriteID.__f_PRAYER_AUGURY_DISABLED = 1425; }
    return SpriteID.__f_PRAYER_AUGURY_DISABLED;
  }
  static set PRAYER_AUGURY_DISABLED(v) { SpriteID.__f_PRAYER_AUGURY_DISABLED = v; SpriteID.__f_PRAYER_AUGURY_DISABLED_done = true; }
  static __f_PRAYER_DEADEYE_DISABLED_done = false;
  static get PRAYER_DEADEYE_DISABLED() {
    if (!SpriteID.__f_PRAYER_DEADEYE_DISABLED_done) { SpriteID.__f_PRAYER_DEADEYE_DISABLED_done = true; SpriteID.__f_PRAYER_DEADEYE_DISABLED = 1426; }
    return SpriteID.__f_PRAYER_DEADEYE_DISABLED;
  }
  static set PRAYER_DEADEYE_DISABLED(v) { SpriteID.__f_PRAYER_DEADEYE_DISABLED = v; SpriteID.__f_PRAYER_DEADEYE_DISABLED_done = true; }
  static __f_PRAYER_MYSTIC_VIGOUR_DISABLED_done = false;
  static get PRAYER_MYSTIC_VIGOUR_DISABLED() {
    if (!SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED_done) { SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED_done = true; SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED = 1427; }
    return SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED;
  }
  static set PRAYER_MYSTIC_VIGOUR_DISABLED(v) { SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED = v; SpriteID.__f_PRAYER_MYSTIC_VIGOUR_DISABLED_done = true; }
  static __f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED_done = false;
  static get UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED() {
    if (!SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED_done) { SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED_done = true; SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED = 1428; }
    return SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED;
  }
  static set UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED(v) { SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED = v; SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_SHADOWED_done = true; }
  static __f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_done = false;
  static get UNKNOWN_BLACK_ANTICLOCKWISE_ARROW() {
    if (!SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_done) { SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_done = true; SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW = 1429; }
    return SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW;
  }
  static set UNKNOWN_BLACK_ANTICLOCKWISE_ARROW(v) { SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW = v; SpriteID.__f_UNKNOWN_BLACK_ANTICLOCKWISE_ARROW_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_1_1430_done = false;
  static get YELLOW_CLICK_ANIMATION_1_1430() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430 = 1430; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430;
  }
  static set YELLOW_CLICK_ANIMATION_1_1430(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_1_1430_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_2_1431_done = false;
  static get YELLOW_CLICK_ANIMATION_2_1431() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431 = 1431; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431;
  }
  static set YELLOW_CLICK_ANIMATION_2_1431(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_2_1431_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_3_1432_done = false;
  static get YELLOW_CLICK_ANIMATION_3_1432() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432 = 1432; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432;
  }
  static set YELLOW_CLICK_ANIMATION_3_1432(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_3_1432_done = true; }
  static __f_YELLOW_CLICK_ANIMATION_4_1433_done = false;
  static get YELLOW_CLICK_ANIMATION_4_1433() {
    if (!SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433_done) { SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433_done = true; SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433 = 1433; }
    return SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433;
  }
  static set YELLOW_CLICK_ANIMATION_4_1433(v) { SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433 = v; SpriteID.__f_YELLOW_CLICK_ANIMATION_4_1433_done = true; }
  static __f_RED_CLICK_ANIMATION_1_1434_done = false;
  static get RED_CLICK_ANIMATION_1_1434() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_1_1434_done) { SpriteID.__f_RED_CLICK_ANIMATION_1_1434_done = true; SpriteID.__f_RED_CLICK_ANIMATION_1_1434 = 1434; }
    return SpriteID.__f_RED_CLICK_ANIMATION_1_1434;
  }
  static set RED_CLICK_ANIMATION_1_1434(v) { SpriteID.__f_RED_CLICK_ANIMATION_1_1434 = v; SpriteID.__f_RED_CLICK_ANIMATION_1_1434_done = true; }
  static __f_RED_CLICK_ANIMATION_2_1435_done = false;
  static get RED_CLICK_ANIMATION_2_1435() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_2_1435_done) { SpriteID.__f_RED_CLICK_ANIMATION_2_1435_done = true; SpriteID.__f_RED_CLICK_ANIMATION_2_1435 = 1435; }
    return SpriteID.__f_RED_CLICK_ANIMATION_2_1435;
  }
  static set RED_CLICK_ANIMATION_2_1435(v) { SpriteID.__f_RED_CLICK_ANIMATION_2_1435 = v; SpriteID.__f_RED_CLICK_ANIMATION_2_1435_done = true; }
  static __f_RED_CLICK_ANIMATION_3_1436_done = false;
  static get RED_CLICK_ANIMATION_3_1436() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_3_1436_done) { SpriteID.__f_RED_CLICK_ANIMATION_3_1436_done = true; SpriteID.__f_RED_CLICK_ANIMATION_3_1436 = 1436; }
    return SpriteID.__f_RED_CLICK_ANIMATION_3_1436;
  }
  static set RED_CLICK_ANIMATION_3_1436(v) { SpriteID.__f_RED_CLICK_ANIMATION_3_1436 = v; SpriteID.__f_RED_CLICK_ANIMATION_3_1436_done = true; }
  static __f_RED_CLICK_ANIMATION_4_1437_done = false;
  static get RED_CLICK_ANIMATION_4_1437() {
    if (!SpriteID.__f_RED_CLICK_ANIMATION_4_1437_done) { SpriteID.__f_RED_CLICK_ANIMATION_4_1437_done = true; SpriteID.__f_RED_CLICK_ANIMATION_4_1437 = 1437; }
    return SpriteID.__f_RED_CLICK_ANIMATION_4_1437;
  }
  static set RED_CLICK_ANIMATION_4_1437(v) { SpriteID.__f_RED_CLICK_ANIMATION_4_1437 = v; SpriteID.__f_RED_CLICK_ANIMATION_4_1437_done = true; }
  static __f_MINIMAP_ORB_WORLD_MAP_FRAME_done = false;
  static get MINIMAP_ORB_WORLD_MAP_FRAME() {
    if (!SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME_done) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME_done = true; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME = 1438; }
    return SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME;
  }
  static set MINIMAP_ORB_WORLD_MAP_FRAME(v) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME = v; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_FRAME_done = true; }
  static __f_MINIMAP_ORB_WORLD_MAP_PLANET_done = false;
  static get MINIMAP_ORB_WORLD_MAP_PLANET() {
    if (!SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_done) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_done = true; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET = 1439; }
    return SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET;
  }
  static set MINIMAP_ORB_WORLD_MAP_PLANET(v) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET = v; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_done = true; }
  static __f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED_done = false;
  static get MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED() {
    if (!SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED_done) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED_done = true; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED = 1440; }
    return SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED;
  }
  static set MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED(v) { SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED = v; SpriteID.__f_MINIMAP_ORB_WORLD_MAP_PLANET_HOVERED_done = true; }
  static __f_FIXED_MODE_TOP_RIGHT_CORNER_done = false;
  static get FIXED_MODE_TOP_RIGHT_CORNER() {
    if (!SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER_done) { SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER_done = true; SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER = 1441; }
    return SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER;
  }
  static set FIXED_MODE_TOP_RIGHT_CORNER(v) { SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER = v; SpriteID.__f_FIXED_MODE_TOP_RIGHT_CORNER_done = true; }
  static __f_MAP_ICON_GENERAL_STORE_done = false;
  static get MAP_ICON_GENERAL_STORE() {
    if (!SpriteID.__f_MAP_ICON_GENERAL_STORE_done) { SpriteID.__f_MAP_ICON_GENERAL_STORE_done = true; SpriteID.__f_MAP_ICON_GENERAL_STORE = 1448; }
    return SpriteID.__f_MAP_ICON_GENERAL_STORE;
  }
  static set MAP_ICON_GENERAL_STORE(v) { SpriteID.__f_MAP_ICON_GENERAL_STORE = v; SpriteID.__f_MAP_ICON_GENERAL_STORE_done = true; }
  static __f_MAP_ICON_SWORD_SHOP_done = false;
  static get MAP_ICON_SWORD_SHOP() {
    if (!SpriteID.__f_MAP_ICON_SWORD_SHOP_done) { SpriteID.__f_MAP_ICON_SWORD_SHOP_done = true; SpriteID.__f_MAP_ICON_SWORD_SHOP = 1449; }
    return SpriteID.__f_MAP_ICON_SWORD_SHOP;
  }
  static set MAP_ICON_SWORD_SHOP(v) { SpriteID.__f_MAP_ICON_SWORD_SHOP = v; SpriteID.__f_MAP_ICON_SWORD_SHOP_done = true; }
  static __f_MAP_ICON_MAGIC_SHOP_done = false;
  static get MAP_ICON_MAGIC_SHOP() {
    if (!SpriteID.__f_MAP_ICON_MAGIC_SHOP_done) { SpriteID.__f_MAP_ICON_MAGIC_SHOP_done = true; SpriteID.__f_MAP_ICON_MAGIC_SHOP = 1450; }
    return SpriteID.__f_MAP_ICON_MAGIC_SHOP;
  }
  static set MAP_ICON_MAGIC_SHOP(v) { SpriteID.__f_MAP_ICON_MAGIC_SHOP = v; SpriteID.__f_MAP_ICON_MAGIC_SHOP_done = true; }
  static __f_MAP_ICON_AXE_SHOP_done = false;
  static get MAP_ICON_AXE_SHOP() {
    if (!SpriteID.__f_MAP_ICON_AXE_SHOP_done) { SpriteID.__f_MAP_ICON_AXE_SHOP_done = true; SpriteID.__f_MAP_ICON_AXE_SHOP = 1451; }
    return SpriteID.__f_MAP_ICON_AXE_SHOP;
  }
  static set MAP_ICON_AXE_SHOP(v) { SpriteID.__f_MAP_ICON_AXE_SHOP = v; SpriteID.__f_MAP_ICON_AXE_SHOP_done = true; }
  static __f_MAP_ICON_HELMET_SHOP_done = false;
  static get MAP_ICON_HELMET_SHOP() {
    if (!SpriteID.__f_MAP_ICON_HELMET_SHOP_done) { SpriteID.__f_MAP_ICON_HELMET_SHOP_done = true; SpriteID.__f_MAP_ICON_HELMET_SHOP = 1452; }
    return SpriteID.__f_MAP_ICON_HELMET_SHOP;
  }
  static set MAP_ICON_HELMET_SHOP(v) { SpriteID.__f_MAP_ICON_HELMET_SHOP = v; SpriteID.__f_MAP_ICON_HELMET_SHOP_done = true; }
  static __f_MAP_ICON_BANK_done = false;
  static get MAP_ICON_BANK() {
    if (!SpriteID.__f_MAP_ICON_BANK_done) { SpriteID.__f_MAP_ICON_BANK_done = true; SpriteID.__f_MAP_ICON_BANK = 1453; }
    return SpriteID.__f_MAP_ICON_BANK;
  }
  static set MAP_ICON_BANK(v) { SpriteID.__f_MAP_ICON_BANK = v; SpriteID.__f_MAP_ICON_BANK_done = true; }
  static __f_MAP_ICON_QUEST_START_done = false;
  static get MAP_ICON_QUEST_START() {
    if (!SpriteID.__f_MAP_ICON_QUEST_START_done) { SpriteID.__f_MAP_ICON_QUEST_START_done = true; SpriteID.__f_MAP_ICON_QUEST_START = 1454; }
    return SpriteID.__f_MAP_ICON_QUEST_START;
  }
  static set MAP_ICON_QUEST_START(v) { SpriteID.__f_MAP_ICON_QUEST_START = v; SpriteID.__f_MAP_ICON_QUEST_START_done = true; }
  static __f_MAP_ICON_AMULET_SHOP_done = false;
  static get MAP_ICON_AMULET_SHOP() {
    if (!SpriteID.__f_MAP_ICON_AMULET_SHOP_done) { SpriteID.__f_MAP_ICON_AMULET_SHOP_done = true; SpriteID.__f_MAP_ICON_AMULET_SHOP = 1455; }
    return SpriteID.__f_MAP_ICON_AMULET_SHOP;
  }
  static set MAP_ICON_AMULET_SHOP(v) { SpriteID.__f_MAP_ICON_AMULET_SHOP = v; SpriteID.__f_MAP_ICON_AMULET_SHOP_done = true; }
  static __f_MAP_ICON_MINING_SITE_done = false;
  static get MAP_ICON_MINING_SITE() {
    if (!SpriteID.__f_MAP_ICON_MINING_SITE_done) { SpriteID.__f_MAP_ICON_MINING_SITE_done = true; SpriteID.__f_MAP_ICON_MINING_SITE = 1456; }
    return SpriteID.__f_MAP_ICON_MINING_SITE;
  }
  static set MAP_ICON_MINING_SITE(v) { SpriteID.__f_MAP_ICON_MINING_SITE = v; SpriteID.__f_MAP_ICON_MINING_SITE_done = true; }
  static __f_MAP_ICON_FURNACE_done = false;
  static get MAP_ICON_FURNACE() {
    if (!SpriteID.__f_MAP_ICON_FURNACE_done) { SpriteID.__f_MAP_ICON_FURNACE_done = true; SpriteID.__f_MAP_ICON_FURNACE = 1457; }
    return SpriteID.__f_MAP_ICON_FURNACE;
  }
  static set MAP_ICON_FURNACE(v) { SpriteID.__f_MAP_ICON_FURNACE = v; SpriteID.__f_MAP_ICON_FURNACE_done = true; }
  static __f_MAP_ICON_ANVIL_done = false;
  static get MAP_ICON_ANVIL() {
    if (!SpriteID.__f_MAP_ICON_ANVIL_done) { SpriteID.__f_MAP_ICON_ANVIL_done = true; SpriteID.__f_MAP_ICON_ANVIL = 1458; }
    return SpriteID.__f_MAP_ICON_ANVIL;
  }
  static set MAP_ICON_ANVIL(v) { SpriteID.__f_MAP_ICON_ANVIL = v; SpriteID.__f_MAP_ICON_ANVIL_done = true; }
  static __f_MAP_ICON_COMBAT_TRAINING_done = false;
  static get MAP_ICON_COMBAT_TRAINING() {
    if (!SpriteID.__f_MAP_ICON_COMBAT_TRAINING_done) { SpriteID.__f_MAP_ICON_COMBAT_TRAINING_done = true; SpriteID.__f_MAP_ICON_COMBAT_TRAINING = 1459; }
    return SpriteID.__f_MAP_ICON_COMBAT_TRAINING;
  }
  static set MAP_ICON_COMBAT_TRAINING(v) { SpriteID.__f_MAP_ICON_COMBAT_TRAINING = v; SpriteID.__f_MAP_ICON_COMBAT_TRAINING_done = true; }
  static __f_MAP_ICON_DUNGEON_done = false;
  static get MAP_ICON_DUNGEON() {
    if (!SpriteID.__f_MAP_ICON_DUNGEON_done) { SpriteID.__f_MAP_ICON_DUNGEON_done = true; SpriteID.__f_MAP_ICON_DUNGEON = 1460; }
    return SpriteID.__f_MAP_ICON_DUNGEON;
  }
  static set MAP_ICON_DUNGEON(v) { SpriteID.__f_MAP_ICON_DUNGEON = v; SpriteID.__f_MAP_ICON_DUNGEON_done = true; }
  static __f_MAP_ICON_STAFF_SHOP_done = false;
  static get MAP_ICON_STAFF_SHOP() {
    if (!SpriteID.__f_MAP_ICON_STAFF_SHOP_done) { SpriteID.__f_MAP_ICON_STAFF_SHOP_done = true; SpriteID.__f_MAP_ICON_STAFF_SHOP = 1461; }
    return SpriteID.__f_MAP_ICON_STAFF_SHOP;
  }
  static set MAP_ICON_STAFF_SHOP(v) { SpriteID.__f_MAP_ICON_STAFF_SHOP = v; SpriteID.__f_MAP_ICON_STAFF_SHOP_done = true; }
  static __f_MAP_ICON_PLATEBODY_SHOP_done = false;
  static get MAP_ICON_PLATEBODY_SHOP() {
    if (!SpriteID.__f_MAP_ICON_PLATEBODY_SHOP_done) { SpriteID.__f_MAP_ICON_PLATEBODY_SHOP_done = true; SpriteID.__f_MAP_ICON_PLATEBODY_SHOP = 1462; }
    return SpriteID.__f_MAP_ICON_PLATEBODY_SHOP;
  }
  static set MAP_ICON_PLATEBODY_SHOP(v) { SpriteID.__f_MAP_ICON_PLATEBODY_SHOP = v; SpriteID.__f_MAP_ICON_PLATEBODY_SHOP_done = true; }
  static __f_MAP_ICON_PLATELEGS_SHOP_done = false;
  static get MAP_ICON_PLATELEGS_SHOP() {
    if (!SpriteID.__f_MAP_ICON_PLATELEGS_SHOP_done) { SpriteID.__f_MAP_ICON_PLATELEGS_SHOP_done = true; SpriteID.__f_MAP_ICON_PLATELEGS_SHOP = 1463; }
    return SpriteID.__f_MAP_ICON_PLATELEGS_SHOP;
  }
  static set MAP_ICON_PLATELEGS_SHOP(v) { SpriteID.__f_MAP_ICON_PLATELEGS_SHOP = v; SpriteID.__f_MAP_ICON_PLATELEGS_SHOP_done = true; }
  static __f_MAP_ICON_SCIMITAR_SHOP_done = false;
  static get MAP_ICON_SCIMITAR_SHOP() {
    if (!SpriteID.__f_MAP_ICON_SCIMITAR_SHOP_done) { SpriteID.__f_MAP_ICON_SCIMITAR_SHOP_done = true; SpriteID.__f_MAP_ICON_SCIMITAR_SHOP = 1464; }
    return SpriteID.__f_MAP_ICON_SCIMITAR_SHOP;
  }
  static set MAP_ICON_SCIMITAR_SHOP(v) { SpriteID.__f_MAP_ICON_SCIMITAR_SHOP = v; SpriteID.__f_MAP_ICON_SCIMITAR_SHOP_done = true; }
  static __f_MAP_ICON_ARCHERY_SHOP_done = false;
  static get MAP_ICON_ARCHERY_SHOP() {
    if (!SpriteID.__f_MAP_ICON_ARCHERY_SHOP_done) { SpriteID.__f_MAP_ICON_ARCHERY_SHOP_done = true; SpriteID.__f_MAP_ICON_ARCHERY_SHOP = 1465; }
    return SpriteID.__f_MAP_ICON_ARCHERY_SHOP;
  }
  static set MAP_ICON_ARCHERY_SHOP(v) { SpriteID.__f_MAP_ICON_ARCHERY_SHOP = v; SpriteID.__f_MAP_ICON_ARCHERY_SHOP_done = true; }
  static __f_MAP_ICON_SHIELD_SHOP_done = false;
  static get MAP_ICON_SHIELD_SHOP() {
    if (!SpriteID.__f_MAP_ICON_SHIELD_SHOP_done) { SpriteID.__f_MAP_ICON_SHIELD_SHOP_done = true; SpriteID.__f_MAP_ICON_SHIELD_SHOP = 1466; }
    return SpriteID.__f_MAP_ICON_SHIELD_SHOP;
  }
  static set MAP_ICON_SHIELD_SHOP(v) { SpriteID.__f_MAP_ICON_SHIELD_SHOP = v; SpriteID.__f_MAP_ICON_SHIELD_SHOP_done = true; }
  static __f_MAP_ICON_ALTAR_done = false;
  static get MAP_ICON_ALTAR() {
    if (!SpriteID.__f_MAP_ICON_ALTAR_done) { SpriteID.__f_MAP_ICON_ALTAR_done = true; SpriteID.__f_MAP_ICON_ALTAR = 1467; }
    return SpriteID.__f_MAP_ICON_ALTAR;
  }
  static set MAP_ICON_ALTAR(v) { SpriteID.__f_MAP_ICON_ALTAR = v; SpriteID.__f_MAP_ICON_ALTAR_done = true; }
  static __f_MAP_ICON_HERBALIST_done = false;
  static get MAP_ICON_HERBALIST() {
    if (!SpriteID.__f_MAP_ICON_HERBALIST_done) { SpriteID.__f_MAP_ICON_HERBALIST_done = true; SpriteID.__f_MAP_ICON_HERBALIST = 1468; }
    return SpriteID.__f_MAP_ICON_HERBALIST;
  }
  static set MAP_ICON_HERBALIST(v) { SpriteID.__f_MAP_ICON_HERBALIST = v; SpriteID.__f_MAP_ICON_HERBALIST_done = true; }
  static __f_MAP_ICON_JEWELLERY_SHOP_done = false;
  static get MAP_ICON_JEWELLERY_SHOP() {
    if (!SpriteID.__f_MAP_ICON_JEWELLERY_SHOP_done) { SpriteID.__f_MAP_ICON_JEWELLERY_SHOP_done = true; SpriteID.__f_MAP_ICON_JEWELLERY_SHOP = 1469; }
    return SpriteID.__f_MAP_ICON_JEWELLERY_SHOP;
  }
  static set MAP_ICON_JEWELLERY_SHOP(v) { SpriteID.__f_MAP_ICON_JEWELLERY_SHOP = v; SpriteID.__f_MAP_ICON_JEWELLERY_SHOP_done = true; }
  static __f_MAP_ICON_GEM_SHOP_done = false;
  static get MAP_ICON_GEM_SHOP() {
    if (!SpriteID.__f_MAP_ICON_GEM_SHOP_done) { SpriteID.__f_MAP_ICON_GEM_SHOP_done = true; SpriteID.__f_MAP_ICON_GEM_SHOP = 1470; }
    return SpriteID.__f_MAP_ICON_GEM_SHOP;
  }
  static set MAP_ICON_GEM_SHOP(v) { SpriteID.__f_MAP_ICON_GEM_SHOP = v; SpriteID.__f_MAP_ICON_GEM_SHOP_done = true; }
  static __f_MAP_ICON_CRAFTING_SHOP_done = false;
  static get MAP_ICON_CRAFTING_SHOP() {
    if (!SpriteID.__f_MAP_ICON_CRAFTING_SHOP_done) { SpriteID.__f_MAP_ICON_CRAFTING_SHOP_done = true; SpriteID.__f_MAP_ICON_CRAFTING_SHOP = 1471; }
    return SpriteID.__f_MAP_ICON_CRAFTING_SHOP;
  }
  static set MAP_ICON_CRAFTING_SHOP(v) { SpriteID.__f_MAP_ICON_CRAFTING_SHOP = v; SpriteID.__f_MAP_ICON_CRAFTING_SHOP_done = true; }
  static __f_MAP_ICON_CANDLE_SHOP_done = false;
  static get MAP_ICON_CANDLE_SHOP() {
    if (!SpriteID.__f_MAP_ICON_CANDLE_SHOP_done) { SpriteID.__f_MAP_ICON_CANDLE_SHOP_done = true; SpriteID.__f_MAP_ICON_CANDLE_SHOP = 1472; }
    return SpriteID.__f_MAP_ICON_CANDLE_SHOP;
  }
  static set MAP_ICON_CANDLE_SHOP(v) { SpriteID.__f_MAP_ICON_CANDLE_SHOP = v; SpriteID.__f_MAP_ICON_CANDLE_SHOP_done = true; }
  static __f_MAP_ICON_FISHING_SHOP_done = false;
  static get MAP_ICON_FISHING_SHOP() {
    if (!SpriteID.__f_MAP_ICON_FISHING_SHOP_done) { SpriteID.__f_MAP_ICON_FISHING_SHOP_done = true; SpriteID.__f_MAP_ICON_FISHING_SHOP = 1473; }
    return SpriteID.__f_MAP_ICON_FISHING_SHOP;
  }
  static set MAP_ICON_FISHING_SHOP(v) { SpriteID.__f_MAP_ICON_FISHING_SHOP = v; SpriteID.__f_MAP_ICON_FISHING_SHOP_done = true; }
  static __f_MAP_ICON_FISHING_SPOT_done = false;
  static get MAP_ICON_FISHING_SPOT() {
    if (!SpriteID.__f_MAP_ICON_FISHING_SPOT_done) { SpriteID.__f_MAP_ICON_FISHING_SPOT_done = true; SpriteID.__f_MAP_ICON_FISHING_SPOT = 1474; }
    return SpriteID.__f_MAP_ICON_FISHING_SPOT;
  }
  static set MAP_ICON_FISHING_SPOT(v) { SpriteID.__f_MAP_ICON_FISHING_SPOT = v; SpriteID.__f_MAP_ICON_FISHING_SPOT_done = true; }
  static __f_MAP_ICON_CLOTHES_SHOP_done = false;
  static get MAP_ICON_CLOTHES_SHOP() {
    if (!SpriteID.__f_MAP_ICON_CLOTHES_SHOP_done) { SpriteID.__f_MAP_ICON_CLOTHES_SHOP_done = true; SpriteID.__f_MAP_ICON_CLOTHES_SHOP = 1475; }
    return SpriteID.__f_MAP_ICON_CLOTHES_SHOP;
  }
  static set MAP_ICON_CLOTHES_SHOP(v) { SpriteID.__f_MAP_ICON_CLOTHES_SHOP = v; SpriteID.__f_MAP_ICON_CLOTHES_SHOP_done = true; }
  static __f_MAP_ICON_APOTHECARY_done = false;
  static get MAP_ICON_APOTHECARY() {
    if (!SpriteID.__f_MAP_ICON_APOTHECARY_done) { SpriteID.__f_MAP_ICON_APOTHECARY_done = true; SpriteID.__f_MAP_ICON_APOTHECARY = 1476; }
    return SpriteID.__f_MAP_ICON_APOTHECARY;
  }
  static set MAP_ICON_APOTHECARY(v) { SpriteID.__f_MAP_ICON_APOTHECARY = v; SpriteID.__f_MAP_ICON_APOTHECARY_done = true; }
  static __f_MAP_ICON_SILK_TRADER_done = false;
  static get MAP_ICON_SILK_TRADER() {
    if (!SpriteID.__f_MAP_ICON_SILK_TRADER_done) { SpriteID.__f_MAP_ICON_SILK_TRADER_done = true; SpriteID.__f_MAP_ICON_SILK_TRADER = 1477; }
    return SpriteID.__f_MAP_ICON_SILK_TRADER;
  }
  static set MAP_ICON_SILK_TRADER(v) { SpriteID.__f_MAP_ICON_SILK_TRADER = v; SpriteID.__f_MAP_ICON_SILK_TRADER_done = true; }
  static __f_MAP_ICON_FOOD_SHOP_KEBAB_done = false;
  static get MAP_ICON_FOOD_SHOP_KEBAB() {
    if (!SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB_done) { SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB_done = true; SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB = 1478; }
    return SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB;
  }
  static set MAP_ICON_FOOD_SHOP_KEBAB(v) { SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB = v; SpriteID.__f_MAP_ICON_FOOD_SHOP_KEBAB_done = true; }
  static __f_MAP_ICON_PUB_done = false;
  static get MAP_ICON_PUB() {
    if (!SpriteID.__f_MAP_ICON_PUB_done) { SpriteID.__f_MAP_ICON_PUB_done = true; SpriteID.__f_MAP_ICON_PUB = 1479; }
    return SpriteID.__f_MAP_ICON_PUB;
  }
  static set MAP_ICON_PUB(v) { SpriteID.__f_MAP_ICON_PUB = v; SpriteID.__f_MAP_ICON_PUB_done = true; }
  static __f_MAP_ICON_MACE_SHOP_done = false;
  static get MAP_ICON_MACE_SHOP() {
    if (!SpriteID.__f_MAP_ICON_MACE_SHOP_done) { SpriteID.__f_MAP_ICON_MACE_SHOP_done = true; SpriteID.__f_MAP_ICON_MACE_SHOP = 1480; }
    return SpriteID.__f_MAP_ICON_MACE_SHOP;
  }
  static set MAP_ICON_MACE_SHOP(v) { SpriteID.__f_MAP_ICON_MACE_SHOP = v; SpriteID.__f_MAP_ICON_MACE_SHOP_done = true; }
  static __f_MAP_ICON_TANNERY_done = false;
  static get MAP_ICON_TANNERY() {
    if (!SpriteID.__f_MAP_ICON_TANNERY_done) { SpriteID.__f_MAP_ICON_TANNERY_done = true; SpriteID.__f_MAP_ICON_TANNERY = 1481; }
    return SpriteID.__f_MAP_ICON_TANNERY;
  }
  static set MAP_ICON_TANNERY(v) { SpriteID.__f_MAP_ICON_TANNERY = v; SpriteID.__f_MAP_ICON_TANNERY_done = true; }
  static __f_MAP_ICON_RARE_TREES_done = false;
  static get MAP_ICON_RARE_TREES() {
    if (!SpriteID.__f_MAP_ICON_RARE_TREES_done) { SpriteID.__f_MAP_ICON_RARE_TREES_done = true; SpriteID.__f_MAP_ICON_RARE_TREES = 1482; }
    return SpriteID.__f_MAP_ICON_RARE_TREES;
  }
  static set MAP_ICON_RARE_TREES(v) { SpriteID.__f_MAP_ICON_RARE_TREES = v; SpriteID.__f_MAP_ICON_RARE_TREES_done = true; }
  static __f_MAP_ICON_SPINNING_WHEEL_done = false;
  static get MAP_ICON_SPINNING_WHEEL() {
    if (!SpriteID.__f_MAP_ICON_SPINNING_WHEEL_done) { SpriteID.__f_MAP_ICON_SPINNING_WHEEL_done = true; SpriteID.__f_MAP_ICON_SPINNING_WHEEL = 1483; }
    return SpriteID.__f_MAP_ICON_SPINNING_WHEEL;
  }
  static set MAP_ICON_SPINNING_WHEEL(v) { SpriteID.__f_MAP_ICON_SPINNING_WHEEL = v; SpriteID.__f_MAP_ICON_SPINNING_WHEEL_done = true; }
  static __f_MAP_ICON_FOOD_SHOP_done = false;
  static get MAP_ICON_FOOD_SHOP() {
    if (!SpriteID.__f_MAP_ICON_FOOD_SHOP_done) { SpriteID.__f_MAP_ICON_FOOD_SHOP_done = true; SpriteID.__f_MAP_ICON_FOOD_SHOP = 1484; }
    return SpriteID.__f_MAP_ICON_FOOD_SHOP;
  }
  static set MAP_ICON_FOOD_SHOP(v) { SpriteID.__f_MAP_ICON_FOOD_SHOP = v; SpriteID.__f_MAP_ICON_FOOD_SHOP_done = true; }
  static __f_MAP_ICON_FOOD_SHOP_CUTLERY_done = false;
  static get MAP_ICON_FOOD_SHOP_CUTLERY() {
    if (!SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY_done) { SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY_done = true; SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY = 1485; }
    return SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY;
  }
  static set MAP_ICON_FOOD_SHOP_CUTLERY(v) { SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY = v; SpriteID.__f_MAP_ICON_FOOD_SHOP_CUTLERY_done = true; }
  static __f_MAP_ICON_MINIGAME_done = false;
  static get MAP_ICON_MINIGAME() {
    if (!SpriteID.__f_MAP_ICON_MINIGAME_done) { SpriteID.__f_MAP_ICON_MINIGAME_done = true; SpriteID.__f_MAP_ICON_MINIGAME = 1486; }
    return SpriteID.__f_MAP_ICON_MINIGAME;
  }
  static set MAP_ICON_MINIGAME(v) { SpriteID.__f_MAP_ICON_MINIGAME = v; SpriteID.__f_MAP_ICON_MINIGAME_done = true; }
  static __f_MAP_ICON_WATER_SOURCE_done = false;
  static get MAP_ICON_WATER_SOURCE() {
    if (!SpriteID.__f_MAP_ICON_WATER_SOURCE_done) { SpriteID.__f_MAP_ICON_WATER_SOURCE_done = true; SpriteID.__f_MAP_ICON_WATER_SOURCE = 1487; }
    return SpriteID.__f_MAP_ICON_WATER_SOURCE;
  }
  static set MAP_ICON_WATER_SOURCE(v) { SpriteID.__f_MAP_ICON_WATER_SOURCE = v; SpriteID.__f_MAP_ICON_WATER_SOURCE_done = true; }
  static __f_MAP_ICON_COOKING_RANGE_done = false;
  static get MAP_ICON_COOKING_RANGE() {
    if (!SpriteID.__f_MAP_ICON_COOKING_RANGE_done) { SpriteID.__f_MAP_ICON_COOKING_RANGE_done = true; SpriteID.__f_MAP_ICON_COOKING_RANGE = 1488; }
    return SpriteID.__f_MAP_ICON_COOKING_RANGE;
  }
  static set MAP_ICON_COOKING_RANGE(v) { SpriteID.__f_MAP_ICON_COOKING_RANGE = v; SpriteID.__f_MAP_ICON_COOKING_RANGE_done = true; }
  static __f_MAP_ICON_PLATESKIRT_SHOP_done = false;
  static get MAP_ICON_PLATESKIRT_SHOP() {
    if (!SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP_done) { SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP_done = true; SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP = 1489; }
    return SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP;
  }
  static set MAP_ICON_PLATESKIRT_SHOP(v) { SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP = v; SpriteID.__f_MAP_ICON_PLATESKIRT_SHOP_done = true; }
  static __f_MAP_ICON_POTTERY_WHEEL_done = false;
  static get MAP_ICON_POTTERY_WHEEL() {
    if (!SpriteID.__f_MAP_ICON_POTTERY_WHEEL_done) { SpriteID.__f_MAP_ICON_POTTERY_WHEEL_done = true; SpriteID.__f_MAP_ICON_POTTERY_WHEEL = 1490; }
    return SpriteID.__f_MAP_ICON_POTTERY_WHEEL;
  }
  static set MAP_ICON_POTTERY_WHEEL(v) { SpriteID.__f_MAP_ICON_POTTERY_WHEEL = v; SpriteID.__f_MAP_ICON_POTTERY_WHEEL_done = true; }
  static __f_MAP_ICON_WINDMILL_done = false;
  static get MAP_ICON_WINDMILL() {
    if (!SpriteID.__f_MAP_ICON_WINDMILL_done) { SpriteID.__f_MAP_ICON_WINDMILL_done = true; SpriteID.__f_MAP_ICON_WINDMILL = 1491; }
    return SpriteID.__f_MAP_ICON_WINDMILL;
  }
  static set MAP_ICON_WINDMILL(v) { SpriteID.__f_MAP_ICON_WINDMILL = v; SpriteID.__f_MAP_ICON_WINDMILL_done = true; }
  static __f_MAP_ICON_MINING_SHOP_done = false;
  static get MAP_ICON_MINING_SHOP() {
    if (!SpriteID.__f_MAP_ICON_MINING_SHOP_done) { SpriteID.__f_MAP_ICON_MINING_SHOP_done = true; SpriteID.__f_MAP_ICON_MINING_SHOP = 1492; }
    return SpriteID.__f_MAP_ICON_MINING_SHOP;
  }
  static set MAP_ICON_MINING_SHOP(v) { SpriteID.__f_MAP_ICON_MINING_SHOP = v; SpriteID.__f_MAP_ICON_MINING_SHOP_done = true; }
  static __f_MAP_ICON_CHAINMAIL_SHOP_done = false;
  static get MAP_ICON_CHAINMAIL_SHOP() {
    if (!SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP_done) { SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP_done = true; SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP = 1493; }
    return SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP;
  }
  static set MAP_ICON_CHAINMAIL_SHOP(v) { SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP = v; SpriteID.__f_MAP_ICON_CHAINMAIL_SHOP_done = true; }
  static __f_MAP_ICON_SILVER_SHOP_done = false;
  static get MAP_ICON_SILVER_SHOP() {
    if (!SpriteID.__f_MAP_ICON_SILVER_SHOP_done) { SpriteID.__f_MAP_ICON_SILVER_SHOP_done = true; SpriteID.__f_MAP_ICON_SILVER_SHOP = 1494; }
    return SpriteID.__f_MAP_ICON_SILVER_SHOP;
  }
  static set MAP_ICON_SILVER_SHOP(v) { SpriteID.__f_MAP_ICON_SILVER_SHOP = v; SpriteID.__f_MAP_ICON_SILVER_SHOP_done = true; }
  static __f_MAP_ICON_FUR_TRADER_done = false;
  static get MAP_ICON_FUR_TRADER() {
    if (!SpriteID.__f_MAP_ICON_FUR_TRADER_done) { SpriteID.__f_MAP_ICON_FUR_TRADER_done = true; SpriteID.__f_MAP_ICON_FUR_TRADER = 1495; }
    return SpriteID.__f_MAP_ICON_FUR_TRADER;
  }
  static set MAP_ICON_FUR_TRADER(v) { SpriteID.__f_MAP_ICON_FUR_TRADER = v; SpriteID.__f_MAP_ICON_FUR_TRADER_done = true; }
  static __f_MAP_ICON_SPICE_SHOP_done = false;
  static get MAP_ICON_SPICE_SHOP() {
    if (!SpriteID.__f_MAP_ICON_SPICE_SHOP_done) { SpriteID.__f_MAP_ICON_SPICE_SHOP_done = true; SpriteID.__f_MAP_ICON_SPICE_SHOP = 1496; }
    return SpriteID.__f_MAP_ICON_SPICE_SHOP;
  }
  static set MAP_ICON_SPICE_SHOP(v) { SpriteID.__f_MAP_ICON_SPICE_SHOP = v; SpriteID.__f_MAP_ICON_SPICE_SHOP_done = true; }
  static __f_MAP_ICON_AGILITY_TRAINING_done = false;
  static get MAP_ICON_AGILITY_TRAINING() {
    if (!SpriteID.__f_MAP_ICON_AGILITY_TRAINING_done) { SpriteID.__f_MAP_ICON_AGILITY_TRAINING_done = true; SpriteID.__f_MAP_ICON_AGILITY_TRAINING = 1497; }
    return SpriteID.__f_MAP_ICON_AGILITY_TRAINING;
  }
  static set MAP_ICON_AGILITY_TRAINING(v) { SpriteID.__f_MAP_ICON_AGILITY_TRAINING = v; SpriteID.__f_MAP_ICON_AGILITY_TRAINING_done = true; }
  static __f_MAP_ICON_FOOD_SHOP_FRUIT_done = false;
  static get MAP_ICON_FOOD_SHOP_FRUIT() {
    if (!SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT_done) { SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT_done = true; SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT = 1498; }
    return SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT;
  }
  static set MAP_ICON_FOOD_SHOP_FRUIT(v) { SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT = v; SpriteID.__f_MAP_ICON_FOOD_SHOP_FRUIT_done = true; }
  static __f_MAP_ICON_SLAYER_MASTER_done = false;
  static get MAP_ICON_SLAYER_MASTER() {
    if (!SpriteID.__f_MAP_ICON_SLAYER_MASTER_done) { SpriteID.__f_MAP_ICON_SLAYER_MASTER_done = true; SpriteID.__f_MAP_ICON_SLAYER_MASTER = 1499; }
    return SpriteID.__f_MAP_ICON_SLAYER_MASTER;
  }
  static set MAP_ICON_SLAYER_MASTER(v) { SpriteID.__f_MAP_ICON_SLAYER_MASTER = v; SpriteID.__f_MAP_ICON_SLAYER_MASTER_done = true; }
  static __f_MAP_ICON_HAIRDRESSER_done = false;
  static get MAP_ICON_HAIRDRESSER() {
    if (!SpriteID.__f_MAP_ICON_HAIRDRESSER_done) { SpriteID.__f_MAP_ICON_HAIRDRESSER_done = true; SpriteID.__f_MAP_ICON_HAIRDRESSER = 1500; }
    return SpriteID.__f_MAP_ICON_HAIRDRESSER;
  }
  static set MAP_ICON_HAIRDRESSER(v) { SpriteID.__f_MAP_ICON_HAIRDRESSER = v; SpriteID.__f_MAP_ICON_HAIRDRESSER_done = true; }
  static __f_MAP_ICON_FARMING_PATCH_done = false;
  static get MAP_ICON_FARMING_PATCH() {
    if (!SpriteID.__f_MAP_ICON_FARMING_PATCH_done) { SpriteID.__f_MAP_ICON_FARMING_PATCH_done = true; SpriteID.__f_MAP_ICON_FARMING_PATCH = 1501; }
    return SpriteID.__f_MAP_ICON_FARMING_PATCH;
  }
  static set MAP_ICON_FARMING_PATCH(v) { SpriteID.__f_MAP_ICON_FARMING_PATCH = v; SpriteID.__f_MAP_ICON_FARMING_PATCH_done = true; }
  static __f_MAP_ICON_MAKEOVER_MAGE_done = false;
  static get MAP_ICON_MAKEOVER_MAGE() {
    if (!SpriteID.__f_MAP_ICON_MAKEOVER_MAGE_done) { SpriteID.__f_MAP_ICON_MAKEOVER_MAGE_done = true; SpriteID.__f_MAP_ICON_MAKEOVER_MAGE = 1502; }
    return SpriteID.__f_MAP_ICON_MAKEOVER_MAGE;
  }
  static set MAP_ICON_MAKEOVER_MAGE(v) { SpriteID.__f_MAP_ICON_MAKEOVER_MAGE = v; SpriteID.__f_MAP_ICON_MAKEOVER_MAGE_done = true; }
  static __f_MAP_ICON_GUIDE_done = false;
  static get MAP_ICON_GUIDE() {
    if (!SpriteID.__f_MAP_ICON_GUIDE_done) { SpriteID.__f_MAP_ICON_GUIDE_done = true; SpriteID.__f_MAP_ICON_GUIDE = 1503; }
    return SpriteID.__f_MAP_ICON_GUIDE;
  }
  static set MAP_ICON_GUIDE(v) { SpriteID.__f_MAP_ICON_GUIDE = v; SpriteID.__f_MAP_ICON_GUIDE_done = true; }
  static __f_MAP_ICON_TRANSPORTATION_done = false;
  static get MAP_ICON_TRANSPORTATION() {
    if (!SpriteID.__f_MAP_ICON_TRANSPORTATION_done) { SpriteID.__f_MAP_ICON_TRANSPORTATION_done = true; SpriteID.__f_MAP_ICON_TRANSPORTATION = 1504; }
    return SpriteID.__f_MAP_ICON_TRANSPORTATION;
  }
  static set MAP_ICON_TRANSPORTATION(v) { SpriteID.__f_MAP_ICON_TRANSPORTATION = v; SpriteID.__f_MAP_ICON_TRANSPORTATION_done = true; }
  static __f_MAP_ICON_HOUSE_PORTAL_done = false;
  static get MAP_ICON_HOUSE_PORTAL() {
    if (!SpriteID.__f_MAP_ICON_HOUSE_PORTAL_done) { SpriteID.__f_MAP_ICON_HOUSE_PORTAL_done = true; SpriteID.__f_MAP_ICON_HOUSE_PORTAL = 1505; }
    return SpriteID.__f_MAP_ICON_HOUSE_PORTAL;
  }
  static set MAP_ICON_HOUSE_PORTAL(v) { SpriteID.__f_MAP_ICON_HOUSE_PORTAL = v; SpriteID.__f_MAP_ICON_HOUSE_PORTAL_done = true; }
  static __f_MAP_ICON_FARMING_SHOP_done = false;
  static get MAP_ICON_FARMING_SHOP() {
    if (!SpriteID.__f_MAP_ICON_FARMING_SHOP_done) { SpriteID.__f_MAP_ICON_FARMING_SHOP_done = true; SpriteID.__f_MAP_ICON_FARMING_SHOP = 1506; }
    return SpriteID.__f_MAP_ICON_FARMING_SHOP;
  }
  static set MAP_ICON_FARMING_SHOP(v) { SpriteID.__f_MAP_ICON_FARMING_SHOP = v; SpriteID.__f_MAP_ICON_FARMING_SHOP_done = true; }
  static __f_MAP_ICON_LOOM_done = false;
  static get MAP_ICON_LOOM() {
    if (!SpriteID.__f_MAP_ICON_LOOM_done) { SpriteID.__f_MAP_ICON_LOOM_done = true; SpriteID.__f_MAP_ICON_LOOM = 1507; }
    return SpriteID.__f_MAP_ICON_LOOM;
  }
  static set MAP_ICON_LOOM(v) { SpriteID.__f_MAP_ICON_LOOM = v; SpriteID.__f_MAP_ICON_LOOM_done = true; }
  static __f_MAP_ICON_BREWERY_done = false;
  static get MAP_ICON_BREWERY() {
    if (!SpriteID.__f_MAP_ICON_BREWERY_done) { SpriteID.__f_MAP_ICON_BREWERY_done = true; SpriteID.__f_MAP_ICON_BREWERY = 1508; }
    return SpriteID.__f_MAP_ICON_BREWERY;
  }
  static set MAP_ICON_BREWERY(v) { SpriteID.__f_MAP_ICON_BREWERY = v; SpriteID.__f_MAP_ICON_BREWERY_done = true; }
  static __f_MAP_ICON_DAIRY_CHURN_done = false;
  static get MAP_ICON_DAIRY_CHURN() {
    if (!SpriteID.__f_MAP_ICON_DAIRY_CHURN_done) { SpriteID.__f_MAP_ICON_DAIRY_CHURN_done = true; SpriteID.__f_MAP_ICON_DAIRY_CHURN = 1509; }
    return SpriteID.__f_MAP_ICON_DAIRY_CHURN;
  }
  static set MAP_ICON_DAIRY_CHURN(v) { SpriteID.__f_MAP_ICON_DAIRY_CHURN = v; SpriteID.__f_MAP_ICON_DAIRY_CHURN_done = true; }
  static __f_MAP_ICON_STAGNANT_WATER_SOURCE_done = false;
  static get MAP_ICON_STAGNANT_WATER_SOURCE() {
    if (!SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE_done) { SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE_done = true; SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE = 1510; }
    return SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE;
  }
  static set MAP_ICON_STAGNANT_WATER_SOURCE(v) { SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE = v; SpriteID.__f_MAP_ICON_STAGNANT_WATER_SOURCE_done = true; }
  static __f_MAP_ICON_HUNTER_TRAINING_done = false;
  static get MAP_ICON_HUNTER_TRAINING() {
    if (!SpriteID.__f_MAP_ICON_HUNTER_TRAINING_done) { SpriteID.__f_MAP_ICON_HUNTER_TRAINING_done = true; SpriteID.__f_MAP_ICON_HUNTER_TRAINING = 1511; }
    return SpriteID.__f_MAP_ICON_HUNTER_TRAINING;
  }
  static set MAP_ICON_HUNTER_TRAINING(v) { SpriteID.__f_MAP_ICON_HUNTER_TRAINING = v; SpriteID.__f_MAP_ICON_HUNTER_TRAINING_done = true; }
  static __f_MAP_ICON_POLL_BOOTH_done = false;
  static get MAP_ICON_POLL_BOOTH() {
    if (!SpriteID.__f_MAP_ICON_POLL_BOOTH_done) { SpriteID.__f_MAP_ICON_POLL_BOOTH_done = true; SpriteID.__f_MAP_ICON_POLL_BOOTH = 1512; }
    return SpriteID.__f_MAP_ICON_POLL_BOOTH;
  }
  static set MAP_ICON_POLL_BOOTH(v) { SpriteID.__f_MAP_ICON_POLL_BOOTH = v; SpriteID.__f_MAP_ICON_POLL_BOOTH_done = true; }
  static __f_MAP_ICON_HUNTER_SHOP_done = false;
  static get MAP_ICON_HUNTER_SHOP() {
    if (!SpriteID.__f_MAP_ICON_HUNTER_SHOP_done) { SpriteID.__f_MAP_ICON_HUNTER_SHOP_done = true; SpriteID.__f_MAP_ICON_HUNTER_SHOP = 1513; }
    return SpriteID.__f_MAP_ICON_HUNTER_SHOP;
  }
  static set MAP_ICON_HUNTER_SHOP(v) { SpriteID.__f_MAP_ICON_HUNTER_SHOP = v; SpriteID.__f_MAP_ICON_HUNTER_SHOP_done = true; }
  static __f_UNKNOWN_MAP_ICON_INFORMATION_I_1514_done = false;
  static get UNKNOWN_MAP_ICON_INFORMATION_I_1514() {
    if (!SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514_done) { SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514_done = true; SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514 = 1514; }
    return SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514;
  }
  static set UNKNOWN_MAP_ICON_INFORMATION_I_1514(v) { SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514 = v; SpriteID.__f_UNKNOWN_MAP_ICON_INFORMATION_I_1514_done = true; }
  static __f_MAP_ICON_ESTATE_AGENT_done = false;
  static get MAP_ICON_ESTATE_AGENT() {
    if (!SpriteID.__f_MAP_ICON_ESTATE_AGENT_done) { SpriteID.__f_MAP_ICON_ESTATE_AGENT_done = true; SpriteID.__f_MAP_ICON_ESTATE_AGENT = 1515; }
    return SpriteID.__f_MAP_ICON_ESTATE_AGENT;
  }
  static set MAP_ICON_ESTATE_AGENT(v) { SpriteID.__f_MAP_ICON_ESTATE_AGENT = v; SpriteID.__f_MAP_ICON_ESTATE_AGENT_done = true; }
  static __f_MAP_ICON_SAWMILL_done = false;
  static get MAP_ICON_SAWMILL() {
    if (!SpriteID.__f_MAP_ICON_SAWMILL_done) { SpriteID.__f_MAP_ICON_SAWMILL_done = true; SpriteID.__f_MAP_ICON_SAWMILL = 1516; }
    return SpriteID.__f_MAP_ICON_SAWMILL;
  }
  static set MAP_ICON_SAWMILL(v) { SpriteID.__f_MAP_ICON_SAWMILL = v; SpriteID.__f_MAP_ICON_SAWMILL_done = true; }
  static __f_MAP_ICON_STONEMASON_done = false;
  static get MAP_ICON_STONEMASON() {
    if (!SpriteID.__f_MAP_ICON_STONEMASON_done) { SpriteID.__f_MAP_ICON_STONEMASON_done = true; SpriteID.__f_MAP_ICON_STONEMASON = 1517; }
    return SpriteID.__f_MAP_ICON_STONEMASON;
  }
  static set MAP_ICON_STONEMASON(v) { SpriteID.__f_MAP_ICON_STONEMASON = v; SpriteID.__f_MAP_ICON_STONEMASON_done = true; }
  static __f_MAP_ICON_AGILITY_SHORT_CUT_done = false;
  static get MAP_ICON_AGILITY_SHORT_CUT() {
    if (!SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT_done) { SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT_done = true; SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT = 1518; }
    return SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT;
  }
  static set MAP_ICON_AGILITY_SHORT_CUT(v) { SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT = v; SpriteID.__f_MAP_ICON_AGILITY_SHORT_CUT_done = true; }
  static __f_MAP_ICON_WOODCUTTING_STUMP_done = false;
  static get MAP_ICON_WOODCUTTING_STUMP() {
    if (!SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP_done) { SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP_done = true; SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP = 1519; }
    return SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP;
  }
  static set MAP_ICON_WOODCUTTING_STUMP(v) { SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP = v; SpriteID.__f_MAP_ICON_WOODCUTTING_STUMP_done = true; }
  static __f_MAP_ICON_HOLIDAY_EVENT_done = false;
  static get MAP_ICON_HOLIDAY_EVENT() {
    if (!SpriteID.__f_MAP_ICON_HOLIDAY_EVENT_done) { SpriteID.__f_MAP_ICON_HOLIDAY_EVENT_done = true; SpriteID.__f_MAP_ICON_HOLIDAY_EVENT = 1520; }
    return SpriteID.__f_MAP_ICON_HOLIDAY_EVENT;
  }
  static set MAP_ICON_HOLIDAY_EVENT(v) { SpriteID.__f_MAP_ICON_HOLIDAY_EVENT = v; SpriteID.__f_MAP_ICON_HOLIDAY_EVENT_done = true; }
  static __f_MAP_ICON_SANDPIT_done = false;
  static get MAP_ICON_SANDPIT() {
    if (!SpriteID.__f_MAP_ICON_SANDPIT_done) { SpriteID.__f_MAP_ICON_SANDPIT_done = true; SpriteID.__f_MAP_ICON_SANDPIT = 1521; }
    return SpriteID.__f_MAP_ICON_SANDPIT;
  }
  static set MAP_ICON_SANDPIT(v) { SpriteID.__f_MAP_ICON_SANDPIT = v; SpriteID.__f_MAP_ICON_SANDPIT_done = true; }
  static __f_MAP_ICON_TASK_MASTER_done = false;
  static get MAP_ICON_TASK_MASTER() {
    if (!SpriteID.__f_MAP_ICON_TASK_MASTER_done) { SpriteID.__f_MAP_ICON_TASK_MASTER_done = true; SpriteID.__f_MAP_ICON_TASK_MASTER = 1522; }
    return SpriteID.__f_MAP_ICON_TASK_MASTER;
  }
  static set MAP_ICON_TASK_MASTER(v) { SpriteID.__f_MAP_ICON_TASK_MASTER = v; SpriteID.__f_MAP_ICON_TASK_MASTER_done = true; }
  static __f_MAP_ICON_PET_SHOP_done = false;
  static get MAP_ICON_PET_SHOP() {
    if (!SpriteID.__f_MAP_ICON_PET_SHOP_done) { SpriteID.__f_MAP_ICON_PET_SHOP_done = true; SpriteID.__f_MAP_ICON_PET_SHOP = 1523; }
    return SpriteID.__f_MAP_ICON_PET_SHOP;
  }
  static set MAP_ICON_PET_SHOP(v) { SpriteID.__f_MAP_ICON_PET_SHOP = v; SpriteID.__f_MAP_ICON_PET_SHOP_done = true; }
  static __f_MAP_ICON_BOUNTY_HUNTER_TRADER_done = false;
  static get MAP_ICON_BOUNTY_HUNTER_TRADER() {
    if (!SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER_done) { SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER_done = true; SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER = 1524; }
    return SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER;
  }
  static set MAP_ICON_BOUNTY_HUNTER_TRADER(v) { SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER = v; SpriteID.__f_MAP_ICON_BOUNTY_HUNTER_TRADER_done = true; }
  static __f_MAP_ICON_IRON_MAN_TUTORS_done = false;
  static get MAP_ICON_IRON_MAN_TUTORS() {
    if (!SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS_done) { SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS_done = true; SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS = 1525; }
    return SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS;
  }
  static set MAP_ICON_IRON_MAN_TUTORS(v) { SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS = v; SpriteID.__f_MAP_ICON_IRON_MAN_TUTORS_done = true; }
  static __f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR_done = false;
  static get MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR() {
    if (!SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR_done) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR_done = true; SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR = 1526; }
    return SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR;
  }
  static set MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR(v) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR = v; SpriteID.__f_MAP_ICON_PRICING_EXPERT_WEAPONS_AND_ARMOUR_done = true; }
  static __f_MAP_ICON_PRICING_EXPERT_LOGS_done = false;
  static get MAP_ICON_PRICING_EXPERT_LOGS() {
    if (!SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS_done) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS_done = true; SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS = 1527; }
    return SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS;
  }
  static set MAP_ICON_PRICING_EXPERT_LOGS(v) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS = v; SpriteID.__f_MAP_ICON_PRICING_EXPERT_LOGS_done = true; }
  static __f_MAP_ICON_PRICING_EXPERT_HERBS_done = false;
  static get MAP_ICON_PRICING_EXPERT_HERBS() {
    if (!SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS_done) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS_done = true; SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS = 1528; }
    return SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS;
  }
  static set MAP_ICON_PRICING_EXPERT_HERBS(v) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS = v; SpriteID.__f_MAP_ICON_PRICING_EXPERT_HERBS_done = true; }
  static __f_MAP_ICON_PRICING_EXPERT_RUNES_done = false;
  static get MAP_ICON_PRICING_EXPERT_RUNES() {
    if (!SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES_done) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES_done = true; SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES = 1529; }
    return SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES;
  }
  static set MAP_ICON_PRICING_EXPERT_RUNES(v) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES = v; SpriteID.__f_MAP_ICON_PRICING_EXPERT_RUNES_done = true; }
  static __f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS_done = false;
  static get MAP_ICON_PRICING_EXPERT_ORES_AND_BARS() {
    if (!SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS_done) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS_done = true; SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS = 1530; }
    return SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS;
  }
  static set MAP_ICON_PRICING_EXPERT_ORES_AND_BARS(v) { SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS = v; SpriteID.__f_MAP_ICON_PRICING_EXPERT_ORES_AND_BARS_done = true; }
  static __f_MAP_ICON_GRAND_EXCHANGE_done = false;
  static get MAP_ICON_GRAND_EXCHANGE() {
    if (!SpriteID.__f_MAP_ICON_GRAND_EXCHANGE_done) { SpriteID.__f_MAP_ICON_GRAND_EXCHANGE_done = true; SpriteID.__f_MAP_ICON_GRAND_EXCHANGE = 1531; }
    return SpriteID.__f_MAP_ICON_GRAND_EXCHANGE;
  }
  static set MAP_ICON_GRAND_EXCHANGE(v) { SpriteID.__f_MAP_ICON_GRAND_EXCHANGE = v; SpriteID.__f_MAP_ICON_GRAND_EXCHANGE_done = true; }
  static __f_MAP_ICON_KOUREND_TASK_done = false;
  static get MAP_ICON_KOUREND_TASK() {
    if (!SpriteID.__f_MAP_ICON_KOUREND_TASK_done) { SpriteID.__f_MAP_ICON_KOUREND_TASK_done = true; SpriteID.__f_MAP_ICON_KOUREND_TASK = 1532; }
    return SpriteID.__f_MAP_ICON_KOUREND_TASK;
  }
  static set MAP_ICON_KOUREND_TASK(v) { SpriteID.__f_MAP_ICON_KOUREND_TASK = v; SpriteID.__f_MAP_ICON_KOUREND_TASK_done = true; }
  static __f_MAP_ICON_RAIDS_LOBBY_done = false;
  static get MAP_ICON_RAIDS_LOBBY() {
    if (!SpriteID.__f_MAP_ICON_RAIDS_LOBBY_done) { SpriteID.__f_MAP_ICON_RAIDS_LOBBY_done = true; SpriteID.__f_MAP_ICON_RAIDS_LOBBY = 1533; }
    return SpriteID.__f_MAP_ICON_RAIDS_LOBBY;
  }
  static set MAP_ICON_RAIDS_LOBBY(v) { SpriteID.__f_MAP_ICON_RAIDS_LOBBY = v; SpriteID.__f_MAP_ICON_RAIDS_LOBBY_done = true; }
  static __f_MAP_ICON_MAP_LINK_DOWNSTAIRS_done = false;
  static get MAP_ICON_MAP_LINK_DOWNSTAIRS() {
    if (!SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS_done) { SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS_done = true; SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS = 1534; }
    return SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS;
  }
  static set MAP_ICON_MAP_LINK_DOWNSTAIRS(v) { SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS = v; SpriteID.__f_MAP_ICON_MAP_LINK_DOWNSTAIRS_done = true; }
  static __f_MAP_ICON_MAP_LINK_UPSTAIRS_done = false;
  static get MAP_ICON_MAP_LINK_UPSTAIRS() {
    if (!SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS_done) { SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS_done = true; SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS = 1535; }
    return SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS;
  }
  static set MAP_ICON_MAP_LINK_UPSTAIRS(v) { SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS = v; SpriteID.__f_MAP_ICON_MAP_LINK_UPSTAIRS_done = true; }
  static __f_WORLD_MAP_YOU_ARE_HERE_done = false;
  static get WORLD_MAP_YOU_ARE_HERE() {
    if (!SpriteID.__f_WORLD_MAP_YOU_ARE_HERE_done) { SpriteID.__f_WORLD_MAP_YOU_ARE_HERE_done = true; SpriteID.__f_WORLD_MAP_YOU_ARE_HERE = 1539; }
    return SpriteID.__f_WORLD_MAP_YOU_ARE_HERE;
  }
  static set WORLD_MAP_YOU_ARE_HERE(v) { SpriteID.__f_WORLD_MAP_YOU_ARE_HERE = v; SpriteID.__f_WORLD_MAP_YOU_ARE_HERE_done = true; }
  static __f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_done = false;
  static get WORLD_MAP_OFFSCREEN_FOCUS_ARROW() {
    if (!SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_done) { SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_done = true; SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW = 1540; }
    return SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW;
  }
  static set WORLD_MAP_OFFSCREEN_FOCUS_ARROW(v) { SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW = v; SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_done = true; }
  static __f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL_done = false;
  static get WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL() {
    if (!SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL_done) { SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL_done = true; SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL = 1541; }
    return SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL;
  }
  static set WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL(v) { SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL = v; SpriteID.__f_WORLD_MAP_OFFSCREEN_FOCUS_ARROW_DIAGONAL_done = true; }
  static __f_UNKNOWN_BROWN_ARROW_UP_done = false;
  static get UNKNOWN_BROWN_ARROW_UP() {
    if (!SpriteID.__f_UNKNOWN_BROWN_ARROW_UP_done) { SpriteID.__f_UNKNOWN_BROWN_ARROW_UP_done = true; SpriteID.__f_UNKNOWN_BROWN_ARROW_UP = 1542; }
    return SpriteID.__f_UNKNOWN_BROWN_ARROW_UP;
  }
  static set UNKNOWN_BROWN_ARROW_UP(v) { SpriteID.__f_UNKNOWN_BROWN_ARROW_UP = v; SpriteID.__f_UNKNOWN_BROWN_ARROW_UP_done = true; }
  static __f_UNKNOWN_YELLOW_ARROW_UP_done = false;
  static get UNKNOWN_YELLOW_ARROW_UP() {
    if (!SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP_done) { SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP_done = true; SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP = 1543; }
    return SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP;
  }
  static set UNKNOWN_YELLOW_ARROW_UP(v) { SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP = v; SpriteID.__f_UNKNOWN_YELLOW_ARROW_UP_done = true; }
  static __f_DEADMAN_SPECIAL_LOGO_done = false;
  static get DEADMAN_SPECIAL_LOGO() {
    if (!SpriteID.__f_DEADMAN_SPECIAL_LOGO_done) { SpriteID.__f_DEADMAN_SPECIAL_LOGO_done = true; SpriteID.__f_DEADMAN_SPECIAL_LOGO = 1544; }
    return SpriteID.__f_DEADMAN_SPECIAL_LOGO;
  }
  static set DEADMAN_SPECIAL_LOGO(v) { SpriteID.__f_DEADMAN_SPECIAL_LOGO = v; SpriteID.__f_DEADMAN_SPECIAL_LOGO_done = true; }
  static __f_UNKNOWN_BACKGROUND_BEIGE_done = false;
  static get UNKNOWN_BACKGROUND_BEIGE() {
    if (!SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE_done) { SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE_done = true; SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE = 1545; }
    return SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE;
  }
  static set UNKNOWN_BACKGROUND_BEIGE(v) { SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE = v; SpriteID.__f_UNKNOWN_BACKGROUND_BEIGE_done = true; }
  static __f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = false;
  static get BUTTON_METAL_CORNER_TOP_LEFT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED = 1546; }
    return SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED;
  }
  static set BUTTON_METAL_CORNER_TOP_LEFT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED = v; SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_HOVERED_done = true; }
  static __f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = false;
  static get BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED = 1547; }
    return SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED;
  }
  static set BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED = v; SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_HOVERED_done = true; }
  static __f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = false;
  static get BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED = 1548; }
    return SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED;
  }
  static set BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED = v; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_HOVERED_done = true; }
  static __f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = false;
  static get BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED = 1549; }
    return SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED;
  }
  static set BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED = v; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_HOVERED_done = true; }
  static __f_BUTTON_METAL_EDGE_LEFT_HOVERED_done = false;
  static get BUTTON_METAL_EDGE_LEFT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED = 1550; }
    return SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED;
  }
  static set BUTTON_METAL_EDGE_LEFT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED = v; SpriteID.__f_BUTTON_METAL_EDGE_LEFT_HOVERED_done = true; }
  static __f_BUTTON_METAL_EDGE_TOP_HOVERED_done = false;
  static get BUTTON_METAL_EDGE_TOP_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED_done) { SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED = 1551; }
    return SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED;
  }
  static set BUTTON_METAL_EDGE_TOP_HOVERED(v) { SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED = v; SpriteID.__f_BUTTON_METAL_EDGE_TOP_HOVERED_done = true; }
  static __f_BUTTON_METAL_EDGE_RIGHT_HOVERED_done = false;
  static get BUTTON_METAL_EDGE_RIGHT_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED_done) { SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED = 1552; }
    return SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED;
  }
  static set BUTTON_METAL_EDGE_RIGHT_HOVERED(v) { SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED = v; SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_HOVERED_done = true; }
  static __f_BUTTON_METAL_EDGE_BOTTOM_HOVERED_done = false;
  static get BUTTON_METAL_EDGE_BOTTOM_HOVERED() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED_done) { SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED_done = true; SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED = 1553; }
    return SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED;
  }
  static set BUTTON_METAL_EDGE_BOTTOM_HOVERED(v) { SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED = v; SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_HOVERED_done = true; }
  static __f_BUTTON_METAL_CORNER_TOP_LEFT_done = false;
  static get BUTTON_METAL_CORNER_TOP_LEFT() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_done) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_done = true; SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT = 1554; }
    return SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT;
  }
  static set BUTTON_METAL_CORNER_TOP_LEFT(v) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT = v; SpriteID.__f_BUTTON_METAL_CORNER_TOP_LEFT_done = true; }
  static __f_BUTTON_METAL_CORNER_TOP_RIGHT_done = false;
  static get BUTTON_METAL_CORNER_TOP_RIGHT() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_done) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT = 1555; }
    return SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT;
  }
  static set BUTTON_METAL_CORNER_TOP_RIGHT(v) { SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT = v; SpriteID.__f_BUTTON_METAL_CORNER_TOP_RIGHT_done = true; }
  static __f_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = false;
  static get BUTTON_METAL_CORNER_BOTTOM_LEFT() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_done) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT = 1556; }
    return SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT;
  }
  static set BUTTON_METAL_CORNER_BOTTOM_LEFT(v) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT = v; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_LEFT_done = true; }
  static __f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = false;
  static get BUTTON_METAL_CORNER_BOTTOM_RIGHT() {
    if (!SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT = 1557; }
    return SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT;
  }
  static set BUTTON_METAL_CORNER_BOTTOM_RIGHT(v) { SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT = v; SpriteID.__f_BUTTON_METAL_CORNER_BOTTOM_RIGHT_done = true; }
  static __f_BUTTON_METAL_EDGE_LEFT_done = false;
  static get BUTTON_METAL_EDGE_LEFT() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_LEFT_done) { SpriteID.__f_BUTTON_METAL_EDGE_LEFT_done = true; SpriteID.__f_BUTTON_METAL_EDGE_LEFT = 1558; }
    return SpriteID.__f_BUTTON_METAL_EDGE_LEFT;
  }
  static set BUTTON_METAL_EDGE_LEFT(v) { SpriteID.__f_BUTTON_METAL_EDGE_LEFT = v; SpriteID.__f_BUTTON_METAL_EDGE_LEFT_done = true; }
  static __f_BUTTON_METAL_EDGE_TOP_done = false;
  static get BUTTON_METAL_EDGE_TOP() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_TOP_done) { SpriteID.__f_BUTTON_METAL_EDGE_TOP_done = true; SpriteID.__f_BUTTON_METAL_EDGE_TOP = 1559; }
    return SpriteID.__f_BUTTON_METAL_EDGE_TOP;
  }
  static set BUTTON_METAL_EDGE_TOP(v) { SpriteID.__f_BUTTON_METAL_EDGE_TOP = v; SpriteID.__f_BUTTON_METAL_EDGE_TOP_done = true; }
  static __f_BUTTON_METAL_EDGE_RIGHT_done = false;
  static get BUTTON_METAL_EDGE_RIGHT() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_done) { SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_done = true; SpriteID.__f_BUTTON_METAL_EDGE_RIGHT = 1560; }
    return SpriteID.__f_BUTTON_METAL_EDGE_RIGHT;
  }
  static set BUTTON_METAL_EDGE_RIGHT(v) { SpriteID.__f_BUTTON_METAL_EDGE_RIGHT = v; SpriteID.__f_BUTTON_METAL_EDGE_RIGHT_done = true; }
  static __f_BUTTON_METAL_EDGE_BOTTOM_done = false;
  static get BUTTON_METAL_EDGE_BOTTOM() {
    if (!SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_done) { SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_done = true; SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM = 1561; }
    return SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM;
  }
  static set BUTTON_METAL_EDGE_BOTTOM(v) { SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM = v; SpriteID.__f_BUTTON_METAL_EDGE_BOTTOM_done = true; }
  static __f_OPTIONS_FINGER_POINTING_AT_MENU_done = false;
  static get OPTIONS_FINGER_POINTING_AT_MENU() {
    if (!SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU_done) { SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU_done = true; SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU = 1562; }
    return SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU;
  }
  static set OPTIONS_FINGER_POINTING_AT_MENU(v) { SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU = v; SpriteID.__f_OPTIONS_FINGER_POINTING_AT_MENU_done = true; }
  static __f_OPTIONS_DISPLAY_ICON_VERTICAL_done = false;
  static get OPTIONS_DISPLAY_ICON_VERTICAL() {
    if (!SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL_done) { SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL_done = true; SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL = 1563; }
    return SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL;
  }
  static set OPTIONS_DISPLAY_ICON_VERTICAL(v) { SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL = v; SpriteID.__f_OPTIONS_DISPLAY_ICON_VERTICAL_done = true; }
  static __f_OPTIONS_F1_BUTTON_DISABLED_done = false;
  static get OPTIONS_F1_BUTTON_DISABLED() {
    if (!SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED_done) { SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED_done = true; SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED = 1564; }
    return SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED;
  }
  static set OPTIONS_F1_BUTTON_DISABLED(v) { SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED = v; SpriteID.__f_OPTIONS_F1_BUTTON_DISABLED_done = true; }
  static __f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS_done = false;
  static get OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS() {
    if (!SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS_done) { SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS_done = true; SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS = 1565; }
    return SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS;
  }
  static set OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS(v) { SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS = v; SpriteID.__f_OPTIONS_TWO_FINGERS_POINTING_AT_MAGNIFYING_GLASS_done = true; }
  static __f_OPTIONS_SHIFT_KEY_DISABLED_done = false;
  static get OPTIONS_SHIFT_KEY_DISABLED() {
    if (!SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED_done) { SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED_done = true; SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED = 1566; }
    return SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED;
  }
  static set OPTIONS_SHIFT_KEY_DISABLED(v) { SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED = v; SpriteID.__f_OPTIONS_SHIFT_KEY_DISABLED_done = true; }
  static __f_OPTIONS_FINGER_POINTING_AT_PET_done = false;
  static get OPTIONS_FINGER_POINTING_AT_PET() {
    if (!SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET_done) { SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET_done = true; SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET = 1567; }
    return SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET;
  }
  static set OPTIONS_FINGER_POINTING_AT_PET(v) { SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET = v; SpriteID.__f_OPTIONS_FINGER_POINTING_AT_PET_done = true; }
  static __f_OPTIONS_SCROLL_done = false;
  static get OPTIONS_SCROLL() {
    if (!SpriteID.__f_OPTIONS_SCROLL_done) { SpriteID.__f_OPTIONS_SCROLL_done = true; SpriteID.__f_OPTIONS_SCROLL = 1568; }
    return SpriteID.__f_OPTIONS_SCROLL;
  }
  static set OPTIONS_SCROLL(v) { SpriteID.__f_OPTIONS_SCROLL = v; SpriteID.__f_OPTIONS_SCROLL_done = true; }
  static __f_OPTIONS_FIXED_MODE_ENABLED_done = false;
  static get OPTIONS_FIXED_MODE_ENABLED() {
    if (!SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_done) { SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_done = true; SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED = 1572; }
    return SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED;
  }
  static set OPTIONS_FIXED_MODE_ENABLED(v) { SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED = v; SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_done = true; }
  static __f_OPTIONS_RESIZEABLE_MODE_ENABLED_done = false;
  static get OPTIONS_RESIZEABLE_MODE_ENABLED() {
    if (!SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_done) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_done = true; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED = 1573; }
    return SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED;
  }
  static set OPTIONS_RESIZEABLE_MODE_ENABLED(v) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED = v; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_done = true; }
  static __f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL_done = false;
  static get OPTIONS_FIXED_MODE_ENABLED_VERTICAL() {
    if (!SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL_done) { SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL_done = true; SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL = 1574; }
    return SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL;
  }
  static set OPTIONS_FIXED_MODE_ENABLED_VERTICAL(v) { SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL = v; SpriteID.__f_OPTIONS_FIXED_MODE_ENABLED_VERTICAL_done = true; }
  static __f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL_done = false;
  static get OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL() {
    if (!SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL_done) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL_done = true; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL = 1575; }
    return SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL;
  }
  static set OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL(v) { SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL = v; SpriteID.__f_OPTIONS_RESIZEABLE_MODE_ENABLED_VERTICAL_done = true; }
  static __f_OPTIONS_HOUSE_DOORS_CLOSED_done = false;
  static get OPTIONS_HOUSE_DOORS_CLOSED() {
    if (!SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED_done) { SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED_done = true; SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED = 1576; }
    return SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED;
  }
  static set OPTIONS_HOUSE_DOORS_CLOSED(v) { SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED = v; SpriteID.__f_OPTIONS_HOUSE_DOORS_CLOSED_done = true; }
  static __f_OPTIONS_HOUSE_DOORS_OPEN_done = false;
  static get OPTIONS_HOUSE_DOORS_OPEN() {
    if (!SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN_done) { SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN_done = true; SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN = 1577; }
    return SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN;
  }
  static set OPTIONS_HOUSE_DOORS_OPEN(v) { SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN = v; SpriteID.__f_OPTIONS_HOUSE_DOORS_OPEN_done = true; }
  static __f_OPTIONS_HOUSE_DOORS_INVISIBLE_done = false;
  static get OPTIONS_HOUSE_DOORS_INVISIBLE() {
    if (!SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE_done) { SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE_done = true; SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE = 1578; }
    return SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE;
  }
  static set OPTIONS_HOUSE_DOORS_INVISIBLE(v) { SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE = v; SpriteID.__f_OPTIONS_HOUSE_DOORS_INVISIBLE_done = true; }
  static __f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED_done = false;
  static get TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED() {
    if (!SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED_done) { SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED_done = true; SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED = 1579; }
    return SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED;
  }
  static set TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED(v) { SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED = v; SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_UNUSED_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED_done = false;
  static get TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED = 1580; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED;
  }
  static set TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_UNUSED_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED_done = false;
  static get TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED = 1581; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED;
  }
  static set TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_UNUSED_done = true; }
  static __f_TAB_QUESTS_BROWN_RAIDING_PARTY_done = false;
  static get TAB_QUESTS_BROWN_RAIDING_PARTY() {
    if (!SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_done) { SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_done = true; SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY = 1582; }
    return SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY;
  }
  static set TAB_QUESTS_BROWN_RAIDING_PARTY(v) { SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY = v; SpriteID.__f_TAB_QUESTS_BROWN_RAIDING_PARTY_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_done = false;
  static get TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS = 1583; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS;
  }
  static set TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_LUNAR_done = false;
  static get TAB_MAGIC_SPELLBOOK_LUNAR() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR = 1584; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR;
  }
  static set TAB_MAGIC_SPELLBOOK_LUNAR(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_LUNAR_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_LEFT_1585_done = false;
  static get UNKNOWN_BUTTON_HALF_LEFT_1585() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585 = 1585; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585;
  }
  static set UNKNOWN_BUTTON_HALF_LEFT_1585(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585 = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_1585_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_LEFT_GREEN_done = false;
  static get UNKNOWN_BUTTON_HALF_LEFT_GREEN() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN = 1586; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN;
  }
  static set UNKNOWN_BUTTON_HALF_LEFT_GREEN(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_GREEN_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN_done = false;
  static get UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN = 1587; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN;
  }
  static set UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_GREEN_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_LEFT_RED_done = false;
  static get UNKNOWN_BUTTON_HALF_LEFT_RED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED = 1588; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED;
  }
  static set UNKNOWN_BUTTON_HALF_LEFT_RED(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_RED_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED_done = false;
  static get UNKNOWN_BUTTON_HALF_LEFT_FADED_RED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED = 1589; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED;
  }
  static set UNKNOWN_BUTTON_HALF_LEFT_FADED_RED(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_LEFT_FADED_RED_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_RIGHT_1590_done = false;
  static get UNKNOWN_BUTTON_HALF_RIGHT_1590() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590 = 1590; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590;
  }
  static set UNKNOWN_BUTTON_HALF_RIGHT_1590(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590 = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_1590_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN_done = false;
  static get UNKNOWN_BUTTON_HALF_RIGHT_GREEN() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN = 1591; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN;
  }
  static set UNKNOWN_BUTTON_HALF_RIGHT_GREEN(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_GREEN_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN_done = false;
  static get UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN = 1592; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN;
  }
  static set UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_GREEN_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_RIGHT_RED_done = false;
  static get UNKNOWN_BUTTON_HALF_RIGHT_RED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED = 1593; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED;
  }
  static set UNKNOWN_BUTTON_HALF_RIGHT_RED(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_RED_done = true; }
  static __f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED_done = false;
  static get UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED() {
    if (!SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED_done) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED_done = true; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED = 1594; }
    return SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED;
  }
  static set UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED(v) { SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED = v; SpriteID.__f_UNKNOWN_BUTTON_HALF_RIGHT_FADED_RED_done = true; }
  static __f_UNKNOWN_SLIM_BUTTON_done = false;
  static get UNKNOWN_SLIM_BUTTON() {
    if (!SpriteID.__f_UNKNOWN_SLIM_BUTTON_done) { SpriteID.__f_UNKNOWN_SLIM_BUTTON_done = true; SpriteID.__f_UNKNOWN_SLIM_BUTTON = 1595; }
    return SpriteID.__f_UNKNOWN_SLIM_BUTTON;
  }
  static set UNKNOWN_SLIM_BUTTON(v) { SpriteID.__f_UNKNOWN_SLIM_BUTTON = v; SpriteID.__f_UNKNOWN_SLIM_BUTTON_done = true; }
  static __f_UNKNOWN_SLIM_BUTTON_SELECTED_done = false;
  static get UNKNOWN_SLIM_BUTTON_SELECTED() {
    if (!SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED_done) { SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED_done = true; SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED = 1596; }
    return SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED;
  }
  static set UNKNOWN_SLIM_BUTTON_SELECTED(v) { SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED = v; SpriteID.__f_UNKNOWN_SLIM_BUTTON_SELECTED_done = true; }
  static __f_LOGOUT_THUMB_UP_done = false;
  static get LOGOUT_THUMB_UP() {
    if (!SpriteID.__f_LOGOUT_THUMB_UP_done) { SpriteID.__f_LOGOUT_THUMB_UP_done = true; SpriteID.__f_LOGOUT_THUMB_UP = 1600; }
    return SpriteID.__f_LOGOUT_THUMB_UP;
  }
  static set LOGOUT_THUMB_UP(v) { SpriteID.__f_LOGOUT_THUMB_UP = v; SpriteID.__f_LOGOUT_THUMB_UP_done = true; }
  static __f_LOGOUT_THUMB_DOWN_done = false;
  static get LOGOUT_THUMB_DOWN() {
    if (!SpriteID.__f_LOGOUT_THUMB_DOWN_done) { SpriteID.__f_LOGOUT_THUMB_DOWN_done = true; SpriteID.__f_LOGOUT_THUMB_DOWN = 1601; }
    return SpriteID.__f_LOGOUT_THUMB_DOWN;
  }
  static set LOGOUT_THUMB_DOWN(v) { SpriteID.__f_LOGOUT_THUMB_DOWN = v; SpriteID.__f_LOGOUT_THUMB_DOWN_done = true; }
  static __f_LOGOUT_THUMB_UP_HOVERED_done = false;
  static get LOGOUT_THUMB_UP_HOVERED() {
    if (!SpriteID.__f_LOGOUT_THUMB_UP_HOVERED_done) { SpriteID.__f_LOGOUT_THUMB_UP_HOVERED_done = true; SpriteID.__f_LOGOUT_THUMB_UP_HOVERED = 1602; }
    return SpriteID.__f_LOGOUT_THUMB_UP_HOVERED;
  }
  static set LOGOUT_THUMB_UP_HOVERED(v) { SpriteID.__f_LOGOUT_THUMB_UP_HOVERED = v; SpriteID.__f_LOGOUT_THUMB_UP_HOVERED_done = true; }
  static __f_LOGOUT_THUMB_DOWN_HOVERED_done = false;
  static get LOGOUT_THUMB_DOWN_HOVERED() {
    if (!SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED_done) { SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED_done = true; SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED = 1603; }
    return SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED;
  }
  static set LOGOUT_THUMB_DOWN_HOVERED(v) { SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED = v; SpriteID.__f_LOGOUT_THUMB_DOWN_HOVERED_done = true; }
  static __f_UNKNOWN_SMALL_HITPOINTS_ICON_done = false;
  static get UNKNOWN_SMALL_HITPOINTS_ICON() {
    if (!SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON_done) { SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON_done = true; SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON = 1604; }
    return SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON;
  }
  static set UNKNOWN_SMALL_HITPOINTS_ICON(v) { SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON = v; SpriteID.__f_UNKNOWN_SMALL_HITPOINTS_ICON_done = true; }
  static __f_UNKNOWN_SMALL_PRAYER_ICON_done = false;
  static get UNKNOWN_SMALL_PRAYER_ICON() {
    if (!SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON_done) { SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON_done = true; SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON = 1605; }
    return SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON;
  }
  static set UNKNOWN_SMALL_PRAYER_ICON(v) { SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON = v; SpriteID.__f_UNKNOWN_SMALL_PRAYER_ICON_done = true; }
  static __f_UNKNOWN_SMALL_SPECIAL_ICON_done = false;
  static get UNKNOWN_SMALL_SPECIAL_ICON() {
    if (!SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON_done) { SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON_done = true; SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON = 1606; }
    return SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON;
  }
  static set UNKNOWN_SMALL_SPECIAL_ICON(v) { SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON = v; SpriteID.__f_UNKNOWN_SMALL_SPECIAL_ICON_done = true; }
  static __f_MINIMAP_ORB_SPECIAL_done = false;
  static get MINIMAP_ORB_SPECIAL() {
    if (!SpriteID.__f_MINIMAP_ORB_SPECIAL_done) { SpriteID.__f_MINIMAP_ORB_SPECIAL_done = true; SpriteID.__f_MINIMAP_ORB_SPECIAL = 1607; }
    return SpriteID.__f_MINIMAP_ORB_SPECIAL;
  }
  static set MINIMAP_ORB_SPECIAL(v) { SpriteID.__f_MINIMAP_ORB_SPECIAL = v; SpriteID.__f_MINIMAP_ORB_SPECIAL_done = true; }
  static __f_MINIMAP_ORB_SPECIAL_ACTIVATED_done = false;
  static get MINIMAP_ORB_SPECIAL_ACTIVATED() {
    if (!SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED_done) { SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED_done = true; SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED = 1608; }
    return SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED;
  }
  static set MINIMAP_ORB_SPECIAL_ACTIVATED(v) { SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED = v; SpriteID.__f_MINIMAP_ORB_SPECIAL_ACTIVATED_done = true; }
  static __f_MINIMAP_ORB_SPECIAL_ICON_done = false;
  static get MINIMAP_ORB_SPECIAL_ICON() {
    if (!SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON_done) { SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON_done = true; SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON = 1610; }
    return SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON;
  }
  static set MINIMAP_ORB_SPECIAL_ICON(v) { SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON = v; SpriteID.__f_MINIMAP_ORB_SPECIAL_ICON_done = true; }
  static __f_FIXED_MODE_MINIMAP_FRAME_BOTTOM_done = false;
  static get FIXED_MODE_MINIMAP_FRAME_BOTTOM() {
    if (!SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM_done) { SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM_done = true; SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM = 1611; }
    return SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM;
  }
  static set FIXED_MODE_MINIMAP_FRAME_BOTTOM(v) { SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM = v; SpriteID.__f_FIXED_MODE_MINIMAP_FRAME_BOTTOM_done = true; }
  static __f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON_done = false;
  static get MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON_done) { SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON_done = true; SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON = 1615; }
    return SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON;
  }
  static set MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON(v) { SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON = v; SpriteID.__f_MOBILE_TUTORIAL_FUNCTION_MODE_BUTTON_done = true; }
  static __f_MOBILE_TUTORIAL_CAMERA_MOVEMENT_done = false;
  static get MOBILE_TUTORIAL_CAMERA_MOVEMENT() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT_done) { SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT_done = true; SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT = 1616; }
    return SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT;
  }
  static set MOBILE_TUTORIAL_CAMERA_MOVEMENT(v) { SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT = v; SpriteID.__f_MOBILE_TUTORIAL_CAMERA_MOVEMENT_done = true; }
  static __f_MOBILE_CONCEPT_SKETCH_UI_done = false;
  static get MOBILE_CONCEPT_SKETCH_UI() {
    if (!SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI_done) { SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI_done = true; SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI = 1617; }
    return SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI;
  }
  static set MOBILE_CONCEPT_SKETCH_UI(v) { SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI = v; SpriteID.__f_MOBILE_CONCEPT_SKETCH_UI_done = true; }
  static __f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS_done = false;
  static get MOBILE_TUTORIAL_NPC_GESTURE_PRESS() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS_done) { SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS_done = true; SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS = 1618; }
    return SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS;
  }
  static set MOBILE_TUTORIAL_NPC_GESTURE_PRESS(v) { SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS = v; SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_PRESS_done = true; }
  static __f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP_done = false;
  static get MOBILE_TUTORIAL_MINIMISE_WORLD_MAP() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP_done) { SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP_done = true; SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP = 1619; }
    return SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP;
  }
  static set MOBILE_TUTORIAL_MINIMISE_WORLD_MAP(v) { SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP = v; SpriteID.__f_MOBILE_TUTORIAL_MINIMISE_WORLD_MAP_done = true; }
  static __f_MOBILE_TUTORIAL_NPC_GESTURE_TAP_done = false;
  static get MOBILE_TUTORIAL_NPC_GESTURE_TAP() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP_done) { SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP_done = true; SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP = 1620; }
    return SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP;
  }
  static set MOBILE_TUTORIAL_NPC_GESTURE_TAP(v) { SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP = v; SpriteID.__f_MOBILE_TUTORIAL_NPC_GESTURE_TAP_done = true; }
  static __f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS_done = false;
  static get MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS() {
    if (!SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS_done) { SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS_done = true; SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS = 1621; }
    return SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS;
  }
  static set MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS(v) { SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS = v; SpriteID.__f_MOBILE_TUTORIAL_GESTURES_TAP_AND_PRESS_done = true; }
  static __f_MOBILE_CONCEPT_SKETCH_DEVICE_done = false;
  static get MOBILE_CONCEPT_SKETCH_DEVICE() {
    if (!SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE_done) { SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE_done = true; SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE = 1622; }
    return SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE;
  }
  static set MOBILE_CONCEPT_SKETCH_DEVICE(v) { SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE = v; SpriteID.__f_MOBILE_CONCEPT_SKETCH_DEVICE_done = true; }
  static __f_MOBILE_FUNCTION_MODE_ENABLED_done = false;
  static get MOBILE_FUNCTION_MODE_ENABLED() {
    if (!SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED_done) { SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED_done = true; SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED = 1623; }
    return SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED;
  }
  static set MOBILE_FUNCTION_MODE_ENABLED(v) { SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED = v; SpriteID.__f_MOBILE_FUNCTION_MODE_ENABLED_done = true; }
  static __f_MOBILE_FUNCTION_MODE_DISABLED_done = false;
  static get MOBILE_FUNCTION_MODE_DISABLED() {
    if (!SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED_done) { SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED_done = true; SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED = 1624; }
    return SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED;
  }
  static set MOBILE_FUNCTION_MODE_DISABLED(v) { SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED = v; SpriteID.__f_MOBILE_FUNCTION_MODE_DISABLED_done = true; }
  static __f_MOBILE_YELLOW_TOUCH_ANIMATION_1_done = false;
  static get MOBILE_YELLOW_TOUCH_ANIMATION_1() {
    if (!SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1_done) { SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1_done = true; SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1 = 1625; }
    return SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1;
  }
  static set MOBILE_YELLOW_TOUCH_ANIMATION_1(v) { SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1 = v; SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_1_done = true; }
  static __f_MOBILE_YELLOW_TOUCH_ANIMATION_2_done = false;
  static get MOBILE_YELLOW_TOUCH_ANIMATION_2() {
    if (!SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2_done) { SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2_done = true; SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2 = 1626; }
    return SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2;
  }
  static set MOBILE_YELLOW_TOUCH_ANIMATION_2(v) { SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2 = v; SpriteID.__f_MOBILE_YELLOW_TOUCH_ANIMATION_2_done = true; }
  static __f_HITSPLAT_DARK_GREEN_VENOM_done = false;
  static get HITSPLAT_DARK_GREEN_VENOM() {
    if (!SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM_done) { SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM_done = true; SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM = 1632; }
    return SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM;
  }
  static set HITSPLAT_DARK_GREEN_VENOM(v) { SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM = v; SpriteID.__f_HITSPLAT_DARK_GREEN_VENOM_done = true; }
  static __f_MOBILE_FINGER_ON_INTERFACE_done = false;
  static get MOBILE_FINGER_ON_INTERFACE() {
    if (!SpriteID.__f_MOBILE_FINGER_ON_INTERFACE_done) { SpriteID.__f_MOBILE_FINGER_ON_INTERFACE_done = true; SpriteID.__f_MOBILE_FINGER_ON_INTERFACE = 1653; }
    return SpriteID.__f_MOBILE_FINGER_ON_INTERFACE;
  }
  static set MOBILE_FINGER_ON_INTERFACE(v) { SpriteID.__f_MOBILE_FINGER_ON_INTERFACE = v; SpriteID.__f_MOBILE_FINGER_ON_INTERFACE_done = true; }
  static __f_BUTTON_FRIENDS_done = false;
  static get BUTTON_FRIENDS() {
    if (!SpriteID.__f_BUTTON_FRIENDS_done) { SpriteID.__f_BUTTON_FRIENDS_done = true; SpriteID.__f_BUTTON_FRIENDS = 1702; }
    return SpriteID.__f_BUTTON_FRIENDS;
  }
  static set BUTTON_FRIENDS(v) { SpriteID.__f_BUTTON_FRIENDS = v; SpriteID.__f_BUTTON_FRIENDS_done = true; }
  static __f_BUTTON_IGNORES_done = false;
  static get BUTTON_IGNORES() {
    if (!SpriteID.__f_BUTTON_IGNORES_done) { SpriteID.__f_BUTTON_IGNORES_done = true; SpriteID.__f_BUTTON_IGNORES = 1703; }
    return SpriteID.__f_BUTTON_IGNORES;
  }
  static set BUTTON_IGNORES(v) { SpriteID.__f_BUTTON_IGNORES = v; SpriteID.__f_BUTTON_IGNORES_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED_done = false;
  static get TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED = 1708; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED;
  }
  static set TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_UNUSED_done = true; }
  static __f_TAB_MAGIC_SPELLBOOK_ARCEUUS_done = false;
  static get TAB_MAGIC_SPELLBOOK_ARCEUUS() {
    if (!SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_done) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_done = true; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS = 1711; }
    return SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS;
  }
  static set TAB_MAGIC_SPELLBOOK_ARCEUUS(v) { SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS = v; SpriteID.__f_TAB_MAGIC_SPELLBOOK_ARCEUUS_done = true; }
  static __f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS_done = false;
  static get TAB_QUESTS_ORANGE_ADVENTURE_PATHS() {
    if (!SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS_done) { SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS_done = true; SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS = 1713; }
    return SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS;
  }
  static set TAB_QUESTS_ORANGE_ADVENTURE_PATHS(v) { SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS = v; SpriteID.__f_TAB_QUESTS_ORANGE_ADVENTURE_PATHS_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_30PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX = 2176; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_30PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX = 2177; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_30PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_50PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX = 2178; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_50PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX = 2179; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_50PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_60PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX = 2180; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_60PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX = 2181; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_60PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_80PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX = 2182; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_80PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX = 2183; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_80PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_100PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX = 2184; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_100PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX = 2185; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_100PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_120PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX = 2186; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_120PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX = 2187; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_120PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_140PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX = 2188; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_140PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX = 2189; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_140PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_160PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX = 2190; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_160PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX = 2191; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_160PX_done = true; }
  static __f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS_done = false;
  static get QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS_done) { SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS_done = true; SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS = 2219; }
    return SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS;
  }
  static set QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS(v) { SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS = v; SpriteID.__f_QUESTS_PAGE_ICON_ORANGE_ADVENTURE_PATHS_done = true; }
  static __f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY_done = false;
  static get QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY() {
    if (!SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY_done) { SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY_done = true; SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY = 2276; }
    return SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY;
  }
  static set QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY(v) { SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY = v; SpriteID.__f_QUESTS_PAGE_ICON_BROWN_CHARACTER_SUMMARY_done = true; }
  static __f_TAB_CLAN_CHAT_done = false;
  static get TAB_CLAN_CHAT() {
    if (!SpriteID.__f_TAB_CLAN_CHAT_done) { SpriteID.__f_TAB_CLAN_CHAT_done = true; SpriteID.__f_TAB_CLAN_CHAT = 2307; }
    return SpriteID.__f_TAB_CLAN_CHAT;
  }
  static set TAB_CLAN_CHAT(v) { SpriteID.__f_TAB_CLAN_CHAT = v; SpriteID.__f_TAB_CLAN_CHAT_done = true; }
  static __f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY_done = false;
  static get TAB_QUESTS_BROWN_CHARACTER_SUMMARY() {
    if (!SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY_done) { SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY_done = true; SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY = 2309; }
    return SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY;
  }
  static set TAB_QUESTS_BROWN_CHARACTER_SUMMARY(v) { SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY = v; SpriteID.__f_TAB_QUESTS_BROWN_CHARACTER_SUMMARY_done = true; }
  static __f_WIKI_DESELECTED_done = false;
  static get WIKI_DESELECTED() {
    if (!SpriteID.__f_WIKI_DESELECTED_done) { SpriteID.__f_WIKI_DESELECTED_done = true; SpriteID.__f_WIKI_DESELECTED = 2420; }
    return SpriteID.__f_WIKI_DESELECTED;
  }
  static set WIKI_DESELECTED(v) { SpriteID.__f_WIKI_DESELECTED = v; SpriteID.__f_WIKI_DESELECTED_done = true; }
  static __f_WIKI_SELECTED_done = false;
  static get WIKI_SELECTED() {
    if (!SpriteID.__f_WIKI_SELECTED_done) { SpriteID.__f_WIKI_SELECTED_done = true; SpriteID.__f_WIKI_SELECTED = 2421; }
    return SpriteID.__f_WIKI_SELECTED;
  }
  static set WIKI_SELECTED(v) { SpriteID.__f_WIKI_SELECTED = v; SpriteID.__f_WIKI_SELECTED_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_40PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX = 2431; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_40PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX = 2432; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_40PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_30PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX = 2433; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX;
  }
  static set HEALTHBAR_CYAN_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_30PX_done = false;
  static get HEALTHBAR_CYAN_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX = 2434; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX;
  }
  static set HEALTHBAR_CYAN_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_30PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_40PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX = 2435; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX;
  }
  static set HEALTHBAR_CYAN_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_40PX_done = false;
  static get HEALTHBAR_CYAN_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX = 2436; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX;
  }
  static set HEALTHBAR_CYAN_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_40PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_50PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX = 2437; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX;
  }
  static set HEALTHBAR_CYAN_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_50PX_done = false;
  static get HEALTHBAR_CYAN_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX = 2438; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX;
  }
  static set HEALTHBAR_CYAN_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_50PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_60PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX = 2439; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX;
  }
  static set HEALTHBAR_CYAN_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_60PX_done = false;
  static get HEALTHBAR_CYAN_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX = 2440; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX;
  }
  static set HEALTHBAR_CYAN_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_60PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_80PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX = 2441; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX;
  }
  static set HEALTHBAR_CYAN_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_80PX_done = false;
  static get HEALTHBAR_CYAN_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX = 2442; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX;
  }
  static set HEALTHBAR_CYAN_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_80PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_100PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX = 2443; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX;
  }
  static set HEALTHBAR_CYAN_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_100PX_done = false;
  static get HEALTHBAR_CYAN_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX = 2444; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX;
  }
  static set HEALTHBAR_CYAN_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_100PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_120PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX = 2445; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX;
  }
  static set HEALTHBAR_CYAN_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_120PX_done = false;
  static get HEALTHBAR_CYAN_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX = 2446; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX;
  }
  static set HEALTHBAR_CYAN_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_120PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_140PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX = 2447; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX;
  }
  static set HEALTHBAR_CYAN_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_140PX_done = false;
  static get HEALTHBAR_CYAN_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX = 2448; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX;
  }
  static set HEALTHBAR_CYAN_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_140PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_160PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX = 2449; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX;
  }
  static set HEALTHBAR_CYAN_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_160PX_done = false;
  static get HEALTHBAR_CYAN_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX = 2450; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX;
  }
  static set HEALTHBAR_CYAN_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_160PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_30PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX = 2451; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_30PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX = 2452; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX;
  }
  static set HEALTHBAR_ORANGE_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_30PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_40PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX = 2453; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_40PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX = 2454; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX;
  }
  static set HEALTHBAR_ORANGE_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_40PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_50PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX = 2455; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_50PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX = 2456; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX;
  }
  static set HEALTHBAR_ORANGE_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_50PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_60PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX = 2457; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_60PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX = 2458; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX;
  }
  static set HEALTHBAR_ORANGE_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_60PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_80PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX = 2459; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_80PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX = 2460; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX;
  }
  static set HEALTHBAR_ORANGE_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_80PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_100PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX = 2461; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_100PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX = 2462; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX;
  }
  static set HEALTHBAR_ORANGE_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_100PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_120PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX = 2463; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_120PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX = 2464; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX;
  }
  static set HEALTHBAR_ORANGE_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_120PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_140PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX = 2465; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_140PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX = 2466; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX;
  }
  static set HEALTHBAR_ORANGE_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_140PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_160PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX = 2467; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_160PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX = 2468; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX;
  }
  static set HEALTHBAR_ORANGE_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_160PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_30PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX = 2469; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_30PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX = 2470; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX;
  }
  static set HEALTHBAR_YELLOW_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_30PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_40PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX = 2471; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_40PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX = 2472; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX;
  }
  static set HEALTHBAR_YELLOW_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_40PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_50PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX = 2473; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_50PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX = 2474; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX;
  }
  static set HEALTHBAR_YELLOW_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_50PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_60PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX = 2475; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_60PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX = 2476; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX;
  }
  static set HEALTHBAR_YELLOW_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_60PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_80PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX = 2477; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_80PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX = 2478; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX;
  }
  static set HEALTHBAR_YELLOW_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_80PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_100PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX = 2479; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_100PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX = 2480; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX;
  }
  static set HEALTHBAR_YELLOW_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_100PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_120PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX = 2481; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_120PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX = 2482; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX;
  }
  static set HEALTHBAR_YELLOW_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_120PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_140PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX = 2483; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_140PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX = 2484; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX;
  }
  static set HEALTHBAR_YELLOW_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_140PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_160PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX = 2485; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_160PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX = 2486; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX;
  }
  static set HEALTHBAR_YELLOW_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_160PX_done = true; }
  static __f_FRIENDS_CHAT_RANK_SMILEY_FRIEND_done = false;
  static get FRIENDS_CHAT_RANK_SMILEY_FRIEND() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND_done) { SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND = 2825; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND;
  }
  static set FRIENDS_CHAT_RANK_SMILEY_FRIEND(v) { SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND = v; SpriteID.__f_FRIENDS_CHAT_RANK_SMILEY_FRIEND_done = true; }
  static __f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR_done = false;
  static get FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR_done) { SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR = 2826; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR;
  }
  static set FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR(v) { SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR = v; SpriteID.__f_FRIENDS_CHAT_RANK_CROWN_JAGEX_MODERATOR_done = true; }
  static __f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER_done = false;
  static get FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER_done) { SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER = 2827; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER;
  }
  static set FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER(v) { SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER = v; SpriteID.__f_FRIENDS_CHAT_RANK_KEY_CHANNEL_OWNER_done = true; }
  static __f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL_done = false;
  static get FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL_done) { SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL = 2828; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL;
  }
  static set FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL(v) { SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL = v; SpriteID.__f_FRIENDS_CHAT_RANK_GOLD_STAR_GENERAL_done = true; }
  static __f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN_done = false;
  static get FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN_done) { SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN = 2829; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN;
  }
  static set FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN(v) { SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN = v; SpriteID.__f_FRIENDS_CHAT_RANK_SILVER_STAR_CAPTAIN_done = true; }
  static __f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT_done = false;
  static get FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT_done) { SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT = 2830; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT;
  }
  static set FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT(v) { SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT = v; SpriteID.__f_FRIENDS_CHAT_RANK_BRONZE_STAR_LIEUTENANT_done = true; }
  static __f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT_done = false;
  static get FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT_done) { SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT = 2831; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT;
  }
  static set FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT(v) { SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT = v; SpriteID.__f_FRIENDS_CHAT_RANK_TRIPLE_CHEVRON_SERGEANT_done = true; }
  static __f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL_done = false;
  static get FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL_done) { SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL = 2832; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL;
  }
  static set FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL(v) { SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL = v; SpriteID.__f_FRIENDS_CHAT_RANK_DOUBLE_CHEVRON_CORPORAL_done = true; }
  static __f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT_done = false;
  static get FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT() {
    if (!SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT_done) { SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT_done = true; SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT = 2833; }
    return SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT;
  }
  static set FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT(v) { SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT = v; SpriteID.__f_FRIENDS_CHAT_RANK_SINGLE_CHEVRON_RECRUIT_done = true; }
  static __f_SETTINGS_SLIDER_HANDLE_BLUE_done = false;
  static get SETTINGS_SLIDER_HANDLE_BLUE() {
    if (!SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE_done) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE_done = true; SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE = 2858; }
    return SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE;
  }
  static set SETTINGS_SLIDER_HANDLE_BLUE(v) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE = v; SpriteID.__f_SETTINGS_SLIDER_HANDLE_BLUE_done = true; }
  static __f_SETTINGS_SLIDER_HANDLE_RED_done = false;
  static get SETTINGS_SLIDER_HANDLE_RED() {
    if (!SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED_done) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED_done = true; SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED = 2859; }
    return SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED;
  }
  static set SETTINGS_SLIDER_HANDLE_RED(v) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED = v; SpriteID.__f_SETTINGS_SLIDER_HANDLE_RED_done = true; }
  static __f_SETTINGS_SLIDER_HANDLE_GREEN_done = false;
  static get SETTINGS_SLIDER_HANDLE_GREEN() {
    if (!SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN_done) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN_done = true; SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN = 2860; }
    return SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN;
  }
  static set SETTINGS_SLIDER_HANDLE_GREEN(v) { SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN = v; SpriteID.__f_SETTINGS_SLIDER_HANDLE_GREEN_done = true; }
  static __f_HEALTHBAR_BLUE_FRONT_50PX_done = false;
  static get HEALTHBAR_BLUE_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX = 2967; }
    return SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX;
  }
  static set HEALTHBAR_BLUE_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_BLUE_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_BLUE_BACK_50PX_done = false;
  static get HEALTHBAR_BLUE_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX = 2968; }
    return SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX;
  }
  static set HEALTHBAR_BLUE_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX = v; SpriteID.__f_HEALTHBAR_BLUE_BACK_50PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_70PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX = 2971; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_70PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX = 2972; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_70PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_70PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX = 2973; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX;
  }
  static set HEALTHBAR_CYAN_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_70PX_done = false;
  static get HEALTHBAR_CYAN_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX = 2974; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX;
  }
  static set HEALTHBAR_CYAN_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_70PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_70PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX = 2975; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_70PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX = 2976; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX;
  }
  static set HEALTHBAR_ORANGE_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_70PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_70PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX = 2977; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_70PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX = 2978; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX;
  }
  static set HEALTHBAR_YELLOW_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_70PX_done = true; }
  static __f_SPELL_RESURRECT_SUPERIOR_SKELETON_done = false;
  static get SPELL_RESURRECT_SUPERIOR_SKELETON() {
    if (!SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_done) { SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_done = true; SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON = 2981; }
    return SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON;
  }
  static set SPELL_RESURRECT_SUPERIOR_SKELETON(v) { SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON = v; SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_done = true; }
  static __f_SPELL_RESURRECT_GREATER_ZOMBIE_done = false;
  static get SPELL_RESURRECT_GREATER_ZOMBIE() {
    if (!SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE_done) { SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE_done = true; SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE = 2984; }
    return SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE;
  }
  static set SPELL_RESURRECT_GREATER_ZOMBIE(v) { SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE = v; SpriteID.__f_SPELL_RESURRECT_GREATER_ZOMBIE_done = true; }
  static __f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED_done = false;
  static get SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED() {
    if (!SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED_done) { SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED_done = true; SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED = 2987; }
    return SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED;
  }
  static set SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED(v) { SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED = v; SpriteID.__f_SPELL_RESURRECT_SUPERIOR_SKELETON_DISABLED_done = true; }
  static __f_HISCORE_MIMIC_done = false;
  static get HISCORE_MIMIC() {
    if (!SpriteID.__f_HISCORE_MIMIC_done) { SpriteID.__f_HISCORE_MIMIC_done = true; SpriteID.__f_HISCORE_MIMIC = 4260; }
    return SpriteID.__f_HISCORE_MIMIC;
  }
  static set HISCORE_MIMIC(v) { SpriteID.__f_HISCORE_MIMIC = v; SpriteID.__f_HISCORE_MIMIC_done = true; }
  static __f_HISCORE_OBOR_done = false;
  static get HISCORE_OBOR() {
    if (!SpriteID.__f_HISCORE_OBOR_done) { SpriteID.__f_HISCORE_OBOR_done = true; SpriteID.__f_HISCORE_OBOR = 4261; }
    return SpriteID.__f_HISCORE_OBOR;
  }
  static set HISCORE_OBOR(v) { SpriteID.__f_HISCORE_OBOR = v; SpriteID.__f_HISCORE_OBOR_done = true; }
  static __f_HISCORE_BRYOPHYTA_done = false;
  static get HISCORE_BRYOPHYTA() {
    if (!SpriteID.__f_HISCORE_BRYOPHYTA_done) { SpriteID.__f_HISCORE_BRYOPHYTA_done = true; SpriteID.__f_HISCORE_BRYOPHYTA = 4262; }
    return SpriteID.__f_HISCORE_BRYOPHYTA;
  }
  static set HISCORE_BRYOPHYTA(v) { SpriteID.__f_HISCORE_BRYOPHYTA = v; SpriteID.__f_HISCORE_BRYOPHYTA_done = true; }
  static __f_HISCORE_GIANT_MOLE_done = false;
  static get HISCORE_GIANT_MOLE() {
    if (!SpriteID.__f_HISCORE_GIANT_MOLE_done) { SpriteID.__f_HISCORE_GIANT_MOLE_done = true; SpriteID.__f_HISCORE_GIANT_MOLE = 4263; }
    return SpriteID.__f_HISCORE_GIANT_MOLE;
  }
  static set HISCORE_GIANT_MOLE(v) { SpriteID.__f_HISCORE_GIANT_MOLE = v; SpriteID.__f_HISCORE_GIANT_MOLE_done = true; }
  static __f_HISCORE_GROTESQUE_GUARDIANS_done = false;
  static get HISCORE_GROTESQUE_GUARDIANS() {
    if (!SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS_done) { SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS_done = true; SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS = 4264; }
    return SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS;
  }
  static set HISCORE_GROTESQUE_GUARDIANS(v) { SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS = v; SpriteID.__f_HISCORE_GROTESQUE_GUARDIANS_done = true; }
  static __f_HISCORE_TEMPOROSS_done = false;
  static get HISCORE_TEMPOROSS() {
    if (!SpriteID.__f_HISCORE_TEMPOROSS_done) { SpriteID.__f_HISCORE_TEMPOROSS_done = true; SpriteID.__f_HISCORE_TEMPOROSS = 4265; }
    return SpriteID.__f_HISCORE_TEMPOROSS;
  }
  static set HISCORE_TEMPOROSS(v) { SpriteID.__f_HISCORE_TEMPOROSS = v; SpriteID.__f_HISCORE_TEMPOROSS_done = true; }
  static __f_HISCORE_WINTERTODT_done = false;
  static get HISCORE_WINTERTODT() {
    if (!SpriteID.__f_HISCORE_WINTERTODT_done) { SpriteID.__f_HISCORE_WINTERTODT_done = true; SpriteID.__f_HISCORE_WINTERTODT = 4266; }
    return SpriteID.__f_HISCORE_WINTERTODT;
  }
  static set HISCORE_WINTERTODT(v) { SpriteID.__f_HISCORE_WINTERTODT = v; SpriteID.__f_HISCORE_WINTERTODT_done = true; }
  static __f_HISCORE_BARROWS_CHESTS_done = false;
  static get HISCORE_BARROWS_CHESTS() {
    if (!SpriteID.__f_HISCORE_BARROWS_CHESTS_done) { SpriteID.__f_HISCORE_BARROWS_CHESTS_done = true; SpriteID.__f_HISCORE_BARROWS_CHESTS = 4267; }
    return SpriteID.__f_HISCORE_BARROWS_CHESTS;
  }
  static set HISCORE_BARROWS_CHESTS(v) { SpriteID.__f_HISCORE_BARROWS_CHESTS = v; SpriteID.__f_HISCORE_BARROWS_CHESTS_done = true; }
  static __f_HISCORE_SARACHNIS_done = false;
  static get HISCORE_SARACHNIS() {
    if (!SpriteID.__f_HISCORE_SARACHNIS_done) { SpriteID.__f_HISCORE_SARACHNIS_done = true; SpriteID.__f_HISCORE_SARACHNIS = 4269; }
    return SpriteID.__f_HISCORE_SARACHNIS;
  }
  static set HISCORE_SARACHNIS(v) { SpriteID.__f_HISCORE_SARACHNIS = v; SpriteID.__f_HISCORE_SARACHNIS_done = true; }
  static __f_HISCORE_KALPHITE_QUEEN_done = false;
  static get HISCORE_KALPHITE_QUEEN() {
    if (!SpriteID.__f_HISCORE_KALPHITE_QUEEN_done) { SpriteID.__f_HISCORE_KALPHITE_QUEEN_done = true; SpriteID.__f_HISCORE_KALPHITE_QUEEN = 4270; }
    return SpriteID.__f_HISCORE_KALPHITE_QUEEN;
  }
  static set HISCORE_KALPHITE_QUEEN(v) { SpriteID.__f_HISCORE_KALPHITE_QUEEN = v; SpriteID.__f_HISCORE_KALPHITE_QUEEN_done = true; }
  static __f_HISCORE_HESPORI_done = false;
  static get HISCORE_HESPORI() {
    if (!SpriteID.__f_HISCORE_HESPORI_done) { SpriteID.__f_HISCORE_HESPORI_done = true; SpriteID.__f_HISCORE_HESPORI = 4271; }
    return SpriteID.__f_HISCORE_HESPORI;
  }
  static set HISCORE_HESPORI(v) { SpriteID.__f_HISCORE_HESPORI = v; SpriteID.__f_HISCORE_HESPORI_done = true; }
  static __f_HISCORE_SKOTIZO_done = false;
  static get HISCORE_SKOTIZO() {
    if (!SpriteID.__f_HISCORE_SKOTIZO_done) { SpriteID.__f_HISCORE_SKOTIZO_done = true; SpriteID.__f_HISCORE_SKOTIZO = 4272; }
    return SpriteID.__f_HISCORE_SKOTIZO;
  }
  static set HISCORE_SKOTIZO(v) { SpriteID.__f_HISCORE_SKOTIZO = v; SpriteID.__f_HISCORE_SKOTIZO_done = true; }
  static __f_HISCORE_ZALCANO_done = false;
  static get HISCORE_ZALCANO() {
    if (!SpriteID.__f_HISCORE_ZALCANO_done) { SpriteID.__f_HISCORE_ZALCANO_done = true; SpriteID.__f_HISCORE_ZALCANO = 4273; }
    return SpriteID.__f_HISCORE_ZALCANO;
  }
  static set HISCORE_ZALCANO(v) { SpriteID.__f_HISCORE_ZALCANO = v; SpriteID.__f_HISCORE_ZALCANO_done = true; }
  static __f_HISCORE_KING_BLACK_DRAGON_done = false;
  static get HISCORE_KING_BLACK_DRAGON() {
    if (!SpriteID.__f_HISCORE_KING_BLACK_DRAGON_done) { SpriteID.__f_HISCORE_KING_BLACK_DRAGON_done = true; SpriteID.__f_HISCORE_KING_BLACK_DRAGON = 4274; }
    return SpriteID.__f_HISCORE_KING_BLACK_DRAGON;
  }
  static set HISCORE_KING_BLACK_DRAGON(v) { SpriteID.__f_HISCORE_KING_BLACK_DRAGON = v; SpriteID.__f_HISCORE_KING_BLACK_DRAGON_done = true; }
  static __f_HISCORE_KRAKEN_done = false;
  static get HISCORE_KRAKEN() {
    if (!SpriteID.__f_HISCORE_KRAKEN_done) { SpriteID.__f_HISCORE_KRAKEN_done = true; SpriteID.__f_HISCORE_KRAKEN = 4275; }
    return SpriteID.__f_HISCORE_KRAKEN;
  }
  static set HISCORE_KRAKEN(v) { SpriteID.__f_HISCORE_KRAKEN = v; SpriteID.__f_HISCORE_KRAKEN_done = true; }
  static __f_HISCORE_ABYSSAL_SIRE_done = false;
  static get HISCORE_ABYSSAL_SIRE() {
    if (!SpriteID.__f_HISCORE_ABYSSAL_SIRE_done) { SpriteID.__f_HISCORE_ABYSSAL_SIRE_done = true; SpriteID.__f_HISCORE_ABYSSAL_SIRE = 4276; }
    return SpriteID.__f_HISCORE_ABYSSAL_SIRE;
  }
  static set HISCORE_ABYSSAL_SIRE(v) { SpriteID.__f_HISCORE_ABYSSAL_SIRE = v; SpriteID.__f_HISCORE_ABYSSAL_SIRE_done = true; }
  static __f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL_done = false;
  static get HISCORE_THERMONUCLEAR_SMOKE_DEVIL() {
    if (!SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL_done) { SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL_done = true; SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL = 4277; }
    return SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL;
  }
  static set HISCORE_THERMONUCLEAR_SMOKE_DEVIL(v) { SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL = v; SpriteID.__f_HISCORE_THERMONUCLEAR_SMOKE_DEVIL_done = true; }
  static __f_HISCORE_THE_GAUNTLET_done = false;
  static get HISCORE_THE_GAUNTLET() {
    if (!SpriteID.__f_HISCORE_THE_GAUNTLET_done) { SpriteID.__f_HISCORE_THE_GAUNTLET_done = true; SpriteID.__f_HISCORE_THE_GAUNTLET = 4278; }
    return SpriteID.__f_HISCORE_THE_GAUNTLET;
  }
  static set HISCORE_THE_GAUNTLET(v) { SpriteID.__f_HISCORE_THE_GAUNTLET = v; SpriteID.__f_HISCORE_THE_GAUNTLET_done = true; }
  static __f_HISCORE_ZULRAH_done = false;
  static get HISCORE_ZULRAH() {
    if (!SpriteID.__f_HISCORE_ZULRAH_done) { SpriteID.__f_HISCORE_ZULRAH_done = true; SpriteID.__f_HISCORE_ZULRAH = 4279; }
    return SpriteID.__f_HISCORE_ZULRAH;
  }
  static set HISCORE_ZULRAH(v) { SpriteID.__f_HISCORE_ZULRAH = v; SpriteID.__f_HISCORE_ZULRAH_done = true; }
  static __f_HISCORE_CERBERUS_done = false;
  static get HISCORE_CERBERUS() {
    if (!SpriteID.__f_HISCORE_CERBERUS_done) { SpriteID.__f_HISCORE_CERBERUS_done = true; SpriteID.__f_HISCORE_CERBERUS = 4280; }
    return SpriteID.__f_HISCORE_CERBERUS;
  }
  static set HISCORE_CERBERUS(v) { SpriteID.__f_HISCORE_CERBERUS = v; SpriteID.__f_HISCORE_CERBERUS_done = true; }
  static __f_HISCORE_VORKATH_done = false;
  static get HISCORE_VORKATH() {
    if (!SpriteID.__f_HISCORE_VORKATH_done) { SpriteID.__f_HISCORE_VORKATH_done = true; SpriteID.__f_HISCORE_VORKATH = 4281; }
    return SpriteID.__f_HISCORE_VORKATH;
  }
  static set HISCORE_VORKATH(v) { SpriteID.__f_HISCORE_VORKATH = v; SpriteID.__f_HISCORE_VORKATH_done = true; }
  static __f_HISCORE_GENERAL_GRAARDOR_done = false;
  static get HISCORE_GENERAL_GRAARDOR() {
    if (!SpriteID.__f_HISCORE_GENERAL_GRAARDOR_done) { SpriteID.__f_HISCORE_GENERAL_GRAARDOR_done = true; SpriteID.__f_HISCORE_GENERAL_GRAARDOR = 4282; }
    return SpriteID.__f_HISCORE_GENERAL_GRAARDOR;
  }
  static set HISCORE_GENERAL_GRAARDOR(v) { SpriteID.__f_HISCORE_GENERAL_GRAARDOR = v; SpriteID.__f_HISCORE_GENERAL_GRAARDOR_done = true; }
  static __f_HISCORE_KRIL_TSUTSAROTH_done = false;
  static get HISCORE_KRIL_TSUTSAROTH() {
    if (!SpriteID.__f_HISCORE_KRIL_TSUTSAROTH_done) { SpriteID.__f_HISCORE_KRIL_TSUTSAROTH_done = true; SpriteID.__f_HISCORE_KRIL_TSUTSAROTH = 4283; }
    return SpriteID.__f_HISCORE_KRIL_TSUTSAROTH;
  }
  static set HISCORE_KRIL_TSUTSAROTH(v) { SpriteID.__f_HISCORE_KRIL_TSUTSAROTH = v; SpriteID.__f_HISCORE_KRIL_TSUTSAROTH_done = true; }
  static __f_HISCORE_COMMANDER_ZILYANA_done = false;
  static get HISCORE_COMMANDER_ZILYANA() {
    if (!SpriteID.__f_HISCORE_COMMANDER_ZILYANA_done) { SpriteID.__f_HISCORE_COMMANDER_ZILYANA_done = true; SpriteID.__f_HISCORE_COMMANDER_ZILYANA = 4284; }
    return SpriteID.__f_HISCORE_COMMANDER_ZILYANA;
  }
  static set HISCORE_COMMANDER_ZILYANA(v) { SpriteID.__f_HISCORE_COMMANDER_ZILYANA = v; SpriteID.__f_HISCORE_COMMANDER_ZILYANA_done = true; }
  static __f_HISCORE_KREEARRA_done = false;
  static get HISCORE_KREEARRA() {
    if (!SpriteID.__f_HISCORE_KREEARRA_done) { SpriteID.__f_HISCORE_KREEARRA_done = true; SpriteID.__f_HISCORE_KREEARRA = 4285; }
    return SpriteID.__f_HISCORE_KREEARRA;
  }
  static set HISCORE_KREEARRA(v) { SpriteID.__f_HISCORE_KREEARRA = v; SpriteID.__f_HISCORE_KREEARRA_done = true; }
  static __f_HISCORE_NIGHTMARE_done = false;
  static get HISCORE_NIGHTMARE() {
    if (!SpriteID.__f_HISCORE_NIGHTMARE_done) { SpriteID.__f_HISCORE_NIGHTMARE_done = true; SpriteID.__f_HISCORE_NIGHTMARE = 4286; }
    return SpriteID.__f_HISCORE_NIGHTMARE;
  }
  static set HISCORE_NIGHTMARE(v) { SpriteID.__f_HISCORE_NIGHTMARE = v; SpriteID.__f_HISCORE_NIGHTMARE_done = true; }
  static __f_HISCORE_CORPOREAL_BEAST_done = false;
  static get HISCORE_CORPOREAL_BEAST() {
    if (!SpriteID.__f_HISCORE_CORPOREAL_BEAST_done) { SpriteID.__f_HISCORE_CORPOREAL_BEAST_done = true; SpriteID.__f_HISCORE_CORPOREAL_BEAST = 4287; }
    return SpriteID.__f_HISCORE_CORPOREAL_BEAST;
  }
  static set HISCORE_CORPOREAL_BEAST(v) { SpriteID.__f_HISCORE_CORPOREAL_BEAST = v; SpriteID.__f_HISCORE_CORPOREAL_BEAST_done = true; }
  static __f_HISCORE_CHAMBERS_OF_XERIC_done = false;
  static get HISCORE_CHAMBERS_OF_XERIC() {
    if (!SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_done) { SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_done = true; SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC = 4288; }
    return SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC;
  }
  static set HISCORE_CHAMBERS_OF_XERIC(v) { SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC = v; SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_done = true; }
  static __f_HISCORE_ALCHEMICAL_HYDRA_done = false;
  static get HISCORE_ALCHEMICAL_HYDRA() {
    if (!SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA_done) { SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA_done = true; SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA = 4289; }
    return SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA;
  }
  static set HISCORE_ALCHEMICAL_HYDRA(v) { SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA = v; SpriteID.__f_HISCORE_ALCHEMICAL_HYDRA_done = true; }
  static __f_HISCORE_THEATRE_OF_BLOOD_done = false;
  static get HISCORE_THEATRE_OF_BLOOD() {
    if (!SpriteID.__f_HISCORE_THEATRE_OF_BLOOD_done) { SpriteID.__f_HISCORE_THEATRE_OF_BLOOD_done = true; SpriteID.__f_HISCORE_THEATRE_OF_BLOOD = 4290; }
    return SpriteID.__f_HISCORE_THEATRE_OF_BLOOD;
  }
  static set HISCORE_THEATRE_OF_BLOOD(v) { SpriteID.__f_HISCORE_THEATRE_OF_BLOOD = v; SpriteID.__f_HISCORE_THEATRE_OF_BLOOD_done = true; }
  static __f_HISCORE_NEX_done = false;
  static get HISCORE_NEX() {
    if (!SpriteID.__f_HISCORE_NEX_done) { SpriteID.__f_HISCORE_NEX_done = true; SpriteID.__f_HISCORE_NEX = 4291; }
    return SpriteID.__f_HISCORE_NEX;
  }
  static set HISCORE_NEX(v) { SpriteID.__f_HISCORE_NEX = v; SpriteID.__f_HISCORE_NEX_done = true; }
  static __f_HISCORE_DAGANNOTH_SUPREME_done = false;
  static get HISCORE_DAGANNOTH_SUPREME() {
    if (!SpriteID.__f_HISCORE_DAGANNOTH_SUPREME_done) { SpriteID.__f_HISCORE_DAGANNOTH_SUPREME_done = true; SpriteID.__f_HISCORE_DAGANNOTH_SUPREME = 4292; }
    return SpriteID.__f_HISCORE_DAGANNOTH_SUPREME;
  }
  static set HISCORE_DAGANNOTH_SUPREME(v) { SpriteID.__f_HISCORE_DAGANNOTH_SUPREME = v; SpriteID.__f_HISCORE_DAGANNOTH_SUPREME_done = true; }
  static __f_HISCORE_DAGANNOTH_REX_done = false;
  static get HISCORE_DAGANNOTH_REX() {
    if (!SpriteID.__f_HISCORE_DAGANNOTH_REX_done) { SpriteID.__f_HISCORE_DAGANNOTH_REX_done = true; SpriteID.__f_HISCORE_DAGANNOTH_REX = 4293; }
    return SpriteID.__f_HISCORE_DAGANNOTH_REX;
  }
  static set HISCORE_DAGANNOTH_REX(v) { SpriteID.__f_HISCORE_DAGANNOTH_REX = v; SpriteID.__f_HISCORE_DAGANNOTH_REX_done = true; }
  static __f_HISCORE_DAGANNOTH_PRIME_done = false;
  static get HISCORE_DAGANNOTH_PRIME() {
    if (!SpriteID.__f_HISCORE_DAGANNOTH_PRIME_done) { SpriteID.__f_HISCORE_DAGANNOTH_PRIME_done = true; SpriteID.__f_HISCORE_DAGANNOTH_PRIME = 4294; }
    return SpriteID.__f_HISCORE_DAGANNOTH_PRIME;
  }
  static set HISCORE_DAGANNOTH_PRIME(v) { SpriteID.__f_HISCORE_DAGANNOTH_PRIME = v; SpriteID.__f_HISCORE_DAGANNOTH_PRIME_done = true; }
  static __f_HISCORE_THE_CORRUPTED_GAUNTLET_done = false;
  static get HISCORE_THE_CORRUPTED_GAUNTLET() {
    if (!SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET_done) { SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET_done = true; SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET = 4295; }
    return SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET;
  }
  static set HISCORE_THE_CORRUPTED_GAUNTLET(v) { SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET = v; SpriteID.__f_HISCORE_THE_CORRUPTED_GAUNTLET_done = true; }
  static __f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE_done = false;
  static get HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE() {
    if (!SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE_done) { SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE_done = true; SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE = 4296; }
    return SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE;
  }
  static set HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE(v) { SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE = v; SpriteID.__f_HISCORE_CHAMBERS_OF_XERIC_CHALLENGE_MODE_done = true; }
  static __f_HISCORE_TOMBS_OF_AMASCUT_done = false;
  static get HISCORE_TOMBS_OF_AMASCUT() {
    if (!SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_done) { SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_done = true; SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT = 4297; }
    return SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT;
  }
  static set HISCORE_TOMBS_OF_AMASCUT(v) { SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT = v; SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_done = true; }
  static __f_HISCORE_TOMBS_OF_AMASCUT_EXPERT_done = false;
  static get HISCORE_TOMBS_OF_AMASCUT_EXPERT() {
    if (!SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT_done) { SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT_done = true; SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT = 4298; }
    return SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT;
  }
  static set HISCORE_TOMBS_OF_AMASCUT_EXPERT(v) { SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT = v; SpriteID.__f_HISCORE_TOMBS_OF_AMASCUT_EXPERT_done = true; }
  static __f_HISCORE_PHANTOM_MUSPAH_done = false;
  static get HISCORE_PHANTOM_MUSPAH() {
    if (!SpriteID.__f_HISCORE_PHANTOM_MUSPAH_done) { SpriteID.__f_HISCORE_PHANTOM_MUSPAH_done = true; SpriteID.__f_HISCORE_PHANTOM_MUSPAH = 4299; }
    return SpriteID.__f_HISCORE_PHANTOM_MUSPAH;
  }
  static set HISCORE_PHANTOM_MUSPAH(v) { SpriteID.__f_HISCORE_PHANTOM_MUSPAH = v; SpriteID.__f_HISCORE_PHANTOM_MUSPAH_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_30PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX = 4708; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_30PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX = 4709; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX;
  }
  static set HEALTHBAR_PURPLE_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_30PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_40PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX = 4710; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_40PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX = 4711; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX;
  }
  static set HEALTHBAR_PURPLE_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_40PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_50PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX = 4712; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_50PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX = 4713; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX;
  }
  static set HEALTHBAR_PURPLE_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_50PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_60PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX = 4714; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_60PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX = 4715; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX;
  }
  static set HEALTHBAR_PURPLE_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_60PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_70PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX = 4716; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_70PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX = 4717; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX;
  }
  static set HEALTHBAR_PURPLE_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_70PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_80PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX = 4718; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_80PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX = 4719; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX;
  }
  static set HEALTHBAR_PURPLE_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_80PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_100PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX = 4720; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_100PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX = 4721; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX;
  }
  static set HEALTHBAR_PURPLE_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_100PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_120PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX = 4722; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_120PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX = 4723; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX;
  }
  static set HEALTHBAR_PURPLE_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_120PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_140PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX = 4724; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_140PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX = 4725; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX;
  }
  static set HEALTHBAR_PURPLE_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_140PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_160PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX = 4726; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_160PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX = 4727; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX;
  }
  static set HEALTHBAR_PURPLE_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_160PX_done = true; }
  static __f_COLOSSEUM_DOOM_done = false;
  static get COLOSSEUM_DOOM() {
    if (!SpriteID.__f_COLOSSEUM_DOOM_done) { SpriteID.__f_COLOSSEUM_DOOM_done = true; SpriteID.__f_COLOSSEUM_DOOM = 4766; }
    return SpriteID.__f_COLOSSEUM_DOOM;
  }
  static set COLOSSEUM_DOOM(v) { SpriteID.__f_COLOSSEUM_DOOM = v; SpriteID.__f_COLOSSEUM_DOOM_done = true; }
  static __f_BURN_DAMAGE_done = false;
  static get BURN_DAMAGE() {
    if (!SpriteID.__f_BURN_DAMAGE_done) { SpriteID.__f_BURN_DAMAGE_done = true; SpriteID.__f_BURN_DAMAGE = 4767; }
    return SpriteID.__f_BURN_DAMAGE;
  }
  static set BURN_DAMAGE(v) { SpriteID.__f_BURN_DAMAGE = v; SpriteID.__f_BURN_DAMAGE_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_30PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_30PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX = 4771; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX;
  }
  static set HEALTHBAR_GREEN_FRONT_30PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_30PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_30PX_done = false;
  static get HEALTHBAR_GREEN_BACK_30PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX = 4772; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX;
  }
  static set HEALTHBAR_GREEN_BACK_30PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_30PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_40PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_40PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX = 4773; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX;
  }
  static set HEALTHBAR_GREEN_FRONT_40PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_40PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_40PX_done = false;
  static get HEALTHBAR_GREEN_BACK_40PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX = 4774; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX;
  }
  static set HEALTHBAR_GREEN_BACK_40PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_40PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_50PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_50PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX = 4775; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX;
  }
  static set HEALTHBAR_GREEN_FRONT_50PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_50PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_50PX_done = false;
  static get HEALTHBAR_GREEN_BACK_50PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX = 4776; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX;
  }
  static set HEALTHBAR_GREEN_BACK_50PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_50PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_60PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_60PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX = 4777; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX;
  }
  static set HEALTHBAR_GREEN_FRONT_60PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_60PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_60PX_done = false;
  static get HEALTHBAR_GREEN_BACK_60PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX = 4778; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX;
  }
  static set HEALTHBAR_GREEN_BACK_60PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_60PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_70PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_70PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX = 4779; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX;
  }
  static set HEALTHBAR_GREEN_FRONT_70PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_70PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_70PX_done = false;
  static get HEALTHBAR_GREEN_BACK_70PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX = 4780; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX;
  }
  static set HEALTHBAR_GREEN_BACK_70PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_70PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_80PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_80PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX = 4781; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX;
  }
  static set HEALTHBAR_GREEN_FRONT_80PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_80PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_80PX_done = false;
  static get HEALTHBAR_GREEN_BACK_80PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX = 4782; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX;
  }
  static set HEALTHBAR_GREEN_BACK_80PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_80PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_100PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_100PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX = 4783; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX;
  }
  static set HEALTHBAR_GREEN_FRONT_100PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_100PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_100PX_done = false;
  static get HEALTHBAR_GREEN_BACK_100PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX = 4784; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX;
  }
  static set HEALTHBAR_GREEN_BACK_100PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_100PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_120PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX = 4785; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX;
  }
  static set HEALTHBAR_GREEN_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_120PX_done = false;
  static get HEALTHBAR_GREEN_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX = 4786; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX;
  }
  static set HEALTHBAR_GREEN_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_120PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_140PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_140PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX = 4787; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX;
  }
  static set HEALTHBAR_GREEN_FRONT_140PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_140PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_140PX_done = false;
  static get HEALTHBAR_GREEN_BACK_140PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX = 4788; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX;
  }
  static set HEALTHBAR_GREEN_BACK_140PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_140PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_160PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_160PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX = 4789; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX;
  }
  static set HEALTHBAR_GREEN_FRONT_160PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_160PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_160PX_done = false;
  static get HEALTHBAR_GREEN_BACK_160PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX = 4790; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX;
  }
  static set HEALTHBAR_GREEN_BACK_160PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_160PX_done = true; }
  static __f_PRAYER_RP_ANCIENT_STRENGTH_done = false;
  static get PRAYER_RP_ANCIENT_STRENGTH() {
    if (!SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH_done) { SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH_done = true; SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH = 4843; }
    return SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH;
  }
  static set PRAYER_RP_ANCIENT_STRENGTH(v) { SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH = v; SpriteID.__f_PRAYER_RP_ANCIENT_STRENGTH_done = true; }
  static __f_PRAYER_RP_ANCIENT_SIGHT_done = false;
  static get PRAYER_RP_ANCIENT_SIGHT() {
    if (!SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT_done) { SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT_done = true; SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT = 4844; }
    return SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT;
  }
  static set PRAYER_RP_ANCIENT_SIGHT(v) { SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT = v; SpriteID.__f_PRAYER_RP_ANCIENT_SIGHT_done = true; }
  static __f_PRAYER_RP_ANCIENT_WILL_done = false;
  static get PRAYER_RP_ANCIENT_WILL() {
    if (!SpriteID.__f_PRAYER_RP_ANCIENT_WILL_done) { SpriteID.__f_PRAYER_RP_ANCIENT_WILL_done = true; SpriteID.__f_PRAYER_RP_ANCIENT_WILL = 4845; }
    return SpriteID.__f_PRAYER_RP_ANCIENT_WILL;
  }
  static set PRAYER_RP_ANCIENT_WILL(v) { SpriteID.__f_PRAYER_RP_ANCIENT_WILL = v; SpriteID.__f_PRAYER_RP_ANCIENT_WILL_done = true; }
  static __f_PRAYER_RP_TRINITAS_done = false;
  static get PRAYER_RP_TRINITAS() {
    if (!SpriteID.__f_PRAYER_RP_TRINITAS_done) { SpriteID.__f_PRAYER_RP_TRINITAS_done = true; SpriteID.__f_PRAYER_RP_TRINITAS = 4850; }
    return SpriteID.__f_PRAYER_RP_TRINITAS;
  }
  static set PRAYER_RP_TRINITAS(v) { SpriteID.__f_PRAYER_RP_TRINITAS = v; SpriteID.__f_PRAYER_RP_TRINITAS_done = true; }
  static __f_PRAYER_RP_DECIMATE_done = false;
  static get PRAYER_RP_DECIMATE() {
    if (!SpriteID.__f_PRAYER_RP_DECIMATE_done) { SpriteID.__f_PRAYER_RP_DECIMATE_done = true; SpriteID.__f_PRAYER_RP_DECIMATE = 4854; }
    return SpriteID.__f_PRAYER_RP_DECIMATE;
  }
  static set PRAYER_RP_DECIMATE(v) { SpriteID.__f_PRAYER_RP_DECIMATE = v; SpriteID.__f_PRAYER_RP_DECIMATE_done = true; }
  static __f_PRAYER_RP_ANNIHILATE_done = false;
  static get PRAYER_RP_ANNIHILATE() {
    if (!SpriteID.__f_PRAYER_RP_ANNIHILATE_done) { SpriteID.__f_PRAYER_RP_ANNIHILATE_done = true; SpriteID.__f_PRAYER_RP_ANNIHILATE = 4855; }
    return SpriteID.__f_PRAYER_RP_ANNIHILATE;
  }
  static set PRAYER_RP_ANNIHILATE(v) { SpriteID.__f_PRAYER_RP_ANNIHILATE = v; SpriteID.__f_PRAYER_RP_ANNIHILATE_done = true; }
  static __f_PRAYER_RP_VAPORISE_done = false;
  static get PRAYER_RP_VAPORISE() {
    if (!SpriteID.__f_PRAYER_RP_VAPORISE_done) { SpriteID.__f_PRAYER_RP_VAPORISE_done = true; SpriteID.__f_PRAYER_RP_VAPORISE = 4856; }
    return SpriteID.__f_PRAYER_RP_VAPORISE;
  }
  static set PRAYER_RP_VAPORISE(v) { SpriteID.__f_PRAYER_RP_VAPORISE = v; SpriteID.__f_PRAYER_RP_VAPORISE_done = true; }
  static __f_PRAYER_RP_DAMPEN_MELEE_done = false;
  static get PRAYER_RP_DAMPEN_MELEE() {
    if (!SpriteID.__f_PRAYER_RP_DAMPEN_MELEE_done) { SpriteID.__f_PRAYER_RP_DAMPEN_MELEE_done = true; SpriteID.__f_PRAYER_RP_DAMPEN_MELEE = 4849; }
    return SpriteID.__f_PRAYER_RP_DAMPEN_MELEE;
  }
  static set PRAYER_RP_DAMPEN_MELEE(v) { SpriteID.__f_PRAYER_RP_DAMPEN_MELEE = v; SpriteID.__f_PRAYER_RP_DAMPEN_MELEE_done = true; }
  static __f_PRAYER_RP_DAMPEN_RANGED_done = false;
  static get PRAYER_RP_DAMPEN_RANGED() {
    if (!SpriteID.__f_PRAYER_RP_DAMPEN_RANGED_done) { SpriteID.__f_PRAYER_RP_DAMPEN_RANGED_done = true; SpriteID.__f_PRAYER_RP_DAMPEN_RANGED = 4848; }
    return SpriteID.__f_PRAYER_RP_DAMPEN_RANGED;
  }
  static set PRAYER_RP_DAMPEN_RANGED(v) { SpriteID.__f_PRAYER_RP_DAMPEN_RANGED = v; SpriteID.__f_PRAYER_RP_DAMPEN_RANGED_done = true; }
  static __f_PRAYER_RP_DAMPEN_MAGIC_done = false;
  static get PRAYER_RP_DAMPEN_MAGIC() {
    if (!SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC_done) { SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC_done = true; SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC = 4847; }
    return SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC;
  }
  static set PRAYER_RP_DAMPEN_MAGIC(v) { SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC = v; SpriteID.__f_PRAYER_RP_DAMPEN_MAGIC_done = true; }
  static __f_PRAYER_RP_PURGE_done = false;
  static get PRAYER_RP_PURGE() {
    if (!SpriteID.__f_PRAYER_RP_PURGE_done) { SpriteID.__f_PRAYER_RP_PURGE_done = true; SpriteID.__f_PRAYER_RP_PURGE = 4852; }
    return SpriteID.__f_PRAYER_RP_PURGE;
  }
  static set PRAYER_RP_PURGE(v) { SpriteID.__f_PRAYER_RP_PURGE = v; SpriteID.__f_PRAYER_RP_PURGE_done = true; }
  static __f_PRAYER_RP_REJUVENATION_done = false;
  static get PRAYER_RP_REJUVENATION() {
    if (!SpriteID.__f_PRAYER_RP_REJUVENATION_done) { SpriteID.__f_PRAYER_RP_REJUVENATION_done = true; SpriteID.__f_PRAYER_RP_REJUVENATION = 4842; }
    return SpriteID.__f_PRAYER_RP_REJUVENATION;
  }
  static set PRAYER_RP_REJUVENATION(v) { SpriteID.__f_PRAYER_RP_REJUVENATION = v; SpriteID.__f_PRAYER_RP_REJUVENATION_done = true; }
  static __f_PRAYER_RP_RUINOUS_GRACE_done = false;
  static get PRAYER_RP_RUINOUS_GRACE() {
    if (!SpriteID.__f_PRAYER_RP_RUINOUS_GRACE_done) { SpriteID.__f_PRAYER_RP_RUINOUS_GRACE_done = true; SpriteID.__f_PRAYER_RP_RUINOUS_GRACE = 4846; }
    return SpriteID.__f_PRAYER_RP_RUINOUS_GRACE;
  }
  static set PRAYER_RP_RUINOUS_GRACE(v) { SpriteID.__f_PRAYER_RP_RUINOUS_GRACE = v; SpriteID.__f_PRAYER_RP_RUINOUS_GRACE_done = true; }
  static __f_PRAYER_RP_WRATH_done = false;
  static get PRAYER_RP_WRATH() {
    if (!SpriteID.__f_PRAYER_RP_WRATH_done) { SpriteID.__f_PRAYER_RP_WRATH_done = true; SpriteID.__f_PRAYER_RP_WRATH = 4862; }
    return SpriteID.__f_PRAYER_RP_WRATH;
  }
  static set PRAYER_RP_WRATH(v) { SpriteID.__f_PRAYER_RP_WRATH = v; SpriteID.__f_PRAYER_RP_WRATH_done = true; }
  static __f_PRAYER_RP_METABOLISE_done = false;
  static get PRAYER_RP_METABOLISE() {
    if (!SpriteID.__f_PRAYER_RP_METABOLISE_done) { SpriteID.__f_PRAYER_RP_METABOLISE_done = true; SpriteID.__f_PRAYER_RP_METABOLISE = 4853; }
    return SpriteID.__f_PRAYER_RP_METABOLISE;
  }
  static set PRAYER_RP_METABOLISE(v) { SpriteID.__f_PRAYER_RP_METABOLISE = v; SpriteID.__f_PRAYER_RP_METABOLISE_done = true; }
  static __f_PRAYER_RP_BERSERKER_done = false;
  static get PRAYER_RP_BERSERKER() {
    if (!SpriteID.__f_PRAYER_RP_BERSERKER_done) { SpriteID.__f_PRAYER_RP_BERSERKER_done = true; SpriteID.__f_PRAYER_RP_BERSERKER = 4851; }
    return SpriteID.__f_PRAYER_RP_BERSERKER;
  }
  static set PRAYER_RP_BERSERKER(v) { SpriteID.__f_PRAYER_RP_BERSERKER = v; SpriteID.__f_PRAYER_RP_BERSERKER_done = true; }
  static __f_PRAYER_RP_FUMUS_VOW_done = false;
  static get PRAYER_RP_FUMUS_VOW() {
    if (!SpriteID.__f_PRAYER_RP_FUMUS_VOW_done) { SpriteID.__f_PRAYER_RP_FUMUS_VOW_done = true; SpriteID.__f_PRAYER_RP_FUMUS_VOW = 4858; }
    return SpriteID.__f_PRAYER_RP_FUMUS_VOW;
  }
  static set PRAYER_RP_FUMUS_VOW(v) { SpriteID.__f_PRAYER_RP_FUMUS_VOW = v; SpriteID.__f_PRAYER_RP_FUMUS_VOW_done = true; }
  static __f_PRAYER_RP_CRUORS_VOW_done = false;
  static get PRAYER_RP_CRUORS_VOW() {
    if (!SpriteID.__f_PRAYER_RP_CRUORS_VOW_done) { SpriteID.__f_PRAYER_RP_CRUORS_VOW_done = true; SpriteID.__f_PRAYER_RP_CRUORS_VOW = 4860; }
    return SpriteID.__f_PRAYER_RP_CRUORS_VOW;
  }
  static set PRAYER_RP_CRUORS_VOW(v) { SpriteID.__f_PRAYER_RP_CRUORS_VOW = v; SpriteID.__f_PRAYER_RP_CRUORS_VOW_done = true; }
  static __f_PRAYER_RP_UMBRAS_VOW_done = false;
  static get PRAYER_RP_UMBRAS_VOW() {
    if (!SpriteID.__f_PRAYER_RP_UMBRAS_VOW_done) { SpriteID.__f_PRAYER_RP_UMBRAS_VOW_done = true; SpriteID.__f_PRAYER_RP_UMBRAS_VOW = 4859; }
    return SpriteID.__f_PRAYER_RP_UMBRAS_VOW;
  }
  static set PRAYER_RP_UMBRAS_VOW(v) { SpriteID.__f_PRAYER_RP_UMBRAS_VOW = v; SpriteID.__f_PRAYER_RP_UMBRAS_VOW_done = true; }
  static __f_PRAYER_RP_GLACIES_VOW_done = false;
  static get PRAYER_RP_GLACIES_VOW() {
    if (!SpriteID.__f_PRAYER_RP_GLACIES_VOW_done) { SpriteID.__f_PRAYER_RP_GLACIES_VOW_done = true; SpriteID.__f_PRAYER_RP_GLACIES_VOW = 4861; }
    return SpriteID.__f_PRAYER_RP_GLACIES_VOW;
  }
  static set PRAYER_RP_GLACIES_VOW(v) { SpriteID.__f_PRAYER_RP_GLACIES_VOW = v; SpriteID.__f_PRAYER_RP_GLACIES_VOW_done = true; }
  static __f_PRAYER_RP_INTENSIFY_done = false;
  static get PRAYER_RP_INTENSIFY() {
    if (!SpriteID.__f_PRAYER_RP_INTENSIFY_done) { SpriteID.__f_PRAYER_RP_INTENSIFY_done = true; SpriteID.__f_PRAYER_RP_INTENSIFY = 4864; }
    return SpriteID.__f_PRAYER_RP_INTENSIFY;
  }
  static set PRAYER_RP_INTENSIFY(v) { SpriteID.__f_PRAYER_RP_INTENSIFY = v; SpriteID.__f_PRAYER_RP_INTENSIFY_done = true; }
  static __f_PRAYER_RP_REBUKE_done = false;
  static get PRAYER_RP_REBUKE() {
    if (!SpriteID.__f_PRAYER_RP_REBUKE_done) { SpriteID.__f_PRAYER_RP_REBUKE_done = true; SpriteID.__f_PRAYER_RP_REBUKE = 4857; }
    return SpriteID.__f_PRAYER_RP_REBUKE;
  }
  static set PRAYER_RP_REBUKE(v) { SpriteID.__f_PRAYER_RP_REBUKE = v; SpriteID.__f_PRAYER_RP_REBUKE_done = true; }
  static __f_PRAYER_RP_VINDICATION_done = false;
  static get PRAYER_RP_VINDICATION() {
    if (!SpriteID.__f_PRAYER_RP_VINDICATION_done) { SpriteID.__f_PRAYER_RP_VINDICATION_done = true; SpriteID.__f_PRAYER_RP_VINDICATION = 4863; }
    return SpriteID.__f_PRAYER_RP_VINDICATION;
  }
  static set PRAYER_RP_VINDICATION(v) { SpriteID.__f_PRAYER_RP_VINDICATION = v; SpriteID.__f_PRAYER_RP_VINDICATION_done = true; }
  static __f_PRAYER_RP_PROTECT_ITEM_done = false;
  static get PRAYER_RP_PROTECT_ITEM() {
    if (!SpriteID.__f_PRAYER_RP_PROTECT_ITEM_done) { SpriteID.__f_PRAYER_RP_PROTECT_ITEM_done = true; SpriteID.__f_PRAYER_RP_PROTECT_ITEM = 4865; }
    return SpriteID.__f_PRAYER_RP_PROTECT_ITEM;
  }
  static set PRAYER_RP_PROTECT_ITEM(v) { SpriteID.__f_PRAYER_RP_PROTECT_ITEM = v; SpriteID.__f_PRAYER_RP_PROTECT_ITEM_done = true; }
  static __f_ACTIVATED_PRAYER_BACKGROUND_done = false;
  static get ACTIVATED_PRAYER_BACKGROUND() {
    if (!SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND_done) { SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND_done = true; SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND = 4892; }
    return SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND;
  }
  static set ACTIVATED_PRAYER_BACKGROUND(v) { SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND = v; SpriteID.__f_ACTIVATED_PRAYER_BACKGROUND_done = true; }
  static __f_EMOTE_FORTIS_SALUTE_done = false;
  static get EMOTE_FORTIS_SALUTE() {
    if (!SpriteID.__f_EMOTE_FORTIS_SALUTE_done) { SpriteID.__f_EMOTE_FORTIS_SALUTE_done = true; SpriteID.__f_EMOTE_FORTIS_SALUTE = 5251; }
    return SpriteID.__f_EMOTE_FORTIS_SALUTE;
  }
  static set EMOTE_FORTIS_SALUTE(v) { SpriteID.__f_EMOTE_FORTIS_SALUTE = v; SpriteID.__f_EMOTE_FORTIS_SALUTE_done = true; }
  static __f_HEALTHBAR_BLOOD_MOON_FRONT_120PX_done = false;
  static get HEALTHBAR_BLOOD_MOON_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX = 5579; }
    return SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX;
  }
  static set HEALTHBAR_BLOOD_MOON_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_BLOOD_MOON_BACK_120PX_done = false;
  static get HEALTHBAR_BLOOD_MOON_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX = 5580; }
    return SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX;
  }
  static set HEALTHBAR_BLOOD_MOON_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX = v; SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_120PX_done = true; }
  static __f_HEALTHBAR_BLUE_MOON_FRONT_120PX_done = false;
  static get HEALTHBAR_BLUE_MOON_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX = 5581; }
    return SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX;
  }
  static set HEALTHBAR_BLUE_MOON_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_BLUE_MOON_BACK_120PX_done = false;
  static get HEALTHBAR_BLUE_MOON_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX = 5582; }
    return SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX;
  }
  static set HEALTHBAR_BLUE_MOON_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX = v; SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_120PX_done = true; }
  static __f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX_done = false;
  static get HEALTHBAR_ECLIPSE_MOON_FRONT_120PX() {
    if (!SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX_done) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX_done = true; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX = 5583; }
    return SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX;
  }
  static set HEALTHBAR_ECLIPSE_MOON_FRONT_120PX(v) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX = v; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_120PX_done = true; }
  static __f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX_done = false;
  static get HEALTHBAR_ECLIPSE_MOON_BACK_120PX() {
    if (!SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX_done) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX_done = true; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX = 5584; }
    return SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX;
  }
  static set HEALTHBAR_ECLIPSE_MOON_BACK_120PX(v) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX = v; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_120PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_FRONT_90PX_done = false;
  static get HEALTHBAR_DEFAULT_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX = 5609; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX;
  }
  static set HEALTHBAR_DEFAULT_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_DEFAULT_BACK_90PX_done = false;
  static get HEALTHBAR_DEFAULT_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX = 5610; }
    return SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX;
  }
  static set HEALTHBAR_DEFAULT_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX = v; SpriteID.__f_HEALTHBAR_DEFAULT_BACK_90PX_done = true; }
  static __f_HEALTHBAR_CYAN_FRONT_90PX_done = false;
  static get HEALTHBAR_CYAN_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX = 5611; }
    return SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX;
  }
  static set HEALTHBAR_CYAN_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_CYAN_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_CYAN_BACK_90PX_done = false;
  static get HEALTHBAR_CYAN_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX = 5612; }
    return SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX;
  }
  static set HEALTHBAR_CYAN_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX = v; SpriteID.__f_HEALTHBAR_CYAN_BACK_90PX_done = true; }
  static __f_HEALTHBAR_ORANGE_FRONT_90PX_done = false;
  static get HEALTHBAR_ORANGE_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX = 5613; }
    return SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX;
  }
  static set HEALTHBAR_ORANGE_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_ORANGE_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_ORANGE_BACK_90PX_done = false;
  static get HEALTHBAR_ORANGE_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX = 5614; }
    return SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX;
  }
  static set HEALTHBAR_ORANGE_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX = v; SpriteID.__f_HEALTHBAR_ORANGE_BACK_90PX_done = true; }
  static __f_HEALTHBAR_YELLOW_FRONT_90PX_done = false;
  static get HEALTHBAR_YELLOW_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX = 5615; }
    return SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX;
  }
  static set HEALTHBAR_YELLOW_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_YELLOW_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_YELLOW_BACK_90PX_done = false;
  static get HEALTHBAR_YELLOW_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX = 5616; }
    return SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX;
  }
  static set HEALTHBAR_YELLOW_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX = v; SpriteID.__f_HEALTHBAR_YELLOW_BACK_90PX_done = true; }
  static __f_HEALTHBAR_PURPLE_FRONT_90PX_done = false;
  static get HEALTHBAR_PURPLE_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX = 5617; }
    return SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX;
  }
  static set HEALTHBAR_PURPLE_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_PURPLE_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_PURPLE_BACK_90PX_done = false;
  static get HEALTHBAR_PURPLE_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX = 5618; }
    return SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX;
  }
  static set HEALTHBAR_PURPLE_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX = v; SpriteID.__f_HEALTHBAR_PURPLE_BACK_90PX_done = true; }
  static __f_HEALTHBAR_GREEN_FRONT_90PX_done = false;
  static get HEALTHBAR_GREEN_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX = 5619; }
    return SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX;
  }
  static set HEALTHBAR_GREEN_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_GREEN_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_GREEN_BACK_90PX_done = false;
  static get HEALTHBAR_GREEN_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX = 5620; }
    return SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX;
  }
  static set HEALTHBAR_GREEN_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX = v; SpriteID.__f_HEALTHBAR_GREEN_BACK_90PX_done = true; }
  static __f_HISCORE_CHAOS_ELEMENTAL_done = false;
  static get HISCORE_CHAOS_ELEMENTAL() {
    if (!SpriteID.__f_HISCORE_CHAOS_ELEMENTAL_done) { SpriteID.__f_HISCORE_CHAOS_ELEMENTAL_done = true; SpriteID.__f_HISCORE_CHAOS_ELEMENTAL = 5621; }
    return SpriteID.__f_HISCORE_CHAOS_ELEMENTAL;
  }
  static set HISCORE_CHAOS_ELEMENTAL(v) { SpriteID.__f_HISCORE_CHAOS_ELEMENTAL = v; SpriteID.__f_HISCORE_CHAOS_ELEMENTAL_done = true; }
  static __f_HISCORE_ARTIO_CALLISTO_done = false;
  static get HISCORE_ARTIO_CALLISTO() {
    if (!SpriteID.__f_HISCORE_ARTIO_CALLISTO_done) { SpriteID.__f_HISCORE_ARTIO_CALLISTO_done = true; SpriteID.__f_HISCORE_ARTIO_CALLISTO = 5622; }
    return SpriteID.__f_HISCORE_ARTIO_CALLISTO;
  }
  static set HISCORE_ARTIO_CALLISTO(v) { SpriteID.__f_HISCORE_ARTIO_CALLISTO = v; SpriteID.__f_HISCORE_ARTIO_CALLISTO_done = true; }
  static __f_HISCORE_CALVARION_VETION_done = false;
  static get HISCORE_CALVARION_VETION() {
    if (!SpriteID.__f_HISCORE_CALVARION_VETION_done) { SpriteID.__f_HISCORE_CALVARION_VETION_done = true; SpriteID.__f_HISCORE_CALVARION_VETION = 5623; }
    return SpriteID.__f_HISCORE_CALVARION_VETION;
  }
  static set HISCORE_CALVARION_VETION(v) { SpriteID.__f_HISCORE_CALVARION_VETION = v; SpriteID.__f_HISCORE_CALVARION_VETION_done = true; }
  static __f_HISCORE_SPINDEL_VENENATIS_done = false;
  static get HISCORE_SPINDEL_VENENATIS() {
    if (!SpriteID.__f_HISCORE_SPINDEL_VENENATIS_done) { SpriteID.__f_HISCORE_SPINDEL_VENENATIS_done = true; SpriteID.__f_HISCORE_SPINDEL_VENENATIS = 5624; }
    return SpriteID.__f_HISCORE_SPINDEL_VENENATIS;
  }
  static set HISCORE_SPINDEL_VENENATIS(v) { SpriteID.__f_HISCORE_SPINDEL_VENENATIS = v; SpriteID.__f_HISCORE_SPINDEL_VENENATIS_done = true; }
  static __f_HISCORE_CHAOS_FANATIC_done = false;
  static get HISCORE_CHAOS_FANATIC() {
    if (!SpriteID.__f_HISCORE_CHAOS_FANATIC_done) { SpriteID.__f_HISCORE_CHAOS_FANATIC_done = true; SpriteID.__f_HISCORE_CHAOS_FANATIC = 5625; }
    return SpriteID.__f_HISCORE_CHAOS_FANATIC;
  }
  static set HISCORE_CHAOS_FANATIC(v) { SpriteID.__f_HISCORE_CHAOS_FANATIC = v; SpriteID.__f_HISCORE_CHAOS_FANATIC_done = true; }
  static __f_HISCORE_CRAZY_ARCHAEOLOGIST_done = false;
  static get HISCORE_CRAZY_ARCHAEOLOGIST() {
    if (!SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST_done) { SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST_done = true; SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST = 5626; }
    return SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST;
  }
  static set HISCORE_CRAZY_ARCHAEOLOGIST(v) { SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST = v; SpriteID.__f_HISCORE_CRAZY_ARCHAEOLOGIST_done = true; }
  static __f_HISCORE_DERANGED_ARCHAEOLOGIST_done = false;
  static get HISCORE_DERANGED_ARCHAEOLOGIST() {
    if (!SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST_done) { SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST_done = true; SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST = 5627; }
    return SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST;
  }
  static set HISCORE_DERANGED_ARCHAEOLOGIST(v) { SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST = v; SpriteID.__f_HISCORE_DERANGED_ARCHAEOLOGIST_done = true; }
  static __f_HISCORE_SCORPIA_done = false;
  static get HISCORE_SCORPIA() {
    if (!SpriteID.__f_HISCORE_SCORPIA_done) { SpriteID.__f_HISCORE_SCORPIA_done = true; SpriteID.__f_HISCORE_SCORPIA = 5628; }
    return SpriteID.__f_HISCORE_SCORPIA;
  }
  static set HISCORE_SCORPIA(v) { SpriteID.__f_HISCORE_SCORPIA = v; SpriteID.__f_HISCORE_SCORPIA_done = true; }
  static __f_HISCORE_TZTOK_JAD_done = false;
  static get HISCORE_TZTOK_JAD() {
    if (!SpriteID.__f_HISCORE_TZTOK_JAD_done) { SpriteID.__f_HISCORE_TZTOK_JAD_done = true; SpriteID.__f_HISCORE_TZTOK_JAD = 5629; }
    return SpriteID.__f_HISCORE_TZTOK_JAD;
  }
  static set HISCORE_TZTOK_JAD(v) { SpriteID.__f_HISCORE_TZTOK_JAD = v; SpriteID.__f_HISCORE_TZTOK_JAD_done = true; }
  static __f_HISCORE_TZKAL_ZUK_done = false;
  static get HISCORE_TZKAL_ZUK() {
    if (!SpriteID.__f_HISCORE_TZKAL_ZUK_done) { SpriteID.__f_HISCORE_TZKAL_ZUK_done = true; SpriteID.__f_HISCORE_TZKAL_ZUK = 5630; }
    return SpriteID.__f_HISCORE_TZKAL_ZUK;
  }
  static set HISCORE_TZKAL_ZUK(v) { SpriteID.__f_HISCORE_TZKAL_ZUK = v; SpriteID.__f_HISCORE_TZKAL_ZUK_done = true; }
  static __f_HISCORE_THE_WHISPERER_done = false;
  static get HISCORE_THE_WHISPERER() {
    if (!SpriteID.__f_HISCORE_THE_WHISPERER_done) { SpriteID.__f_HISCORE_THE_WHISPERER_done = true; SpriteID.__f_HISCORE_THE_WHISPERER = 5631; }
    return SpriteID.__f_HISCORE_THE_WHISPERER;
  }
  static set HISCORE_THE_WHISPERER(v) { SpriteID.__f_HISCORE_THE_WHISPERER = v; SpriteID.__f_HISCORE_THE_WHISPERER_done = true; }
  static __f_HISCORE_DUKE_SUCELLUS_done = false;
  static get HISCORE_DUKE_SUCELLUS() {
    if (!SpriteID.__f_HISCORE_DUKE_SUCELLUS_done) { SpriteID.__f_HISCORE_DUKE_SUCELLUS_done = true; SpriteID.__f_HISCORE_DUKE_SUCELLUS = 5632; }
    return SpriteID.__f_HISCORE_DUKE_SUCELLUS;
  }
  static set HISCORE_DUKE_SUCELLUS(v) { SpriteID.__f_HISCORE_DUKE_SUCELLUS = v; SpriteID.__f_HISCORE_DUKE_SUCELLUS_done = true; }
  static __f_HISCORE_THE_LEVIATHAN_done = false;
  static get HISCORE_THE_LEVIATHAN() {
    if (!SpriteID.__f_HISCORE_THE_LEVIATHAN_done) { SpriteID.__f_HISCORE_THE_LEVIATHAN_done = true; SpriteID.__f_HISCORE_THE_LEVIATHAN = 5633; }
    return SpriteID.__f_HISCORE_THE_LEVIATHAN;
  }
  static set HISCORE_THE_LEVIATHAN(v) { SpriteID.__f_HISCORE_THE_LEVIATHAN = v; SpriteID.__f_HISCORE_THE_LEVIATHAN_done = true; }
  static __f_HISCORE_VARDORVIS_done = false;
  static get HISCORE_VARDORVIS() {
    if (!SpriteID.__f_HISCORE_VARDORVIS_done) { SpriteID.__f_HISCORE_VARDORVIS_done = true; SpriteID.__f_HISCORE_VARDORVIS = 5634; }
    return SpriteID.__f_HISCORE_VARDORVIS;
  }
  static set HISCORE_VARDORVIS(v) { SpriteID.__f_HISCORE_VARDORVIS = v; SpriteID.__f_HISCORE_VARDORVIS_done = true; }
  static __f_HISCORE_SCURRIUS_done = false;
  static get HISCORE_SCURRIUS() {
    if (!SpriteID.__f_HISCORE_SCURRIUS_done) { SpriteID.__f_HISCORE_SCURRIUS_done = true; SpriteID.__f_HISCORE_SCURRIUS = 5635; }
    return SpriteID.__f_HISCORE_SCURRIUS;
  }
  static set HISCORE_SCURRIUS(v) { SpriteID.__f_HISCORE_SCURRIUS = v; SpriteID.__f_HISCORE_SCURRIUS_done = true; }
  static __f_HISCORE_SOL_HEREDIT_done = false;
  static get HISCORE_SOL_HEREDIT() {
    if (!SpriteID.__f_HISCORE_SOL_HEREDIT_done) { SpriteID.__f_HISCORE_SOL_HEREDIT_done = true; SpriteID.__f_HISCORE_SOL_HEREDIT = 5636; }
    return SpriteID.__f_HISCORE_SOL_HEREDIT;
  }
  static set HISCORE_SOL_HEREDIT(v) { SpriteID.__f_HISCORE_SOL_HEREDIT = v; SpriteID.__f_HISCORE_SOL_HEREDIT_done = true; }
  static __f_HISCORE_LUNAR_CHESTS_done = false;
  static get HISCORE_LUNAR_CHESTS() {
    if (!SpriteID.__f_HISCORE_LUNAR_CHESTS_done) { SpriteID.__f_HISCORE_LUNAR_CHESTS_done = true; SpriteID.__f_HISCORE_LUNAR_CHESTS = 5637; }
    return SpriteID.__f_HISCORE_LUNAR_CHESTS;
  }
  static set HISCORE_LUNAR_CHESTS(v) { SpriteID.__f_HISCORE_LUNAR_CHESTS = v; SpriteID.__f_HISCORE_LUNAR_CHESTS_done = true; }
  static __f_HISCORE_ARAXXOR_done = false;
  static get HISCORE_ARAXXOR() {
    if (!SpriteID.__f_HISCORE_ARAXXOR_done) { SpriteID.__f_HISCORE_ARAXXOR_done = true; SpriteID.__f_HISCORE_ARAXXOR = 5638; }
    return SpriteID.__f_HISCORE_ARAXXOR;
  }
  static set HISCORE_ARAXXOR(v) { SpriteID.__f_HISCORE_ARAXXOR = v; SpriteID.__f_HISCORE_ARAXXOR_done = true; }
  static __f_HISCORE_AMOXLIATL_done = false;
  static get HISCORE_AMOXLIATL() {
    if (!SpriteID.__f_HISCORE_AMOXLIATL_done) { SpriteID.__f_HISCORE_AMOXLIATL_done = true; SpriteID.__f_HISCORE_AMOXLIATL = 5639; }
    return SpriteID.__f_HISCORE_AMOXLIATL;
  }
  static set HISCORE_AMOXLIATL(v) { SpriteID.__f_HISCORE_AMOXLIATL = v; SpriteID.__f_HISCORE_AMOXLIATL_done = true; }
  static __f_HISCORE_THE_HUEYCOATL_done = false;
  static get HISCORE_THE_HUEYCOATL() {
    if (!SpriteID.__f_HISCORE_THE_HUEYCOATL_done) { SpriteID.__f_HISCORE_THE_HUEYCOATL_done = true; SpriteID.__f_HISCORE_THE_HUEYCOATL = 5640; }
    return SpriteID.__f_HISCORE_THE_HUEYCOATL;
  }
  static set HISCORE_THE_HUEYCOATL(v) { SpriteID.__f_HISCORE_THE_HUEYCOATL = v; SpriteID.__f_HISCORE_THE_HUEYCOATL_done = true; }
  static __f_HEALTHBAR_BLOOD_MOON_FRONT_90PX_done = false;
  static get HEALTHBAR_BLOOD_MOON_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX = 5644; }
    return SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX;
  }
  static set HEALTHBAR_BLOOD_MOON_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_BLOOD_MOON_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_BLOOD_MOON_BACK_90PX_done = false;
  static get HEALTHBAR_BLOOD_MOON_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX = 5645; }
    return SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX;
  }
  static set HEALTHBAR_BLOOD_MOON_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX = v; SpriteID.__f_HEALTHBAR_BLOOD_MOON_BACK_90PX_done = true; }
  static __f_HEALTHBAR_BLUE_MOON_FRONT_90PX_done = false;
  static get HEALTHBAR_BLUE_MOON_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX = 5646; }
    return SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX;
  }
  static set HEALTHBAR_BLUE_MOON_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_BLUE_MOON_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_BLUE_MOON_BACK_90PX_done = false;
  static get HEALTHBAR_BLUE_MOON_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX = 5647; }
    return SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX;
  }
  static set HEALTHBAR_BLUE_MOON_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX = v; SpriteID.__f_HEALTHBAR_BLUE_MOON_BACK_90PX_done = true; }
  static __f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX_done = false;
  static get HEALTHBAR_ECLIPSE_MOON_FRONT_90PX() {
    if (!SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX_done) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX_done = true; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX = 5648; }
    return SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX;
  }
  static set HEALTHBAR_ECLIPSE_MOON_FRONT_90PX(v) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX = v; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_FRONT_90PX_done = true; }
  static __f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX_done = false;
  static get HEALTHBAR_ECLIPSE_MOON_BACK_90PX() {
    if (!SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX_done) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX_done = true; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX = 5649; }
    return SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX;
  }
  static set HEALTHBAR_ECLIPSE_MOON_BACK_90PX(v) { SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX = v; SpriteID.__f_HEALTHBAR_ECLIPSE_MOON_BACK_90PX_done = true; }
  static __f_HISCORE_CLUE_SCROLL_ALL_done = false;
  static get HISCORE_CLUE_SCROLL_ALL() {
    if (!SpriteID.__f_HISCORE_CLUE_SCROLL_ALL_done) { SpriteID.__f_HISCORE_CLUE_SCROLL_ALL_done = true; SpriteID.__f_HISCORE_CLUE_SCROLL_ALL = 5853; }
    return SpriteID.__f_HISCORE_CLUE_SCROLL_ALL;
  }
  static set HISCORE_CLUE_SCROLL_ALL(v) { SpriteID.__f_HISCORE_CLUE_SCROLL_ALL = v; SpriteID.__f_HISCORE_CLUE_SCROLL_ALL_done = true; }
  static __f_HISCORE_BOUNTY_HUNTER_HUNTER_done = false;
  static get HISCORE_BOUNTY_HUNTER_HUNTER() {
    if (!SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER_done) { SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER_done = true; SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER = 5854; }
    return SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER;
  }
  static set HISCORE_BOUNTY_HUNTER_HUNTER(v) { SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER = v; SpriteID.__f_HISCORE_BOUNTY_HUNTER_HUNTER_done = true; }
  static __f_HISCORE_BOUNTY_HUNTER_ROGUE_done = false;
  static get HISCORE_BOUNTY_HUNTER_ROGUE() {
    if (!SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE_done) { SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE_done = true; SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE = 5855; }
    return SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE;
  }
  static set HISCORE_BOUNTY_HUNTER_ROGUE(v) { SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE = v; SpriteID.__f_HISCORE_BOUNTY_HUNTER_ROGUE_done = true; }
  static __f_HISCORE_LAST_MAN_STANDING_done = false;
  static get HISCORE_LAST_MAN_STANDING() {
    if (!SpriteID.__f_HISCORE_LAST_MAN_STANDING_done) { SpriteID.__f_HISCORE_LAST_MAN_STANDING_done = true; SpriteID.__f_HISCORE_LAST_MAN_STANDING = 5856; }
    return SpriteID.__f_HISCORE_LAST_MAN_STANDING;
  }
  static set HISCORE_LAST_MAN_STANDING(v) { SpriteID.__f_HISCORE_LAST_MAN_STANDING = v; SpriteID.__f_HISCORE_LAST_MAN_STANDING_done = true; }
  static __f_HISCORE_LEAGUE_POINTS_done = false;
  static get HISCORE_LEAGUE_POINTS() {
    if (!SpriteID.__f_HISCORE_LEAGUE_POINTS_done) { SpriteID.__f_HISCORE_LEAGUE_POINTS_done = true; SpriteID.__f_HISCORE_LEAGUE_POINTS = 5857; }
    return SpriteID.__f_HISCORE_LEAGUE_POINTS;
  }
  static set HISCORE_LEAGUE_POINTS(v) { SpriteID.__f_HISCORE_LEAGUE_POINTS = v; SpriteID.__f_HISCORE_LEAGUE_POINTS_done = true; }
  static __f_HISCORE_SOUL_WARS_ZEAL_done = false;
  static get HISCORE_SOUL_WARS_ZEAL() {
    if (!SpriteID.__f_HISCORE_SOUL_WARS_ZEAL_done) { SpriteID.__f_HISCORE_SOUL_WARS_ZEAL_done = true; SpriteID.__f_HISCORE_SOUL_WARS_ZEAL = 5858; }
    return SpriteID.__f_HISCORE_SOUL_WARS_ZEAL;
  }
  static set HISCORE_SOUL_WARS_ZEAL(v) { SpriteID.__f_HISCORE_SOUL_WARS_ZEAL = v; SpriteID.__f_HISCORE_SOUL_WARS_ZEAL_done = true; }
  static __f_HISCORE_PVP_ARENA_RANK_done = false;
  static get HISCORE_PVP_ARENA_RANK() {
    if (!SpriteID.__f_HISCORE_PVP_ARENA_RANK_done) { SpriteID.__f_HISCORE_PVP_ARENA_RANK_done = true; SpriteID.__f_HISCORE_PVP_ARENA_RANK = 5859; }
    return SpriteID.__f_HISCORE_PVP_ARENA_RANK;
  }
  static set HISCORE_PVP_ARENA_RANK(v) { SpriteID.__f_HISCORE_PVP_ARENA_RANK = v; SpriteID.__f_HISCORE_PVP_ARENA_RANK_done = true; }
  static __f_HISCORE_RIFTS_CLOSED_done = false;
  static get HISCORE_RIFTS_CLOSED() {
    if (!SpriteID.__f_HISCORE_RIFTS_CLOSED_done) { SpriteID.__f_HISCORE_RIFTS_CLOSED_done = true; SpriteID.__f_HISCORE_RIFTS_CLOSED = 5860; }
    return SpriteID.__f_HISCORE_RIFTS_CLOSED;
  }
  static set HISCORE_RIFTS_CLOSED(v) { SpriteID.__f_HISCORE_RIFTS_CLOSED = v; SpriteID.__f_HISCORE_RIFTS_CLOSED_done = true; }
  static __f_HISCORE_DEADMAN_POINTS_done = false;
  static get HISCORE_DEADMAN_POINTS() {
    if (!SpriteID.__f_HISCORE_DEADMAN_POINTS_done) { SpriteID.__f_HISCORE_DEADMAN_POINTS_done = true; SpriteID.__f_HISCORE_DEADMAN_POINTS = 5861; }
    return SpriteID.__f_HISCORE_DEADMAN_POINTS;
  }
  static set HISCORE_DEADMAN_POINTS(v) { SpriteID.__f_HISCORE_DEADMAN_POINTS = v; SpriteID.__f_HISCORE_DEADMAN_POINTS_done = true; }
  static __f_HISCORE_COLOSSEUM_GLORY_done = false;
  static get HISCORE_COLOSSEUM_GLORY() {
    if (!SpriteID.__f_HISCORE_COLOSSEUM_GLORY_done) { SpriteID.__f_HISCORE_COLOSSEUM_GLORY_done = true; SpriteID.__f_HISCORE_COLOSSEUM_GLORY = 5862; }
    return SpriteID.__f_HISCORE_COLOSSEUM_GLORY;
  }
  static set HISCORE_COLOSSEUM_GLORY(v) { SpriteID.__f_HISCORE_COLOSSEUM_GLORY = v; SpriteID.__f_HISCORE_COLOSSEUM_GLORY_done = true; }
  static __f_HEALTHBAR_LAST_STAND_FRONT_done = false;
  static get HEALTHBAR_LAST_STAND_FRONT() {
    if (!SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT_done) { SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT_done = true; SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT = 5863; }
    return SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT;
  }
  static set HEALTHBAR_LAST_STAND_FRONT(v) { SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT = v; SpriteID.__f_HEALTHBAR_LAST_STAND_FRONT_done = true; }
  static __f_HEALTHBAR_LAST_STAND_BACK_done = false;
  static get HEALTHBAR_LAST_STAND_BACK() {
    if (!SpriteID.__f_HEALTHBAR_LAST_STAND_BACK_done) { SpriteID.__f_HEALTHBAR_LAST_STAND_BACK_done = true; SpriteID.__f_HEALTHBAR_LAST_STAND_BACK = 5864; }
    return SpriteID.__f_HEALTHBAR_LAST_STAND_BACK;
  }
  static set HEALTHBAR_LAST_STAND_BACK(v) { SpriteID.__f_HEALTHBAR_LAST_STAND_BACK = v; SpriteID.__f_HEALTHBAR_LAST_STAND_BACK_done = true; }
  static __f_HISCORE_ROYAL_TITANS_done = false;
  static get HISCORE_ROYAL_TITANS() {
    if (!SpriteID.__f_HISCORE_ROYAL_TITANS_done) { SpriteID.__f_HISCORE_ROYAL_TITANS_done = true; SpriteID.__f_HISCORE_ROYAL_TITANS = 6345; }
    return SpriteID.__f_HISCORE_ROYAL_TITANS;
  }
  static set HISCORE_ROYAL_TITANS(v) { SpriteID.__f_HISCORE_ROYAL_TITANS = v; SpriteID.__f_HISCORE_ROYAL_TITANS_done = true; }
  static __f_HISCORE_YAMA_done = false;
  static get HISCORE_YAMA() {
    if (!SpriteID.__f_HISCORE_YAMA_done) { SpriteID.__f_HISCORE_YAMA_done = true; SpriteID.__f_HISCORE_YAMA = 6346; }
    return SpriteID.__f_HISCORE_YAMA;
  }
  static set HISCORE_YAMA(v) { SpriteID.__f_HISCORE_YAMA = v; SpriteID.__f_HISCORE_YAMA_done = true; }
  static __f_HISCORE_COLLECTIONS_LOGGED_done = false;
  static get HISCORE_COLLECTIONS_LOGGED() {
    if (!SpriteID.__f_HISCORE_COLLECTIONS_LOGGED_done) { SpriteID.__f_HISCORE_COLLECTIONS_LOGGED_done = true; SpriteID.__f_HISCORE_COLLECTIONS_LOGGED = 6390; }
    return SpriteID.__f_HISCORE_COLLECTIONS_LOGGED;
  }
  static set HISCORE_COLLECTIONS_LOGGED(v) { SpriteID.__f_HISCORE_COLLECTIONS_LOGGED = v; SpriteID.__f_HISCORE_COLLECTIONS_LOGGED_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteID.__clinitDone) return;
    SpriteID.__clinitDone = true;
  }

}

