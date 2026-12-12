import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { ChatColorType } from './ChatColorType.js';

export class ChatColor {
  type;
  color;
  transparent;
  isDefault;
  setting = 0;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  isTransparent() {
    return this.transparent;
  }

  setTransparent(v) {
    this.transparent = v;
  }

  isIsDefault() {
    return this.isDefault;
  }

  setIsDefault(v) {
    this.isDefault = v;
  }

  getSetting() {
    return this.setting;
  }

  setSetting(v) {
    this.setting = v;
  }

  static __fieldAnns = {
    setting: { type: "int", anns: ["Varp"] },
  };

  static __ctorParams = {
    3: [{ type: "ChatColorType", ctor: () => ChatColorType }, { type: "Color", ctor: () => Color }, { type: "boolean" }],
  };

  __chain5(a0, a1, a2, a3, a4) {
    this.type = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.color = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.transparent = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.isDefault = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.setting = a4;
    if (typeof a4 === 'function') a4.test = a4;
  }

  constructor(type, color, transparent) {
    this.__chain5(type, color, transparent, false, (-1));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatColor.__clinitDone) return;
    ChatColor.__clinitDone = true;
  }

}

