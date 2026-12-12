import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';

export class MouseDragEventForwarder extends MouseAdapter {
  target;

  static __ctorParams = {
    1: [{ type: "Component", ctor: () => Component }],
  };

  constructor(target) {
    super(...arguments);
    (this.target = target);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MouseDragEventForwarder.__clinitDone) return;
    MouseDragEventForwarder.__clinitDone = true;
  }

  mousePressed(e) {
    this.processEvent(e);
  }

  mouseDragged(e) {
    this.processEvent(e);
  }

  mouseReleased(e) {
    this.processEvent(e);
  }

  processEvent(e) {
    if (SwingUtilities.isLeftMouseButton(e))
    {
      let eventForTarget = SwingUtilities.convertMouseEvent(e.getSource(), e, this.target);
      this.target.dispatchEvent(eventForTarget);
    }
  }

}

