import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { LayoutableRenderableEntity } from '../components/LayoutableRenderableEntity.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class Tooltip {
  text;
  component;

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getComponent() {
    return this.component;
  }

  setComponent(v) {
    this.component = v;
  }

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
    1: [{ type: "LayoutableRenderableEntity" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(text) {
    (this.text = text);
  }

  __ctor1(component) {
    (this.component = component);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Tooltip.__clinitDone) return;
    Tooltip.__clinitDone = true;
  }

}

