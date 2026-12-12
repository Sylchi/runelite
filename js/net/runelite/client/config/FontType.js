import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Serializer } from './Serializer.js';
import { FontManager } from '../ui/FontManager.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class FontType {
  static __f_REGULAR_done = false;
  static get REGULAR() {
    if (!FontType.__f_REGULAR_done) { FontType.__f_REGULAR_done = true; FontType.__f_REGULAR = new FontType().withFamily(FontManager.getRunescapeFont().getFamily()).withSize(16); }
    return FontType.__f_REGULAR;
  }
  static set REGULAR(v) { FontType.__f_REGULAR = v; FontType.__f_REGULAR_done = true; }
  static __f_BOLD_done = false;
  static get BOLD() {
    if (!FontType.__f_BOLD_done) { FontType.__f_BOLD_done = true; FontType.__f_BOLD = new FontType().withFamily(FontManager.getRunescapeBoldFont().getFamily()).withSize(16).withBold(true); }
    return FontType.__f_BOLD;
  }
  static set BOLD(v) { FontType.__f_BOLD = v; FontType.__f_BOLD_done = true; }
  static __f_SMALL_done = false;
  static get SMALL() {
    if (!FontType.__f_SMALL_done) { FontType.__f_SMALL_done = true; FontType.__f_SMALL = new FontType().withFamily(FontManager.getRunescapeSmallFont().getFamily()).withSize(16); }
    return FontType.__f_SMALL;
  }
  static set SMALL(v) { FontType.__f_SMALL = v; FontType.__f_SMALL_done = true; }
  family;
  size = 0;
  bold = false;
  italic = false;
  font;

  withFamily(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.family = v;
    return c;
  }

  withSize(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.size = v;
    return c;
  }

  withBold(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.bold = v;
    return c;
  }

  withItalic(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.italic = v;
    return c;
  }

  withFont(v) {
    const c = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    c.font = v;
    return c;
  }

  getFamily() {
    return this.family;
  }

  setFamily(v) {
    this.family = v;
  }

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  isBold() {
    return this.bold;
  }

  setBold(v) {
    this.bold = v;
  }

  isItalic() {
    return this.italic;
  }

  setItalic(v) {
    this.italic = v;
  }

  setFont(v) {
    this.font = v;
  }

  constructor(a0, a1, a2, a3, a4) {
    this.family = a0;
    this.size = a1;
    this.bold = a2;
    this.italic = a3;
    this.font = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontType.__clinitDone) return;
    FontType.__clinitDone = true;
  }

  getStyle() {
    return ((this.bold ? Font.BOLD : Font.PLAIN) | (this.italic ? Font.ITALIC : Font.PLAIN));
  }

  getFont() {
    if ((this.font != null))
    {
      return this.font;
    }
    return (this.font = FontManager.getFallbackFont(this.family, this.getStyle(), this.size));
  }

}

export class FontTypeSerializer {
  gson;

  static __ctorParams = {
    1: [{ type: "Gson" }],
  };

  constructor(gson) {
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontTypeSerializer.__clinitDone) return;
    FontTypeSerializer.__clinitDone = true;
  }

  serialize(value_) {
    return this.gson.toJson(value_);
  }

  deserialize(s) {
    if (__eq("REGULAR", s))
    {
      return FontType.REGULAR;
    }
    else
    if (__eq("BOLD", s))
    {
      return FontType.BOLD;
    }
    else
    if (__eq("SMALL", s))
    {
      return FontType.SMALL;
    }
    return this.gson.fromJson(s, (FontType).class);
  }

}

