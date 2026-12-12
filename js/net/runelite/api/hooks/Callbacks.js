import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { MainBufferProvider } from '../MainBufferProvider.js';
import { Renderable } from '../Renderable.js';
import { Widget } from '../widgets/Widget.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Callbacks {
  static __clinitDone = false;
  static __clinit() {
    if (Callbacks.__clinitDone) return;
    Callbacks.__clinitDone = true;
  }

  post(event) {
  }

  postDeferred(event) {
  }

  tick() {
  }

  tickEnd() {
  }

  frame() {
  }

  serverTick() {
  }

  drawScene() {
  }

  drawAboveOverheads() {
  }

  draw(...__args) {
    if (__args.length === 4) {
      if (typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.draw$4(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[1] === 'boolean') return this.draw$2(...__args);
    }
  }

  draw$4(mainBufferProvider, graphics, x, y) {
  }

  draw$2(renderable, drawingUi) {
  }

  drawInterface(interfaceId, widgetItems) {
  }

  drawLayer(layer, widgetItems) {
  }

  mousePressed(mouseEvent) {
  }

  mouseReleased(mouseEvent) {
  }

  mouseClicked(mouseEvent) {
  }

  mouseEntered(mouseEvent) {
  }

  mouseExited(mouseEvent) {
  }

  mouseDragged(mouseEvent) {
  }

  mouseMoved(mouseEvent) {
  }

  mouseWheelMoved(event) {
  }

  keyPressed(keyEvent) {
  }

  keyReleased(keyEvent) {
  }

  keyTyped(keyEvent) {
  }

  error(message, reason) {
  }

  openUrl(url) {
  }

  isRuneLiteClientOutdated() {
  }

}

