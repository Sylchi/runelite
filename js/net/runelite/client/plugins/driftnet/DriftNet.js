import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DriftNetStatus } from './DriftNetStatus.js';
import { GameObject } from '../../../api/GameObject.js';

export class DriftNet {
  objectId = 0;
  statusVarbit = 0;
  countVarbit = 0;
  adjacentTiles;
  net;
  status;
  count = 0;
  prevTickStatus;

  getObjectId() {
    return this.objectId;
  }

  setObjectId(v) {
    this.objectId = v;
  }

  getStatusVarbit() {
    return this.statusVarbit;
  }

  setStatusVarbit(v) {
    this.statusVarbit = v;
  }

  getCountVarbit() {
    return this.countVarbit;
  }

  setCountVarbit(v) {
    this.countVarbit = v;
  }

  getAdjacentTiles() {
    return this.adjacentTiles;
  }

  setAdjacentTiles(v) {
    this.adjacentTiles = v;
  }

  getNet() {
    return this.net;
  }

  setNet(v) {
    this.net = v;
  }

  getStatus() {
    return this.status;
  }

  setStatus(v) {
    this.status = v;
  }

  getCount() {
    return this.count;
  }

  setCount(v) {
    this.count = v;
  }

  getPrevTickStatus() {
    return this.prevTickStatus;
  }

  setPrevTickStatus(v) {
    this.prevTickStatus = v;
  }

  static __fieldAnns = {
    statusVarbit: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
    countVarbit: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
    prevTickStatus: { type: "DriftNetStatus", anns: ["Setter"], ctor: () => DriftNetStatus },
  };

  static __clinitDone = false;
  static __clinit() {
    if (DriftNet.__clinitDone) return;
    DriftNet.__clinitDone = true;
  }

  isNotAcceptingFish() {
    return (((this.status != DriftNetStatus.CATCH) && (this.status != DriftNetStatus.SET)) || ((this.prevTickStatus != DriftNetStatus.CATCH) && (this.prevTickStatus != DriftNetStatus.SET)));
  }

  getFormattedCountText() {
    return ((this.status != DriftNetStatus.UNSET) ? (this.count + "/10") : "");
  }

}

