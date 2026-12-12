import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdArea {
  static ASGARNIA = Object.assign(new HotColdArea(), { __enumName: "ASGARNIA" });
  static DESERT = Object.assign(new HotColdArea(), { __enumName: "DESERT" });
  static FELDIP_HILLS = Object.assign(new HotColdArea(), { __enumName: "FELDIP_HILLS" });
  static FREMENNIK_PROVINCE = Object.assign(new HotColdArea(), { __enumName: "FREMENNIK_PROVINCE" });
  static KANDARIN = Object.assign(new HotColdArea(), { __enumName: "KANDARIN" });
  static KARAMJA = Object.assign(new HotColdArea(), { __enumName: "KARAMJA" });
  static MISTHALIN = Object.assign(new HotColdArea(), { __enumName: "MISTHALIN" });
  static MORYTANIA = Object.assign(new HotColdArea(), { __enumName: "MORYTANIA" });
  static OCEAN = Object.assign(new HotColdArea(), { __enumName: "OCEAN" });
  static VARLAMORE = Object.assign(new HotColdArea(), { __enumName: "VARLAMORE" });
  static WESTERN_PROVINCE = Object.assign(new HotColdArea(), { __enumName: "WESTERN_PROVINCE" });
  static WILDERNESS = Object.assign(new HotColdArea(), { __enumName: "WILDERNESS" });
  static ZEAH = Object.assign(new HotColdArea(), { __enumName: "ZEAH" });
  name() { return this.__enumName; }
  static values() { return [HotColdArea.ASGARNIA, HotColdArea.DESERT, HotColdArea.FELDIP_HILLS, HotColdArea.FREMENNIK_PROVINCE, HotColdArea.KANDARIN, HotColdArea.KARAMJA, HotColdArea.MISTHALIN, HotColdArea.MORYTANIA, HotColdArea.OCEAN, HotColdArea.VARLAMORE, HotColdArea.WESTERN_PROVINCE, HotColdArea.WILDERNESS, HotColdArea.ZEAH]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  constructor(a0) {
    this.name = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdArea.__clinitDone) return;
    HotColdArea.__clinitDone = true;
  }

}

export const ASGARNIA = HotColdArea.ASGARNIA;
export const DESERT = HotColdArea.DESERT;
export const FELDIP_HILLS = HotColdArea.FELDIP_HILLS;
export const FREMENNIK_PROVINCE = HotColdArea.FREMENNIK_PROVINCE;
export const KANDARIN = HotColdArea.KANDARIN;
export const KARAMJA = HotColdArea.KARAMJA;
export const MISTHALIN = HotColdArea.MISTHALIN;
export const MORYTANIA = HotColdArea.MORYTANIA;
export const OCEAN = HotColdArea.OCEAN;
export const VARLAMORE = HotColdArea.VARLAMORE;
export const WESTERN_PROVINCE = HotColdArea.WESTERN_PROVINCE;
export const WILDERNESS = HotColdArea.WILDERNESS;
export const ZEAH = HotColdArea.ZEAH;

