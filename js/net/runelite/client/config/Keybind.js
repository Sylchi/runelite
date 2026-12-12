import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { InputEvent } from '../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Keybind {
  static __f_MODIFIER_TO_KEY_CODE_done = false;
  static get MODIFIER_TO_KEY_CODE() {
    if (!Keybind.__f_MODIFIER_TO_KEY_CODE_done) { Keybind.__f_MODIFIER_TO_KEY_CODE_done = true; Keybind.__f_MODIFIER_TO_KEY_CODE = new ImmutableBiMap.Builder().put(InputEvent.CTRL_DOWN_MASK, KeyEvent.VK_CONTROL).put(InputEvent.ALT_DOWN_MASK, KeyEvent.VK_ALT).put(InputEvent.SHIFT_DOWN_MASK, KeyEvent.VK_SHIFT).put(InputEvent.META_DOWN_MASK, KeyEvent.VK_META).build(); }
    return Keybind.__f_MODIFIER_TO_KEY_CODE;
  }
  static set MODIFIER_TO_KEY_CODE(v) { Keybind.__f_MODIFIER_TO_KEY_CODE = v; Keybind.__f_MODIFIER_TO_KEY_CODE_done = true; }
  static __f_KEYBOARD_MODIFIER_MASK_done = false;
  static get KEYBOARD_MODIFIER_MASK() {
    if (!Keybind.__f_KEYBOARD_MODIFIER_MASK_done) { Keybind.__f_KEYBOARD_MODIFIER_MASK_done = true; Keybind.__f_KEYBOARD_MODIFIER_MASK = Keybind.MODIFIER_TO_KEY_CODE.keySet().stream().reduce((a, b) => (a | b)).get_(); }
    return Keybind.__f_KEYBOARD_MODIFIER_MASK;
  }
  static set KEYBOARD_MODIFIER_MASK(v) { Keybind.__f_KEYBOARD_MODIFIER_MASK = v; Keybind.__f_KEYBOARD_MODIFIER_MASK_done = true; }
  static __f_NOT_SET_done = false;
  static get NOT_SET() {
    if (!Keybind.__f_NOT_SET_done) { Keybind.__f_NOT_SET_done = true; Keybind.__f_NOT_SET = new Keybind(KeyEvent.VK_UNDEFINED, 0); }
    return Keybind.__f_NOT_SET;
  }
  static set NOT_SET(v) { Keybind.__f_NOT_SET = v; Keybind.__f_NOT_SET_done = true; }
  static __f_CTRL_done = false;
  static get CTRL() {
    if (!Keybind.__f_CTRL_done) { Keybind.__f_CTRL_done = true; Keybind.__f_CTRL = new Keybind(KeyEvent.VK_UNDEFINED, InputEvent.CTRL_DOWN_MASK); }
    return Keybind.__f_CTRL;
  }
  static set CTRL(v) { Keybind.__f_CTRL = v; Keybind.__f_CTRL_done = true; }
  static __f_ALT_done = false;
  static get ALT() {
    if (!Keybind.__f_ALT_done) { Keybind.__f_ALT_done = true; Keybind.__f_ALT = new Keybind(KeyEvent.VK_UNDEFINED, InputEvent.ALT_DOWN_MASK); }
    return Keybind.__f_ALT;
  }
  static set ALT(v) { Keybind.__f_ALT = v; Keybind.__f_ALT_done = true; }
  static __f_SHIFT_done = false;
  static get SHIFT() {
    if (!Keybind.__f_SHIFT_done) { Keybind.__f_SHIFT_done = true; Keybind.__f_SHIFT = new Keybind(KeyEvent.VK_UNDEFINED, InputEvent.SHIFT_DOWN_MASK); }
    return Keybind.__f_SHIFT;
  }
  static set SHIFT(v) { Keybind.__f_SHIFT = v; Keybind.__f_SHIFT_done = true; }
  keyCode = 0;
  modifiers = 0;

  getKeyCode() {
    return this.keyCode;
  }

  setKeyCode(v) {
    this.keyCode = v;
  }

  getModifiers() {
    return this.modifiers;
  }

  setModifiers(v) {
    this.modifiers = v;
  }

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "boolean" }],
    2: [{ type: "int" }, { type: "int" }],
    1: [{ type: "KeyEvent", ctor: () => KeyEvent }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'boolean') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && __args[0] instanceof KeyEvent) {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(keyCode, modifiers, ignoreModifiers) {
    (modifiers &= Keybind.KEYBOARD_MODIFIER_MASK);
    let mf = Keybind.getModifierForKeyCode(keyCode);
    if ((mf != null))
    {
      (assert((modifiers & mf)) != 0);
      (keyCode = KeyEvent.VK_UNDEFINED);
    }
    if ((ignoreModifiers && (keyCode != KeyEvent.VK_UNDEFINED)))
    {
      (modifiers = 0);
    }
    (this.keyCode = keyCode);
    (this.modifiers = modifiers);
  }

  __ctor1(keyCode, modifiers) {
    this.__ctor0(keyCode, modifiers, false);
  }

  __ctor2(e) {
    this.__ctor1(e.getExtendedKeyCode(), e.getModifiersEx());
    this.matches(e);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Keybind.__clinitDone) return;
    Keybind.__clinitDone = true;
  }

  matches(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof KeyEvent) return this.matches$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof KeyEvent && typeof __args[1] === 'boolean') return this.matches$2(...__args);
    }
  }

  matches$1(e) {
    return this.matches(e, false);
  }

  matches$2(e, ignoreModifiers) {
    if (__eq(Keybind.NOT_SET, this))
    {
      return false;
    }
    let keyCode = e.getExtendedKeyCode();
    let modifiers = (e.getModifiersEx() & Keybind.KEYBOARD_MODIFIER_MASK);
    let mf = Keybind.getModifierForKeyCode(keyCode);
    if ((mf != null))
    {
      (modifiers |= mf);
      (keyCode = KeyEvent.VK_UNDEFINED);
    }
    if ((e.getID() == KeyEvent.KEY_RELEASED))
    {
      if ((keyCode != KeyEvent.VK_UNDEFINED))
      {
        return (this.keyCode == keyCode);
      }
      else
      if ((mf != null))
      {
        return (((this.keyCode == keyCode) && ((this.modifiers & modifiers) == this.modifiers)) && ((mf & this.modifiers) == mf));
      }
    }
    if ((ignoreModifiers && (keyCode != KeyEvent.VK_UNDEFINED)))
    {
      return (this.keyCode == keyCode);
    }
    return ((this.keyCode == keyCode) && (this.modifiers == modifiers));
  }

  toString() {
    if (((this.keyCode == KeyEvent.VK_UNDEFINED) && (this.modifiers == 0)))
    {
      return "Not set";
    }
    let key;
    if ((this.keyCode == KeyEvent.VK_UNDEFINED))
    {
      (key = "");
    }
    else
    {
      (key = KeyEvent.getKeyText(this.keyCode));
    }
    let mod = "";
    if ((this.modifiers != 0))
    {
      (mod = InputEvent.getModifiersExText(this.modifiers));
    }
    if ((__isEmpty(mod) && __isEmpty(key)))
    {
      return "Not set";
    }
    if (((!__isEmpty(mod)) && (!__isEmpty(key))))
    {
      return ((mod + "+") + key);
    }
    if (__isEmpty(mod))
    {
      return key;
    }
    return mod;
  }

  static getModifierForKeyCode(keyCode) {
    Keybind.__clinit();
    return Keybind.MODIFIER_TO_KEY_CODE.inverse().get_(keyCode);
  }

}

