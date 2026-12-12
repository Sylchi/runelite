import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Skin } from './Skin.js';

export class WidgetOverride {
  static FIXED_CORNER_TOP_LEFT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_CORNER_TOP_LEFT_2005" });
  static FIXED_CORNER_TOP_RIGHT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_CORNER_TOP_RIGHT_2005" });
  static FIXED_CORNER_BOTTOM_LEFT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_CORNER_BOTTOM_LEFT_2005" });
  static FIXED_CORNER_BOTTOM_RIGHT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_CORNER_BOTTOM_RIGHT_2005" });
  static FIXED_TOP_LEFT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_TOP_LEFT_2005" });
  static FIXED_TOP_RIGHT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_TOP_RIGHT_2005" });
  static FIXED_TOP_MIDDLE_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_TOP_MIDDLE_2005" });
  static FIXED_BOTTOM_LEFT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_BOTTOM_LEFT_2005" });
  static FIXED_BOTTOM_RIGHT_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_BOTTOM_RIGHT_2005" });
  static FIXED_BOTTOM_MIDDLE_2005 = Object.assign(new WidgetOverride(), { __enumName: "FIXED_BOTTOM_MIDDLE_2005" });
  name() { return this.__enumName; }
  static values() { return [WidgetOverride.FIXED_CORNER_TOP_LEFT_2005, WidgetOverride.FIXED_CORNER_TOP_RIGHT_2005, WidgetOverride.FIXED_CORNER_BOTTOM_LEFT_2005, WidgetOverride.FIXED_CORNER_BOTTOM_RIGHT_2005, WidgetOverride.FIXED_TOP_LEFT_2005, WidgetOverride.FIXED_TOP_RIGHT_2005, WidgetOverride.FIXED_TOP_MIDDLE_2005, WidgetOverride.FIXED_BOTTOM_LEFT_2005, WidgetOverride.FIXED_BOTTOM_RIGHT_2005, WidgetOverride.FIXED_BOTTOM_MIDDLE_2005]; }

  skin;
  name;
  widgetInfo = 0;

  getSkin() {
    return this.skin;
  }

  setSkin(v) {
    this.skin = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getWidgetInfo() {
    return this.widgetInfo;
  }

  setWidgetInfo(v) {
    this.widgetInfo = v;
  }

  static __fieldAnns = {
    widgetInfo: { type: "int", anns: ["Component"] },
  };

  static __ctorParams = {
    3: [{ type: "Skin", ctor: () => Skin }, { type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(skin, name, widgetInfo) {
    (this.skin = skin);
    (this.name = name);
    (this.widgetInfo = widgetInfo);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetOverride.__clinitDone) return;
    WidgetOverride.__clinitDone = true;
  }

}

