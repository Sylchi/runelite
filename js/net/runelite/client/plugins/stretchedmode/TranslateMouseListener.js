import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Client } from '../../../api/Client.js';
import { MouseListener } from '../../input/MouseListener.js';

export class TranslateMouseListener {
  client;

  static __ctorParams = {
    1: [{ type: "Client" }],
  };

  constructor(client) {
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TranslateMouseListener.__clinitDone) return;
    TranslateMouseListener.__clinitDone = true;
  }

  mouseClicked(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mousePressed(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mouseReleased(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mouseEntered(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mouseExited(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mouseDragged(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  mouseMoved(mouseEvent) {
    return this.translateEvent(mouseEvent);
  }

  translateEvent(e) {
    let stretchedDimensions = this.client.getStretchedDimensions();
    let realDimensions = this.client.getRealDimensions();
    let newX = (((Math.trunc(e.getX() / (Math.trunc(stretchedDimensions.width / realDimensions.getWidth()))))) | 0);
    let newY = (((Math.trunc(e.getY() / (Math.trunc(stretchedDimensions.height / realDimensions.getHeight()))))) | 0);
    let mouseEvent = new MouseEvent(e.getSource(), e.getID(), e.getWhen(), e.getModifiersEx(), newX, newY, e.getClickCount(), e.isPopupTrigger(), e.getButton());
    if (e.isConsumed())
    {
      mouseEvent.consume();
    }
    return mouseEvent;
  }

}

