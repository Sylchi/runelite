import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { WidgetInfo } from '../../api/widgets/WidgetInfo.js';
import { JagexColors } from '../ui/JagexColors.js';
import { ColorUtil } from '../util/ColorUtil.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class WidgetMenuOption {
  menuOption;
  menuTarget;
  color = JagexColors.MENU_TARGET;
  widgetIds = 0;
  callback;

  static __fieldAnns = {
    menuOption: { type: "String", anns: ["Getter","Setter"], ctor: () => String },
    menuTarget: { type: "String", anns: ["Getter"], ctor: () => String },
    color: { type: "Color", anns: ["Getter","Setter"], ctor: () => Color },
    widgetIds: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)","Component"] },
  };

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "WidgetInfo", ctor: () => WidgetInfo }],
    3: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && __args[2] instanceof WidgetInfo) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(menuOption, menuTarget, widget) {
    this.__ctor0(menuOption, menuTarget, widget.getId());
  }

  __ctor1(menuOption, menuTarget, widgetIds) {
    (this.menuOption = menuOption);
    this.setMenuTarget(menuTarget);
    (this.widgetIds = widgetIds);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetMenuOption.__clinitDone) return;
    WidgetMenuOption.__clinitDone = true;
  }

  setMenuTarget(target) {
    (this.menuTarget = ColorUtil.wrapWithColorTag(target, this.color));
  }

}

