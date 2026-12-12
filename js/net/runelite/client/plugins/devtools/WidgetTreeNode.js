import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WidgetInspector } from './WidgetInspector.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WidgetTreeNode extends DefaultMutableTreeNode {
  type;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Widget" }],
  };

  constructor(type, widget) {
    super(widget);
    (this.type = type);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetTreeNode.__clinitDone) return;
    WidgetTreeNode.__clinitDone = true;
  }

  getWidget() {
    return getUserObject();
  }

  toString() {
    return ((this.type + " ") + WidgetInspector.getWidgetIdentifier(this.getWidget()));
  }

}

