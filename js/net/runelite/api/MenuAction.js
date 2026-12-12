import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';

export class MenuAction {
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE_ON_GAME_OBJECT = Object.assign(new MenuAction(), { __enumName: "ITEM_USE_ON_GAME_OBJECT" });
  static WIDGET_TARGET_ON_GAME_OBJECT = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET_ON_GAME_OBJECT" });
  static GAME_OBJECT_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "GAME_OBJECT_FIRST_OPTION" });
  static GAME_OBJECT_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "GAME_OBJECT_SECOND_OPTION" });
  static GAME_OBJECT_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "GAME_OBJECT_THIRD_OPTION" });
  static GAME_OBJECT_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "GAME_OBJECT_FOURTH_OPTION" });
  static GAME_OBJECT_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "GAME_OBJECT_FIFTH_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE_ON_NPC = Object.assign(new MenuAction(), { __enumName: "ITEM_USE_ON_NPC" });
  static WIDGET_TARGET_ON_NPC = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET_ON_NPC" });
  static NPC_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "NPC_FIRST_OPTION" });
  static NPC_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "NPC_SECOND_OPTION" });
  static NPC_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "NPC_THIRD_OPTION" });
  static NPC_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "NPC_FOURTH_OPTION" });
  static NPC_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "NPC_FIFTH_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE_ON_PLAYER = Object.assign(new MenuAction(), { __enumName: "ITEM_USE_ON_PLAYER" });
  static WIDGET_TARGET_ON_PLAYER = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET_ON_PLAYER" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE_ON_GROUND_ITEM = Object.assign(new MenuAction(), { __enumName: "ITEM_USE_ON_GROUND_ITEM" });
  static WIDGET_TARGET_ON_GROUND_ITEM = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET_ON_GROUND_ITEM" });
  static GROUND_ITEM_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "GROUND_ITEM_FIRST_OPTION" });
  static GROUND_ITEM_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "GROUND_ITEM_SECOND_OPTION" });
  static GROUND_ITEM_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "GROUND_ITEM_THIRD_OPTION" });
  static GROUND_ITEM_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "GROUND_ITEM_FOURTH_OPTION" });
  static GROUND_ITEM_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "GROUND_ITEM_FIFTH_OPTION" });
  static WALK = Object.assign(new MenuAction(), { __enumName: "WALK" });
  static WIDGET_TYPE_1 = Object.assign(new MenuAction(), { __enumName: "WIDGET_TYPE_1" });
  static WIDGET_TARGET = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET" });
  static WIDGET_CLOSE = Object.assign(new MenuAction(), { __enumName: "WIDGET_CLOSE" });
  static WIDGET_TYPE_4 = Object.assign(new MenuAction(), { __enumName: "WIDGET_TYPE_4" });
  static WIDGET_TYPE_5 = Object.assign(new MenuAction(), { __enumName: "WIDGET_TYPE_5" });
  static WIDGET_CONTINUE = Object.assign(new MenuAction(), { __enumName: "WIDGET_CONTINUE" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE_ON_ITEM = Object.assign(new MenuAction(), { __enumName: "ITEM_USE_ON_ITEM" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static WIDGET_USE_ON_ITEM = Object.assign(new MenuAction(), { __enumName: "WIDGET_USE_ON_ITEM" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "ITEM_FIRST_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "ITEM_SECOND_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "ITEM_THIRD_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "ITEM_FOURTH_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "ITEM_FIFTH_OPTION" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static ITEM_USE = Object.assign(new MenuAction(), { __enumName: "ITEM_USE" });
  static WIDGET_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "WIDGET_FIRST_OPTION" });
  static WIDGET_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "WIDGET_SECOND_OPTION" });
  static WIDGET_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "WIDGET_THIRD_OPTION" });
  static WIDGET_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "WIDGET_FOURTH_OPTION" });
  static WIDGET_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "WIDGET_FIFTH_OPTION" });
  static PLAYER_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_FIRST_OPTION" });
  static PLAYER_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_SECOND_OPTION" });
  static PLAYER_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_THIRD_OPTION" });
  static PLAYER_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_FOURTH_OPTION" });
  static PLAYER_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_FIFTH_OPTION" });
  static PLAYER_SIXTH_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_SIXTH_OPTION" });
  static PLAYER_SEVENTH_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_SEVENTH_OPTION" });
  static PLAYER_EIGHTH_OPTION = Object.assign(new MenuAction(), { __enumName: "PLAYER_EIGHTH_OPTION" });
  static CC_OP = Object.assign(new MenuAction(), { __enumName: "CC_OP" });
  static WIDGET_TARGET_ON_WIDGET = Object.assign(new MenuAction(), { __enumName: "WIDGET_TARGET_ON_WIDGET" });
  static SET_HEADING = Object.assign(new MenuAction(), { __enumName: "SET_HEADING" });
  static WORLD_ENTITY_FIRST_OPTION = Object.assign(new MenuAction(), { __enumName: "WORLD_ENTITY_FIRST_OPTION" });
  static WORLD_ENTITY_SECOND_OPTION = Object.assign(new MenuAction(), { __enumName: "WORLD_ENTITY_SECOND_OPTION" });
  static WORLD_ENTITY_THIRD_OPTION = Object.assign(new MenuAction(), { __enumName: "WORLD_ENTITY_THIRD_OPTION" });
  static WORLD_ENTITY_FOURTH_OPTION = Object.assign(new MenuAction(), { __enumName: "WORLD_ENTITY_FOURTH_OPTION" });
  static WORLD_ENTITY_FIFTH_OPTION = Object.assign(new MenuAction(), { __enumName: "WORLD_ENTITY_FIFTH_OPTION" });
  static RUNELITE_WIDGET = Object.assign(new MenuAction(), { __enumName: "RUNELITE_WIDGET" });
  static RUNELITE_HIGH_PRIORITY = Object.assign(new MenuAction(), { __enumName: "RUNELITE_HIGH_PRIORITY" });
  static EXAMINE_OBJECT = Object.assign(new MenuAction(), { __enumName: "EXAMINE_OBJECT" });
  static EXAMINE_NPC = Object.assign(new MenuAction(), { __enumName: "EXAMINE_NPC" });
  static EXAMINE_ITEM_GROUND = Object.assign(new MenuAction(), { __enumName: "EXAMINE_ITEM_GROUND" });
  static Deprecated = Object.assign(new MenuAction(), { __enumName: "Deprecated" });
  static EXAMINE_ITEM = Object.assign(new MenuAction(), { __enumName: "EXAMINE_ITEM" });
  static CANCEL = Object.assign(new MenuAction(), { __enumName: "CANCEL" });
  static CC_OP_LOW_PRIORITY = Object.assign(new MenuAction(), { __enumName: "CC_OP_LOW_PRIORITY" });
  static EXAMINE_WORLD_ENTITY = Object.assign(new MenuAction(), { __enumName: "EXAMINE_WORLD_ENTITY" });
  static RUNELITE = Object.assign(new MenuAction(), { __enumName: "RUNELITE" });
  static RUNELITE_OVERLAY = Object.assign(new MenuAction(), { __enumName: "RUNELITE_OVERLAY" });
  static RUNELITE_OVERLAY_CONFIG = Object.assign(new MenuAction(), { __enumName: "RUNELITE_OVERLAY_CONFIG" });
  static RUNELITE_PLAYER = Object.assign(new MenuAction(), { __enumName: "RUNELITE_PLAYER" });
  static RUNELITE_INFOBOX = Object.assign(new MenuAction(), { __enumName: "RUNELITE_INFOBOX" });
  static RUNELITE_LOW_PRIORITY = Object.assign(new MenuAction(), { __enumName: "RUNELITE_LOW_PRIORITY" });
  static UNKNOWN = Object.assign(new MenuAction(), { __enumName: "UNKNOWN" });
  name() { return this.__enumName; }
  static values() { return [MenuAction.Deprecated, MenuAction.ITEM_USE_ON_GAME_OBJECT, MenuAction.WIDGET_TARGET_ON_GAME_OBJECT, MenuAction.GAME_OBJECT_FIRST_OPTION, MenuAction.GAME_OBJECT_SECOND_OPTION, MenuAction.GAME_OBJECT_THIRD_OPTION, MenuAction.GAME_OBJECT_FOURTH_OPTION, MenuAction.GAME_OBJECT_FIFTH_OPTION, MenuAction.Deprecated, MenuAction.ITEM_USE_ON_NPC, MenuAction.WIDGET_TARGET_ON_NPC, MenuAction.NPC_FIRST_OPTION, MenuAction.NPC_SECOND_OPTION, MenuAction.NPC_THIRD_OPTION, MenuAction.NPC_FOURTH_OPTION, MenuAction.NPC_FIFTH_OPTION, MenuAction.Deprecated, MenuAction.ITEM_USE_ON_PLAYER, MenuAction.WIDGET_TARGET_ON_PLAYER, MenuAction.Deprecated, MenuAction.ITEM_USE_ON_GROUND_ITEM, MenuAction.WIDGET_TARGET_ON_GROUND_ITEM, MenuAction.GROUND_ITEM_FIRST_OPTION, MenuAction.GROUND_ITEM_SECOND_OPTION, MenuAction.GROUND_ITEM_THIRD_OPTION, MenuAction.GROUND_ITEM_FOURTH_OPTION, MenuAction.GROUND_ITEM_FIFTH_OPTION, MenuAction.WALK, MenuAction.WIDGET_TYPE_1, MenuAction.WIDGET_TARGET, MenuAction.WIDGET_CLOSE, MenuAction.WIDGET_TYPE_4, MenuAction.WIDGET_TYPE_5, MenuAction.WIDGET_CONTINUE, MenuAction.Deprecated, MenuAction.ITEM_USE_ON_ITEM, MenuAction.Deprecated, MenuAction.WIDGET_USE_ON_ITEM, MenuAction.Deprecated, MenuAction.ITEM_FIRST_OPTION, MenuAction.Deprecated, MenuAction.ITEM_SECOND_OPTION, MenuAction.Deprecated, MenuAction.ITEM_THIRD_OPTION, MenuAction.Deprecated, MenuAction.ITEM_FOURTH_OPTION, MenuAction.Deprecated, MenuAction.ITEM_FIFTH_OPTION, MenuAction.Deprecated, MenuAction.ITEM_USE, MenuAction.WIDGET_FIRST_OPTION, MenuAction.WIDGET_SECOND_OPTION, MenuAction.WIDGET_THIRD_OPTION, MenuAction.WIDGET_FOURTH_OPTION, MenuAction.WIDGET_FIFTH_OPTION, MenuAction.PLAYER_FIRST_OPTION, MenuAction.PLAYER_SECOND_OPTION, MenuAction.PLAYER_THIRD_OPTION, MenuAction.PLAYER_FOURTH_OPTION, MenuAction.PLAYER_FIFTH_OPTION, MenuAction.PLAYER_SIXTH_OPTION, MenuAction.PLAYER_SEVENTH_OPTION, MenuAction.PLAYER_EIGHTH_OPTION, MenuAction.CC_OP, MenuAction.WIDGET_TARGET_ON_WIDGET, MenuAction.SET_HEADING, MenuAction.WORLD_ENTITY_FIRST_OPTION, MenuAction.WORLD_ENTITY_SECOND_OPTION, MenuAction.WORLD_ENTITY_THIRD_OPTION, MenuAction.WORLD_ENTITY_FOURTH_OPTION, MenuAction.WORLD_ENTITY_FIFTH_OPTION, MenuAction.RUNELITE_WIDGET, MenuAction.RUNELITE_HIGH_PRIORITY, MenuAction.EXAMINE_OBJECT, MenuAction.EXAMINE_NPC, MenuAction.EXAMINE_ITEM_GROUND, MenuAction.Deprecated, MenuAction.EXAMINE_ITEM, MenuAction.CANCEL, MenuAction.CC_OP_LOW_PRIORITY, MenuAction.EXAMINE_WORLD_ENTITY, MenuAction.RUNELITE, MenuAction.RUNELITE_OVERLAY, MenuAction.RUNELITE_OVERLAY_CONFIG, MenuAction.RUNELITE_PLAYER, MenuAction.RUNELITE_INFOBOX, MenuAction.RUNELITE_LOW_PRIORITY, MenuAction.UNKNOWN]; }

  static MENU_ACTION_DEPRIORITIZE_OFFSET = 2000;
  static PLAYER_EIGTH_OPTION = MenuAction.PLAYER_EIGHTH_OPTION;
  static map = new HashMap();
  id = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(id) {
    (this.id = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuAction.__clinitDone) return;
    MenuAction.__clinitDone = true;
    for (const menuAction of values())
    {
      MenuAction.map.put(menuAction.getId(), menuAction);
    }
  }

  getId() {
    return this.id;
  }

  static of_(id) {
    MenuAction.__clinit();
    return MenuAction.map.getOrDefault(id, MenuAction.UNKNOWN);
  }

}

