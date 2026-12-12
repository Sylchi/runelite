import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Skin {
  static DEFAULT = Object.assign(new Skin(), { __enumName: "DEFAULT" });
  static AROUND_2005 = Object.assign(new Skin(), { __enumName: "AROUND_2005" });
  static AROUND_2006 = Object.assign(new Skin(), { __enumName: "AROUND_2006" });
  static AROUND_2010 = Object.assign(new Skin(), { __enumName: "AROUND_2010" });
  name() { return this.__enumName; }
  static values() { return [Skin.DEFAULT, Skin.AROUND_2005, Skin.AROUND_2006, Skin.AROUND_2010]; }

  name;
  extendSkin;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getExtendSkin() {
    return this.extendSkin;
  }

  setExtendSkin(v) {
    this.extendSkin = v;
  }

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  __chain2(a0, a1) {
    this.name = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.extendSkin = a1;
    if (typeof a1 === 'function') a1.test = a1;
  }

  constructor(name) {
    this.__chain2(name, null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Skin.__clinitDone) return;
    Skin.__clinitDone = true;
  }

  toString() {
    return getName();
  }

}

export const AROUND_2005 = Skin.AROUND_2005;
export const AROUND_2006 = Skin.AROUND_2006;
export const AROUND_2010 = Skin.AROUND_2010;

