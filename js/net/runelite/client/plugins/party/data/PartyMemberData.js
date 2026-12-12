import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { WorldMapPoint } from '../../../ui/overlay/worldmap/WorldMapPoint.js';

export class PartyMemberData {
  memberId;
  worldMapPoint;
  panel = new PanelComponent();
  color = Color.WHITE;

  getMemberId() {
    return this.memberId;
  }

  setMemberId(v) {
    this.memberId = v;
  }

  getWorldMapPoint() {
    return this.worldMapPoint;
  }

  setWorldMapPoint(v) {
    this.worldMapPoint = v;
  }

  getPanel() {
    return this.panel;
  }

  setPanel(v) {
    this.panel = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyMemberData.__clinitDone) return;
    PartyMemberData.__clinitDone = true;
  }

}

