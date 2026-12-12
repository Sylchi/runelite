import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class JagexColors {
  static __f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND_done = false;
  static get CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND = Color.BLUE; }
    return JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND;
  }
  static set CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_PUBLIC_TEXT_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND_done = false;
  static get CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND = new Color(8323072); }
    return JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND;
  }
  static set CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_FC_TEXT_OPAQUE_BACKGROUND_done = false;
  static get CHAT_FC_TEXT_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND = new Color(127, 0, 0); }
    return JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND;
  }
  static set CHAT_FC_TEXT_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_FC_TEXT_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_FC_NAME_OPAQUE_BACKGROUND_done = false;
  static get CHAT_FC_NAME_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND = Color.BLUE; }
    return JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND;
  }
  static set CHAT_FC_NAME_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_FC_NAME_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND_done = false;
  static get CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND = Color.BLACK; }
    return JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND;
  }
  static set CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND_done = false;
  static get CHAT_TYPED_TEXT_OPAQUE_BACKGROUND() {
    if (!JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND_done) { JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND_done = true; JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND = Color.BLUE; }
    return JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND;
  }
  static set CHAT_TYPED_TEXT_OPAQUE_BACKGROUND(v) { JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND = v; JagexColors.__f_CHAT_TYPED_TEXT_OPAQUE_BACKGROUND_done = true; }
  static __f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND = new Color(144, 144, 255); }
    return JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_PUBLIC_TEXT_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND = new Color(12525600); }
    return JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_PRIVATE_MESSAGE_TEXT_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_FC_TEXT_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND = new Color(239, 80, 80); }
    return JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_FC_TEXT_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_FC_TEXT_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_FC_NAME_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND = new Color(144, 112, 255); }
    return JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_FC_NAME_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_FC_NAME_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND = Color.WHITE; }
    return JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_GAME_EXAMINE_TEXT_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND_done = false;
  static get CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND() {
    if (!JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND_done) { JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND_done = true; JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND = new Color(144, 144, 255); }
    return JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND;
  }
  static set CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND(v) { JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND = v; JagexColors.__f_CHAT_TYPED_TEXT_TRANSPARENT_BACKGROUND_done = true; }
  static __f_MENU_TARGET_done = false;
  static get MENU_TARGET() {
    if (!JagexColors.__f_MENU_TARGET_done) { JagexColors.__f_MENU_TARGET_done = true; JagexColors.__f_MENU_TARGET = new Color(16748608); }
    return JagexColors.__f_MENU_TARGET;
  }
  static set MENU_TARGET(v) { JagexColors.__f_MENU_TARGET = v; JagexColors.__f_MENU_TARGET_done = true; }
  static __f_MENU_TARGET_TAG_done = false;
  static get MENU_TARGET_TAG() {
    if (!JagexColors.__f_MENU_TARGET_TAG_done) { JagexColors.__f_MENU_TARGET_TAG_done = true; JagexColors.__f_MENU_TARGET_TAG = "<col=ff9040>"; }
    return JagexColors.__f_MENU_TARGET_TAG;
  }
  static set MENU_TARGET_TAG(v) { JagexColors.__f_MENU_TARGET_TAG = v; JagexColors.__f_MENU_TARGET_TAG_done = true; }
  static __f_TOOLTIP_BACKGROUND_done = false;
  static get TOOLTIP_BACKGROUND() {
    if (!JagexColors.__f_TOOLTIP_BACKGROUND_done) { JagexColors.__f_TOOLTIP_BACKGROUND_done = true; JagexColors.__f_TOOLTIP_BACKGROUND = new Color(255, 255, 160); }
    return JagexColors.__f_TOOLTIP_BACKGROUND;
  }
  static set TOOLTIP_BACKGROUND(v) { JagexColors.__f_TOOLTIP_BACKGROUND = v; JagexColors.__f_TOOLTIP_BACKGROUND_done = true; }
  static __f_TOOLTIP_BORDER_done = false;
  static get TOOLTIP_BORDER() {
    if (!JagexColors.__f_TOOLTIP_BORDER_done) { JagexColors.__f_TOOLTIP_BORDER_done = true; JagexColors.__f_TOOLTIP_BORDER = Color.BLACK; }
    return JagexColors.__f_TOOLTIP_BORDER;
  }
  static set TOOLTIP_BORDER(v) { JagexColors.__f_TOOLTIP_BORDER = v; JagexColors.__f_TOOLTIP_BORDER_done = true; }
  static __f_TOOLTIP_TEXT_done = false;
  static get TOOLTIP_TEXT() {
    if (!JagexColors.__f_TOOLTIP_TEXT_done) { JagexColors.__f_TOOLTIP_TEXT_done = true; JagexColors.__f_TOOLTIP_TEXT = Color.BLACK; }
    return JagexColors.__f_TOOLTIP_TEXT;
  }
  static set TOOLTIP_TEXT(v) { JagexColors.__f_TOOLTIP_TEXT = v; JagexColors.__f_TOOLTIP_TEXT_done = true; }
  static __f_DARK_ORANGE_INTERFACE_TEXT_done = false;
  static get DARK_ORANGE_INTERFACE_TEXT() {
    if (!JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT_done) { JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT_done = true; JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT = new Color(255, 152, 31); }
    return JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT;
  }
  static set DARK_ORANGE_INTERFACE_TEXT(v) { JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT = v; JagexColors.__f_DARK_ORANGE_INTERFACE_TEXT_done = true; }
  static __f_YELLOW_INTERFACE_TEXT_done = false;
  static get YELLOW_INTERFACE_TEXT() {
    if (!JagexColors.__f_YELLOW_INTERFACE_TEXT_done) { JagexColors.__f_YELLOW_INTERFACE_TEXT_done = true; JagexColors.__f_YELLOW_INTERFACE_TEXT = Color.YELLOW; }
    return JagexColors.__f_YELLOW_INTERFACE_TEXT;
  }
  static set YELLOW_INTERFACE_TEXT(v) { JagexColors.__f_YELLOW_INTERFACE_TEXT = v; JagexColors.__f_YELLOW_INTERFACE_TEXT_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (JagexColors.__clinitDone) return;
    JagexColors.__clinitDone = true;
  }

}

export const CHAT_FC_NAME_OPAQUE_BACKGROUND = JagexColors.CHAT_FC_NAME_OPAQUE_BACKGROUND;
export const CHAT_FC_NAME_TRANSPARENT_BACKGROUND = JagexColors.CHAT_FC_NAME_TRANSPARENT_BACKGROUND;
export const CHAT_FC_TEXT_OPAQUE_BACKGROUND = JagexColors.CHAT_FC_TEXT_OPAQUE_BACKGROUND;
export const CHAT_FC_TEXT_TRANSPARENT_BACKGROUND = JagexColors.CHAT_FC_TEXT_TRANSPARENT_BACKGROUND;

