import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class WidgetConfig {
  static __f_SHOW_MENU_OPTION_NINE_done = false;
  static get SHOW_MENU_OPTION_NINE() {
    if (!WidgetConfig.__f_SHOW_MENU_OPTION_NINE_done) { WidgetConfig.__f_SHOW_MENU_OPTION_NINE_done = true; WidgetConfig.__f_SHOW_MENU_OPTION_NINE = (1 << 9); }
    return WidgetConfig.__f_SHOW_MENU_OPTION_NINE;
  }
  static set SHOW_MENU_OPTION_NINE(v) { WidgetConfig.__f_SHOW_MENU_OPTION_NINE = v; WidgetConfig.__f_SHOW_MENU_OPTION_NINE_done = true; }
  static __f_USE_GROUND_ITEM_done = false;
  static get USE_GROUND_ITEM() {
    if (!WidgetConfig.__f_USE_GROUND_ITEM_done) { WidgetConfig.__f_USE_GROUND_ITEM_done = true; WidgetConfig.__f_USE_GROUND_ITEM = (1 << 11); }
    return WidgetConfig.__f_USE_GROUND_ITEM;
  }
  static set USE_GROUND_ITEM(v) { WidgetConfig.__f_USE_GROUND_ITEM = v; WidgetConfig.__f_USE_GROUND_ITEM_done = true; }
  static __f_USE_NPC_done = false;
  static get USE_NPC() {
    if (!WidgetConfig.__f_USE_NPC_done) { WidgetConfig.__f_USE_NPC_done = true; WidgetConfig.__f_USE_NPC = (2 << 11); }
    return WidgetConfig.__f_USE_NPC;
  }
  static set USE_NPC(v) { WidgetConfig.__f_USE_NPC = v; WidgetConfig.__f_USE_NPC_done = true; }
  static __f_USE_OBJECT_done = false;
  static get USE_OBJECT() {
    if (!WidgetConfig.__f_USE_OBJECT_done) { WidgetConfig.__f_USE_OBJECT_done = true; WidgetConfig.__f_USE_OBJECT = (4 << 11); }
    return WidgetConfig.__f_USE_OBJECT;
  }
  static set USE_OBJECT(v) { WidgetConfig.__f_USE_OBJECT = v; WidgetConfig.__f_USE_OBJECT_done = true; }
  static __f_USE_PLAYER_done = false;
  static get USE_PLAYER() {
    if (!WidgetConfig.__f_USE_PLAYER_done) { WidgetConfig.__f_USE_PLAYER_done = true; WidgetConfig.__f_USE_PLAYER = (8 << 11); }
    return WidgetConfig.__f_USE_PLAYER;
  }
  static set USE_PLAYER(v) { WidgetConfig.__f_USE_PLAYER = v; WidgetConfig.__f_USE_PLAYER_done = true; }
  static __f_USE_ITEM_done = false;
  static get USE_ITEM() {
    if (!WidgetConfig.__f_USE_ITEM_done) { WidgetConfig.__f_USE_ITEM_done = true; WidgetConfig.__f_USE_ITEM = (16 << 11); }
    return WidgetConfig.__f_USE_ITEM;
  }
  static set USE_ITEM(v) { WidgetConfig.__f_USE_ITEM = v; WidgetConfig.__f_USE_ITEM_done = true; }
  static __f_USE_WIDGET_done = false;
  static get USE_WIDGET() {
    if (!WidgetConfig.__f_USE_WIDGET_done) { WidgetConfig.__f_USE_WIDGET_done = true; WidgetConfig.__f_USE_WIDGET = (32 << 11); }
    return WidgetConfig.__f_USE_WIDGET;
  }
  static set USE_WIDGET(v) { WidgetConfig.__f_USE_WIDGET = v; WidgetConfig.__f_USE_WIDGET_done = true; }
  static __f_DRAG_done = false;
  static get DRAG() {
    if (!WidgetConfig.__f_DRAG_done) { WidgetConfig.__f_DRAG_done = true; WidgetConfig.__f_DRAG = (1 << 17); }
    return WidgetConfig.__f_DRAG;
  }
  static set DRAG(v) { WidgetConfig.__f_DRAG = v; WidgetConfig.__f_DRAG_done = true; }
  static __f_DRAG_ON_done = false;
  static get DRAG_ON() {
    if (!WidgetConfig.__f_DRAG_ON_done) { WidgetConfig.__f_DRAG_ON_done = true; WidgetConfig.__f_DRAG_ON = (1 << 20); }
    return WidgetConfig.__f_DRAG_ON;
  }
  static set DRAG_ON(v) { WidgetConfig.__f_DRAG_ON = v; WidgetConfig.__f_DRAG_ON_done = true; }
  static __f_WIDGET_USE_TARGET_done = false;
  static get WIDGET_USE_TARGET() {
    if (!WidgetConfig.__f_WIDGET_USE_TARGET_done) { WidgetConfig.__f_WIDGET_USE_TARGET_done = true; WidgetConfig.__f_WIDGET_USE_TARGET = (1 << 21); }
    return WidgetConfig.__f_WIDGET_USE_TARGET;
  }
  static set WIDGET_USE_TARGET(v) { WidgetConfig.__f_WIDGET_USE_TARGET = v; WidgetConfig.__f_WIDGET_USE_TARGET_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetConfig.__clinitDone) return;
    WidgetConfig.__clinitDone = true;
  }

  static transmitAction(action) {
    WidgetConfig.__clinit();
    return (1 << (action + 1));
  }

}

export const DRAG = WidgetConfig.DRAG;
export const DRAG_ON = WidgetConfig.DRAG_ON;

