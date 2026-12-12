import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HitpointsDisplayStyle } from './HitpointsDisplayStyle.js';
import { Config } from '../../config/Config.js';

export class OpponentInfoConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OpponentInfoConfig.__clinitDone) return;
    OpponentInfoConfig.__clinitDone = true;
  }

  lookupOnInteraction() {
    return false;
  }

  hitpointsDisplayStyle() {
    return HitpointsDisplayStyle.HITPOINTS;
  }

  showOpponentsInMenu() {
    return false;
  }

  showOpponentHealthOverlay() {
    return true;
  }

}

