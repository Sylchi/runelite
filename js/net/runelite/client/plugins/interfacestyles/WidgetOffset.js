import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Skin } from './Skin.js';

export class WidgetOffset {
  static RESIZABLE_2010_COMBAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_COMBAT_HIGHLIGHT" });
  static RESIZABLE_2010_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_COMBAT_ICON" });
  static RESIZABLE_2010_SAILING_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_SAILING_ICON" });
  static RESIZABLE_2010_STATS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_STATS_HIGHLIGHT" });
  static RESIZABLE_2010_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_STATS_ICON" });
  static RESIZABLE_2010_QUESTS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_QUESTS_HIGHLIGHT" });
  static RESIZABLE_2010_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_QUESTS_ICON" });
  static RESIZABLE_2010_INVENTORY_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_INVENTORY_HIGHLIGHT" });
  static RESIZABLE_2010_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_INVENTORY_ICON" });
  static RESIZABLE_2010_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_EQUIPMENT_ICON" });
  static RESIZABLE_2010_EQUIPMENT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_EQUIPMENT_HIGHLIGHT" });
  static RESIZABLE_2010_PRAYER_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_PRAYER_HIGHLIGHT" });
  static RESIZABLE_2010_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_PRAYER_ICON" });
  static RESIZABLE_2010_MAGIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_MAGIC_HIGHLIGHT" });
  static RESIZABLE_2010_MAGIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_MAGIC_ICON" });
  static RESIZABLE_2010_FRENDS_CHAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_FRENDS_CHAT_HIGHLIGHT" });
  static RESIZABLE_2010_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_FRIENDS_CHAT_ICON" });
  static RESIZABLE_2010_FRIENDS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_FRIENDS_HIGHLIGHT" });
  static RESIZABLE_2010_FRIENDS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_FRIENDS_ICON" });
  static RESIZABLE_2010_IGNORES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_IGNORES_HIGHLIGHT" });
  static RESIZABLE_2010_IGNORES_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_IGNORES_ICON" });
  static RESIZABLE_2010_LOGOUT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_LOGOUT_HIGHLIGHT" });
  static RESIZABLE_2010_LOGOUT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_LOGOUT_ICON" });
  static RESIZABLE_2010_OPTIONS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_OPTIONS_HIGHLIGHT" });
  static RESIZABLE_2010_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_OPTIONS_ICON" });
  static RESIZABLE_2010_EMOTES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_EMOTES_HIGHLIGHT" });
  static RESIZABLE_2010_EMOTES_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_EMOTES_ICON" });
  static RESIZABLE_2010_MUSIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_MUSIC_HIGHLIGHT" });
  static RESIZABLE_2010_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2010_MUSIC_ICON" });
  static RESIZABLE_BOTTOM_2010_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_COMBAT_ICON" });
  static RESIZABLE_BOTTOM_2010_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_STATS_ICON" });
  static RESIZABLE_BOTTOM_2010_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_QUESTS_ICON" });
  static RESIZABLE_BOTTOM_2010_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_EQUIPMENT_ICON" });
  static RESIZABLE_BOTTOM_2010_PRAYERS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_PRAYERS_ICON" });
  static RESIZABLE_BOTTOM_2010_LOGOUT_BUTTON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_LOGOUT_BUTTON" });
  static RESIZABLE_BOTTOM_2010_MAGIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_MAGIC_ICON" });
  static RESIZABLE_BOTTOM_2010_FRIEND_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_FRIEND_ICON" });
  static RESIZABLE_BOTTOM_2010_FRIEND_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_FRIEND_CHAT_ICON" });
  static RESIZABLE_BOTTOM_2010_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_OPTIONS_ICON" });
  static RESIZABLE_BOTTOM_2010_EMOTES_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_EMOTES_ICON" });
  static RESIZABLE_BOTTOM_2010_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2010_MUSIC_ICON" });
  static FIXED_2010_COMBAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_COMBAT_HIGHLIGHT" });
  static FIXED_2010_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_COMBAT_ICON" });
  static FIXED_2010_SAILING_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_SAILING_ICON" });
  static FIXED_2010_STATS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_STATS_HIGHLIGHT" });
  static FIXED_2010_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_STATS_ICON" });
  static FIXED_2010_QUESTS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_QUESTS_HIGHLIGHT" });
  static FIXED_2010_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_QUESTS_ICON" });
  static FIXED_2010_INVENTORY_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_INVENTORY_HIGHLIGHT" });
  static FIXED_2010_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_INVENTORY_ICON" });
  static FIXED_2010_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_EQUIPMENT_ICON" });
  static FIXED_2010_PRAYER_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_PRAYER_HIGHLIGHT" });
  static FIXED_2010_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_PRAYER_ICON" });
  static FIXED_2010_MAGIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_MAGIC_HIGHLIGHT" });
  static FIXED_2010_MAGIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_MAGIC_ICON" });
  static FIXED_2010_FRIENDS_CHAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_FRIENDS_CHAT_HIGHLIGHT" });
  static FIXED_2010_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_FRIENDS_CHAT_ICON" });
  static FIXED_2010_FRIENDS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_FRIENDS_HIGHLIGHT" });
  static FIXED_2010_FRIENDS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_FRIENDS_ICON" });
  static FIXED_2010_IGNORES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_IGNORES_HIGHLIGHT" });
  static FIXED_2010_IGNORES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_IGNORES_ICON" });
  static FIXED_2010_LOGOUT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_LOGOUT_HIGHLIGHT" });
  static FIXED_2010_LOGOUT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_LOGOUT_ICON" });
  static FIXED_2010_OPTIONS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_OPTIONS_HIGHLIGHT" });
  static FIXED_2010_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_OPTIONS_ICON" });
  static FIXED_2010_EMOTES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_EMOTES_HIGHLIGHT" });
  static FIXED_2010_EMOTES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_EMOTES_ICON" });
  static FIXED_2010_MUSIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_MUSIC_HIGHLIGHT" });
  static FIXED_2010_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2010_MUSIC_ICON" });
  static RESIZABLE_2005_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_COMBAT_ICON" });
  static RESIZABLE_2005_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_QUESTS_ICON" });
  static RESIZABLE_2005_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_FRIENDS_CHAT_ICON" });
  static RESIZABLE_2005_LOGOUT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_LOGOUT_ICON" });
  static RESIZABLE_2005_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_OPTIONS_ICON" });
  static RESIZABLE_2005_EMOTE_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_EMOTE_ICON" });
  static RESIZABLE_2005_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_INVENTORY_ICON" });
  static RESIZABLE_2005_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_EQUIPMENT_ICON" });
  static RESIZABLE_2005_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_MUSIC_ICON" });
  static RESIZABLE_2005_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_PRAYER_ICON" });
  static RESIZABLE_2005_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_STATS_ICON" });
  static RESIZABLE_2005_FRIENDS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_2005_FRIENDS_ICON" });
  static RESIZABLE_BOTTOM_2005_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_INVENTORY_ICON" });
  static RESIZABLE_BOTTOM_2005_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_QUESTS_ICON" });
  static RESIZABLE_BOTTOM_2005_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_EQUIPMENT_ICON" });
  static RESIZABLE_BOTTOM_2005_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_FRIENDS_CHAT_ICON" });
  static RESIZABLE_BOTTOM_2005_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_MUSIC_ICON" });
  static RESIZABLE_BOTTOM_2005_EMOTE_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_EMOTE_ICON" });
  static RESIZABLE_BOTTOM_2005_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_STATS_ICON" });
  static RESIZABLE_BOTTOM_2005_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_PRAYER_ICON" });
  static RESIZABLE_BOTTOM_2005_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "RESIZABLE_BOTTOM_2005_COMBAT_ICON" });
  static FIXED_2005_ROOT_INTERFACE_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_ROOT_INTERFACE_CONTAINER" });
  static FIXED_2005_INTERFACE_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_INTERFACE_CONTAINER" });
  static FIXED_2005_BANK_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_BANK_CONTAINER" });
  static FIXED_2005_COMBAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_COMBAT_HIGHLIGHT" });
  static FIXED_2005_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_COMBAT_ICON" });
  static FIXED_2005_SAILING_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_SAILING_ICON" });
  static FIXED_2005_STATS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_STATS_HIGHLIGHT" });
  static FIXED_2005_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_STATS_ICON" });
  static FIXED_2005_QUESTS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_QUESTS_HIGHLIGHT" });
  static FIXED_2005_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_QUESTS_ICON" });
  static FIXED_2005_INVENTORY_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_INVENTORY_HIGHLIGHT" });
  static FIXED_2005_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_INVENTORY_ICON" });
  static FIXED_2005_EQUIPMENT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_EQUIPMENT_HIGHLIGHT" });
  static FIXED_2005_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_EQUIPMENT_ICON" });
  static FIXED_2005_PRAYER_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_PRAYER_HIGHLIGHT" });
  static FIXED_2005_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_PRAYER_ICON" });
  static FIXED_2005_MAGIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_MAGIC_HIGHLIGHT" });
  static FIXED_2005_MAGIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_MAGIC_ICON" });
  static FIXED_2005_FRIENDS_CHAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_FRIENDS_CHAT_HIGHLIGHT" });
  static FIXED_2005_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_FRIENDS_CHAT_ICON" });
  static FIXED_2005_FRIENDS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_FRIENDS_HIGHLIGHT" });
  static FIXED_2005_FRIENDS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_FRIENDS_ICON" });
  static FIXED_2005_IGNORES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_IGNORES_HIGHLIGHT" });
  static FIXED_2005_IGNORES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_IGNORES_ICON" });
  static FIXED_2005_LOGOUT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_LOGOUT_HIGHLIGHT" });
  static FIXED_2005_LOGOUT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_LOGOUT_ICON" });
  static FIXED_2005_OPTIONS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_OPTIONS_HIGHLIGHT" });
  static FIXED_2005_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_OPTIONS_ICON" });
  static FIXED_2005_EMOTES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_EMOTES_HIGHLIGHT" });
  static FIXED_2005_EMOTES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_EMOTES_ICON" });
  static FIXED_2005_MUSIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_MUSIC_HIGHLIGHT" });
  static FIXED_2005_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2005_MUSIC_ICON" });
  static FIXED_2006_ROOT_INTERFACE_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_ROOT_INTERFACE_CONTAINER" });
  static FIXED_2006_INTERFACE_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_INTERFACE_CONTAINER" });
  static FIXED_2006_BANK_CONTAINER = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_BANK_CONTAINER" });
  static FIXED_2006_COMBAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_COMBAT_HIGHLIGHT" });
  static FIXED_2006_COMBAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_COMBAT_ICON" });
  static FIXED_2006_SAILING_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_SAILING_ICON" });
  static FIXED_2006_STATS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_STATS_HIGHLIGHT" });
  static FIXED_2006_STATS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_STATS_ICON" });
  static FIXED_2006_QUESTS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_QUESTS_HIGHLIGHT" });
  static FIXED_2006_QUESTS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_QUESTS_ICON" });
  static FIXED_2006_INVENTORY_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_INVENTORY_HIGHLIGHT" });
  static FIXED_2006_INVENTORY_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_INVENTORY_ICON" });
  static FIXED_2006_EQUIPMENT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_EQUIPMENT_HIGHLIGHT" });
  static FIXED_2006_EQUIPMENT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_EQUIPMENT_ICON" });
  static FIXED_2006_PRAYER_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_PRAYER_HIGHLIGHT" });
  static FIXED_2006_PRAYER_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_PRAYER_ICON" });
  static FIXED_2006_MAGIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_MAGIC_HIGHLIGHT" });
  static FIXED_2006_MAGIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_MAGIC_ICON" });
  static FIXED_2006_FRIENDS_CHAT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_FRIENDS_CHAT_HIGHLIGHT" });
  static FIXED_2006_FRIENDS_CHAT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_FRIENDS_CHAT_ICON" });
  static FIXED_2006_FRIENDS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_FRIENDS_HIGHLIGHT" });
  static FIXED_2006_FRIENDS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_FRIENDS_ICON" });
  static FIXED_2006_IGNORES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_IGNORES_HIGHLIGHT" });
  static FIXED_2006_IGNORES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_IGNORES_ICON" });
  static FIXED_2006_LOGOUT_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_LOGOUT_HIGHLIGHT" });
  static FIXED_2006_LOGOUT_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_LOGOUT_ICON" });
  static FIXED_2006_OPTIONS_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_OPTIONS_HIGHLIGHT" });
  static FIXED_2006_OPTIONS_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_OPTIONS_ICON" });
  static FIXED_2006_EMOTES_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_EMOTES_HIGHLIGHT" });
  static FIXED_2006_EMOTES_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_EMOTES_ICON" });
  static FIXED_2006_MUSIC_HIGHLIGHT = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_MUSIC_HIGHLIGHT" });
  static FIXED_2006_MUSIC_ICON = Object.assign(new WidgetOffset(), { __enumName: "FIXED_2006_MUSIC_ICON" });
  name() { return this.__enumName; }
  static values() { return [WidgetOffset.RESIZABLE_2010_COMBAT_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_COMBAT_ICON, WidgetOffset.RESIZABLE_2010_SAILING_ICON, WidgetOffset.RESIZABLE_2010_STATS_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_STATS_ICON, WidgetOffset.RESIZABLE_2010_QUESTS_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_QUESTS_ICON, WidgetOffset.RESIZABLE_2010_INVENTORY_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_INVENTORY_ICON, WidgetOffset.RESIZABLE_2010_EQUIPMENT_ICON, WidgetOffset.RESIZABLE_2010_EQUIPMENT_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_PRAYER_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_PRAYER_ICON, WidgetOffset.RESIZABLE_2010_MAGIC_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_MAGIC_ICON, WidgetOffset.RESIZABLE_2010_FRENDS_CHAT_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_FRIENDS_CHAT_ICON, WidgetOffset.RESIZABLE_2010_FRIENDS_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_FRIENDS_ICON, WidgetOffset.RESIZABLE_2010_IGNORES_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_IGNORES_ICON, WidgetOffset.RESIZABLE_2010_LOGOUT_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_LOGOUT_ICON, WidgetOffset.RESIZABLE_2010_OPTIONS_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_OPTIONS_ICON, WidgetOffset.RESIZABLE_2010_EMOTES_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_EMOTES_ICON, WidgetOffset.RESIZABLE_2010_MUSIC_HIGHLIGHT, WidgetOffset.RESIZABLE_2010_MUSIC_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_COMBAT_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_STATS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_QUESTS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_EQUIPMENT_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_PRAYERS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_LOGOUT_BUTTON, WidgetOffset.RESIZABLE_BOTTOM_2010_MAGIC_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_FRIEND_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_FRIEND_CHAT_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_OPTIONS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_EMOTES_ICON, WidgetOffset.RESIZABLE_BOTTOM_2010_MUSIC_ICON, WidgetOffset.FIXED_2010_COMBAT_HIGHLIGHT, WidgetOffset.FIXED_2010_COMBAT_ICON, WidgetOffset.FIXED_2010_SAILING_ICON, WidgetOffset.FIXED_2010_STATS_HIGHLIGHT, WidgetOffset.FIXED_2010_STATS_ICON, WidgetOffset.FIXED_2010_QUESTS_HIGHLIGHT, WidgetOffset.FIXED_2010_QUESTS_ICON, WidgetOffset.FIXED_2010_INVENTORY_HIGHLIGHT, WidgetOffset.FIXED_2010_INVENTORY_ICON, WidgetOffset.FIXED_2010_EQUIPMENT_ICON, WidgetOffset.FIXED_2010_PRAYER_HIGHLIGHT, WidgetOffset.FIXED_2010_PRAYER_ICON, WidgetOffset.FIXED_2010_MAGIC_HIGHLIGHT, WidgetOffset.FIXED_2010_MAGIC_ICON, WidgetOffset.FIXED_2010_FRIENDS_CHAT_HIGHLIGHT, WidgetOffset.FIXED_2010_FRIENDS_CHAT_ICON, WidgetOffset.FIXED_2010_FRIENDS_HIGHLIGHT, WidgetOffset.FIXED_2010_FRIENDS_ICON, WidgetOffset.FIXED_2010_IGNORES_HIGHLIGHT, WidgetOffset.FIXED_2010_IGNORES_ICON, WidgetOffset.FIXED_2010_LOGOUT_HIGHLIGHT, WidgetOffset.FIXED_2010_LOGOUT_ICON, WidgetOffset.FIXED_2010_OPTIONS_HIGHLIGHT, WidgetOffset.FIXED_2010_OPTIONS_ICON, WidgetOffset.FIXED_2010_EMOTES_HIGHLIGHT, WidgetOffset.FIXED_2010_EMOTES_ICON, WidgetOffset.FIXED_2010_MUSIC_HIGHLIGHT, WidgetOffset.FIXED_2010_MUSIC_ICON, WidgetOffset.RESIZABLE_2005_COMBAT_ICON, WidgetOffset.RESIZABLE_2005_QUESTS_ICON, WidgetOffset.RESIZABLE_2005_FRIENDS_CHAT_ICON, WidgetOffset.RESIZABLE_2005_LOGOUT_ICON, WidgetOffset.RESIZABLE_2005_OPTIONS_ICON, WidgetOffset.RESIZABLE_2005_EMOTE_ICON, WidgetOffset.RESIZABLE_2005_INVENTORY_ICON, WidgetOffset.RESIZABLE_2005_EQUIPMENT_ICON, WidgetOffset.RESIZABLE_2005_MUSIC_ICON, WidgetOffset.RESIZABLE_2005_PRAYER_ICON, WidgetOffset.RESIZABLE_2005_STATS_ICON, WidgetOffset.RESIZABLE_2005_FRIENDS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_INVENTORY_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_QUESTS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_EQUIPMENT_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_FRIENDS_CHAT_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_MUSIC_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_EMOTE_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_STATS_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_PRAYER_ICON, WidgetOffset.RESIZABLE_BOTTOM_2005_COMBAT_ICON, WidgetOffset.FIXED_2005_ROOT_INTERFACE_CONTAINER, WidgetOffset.FIXED_2005_INTERFACE_CONTAINER, WidgetOffset.FIXED_2005_BANK_CONTAINER, WidgetOffset.FIXED_2005_COMBAT_HIGHLIGHT, WidgetOffset.FIXED_2005_COMBAT_ICON, WidgetOffset.FIXED_2005_SAILING_ICON, WidgetOffset.FIXED_2005_STATS_HIGHLIGHT, WidgetOffset.FIXED_2005_STATS_ICON, WidgetOffset.FIXED_2005_QUESTS_HIGHLIGHT, WidgetOffset.FIXED_2005_QUESTS_ICON, WidgetOffset.FIXED_2005_INVENTORY_HIGHLIGHT, WidgetOffset.FIXED_2005_INVENTORY_ICON, WidgetOffset.FIXED_2005_EQUIPMENT_HIGHLIGHT, WidgetOffset.FIXED_2005_EQUIPMENT_ICON, WidgetOffset.FIXED_2005_PRAYER_HIGHLIGHT, WidgetOffset.FIXED_2005_PRAYER_ICON, WidgetOffset.FIXED_2005_MAGIC_HIGHLIGHT, WidgetOffset.FIXED_2005_MAGIC_ICON, WidgetOffset.FIXED_2005_FRIENDS_CHAT_HIGHLIGHT, WidgetOffset.FIXED_2005_FRIENDS_CHAT_ICON, WidgetOffset.FIXED_2005_FRIENDS_HIGHLIGHT, WidgetOffset.FIXED_2005_FRIENDS_ICON, WidgetOffset.FIXED_2005_IGNORES_HIGHLIGHT, WidgetOffset.FIXED_2005_IGNORES_ICON, WidgetOffset.FIXED_2005_LOGOUT_HIGHLIGHT, WidgetOffset.FIXED_2005_LOGOUT_ICON, WidgetOffset.FIXED_2005_OPTIONS_HIGHLIGHT, WidgetOffset.FIXED_2005_OPTIONS_ICON, WidgetOffset.FIXED_2005_EMOTES_HIGHLIGHT, WidgetOffset.FIXED_2005_EMOTES_ICON, WidgetOffset.FIXED_2005_MUSIC_HIGHLIGHT, WidgetOffset.FIXED_2005_MUSIC_ICON, WidgetOffset.FIXED_2006_ROOT_INTERFACE_CONTAINER, WidgetOffset.FIXED_2006_INTERFACE_CONTAINER, WidgetOffset.FIXED_2006_BANK_CONTAINER, WidgetOffset.FIXED_2006_COMBAT_HIGHLIGHT, WidgetOffset.FIXED_2006_COMBAT_ICON, WidgetOffset.FIXED_2006_SAILING_ICON, WidgetOffset.FIXED_2006_STATS_HIGHLIGHT, WidgetOffset.FIXED_2006_STATS_ICON, WidgetOffset.FIXED_2006_QUESTS_HIGHLIGHT, WidgetOffset.FIXED_2006_QUESTS_ICON, WidgetOffset.FIXED_2006_INVENTORY_HIGHLIGHT, WidgetOffset.FIXED_2006_INVENTORY_ICON, WidgetOffset.FIXED_2006_EQUIPMENT_HIGHLIGHT, WidgetOffset.FIXED_2006_EQUIPMENT_ICON, WidgetOffset.FIXED_2006_PRAYER_HIGHLIGHT, WidgetOffset.FIXED_2006_PRAYER_ICON, WidgetOffset.FIXED_2006_MAGIC_HIGHLIGHT, WidgetOffset.FIXED_2006_MAGIC_ICON, WidgetOffset.FIXED_2006_FRIENDS_CHAT_HIGHLIGHT, WidgetOffset.FIXED_2006_FRIENDS_CHAT_ICON, WidgetOffset.FIXED_2006_FRIENDS_HIGHLIGHT, WidgetOffset.FIXED_2006_FRIENDS_ICON, WidgetOffset.FIXED_2006_IGNORES_HIGHLIGHT, WidgetOffset.FIXED_2006_IGNORES_ICON, WidgetOffset.FIXED_2006_LOGOUT_HIGHLIGHT, WidgetOffset.FIXED_2006_LOGOUT_ICON, WidgetOffset.FIXED_2006_OPTIONS_HIGHLIGHT, WidgetOffset.FIXED_2006_OPTIONS_ICON, WidgetOffset.FIXED_2006_EMOTES_HIGHLIGHT, WidgetOffset.FIXED_2006_EMOTES_ICON, WidgetOffset.FIXED_2006_MUSIC_HIGHLIGHT, WidgetOffset.FIXED_2006_MUSIC_ICON]; }

  skin;
  component = 0;
  offsetX;
  offsetY;
  width;
  height;
  spriteId;

  getSkin() {
    return this.skin;
  }

  setSkin(v) {
    this.skin = v;
  }

  getComponent() {
    return this.component;
  }

  setComponent(v) {
    this.component = v;
  }

  getOffsetX() {
    return this.offsetX;
  }

  setOffsetX(v) {
    this.offsetX = v;
  }

  getOffsetY() {
    return this.offsetY;
  }

  setOffsetY(v) {
    this.offsetY = v;
  }

  getWidth() {
    return this.width;
  }

  setWidth(v) {
    this.width = v;
  }

  getHeight() {
    return this.height;
  }

  setHeight(v) {
    this.height = v;
  }

  getSpriteId() {
    return this.spriteId;
  }

  setSpriteId(v) {
    this.spriteId = v;
  }

  static __fieldAnns = {
    component: { type: "int", anns: ["Component"] },
  };

  static __ctorParams = {
    6: [{ type: "Skin", ctor: () => Skin }, { type: "int" }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }],
    7: [{ type: "Skin", ctor: () => Skin }, { type: "int" }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }, { type: "Integer", ctor: () => Integer }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Skin && typeof __args[1] === 'number' && __args[2] instanceof Integer && __args[3] instanceof Integer && __args[4] instanceof Integer && __args[5] instanceof Integer) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Skin && typeof __args[1] === 'number' && __args[2] instanceof Integer && __args[3] instanceof Integer && __args[4] instanceof Integer && __args[5] instanceof Integer && __args[6] instanceof Integer) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(skin, component, offsetX, offsetY, width, height) {
    this.__ctor1(skin, component, offsetX, offsetY, width, height, null);
  }

  __ctor1(skin, component, offsetX, offsetY, width, height, spriteId) {
    (this.skin = skin);
    (this.component = component);
    (this.offsetX = offsetX);
    (this.offsetY = offsetY);
    (this.width = width);
    (this.height = height);
    (this.spriteId = spriteId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetOffset.__clinitDone) return;
    WidgetOffset.__clinitDone = true;
  }

}

