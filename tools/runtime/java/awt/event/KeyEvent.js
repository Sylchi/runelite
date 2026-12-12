/** java.awt.event.KeyEvent — key codes and modifiers only. */
import { InputEvent } from './InputEvent.js';

export class KeyEvent extends InputEvent {
  constructor(id = 0, mods = 0, keyChar = 0, keyLocation = 0) {
    super(id, mods, 0, 0, 0);
    this.keyChar = keyChar;
    this.keyLocation = keyLocation;
  }
  getKeyChar() { return this.keyChar; }
  getKeyCode() { return this.keyChar; }
  getKeyLocation() { return this.keyLocation; }
  getModifiers() { return this.mods; }
  isControlDown() { return !!(this.mods & InputEvent.CTRL_DOWN_MASK); }
  isShiftDown() { return !!(this.mods & InputEvent.SHIFT_DOWN_MASK); }
  isAltDown() { return !!(this.mods & InputEvent.ALT_DOWN_MASK); }
  isMetaDown() { return !!(this.mods & InputEvent.META_DOWN_MASK); }
  consume() { this.consumed = true; }
  isConsumed() { return !!this.consumed; }
}
KeyEvent.KEY_PRESSED = 401;
KeyEvent.KEY_RELEASED = 402;
KeyEvent.KEY_TYPED = 400;
KeyEvent.VK_SHIFT = 16;
KeyEvent.VK_CONTROL = 17;
KeyEvent.VK_ALT = 18;
KeyEvent.VK_META = 157;
KeyEvent.VK_ENTER = 10;
KeyEvent.VK_BACK_SPACE = 8;
KeyEvent.VK_TAB = 9;
KeyEvent.VK_ESCAPE = 27;
KeyEvent.VK_SPACE = 32;
export default KeyEvent;

export const VK_0 = 48;
export const VK_1 = 49;
export const VK_2 = 50;
export const VK_3 = 51;
export const VK_4 = 52;
export const VK_5 = 53;
export const VK_6 = 54;
export const VK_7 = 55;
export const VK_8 = 56;
export const VK_9 = 57;
export const VK_BACK_SPACE = 8;
export const VK_TAB = 9;
export const VK_ENTER = 10;
export const VK_CLEAR = 12;
export const VK_CANCEL = 3;
export const VK_HELP = 15;
export const VK_BACK = 8;
export const VK_START = 1;
export const VK_SHIFT = 16;
export const VK_CONTROL = 17;
export const VK_ALT = 18;
export const VK_PAUSE = 19;
export const VK_CAPS_LOCK = 20;
export const VK_ESCAPE = 27;
export const VK_SPACE = 32;
export const VK_PAGE_UP = 33;
export const VK_PAGE_DOWN = 34;
export const VK_END = 35;
export const VK_HOME = 36;
export const VK_LEFT = 37;
export const VK_UP = 38;
export const VK_RIGHT = 39;
export const VK_DOWN = 40;
export const VK_COMMA = 44;
export const VK_MINUS = 45;
export const VK_PERIOD = 46;
export const VK_SLASH = 47;
export const VK_SEMICOLON = 59;
export const VK_EQUALS = 61;
export const VK_PRINTSCREEN = 154;
export const VK_INSERT = 155;
export const VK_DELETE = 127;
export const VK_HELP_KEY = 156;
export const VK_META = 157;
export const VK_BACK_QUOTE = 192;
export const VK_OPEN_BRACKET = 219;
export const VK_BACK_SLASH = 220;
export const VK_CLOSE_BRACKET = 221;
export const VK_QUOTE = 222;
export const VK_DEAD_GRAVE = 129;
export const VK_DEAD_CIRCUMFLEX = 130;
export const VK_DEAD_TILDE = 131;
export const VK_DEAD_DIAERESIS = 132;
export const VK_DEAD_ACUTE_ACCENT = 133;
export const VK_DEAD_GRAVE_ACCENT = 134;
export const VK_DEAD_CEDILLA = 135;
export const VK_DEAD_OGONEK = 136;
export const VK_DEAD_MACRON = 137;
export const VK_DEAD_HAT = 130;
export const VK_DEAD_ABOVEDOT = 138;
export const VK_DEAD_BREVE = 139;
export const VK_DEAD_ABOVERING = 140;
export const VK_DEAD_DOUBLEACUTE = 141;
export const VK_DEAD_CARON = 142;
export const VK_DEAD_CANDRABINDU = 143;
export const VK_DEAD_COMMABOVE = 144;
export const VK_DEAD_COMMAACCENT = 145;
export const VK_DEAD_DIERESIS = 132;
export const VK_DEAD_BELOWDOT = 146;
export const VK_DEAD_INVERTEDBREVE = 147;
export const VK_DEAD_INVERTED_BREVE = 147;
export const VK_DEAD_ABOVEMACRON = 148;
export const VK_DEAD_ABOVE_RING = 149;
export const VK_A = 65;
export const VK_B = 66;
export const VK_C = 67;
export const VK_D = 68;
export const VK_E = 69;
export const VK_F = 70;
export const VK_G = 71;
export const VK_H = 72;
export const VK_I = 73;
export const VK_J = 74;
export const VK_K = 75;
export const VK_L = 76;
export const VK_M = 77;
export const VK_N = 78;
export const VK_O = 79;
export const VK_P = 80;
export const VK_Q = 81;
export const VK_R = 82;
export const VK_S = 83;
export const VK_T = 84;
export const VK_U = 85;
export const VK_V = 86;
export const VK_W = 87;
export const VK_X = 88;
export const VK_Y = 89;
export const VK_Z = 90;
export const VK_F1 = 112;
export const VK_F2 = 113;
export const VK_F3 = 114;
export const VK_F4 = 115;
export const VK_F5 = 116;
export const VK_F6 = 117;
export const VK_F7 = 118;
export const VK_F8 = 119;
export const VK_F9 = 120;
export const VK_F10 = 121;
export const VK_F11 = 122;
export const VK_F12 = 123;
export const VK_NUMPAD0 = 96;
export const VK_NUMPAD1 = 97;
export const VK_NUMPAD2 = 98;
export const VK_NUMPAD3 = 99;
export const VK_NUMPAD4 = 100;
export const VK_NUMPAD5 = 101;
export const VK_NUMPAD6 = 102;
export const VK_NUMPAD7 = 103;
export const VK_NUMPAD8 = 104;
export const VK_NUMPAD9 = 105;
export const VK_ADD = 107;
export const VK_SUBTRACT = 109;
export const VK_MULTIPLY = 106;
export const VK_DIVIDE = 111;
export const VK_SEPARATOR = 108;
export const VK_DECIMAL = 110;
export const VK_LEFT_WINDOW = 21;
export const VK_RIGHT_WINDOW = 22;
export const VK_NUM_LOCK = 144;
export const VK_SCROLL_LOCK = 145;
export const KEY_PRESSED = 401;
export const KEY_RELEASED = 402;
export const KEY_TYPED = 403;
export const KEY_LOCATION_DEFAULT = 0;
export const KEY_LOCATION_LEFT = 1;
export const KEY_LOCATION_RIGHT = 2;
export const KEY_LOCATION_NUMPAD = 3;
export const VK_UNDEFINED = 0;
