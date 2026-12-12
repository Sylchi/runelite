import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CustomCursorPlugin } from './CustomCursorPlugin.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class CustomCursor {
  static RS3_GOLD = Object.assign(new CustomCursor(), { __enumName: "RS3_GOLD" });
  static RS3_SILVER = Object.assign(new CustomCursor(), { __enumName: "RS3_SILVER" });
  static DRAGON_DAGGER = Object.assign(new CustomCursor(), { __enumName: "DRAGON_DAGGER" });
  static DRAGON_DAGGER_POISON = Object.assign(new CustomCursor(), { __enumName: "DRAGON_DAGGER_POISON" });
  static TROUT = Object.assign(new CustomCursor(), { __enumName: "TROUT" });
  static DRAGON_SCIMITAR = Object.assign(new CustomCursor(), { __enumName: "DRAGON_SCIMITAR" });
  static EQUIPPED_WEAPON = Object.assign(new CustomCursor(), { __enumName: "EQUIPPED_WEAPON" });
  static CUSTOM_IMAGE = Object.assign(new CustomCursor(), { __enumName: "CUSTOM_IMAGE" });
  name() { return this.__enumName; }
  static values() { return [CustomCursor.RS3_GOLD, CustomCursor.RS3_SILVER, CustomCursor.DRAGON_DAGGER, CustomCursor.DRAGON_DAGGER_POISON, CustomCursor.TROUT, CustomCursor.DRAGON_SCIMITAR, CustomCursor.EQUIPPED_WEAPON, CustomCursor.CUSTOM_IMAGE]; }

  name;
  cursorImage;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getCursorImage() {
    return this.cursorImage;
  }

  setCursorImage(v) {
    this.cursorImage = v;
  }

  static __fieldAnns = {
    cursorImage: { type: "BufferedImage", anns: ["Nullable"], ctor: () => BufferedImage },
  };

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(name) {
    (this.name = name);
    (this.cursorImage = null);
  }

  __ctor1(name, icon) {
    (this.name = name);
    (this.cursorImage = ImageUtil.loadImageResource((CustomCursorPlugin).class, icon));
  }

  static __clinitDone = false;
  static __clinit() {
    if (CustomCursor.__clinitDone) return;
    CustomCursor.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

