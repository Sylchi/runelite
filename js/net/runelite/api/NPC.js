import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Actor } from './Actor.js';

export class NPC extends Actor {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NPC.__clinitDone) return;
    NPC.__clinitDone = true;
  }

  getId() {
  }

  getName() {
  }

  getCombatLevel() {
  }

  getIndex() {
  }

  getComposition() {
  }

  getTransformedComposition() {
  }

  getModelOverrides() {
  }

  getChatheadOverrides() {
  }

  getOverheadArchiveIds() {
  }

  getOverheadSpriteIds() {
  }

}

