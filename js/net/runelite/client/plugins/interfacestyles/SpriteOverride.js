import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skin } from './Skin.js';

export class SpriteOverride {
  static TAB_COMBAT = Object.assign(new SpriteOverride(), { __enumName: "TAB_COMBAT" });
  static TAB_STATS = Object.assign(new SpriteOverride(), { __enumName: "TAB_STATS" });
  static TAB_QUESTS = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS" });
  static TAB_QUESTS_PURPLE_KOUREND_1299 = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS_PURPLE_KOUREND_1299" });
  static TAB_QUESTS_RED_MINIGAMES = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS_RED_MINIGAMES" });
  static TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES" });
  static TAB_QUESTS_BROWN_CHARACTER_SUMMARY = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS_BROWN_CHARACTER_SUMMARY" });
  static TAB_QUESTS_ORANGE_ADVENTURE_PATHS = Object.assign(new SpriteOverride(), { __enumName: "TAB_QUESTS_ORANGE_ADVENTURE_PATHS" });
  static TAB_INVENTORY = Object.assign(new SpriteOverride(), { __enumName: "TAB_INVENTORY" });
  static TAB_EQUIPMENT = Object.assign(new SpriteOverride(), { __enumName: "TAB_EQUIPMENT" });
  static TAB_PRAYER = Object.assign(new SpriteOverride(), { __enumName: "TAB_PRAYER" });
  static TAB_MAGIC = Object.assign(new SpriteOverride(), { __enumName: "TAB_MAGIC" });
  static TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS = Object.assign(new SpriteOverride(), { __enumName: "TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS" });
  static TAB_MAGIC_SPELLBOOK_LUNAR = Object.assign(new SpriteOverride(), { __enumName: "TAB_MAGIC_SPELLBOOK_LUNAR" });
  static TAB_MAGIC_SPELLBOOK_ARCEUUS = Object.assign(new SpriteOverride(), { __enumName: "TAB_MAGIC_SPELLBOOK_ARCEUUS" });
  static TAB_CLAN_CHAT = Object.assign(new SpriteOverride(), { __enumName: "TAB_CLAN_CHAT" });
  static TAB_FRIENDS = Object.assign(new SpriteOverride(), { __enumName: "TAB_FRIENDS" });
  static TAB_IGNORES = Object.assign(new SpriteOverride(), { __enumName: "TAB_IGNORES" });
  static TAB_LOGOUT = Object.assign(new SpriteOverride(), { __enumName: "TAB_LOGOUT" });
  static TAB_OPTIONS = Object.assign(new SpriteOverride(), { __enumName: "TAB_OPTIONS" });
  static TAB_EMOTES = Object.assign(new SpriteOverride(), { __enumName: "TAB_EMOTES" });
  static TAB_MUSIC = Object.assign(new SpriteOverride(), { __enumName: "TAB_MUSIC" });
  static TAB_CHATBOX = Object.assign(new SpriteOverride(), { __enumName: "TAB_CHATBOX" });
  static QUESTS_PAGE_ICON_CHARACTER_SUMMARY = Object.assign(new SpriteOverride(), { __enumName: "QUESTS_PAGE_ICON_CHARACTER_SUMMARY" });
  static QUESTS_PAGE_ICON_QUESTS = Object.assign(new SpriteOverride(), { __enumName: "QUESTS_PAGE_ICON_QUESTS" });
  static QUESTS_PAGE_ICON_ACHIEVEMENT_DIARIES = Object.assign(new SpriteOverride(), { __enumName: "QUESTS_PAGE_ICON_ACHIEVEMENT_DIARIES" });
  static QUESTS_PAGE_ICON_KOUREND_FAVOUR = Object.assign(new SpriteOverride(), { __enumName: "QUESTS_PAGE_ICON_KOUREND_FAVOUR" });
  static QUESTS_PAGE_ICON_ADVENTURE_PATHS = Object.assign(new SpriteOverride(), { __enumName: "QUESTS_PAGE_ICON_ADVENTURE_PATHS" });
  static BUTTON_FRIENDS = Object.assign(new SpriteOverride(), { __enumName: "BUTTON_FRIENDS" });
  static BUTTON_IGNORES = Object.assign(new SpriteOverride(), { __enumName: "BUTTON_IGNORES" });
  static SKILL_ATTACK = Object.assign(new SpriteOverride(), { __enumName: "SKILL_ATTACK" });
  static SKILL_STRENGTH = Object.assign(new SpriteOverride(), { __enumName: "SKILL_STRENGTH" });
  static SKILL_DEFENCE = Object.assign(new SpriteOverride(), { __enumName: "SKILL_DEFENCE" });
  static SKILL_RANGED = Object.assign(new SpriteOverride(), { __enumName: "SKILL_RANGED" });
  static SKILL_PRAYER = Object.assign(new SpriteOverride(), { __enumName: "SKILL_PRAYER" });
  static SKILL_MAGIC = Object.assign(new SpriteOverride(), { __enumName: "SKILL_MAGIC" });
  static SKILL_HITPOINTS = Object.assign(new SpriteOverride(), { __enumName: "SKILL_HITPOINTS" });
  static SKILL_AGILITY = Object.assign(new SpriteOverride(), { __enumName: "SKILL_AGILITY" });
  static SKILL_HERBLORE = Object.assign(new SpriteOverride(), { __enumName: "SKILL_HERBLORE" });
  static SKILL_THIEVING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_THIEVING" });
  static SKILL_CRAFTING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_CRAFTING" });
  static SKILL_FLETCHING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_FLETCHING" });
  static SKILL_MINING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_MINING" });
  static SKILL_SMITHING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_SMITHING" });
  static SKILL_FISHING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_FISHING" });
  static SKILL_COOKING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_COOKING" });
  static SKILL_FIREMAKING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_FIREMAKING" });
  static SKILL_WOODCUTTING = Object.assign(new SpriteOverride(), { __enumName: "SKILL_WOODCUTTING" });
  static SKILL_RUNECRAFT = Object.assign(new SpriteOverride(), { __enumName: "SKILL_RUNECRAFT" });
  static SKILL_SLAYER = Object.assign(new SpriteOverride(), { __enumName: "SKILL_SLAYER" });
  static SKILL_HUNTER = Object.assign(new SpriteOverride(), { __enumName: "SKILL_HUNTER" });
  static SKILL_CONSTRUCTION = Object.assign(new SpriteOverride(), { __enumName: "SKILL_CONSTRUCTION" });
  static GLOW_ATTACK = Object.assign(new SpriteOverride(), { __enumName: "GLOW_ATTACK" });
  static GLOW_STRENGTH = Object.assign(new SpriteOverride(), { __enumName: "GLOW_STRENGTH" });
  static GLOW_DEFENCE = Object.assign(new SpriteOverride(), { __enumName: "GLOW_DEFENCE" });
  static GLOW_RANGED = Object.assign(new SpriteOverride(), { __enumName: "GLOW_RANGED" });
  static GLOW_MAGIC = Object.assign(new SpriteOverride(), { __enumName: "GLOW_MAGIC" });
  static GLOW_HITPOINTS = Object.assign(new SpriteOverride(), { __enumName: "GLOW_HITPOINTS" });
  static GLOW_AGILITY = Object.assign(new SpriteOverride(), { __enumName: "GLOW_AGILITY" });
  static GLOW_HERBLORE = Object.assign(new SpriteOverride(), { __enumName: "GLOW_HERBLORE" });
  static GLOW_THIEVING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_THIEVING" });
  static GLOW_CRAFTING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_CRAFTING" });
  static GLOW_FLETCHING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_FLETCHING" });
  static GLOW_MINING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_MINING" });
  static GLOW_SMITHING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_SMITHING" });
  static GLOW_FISHING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_FISHING" });
  static GLOW_COOKING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_COOKING" });
  static GLOW_FIREMAKING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_FIREMAKING" });
  static GLOW_WOODCUTTING = Object.assign(new SpriteOverride(), { __enumName: "GLOW_WOODCUTTING" });
  static GLOW_RUNECRAFT = Object.assign(new SpriteOverride(), { __enumName: "GLOW_RUNECRAFT" });
  static GLOW_SLAYER = Object.assign(new SpriteOverride(), { __enumName: "GLOW_SLAYER" });
  static GLOW_HUNTER = Object.assign(new SpriteOverride(), { __enumName: "GLOW_HUNTER" });
  static GLOW_CONSTRUCTION = Object.assign(new SpriteOverride(), { __enumName: "GLOW_CONSTRUCTION" });
  static COMPASS = Object.assign(new SpriteOverride(), { __enumName: "COMPASS" });
  static WINDOW_CLOSE_BUTTON_RED_X = Object.assign(new SpriteOverride(), { __enumName: "WINDOW_CLOSE_BUTTON_RED_X" });
  static WINDOW_CLOSE_BUTTON_RED_X_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "WINDOW_CLOSE_BUTTON_RED_X_HOVERED" });
  static WINDOW_CLOSE_BUTTON_BROWN_X = Object.assign(new SpriteOverride(), { __enumName: "WINDOW_CLOSE_BUTTON_BROWN_X" });
  static WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED" });
  static MINIMAP_ORB_FRAME = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_FRAME" });
  static MINIMAP_ORB_FRAME_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_FRAME_HOVERED" });
  static MINIMAP_ORB_XP = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_XP" });
  static MINIMAP_ORB_XP_ACTIVATED = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_XP_ACTIVATED" });
  static MINIMAP_ORB_XP_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_XP_HOVERED" });
  static MINIMAP_ORB_XP_ACTIVATED_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_XP_ACTIVATED_HOVERED" });
  static MINIMAP_ORB_WORLD_MAP_FRAME = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_WORLD_MAP_FRAME" });
  static MINIMAP_ORB_WORLD_MAP_PLANET = Object.assign(new SpriteOverride(), { __enumName: "MINIMAP_ORB_WORLD_MAP_PLANET" });
  static CHATBOX_BUTTONS_BACKGROUND_STONES = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTONS_BACKGROUND_STONES" });
  static CHATBOX_BUTTON = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTON" });
  static CHATBOX_BUTTON_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTON_HOVERED" });
  static CHATBOX_BUTTON_NEW_MESSAGES = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTON_NEW_MESSAGES" });
  static CHATBOX_BUTTON_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTON_SELECTED" });
  static CHATBOX_BUTTON_SELECTED_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_BUTTON_SELECTED_HOVERED" });
  static CHATBOX_REPORT_BUTTON = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_REPORT_BUTTON" });
  static CHATBOX_REPORT_BUTTON_HOVERED = Object.assign(new SpriteOverride(), { __enumName: "CHATBOX_REPORT_BUTTON_HOVERED" });
  static SCROLLBAR_ARROW_UP = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_ARROW_UP" });
  static SCROLLBAR_ARROW_DOWN = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_ARROW_DOWN" });
  static SCROLLBAR_THUMB_TOP = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_THUMB_TOP" });
  static SCROLLBAR_THUMB_MIDDLE = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_THUMB_MIDDLE" });
  static SCROLLBAR_THUMB_BOTTOM = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_THUMB_BOTTOM" });
  static SCROLLBAR_THUMB_MIDDLE_DARK = Object.assign(new SpriteOverride(), { __enumName: "SCROLLBAR_THUMB_MIDDLE_DARK" });
  static TAB_STONE_TOP_LEFT_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "TAB_STONE_TOP_LEFT_SELECTED" });
  static TAB_STONE_TOP_RIGHT_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "TAB_STONE_TOP_RIGHT_SELECTED" });
  static TAB_STONE_BOTTOM_LEFT_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "TAB_STONE_BOTTOM_LEFT_SELECTED" });
  static TAB_STONE_BOTTOM_RIGHT_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "TAB_STONE_BOTTOM_RIGHT_SELECTED" });
  static TAB_STONE_MIDDLE_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "TAB_STONE_MIDDLE_SELECTED" });
  static FIXED_MODE_SIDE_PANEL_BACKGROUND = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_SIDE_PANEL_BACKGROUND" });
  static FIXED_MODE_TABS_ROW_BOTTOM = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_TABS_ROW_BOTTOM" });
  static OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER = Object.assign(new SpriteOverride(), { __enumName: "OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER" });
  static OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER = Object.assign(new SpriteOverride(), { __enumName: "OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER" });
  static OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT = Object.assign(new SpriteOverride(), { __enumName: "OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT" });
  static FIXED_MODE_TABS_TOP_ROW = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_TABS_TOP_ROW" });
  static FIXED_MODE_MINIMAP_LEFT_EDGE = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_MINIMAP_LEFT_EDGE" });
  static FIXED_MODE_MINIMAP_RIGHT_EDGE = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_MINIMAP_RIGHT_EDGE" });
  static FIXED_MODE_WINDOW_FRAME_EDGE_TOP = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_WINDOW_FRAME_EDGE_TOP" });
  static FIXED_MODE_MINIMAP_AND_COMPASS_FRAME = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_MINIMAP_AND_COMPASS_FRAME" });
  static FIXED_MODE_MINIMAP_FRAME_BOTTOM = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_MINIMAP_FRAME_BOTTOM" });
  static FIXED_MODE_TOP_RIGHT_CORNER = Object.assign(new SpriteOverride(), { __enumName: "FIXED_MODE_TOP_RIGHT_CORNER" });
  static RESIZEABLE_MODE_TABS_TOP_ROW = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_TABS_TOP_ROW" });
  static RESIZEABLE_MODE_TABS_BOTTOM_ROW = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_TABS_BOTTOM_ROW" });
  static RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT" });
  static RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT" });
  static RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME" });
  static RESIZEABLE_MODE_TAB_STONE_MIDDLE = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_TAB_STONE_MIDDLE" });
  static RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED = Object.assign(new SpriteOverride(), { __enumName: "RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED" });
  name() { return this.__enumName; }
  static values() { return [SpriteOverride.TAB_COMBAT, SpriteOverride.TAB_STATS, SpriteOverride.TAB_QUESTS, SpriteOverride.TAB_QUESTS_PURPLE_KOUREND_1299, SpriteOverride.TAB_QUESTS_RED_MINIGAMES, SpriteOverride.TAB_QUESTS_GREEN_ACHIEVEMENT_DIARIES, SpriteOverride.TAB_QUESTS_BROWN_CHARACTER_SUMMARY, SpriteOverride.TAB_QUESTS_ORANGE_ADVENTURE_PATHS, SpriteOverride.TAB_INVENTORY, SpriteOverride.TAB_EQUIPMENT, SpriteOverride.TAB_PRAYER, SpriteOverride.TAB_MAGIC, SpriteOverride.TAB_MAGIC_SPELLBOOK_ANCIENT_MAGICKS, SpriteOverride.TAB_MAGIC_SPELLBOOK_LUNAR, SpriteOverride.TAB_MAGIC_SPELLBOOK_ARCEUUS, SpriteOverride.TAB_CLAN_CHAT, SpriteOverride.TAB_FRIENDS, SpriteOverride.TAB_IGNORES, SpriteOverride.TAB_LOGOUT, SpriteOverride.TAB_OPTIONS, SpriteOverride.TAB_EMOTES, SpriteOverride.TAB_MUSIC, SpriteOverride.TAB_CHATBOX, SpriteOverride.QUESTS_PAGE_ICON_CHARACTER_SUMMARY, SpriteOverride.QUESTS_PAGE_ICON_QUESTS, SpriteOverride.QUESTS_PAGE_ICON_ACHIEVEMENT_DIARIES, SpriteOverride.QUESTS_PAGE_ICON_KOUREND_FAVOUR, SpriteOverride.QUESTS_PAGE_ICON_ADVENTURE_PATHS, SpriteOverride.BUTTON_FRIENDS, SpriteOverride.BUTTON_IGNORES, SpriteOverride.SKILL_ATTACK, SpriteOverride.SKILL_STRENGTH, SpriteOverride.SKILL_DEFENCE, SpriteOverride.SKILL_RANGED, SpriteOverride.SKILL_PRAYER, SpriteOverride.SKILL_MAGIC, SpriteOverride.SKILL_HITPOINTS, SpriteOverride.SKILL_AGILITY, SpriteOverride.SKILL_HERBLORE, SpriteOverride.SKILL_THIEVING, SpriteOverride.SKILL_CRAFTING, SpriteOverride.SKILL_FLETCHING, SpriteOverride.SKILL_MINING, SpriteOverride.SKILL_SMITHING, SpriteOverride.SKILL_FISHING, SpriteOverride.SKILL_COOKING, SpriteOverride.SKILL_FIREMAKING, SpriteOverride.SKILL_WOODCUTTING, SpriteOverride.SKILL_RUNECRAFT, SpriteOverride.SKILL_SLAYER, SpriteOverride.SKILL_HUNTER, SpriteOverride.SKILL_CONSTRUCTION, SpriteOverride.GLOW_ATTACK, SpriteOverride.GLOW_STRENGTH, SpriteOverride.GLOW_DEFENCE, SpriteOverride.GLOW_RANGED, SpriteOverride.GLOW_MAGIC, SpriteOverride.GLOW_HITPOINTS, SpriteOverride.GLOW_AGILITY, SpriteOverride.GLOW_HERBLORE, SpriteOverride.GLOW_THIEVING, SpriteOverride.GLOW_CRAFTING, SpriteOverride.GLOW_FLETCHING, SpriteOverride.GLOW_MINING, SpriteOverride.GLOW_SMITHING, SpriteOverride.GLOW_FISHING, SpriteOverride.GLOW_COOKING, SpriteOverride.GLOW_FIREMAKING, SpriteOverride.GLOW_WOODCUTTING, SpriteOverride.GLOW_RUNECRAFT, SpriteOverride.GLOW_SLAYER, SpriteOverride.GLOW_HUNTER, SpriteOverride.GLOW_CONSTRUCTION, SpriteOverride.COMPASS, SpriteOverride.WINDOW_CLOSE_BUTTON_RED_X, SpriteOverride.WINDOW_CLOSE_BUTTON_RED_X_HOVERED, SpriteOverride.WINDOW_CLOSE_BUTTON_BROWN_X, SpriteOverride.WINDOW_CLOSE_BUTTON_BROWN_X_HOVERED, SpriteOverride.MINIMAP_ORB_FRAME, SpriteOverride.MINIMAP_ORB_FRAME_HOVERED, SpriteOverride.MINIMAP_ORB_XP, SpriteOverride.MINIMAP_ORB_XP_ACTIVATED, SpriteOverride.MINIMAP_ORB_XP_HOVERED, SpriteOverride.MINIMAP_ORB_XP_ACTIVATED_HOVERED, SpriteOverride.MINIMAP_ORB_WORLD_MAP_FRAME, SpriteOverride.MINIMAP_ORB_WORLD_MAP_PLANET, SpriteOverride.CHATBOX_BUTTONS_BACKGROUND_STONES, SpriteOverride.CHATBOX_BUTTON, SpriteOverride.CHATBOX_BUTTON_HOVERED, SpriteOverride.CHATBOX_BUTTON_NEW_MESSAGES, SpriteOverride.CHATBOX_BUTTON_SELECTED, SpriteOverride.CHATBOX_BUTTON_SELECTED_HOVERED, SpriteOverride.CHATBOX_REPORT_BUTTON, SpriteOverride.CHATBOX_REPORT_BUTTON_HOVERED, SpriteOverride.SCROLLBAR_ARROW_UP, SpriteOverride.SCROLLBAR_ARROW_DOWN, SpriteOverride.SCROLLBAR_THUMB_TOP, SpriteOverride.SCROLLBAR_THUMB_MIDDLE, SpriteOverride.SCROLLBAR_THUMB_BOTTOM, SpriteOverride.SCROLLBAR_THUMB_MIDDLE_DARK, SpriteOverride.TAB_STONE_TOP_LEFT_SELECTED, SpriteOverride.TAB_STONE_TOP_RIGHT_SELECTED, SpriteOverride.TAB_STONE_BOTTOM_LEFT_SELECTED, SpriteOverride.TAB_STONE_BOTTOM_RIGHT_SELECTED, SpriteOverride.TAB_STONE_MIDDLE_SELECTED, SpriteOverride.FIXED_MODE_SIDE_PANEL_BACKGROUND, SpriteOverride.FIXED_MODE_TABS_ROW_BOTTOM, SpriteOverride.OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_UPPER, SpriteOverride.OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_LEFT_LOWER, SpriteOverride.OLD_SCHOOl_MODE_SIDE_PANEL_EDGE_RIGHT, SpriteOverride.FIXED_MODE_TABS_TOP_ROW, SpriteOverride.FIXED_MODE_MINIMAP_LEFT_EDGE, SpriteOverride.FIXED_MODE_MINIMAP_RIGHT_EDGE, SpriteOverride.FIXED_MODE_WINDOW_FRAME_EDGE_TOP, SpriteOverride.FIXED_MODE_MINIMAP_AND_COMPASS_FRAME, SpriteOverride.FIXED_MODE_MINIMAP_FRAME_BOTTOM, SpriteOverride.FIXED_MODE_TOP_RIGHT_CORNER, SpriteOverride.RESIZEABLE_MODE_TABS_TOP_ROW, SpriteOverride.RESIZEABLE_MODE_TABS_BOTTOM_ROW, SpriteOverride.RESIZEABLE_MODE_SIDE_PANEL_EDGE_LEFT, SpriteOverride.RESIZEABLE_MODE_SIDE_PANEL_EDGE_RIGHT, SpriteOverride.RESIZEABLE_MODE_MINIMAP_AND_COMPASS_FRAME, SpriteOverride.RESIZEABLE_MODE_TAB_STONE_MIDDLE, SpriteOverride.RESIZEABLE_MODE_TAB_STONE_MIDDLE_SELECTED]; }

  spriteID = 0;
  skin;

  getSpriteID() {
    return this.spriteID;
  }

  setSpriteID(v) {
    this.spriteID = v;
  }

  getSkin() {
    return this.skin;
  }

  setSkin(v) {
    this.skin = v;
  }

  static __ctorParams = {
    2: [{ type: "int" }, { type: "Skin", ctor: () => Skin }],
  };

  constructor(spriteID, skin) {
    (this.spriteID = spriteID);
    (this.skin = skin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpriteOverride.__clinitDone) return;
    SpriteOverride.__clinitDone = true;
  }

}

