import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Client } from '../../../api/Client.js';
import { MouseWheelListener } from '../../input/MouseWheelListener.js';

export class TranslateMouseWheelListener {
  client;

  static __ctorParams = {
    1: [{ type: "Client" }],
  };

  constructor(client) {
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TranslateMouseWheelListener.__clinitDone) return;
    TranslateMouseWheelListener.__clinitDone = true;
  }

  mouseWheelMoved(event) {
    return this.translateEvent(event);
  }

  translateEvent(e) {
    let stretchedDimensions = this.client.getStretchedDimensions();
    let realDimensions = this.client.getRealDimensions();
    let newX = (((Math.trunc(e.getX() / (Math.trunc(stretchedDimensions.width / realDimensions.getWidth()))))) | 0);
    let newY = (((Math.trunc(e.getY() / (Math.trunc(stretchedDimensions.height / realDimensions.getHeight()))))) | 0);
    return new MouseWheelEvent(e.getSource(), e.getID(), e.getWhen(), e.getModifiers(), newX, newY, e.getClickCount(), e.isPopupTrigger(), e.getScrollType(), e.getScrollAmount(), e.getWheelRotation());
  }

}

