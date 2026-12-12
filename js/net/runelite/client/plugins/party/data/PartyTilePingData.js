import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';

export class PartyTilePingData {
  point;
  color;
  alpha = 255;
  creationTime = System.nanoTime();

  getPoint() {
    return this.point;
  }

  setPoint(v) {
    this.point = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  getAlpha() {
    return this.alpha;
  }

  setAlpha(v) {
    this.alpha = v;
  }

  getCreationTime() {
    return this.creationTime;
  }

  setCreationTime(v) {
    this.creationTime = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyTilePingData.__clinitDone) return;
    PartyTilePingData.__clinitDone = true;
  }

}

