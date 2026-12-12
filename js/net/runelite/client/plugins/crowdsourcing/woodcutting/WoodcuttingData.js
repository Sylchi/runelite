import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { SkillingEndReason } from '../skilling/SkillingEndReason.js';

export class WoodcuttingData {
  level = 0;
  startTick = 0;
  endTick = 0;
  chopTicks;
  nestTicks;
  axe = 0;
  treeId = 0;
  treeLocation;
  reason;

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getStartTick() {
    return this.startTick;
  }

  setStartTick(v) {
    this.startTick = v;
  }

  getEndTick() {
    return this.endTick;
  }

  setEndTick(v) {
    this.endTick = v;
  }

  getChopTicks() {
    return this.chopTicks;
  }

  setChopTicks(v) {
    this.chopTicks = v;
  }

  getNestTicks() {
    return this.nestTicks;
  }

  setNestTicks(v) {
    this.nestTicks = v;
  }

  getAxe() {
    return this.axe;
  }

  setAxe(v) {
    this.axe = v;
  }

  getTreeId() {
    return this.treeId;
  }

  setTreeId(v) {
    this.treeId = v;
  }

  getTreeLocation() {
    return this.treeLocation;
  }

  setTreeLocation(v) {
    this.treeLocation = v;
  }

  getReason() {
    return this.reason;
  }

  setReason(v) {
    this.reason = v;
  }

  constructor(a0, a1, a2, a3, a4, a5, a6, a7, a8) {
    this.level = a0;
    this.startTick = a1;
    this.endTick = a2;
    this.chopTicks = a3;
    this.nestTicks = a4;
    this.axe = a5;
    this.treeId = a6;
    this.treeLocation = a7;
    this.reason = a8;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingData.__clinitDone) return;
    WoodcuttingData.__clinitDone = true;
  }

}