export const RUNELITE_OVERLAY = MenuAction.RUNELITE_OVERLAY;
export const RUNELITE_OVERLAY_CONFIG = MenuAction.RUNELITE_OVERLAY_CONFIG;
export const ITEM_USE_ON_PLAYER = MenuAction.ITEM_USE_ON_PLAYER;
export const PLAYER_EIGHTH_OPTION = MenuAction.PLAYER_EIGHTH_OPTION;
export const PLAYER_FIFTH_OPTION = MenuAction.PLAYER_FIFTH_OPTION;
export const PLAYER_FIRST_OPTION = MenuAction.PLAYER_FIRST_OPTION;
export const PLAYER_FOURTH_OPTION = MenuAction.PLAYER_FOURTH_OPTION;
export const PLAYER_SECOND_OPTION = MenuAction.PLAYER_SECOND_OPTION;
export const PLAYER_SEVENTH_OPTION = MenuAction.PLAYER_SEVENTH_OPTION;
export const PLAYER_SIXTH_OPTION = MenuAction.PLAYER_SIXTH_OPTION;
export const PLAYER_THIRD_OPTION = MenuAction.PLAYER_THIRD_OPTION;
export const RUNELITE_PLAYER = MenuAction.RUNELITE_PLAYER;
export const WALK = MenuAction.WALK;
export const WIDGET_TARGET_ON_PLAYER = MenuAction.WIDGET_TARGET_ON_PLAYER;
export const RUNELITE = MenuAction.RUNELITE;

