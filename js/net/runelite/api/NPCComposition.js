import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ParamHolder } from './ParamHolder.js';

export class NPCComposition extends ParamHolder {
  STAT_ATTACK = 0;
  STAT_DEFENCE = 1;
  STAT_STRENGTH = 2;
  STAT_HITPOINTS = 3;
  STAT_RANGED = 4;
  STAT_MAGIC = 5;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NPCComposition.__clinitDone) return;
    NPCComposition.__clinitDone = true;
  }

  getName() {
  }

  getModels() {
  }

  getChatheadModels() {
  }

  getOps() {
  }

  getActions() {
  }

  isInteractible() {
  }

  isMinimapVisible() {
  }

  getId() {
  }

  getCombatLevel() {
  }

  getConfigs() {
  }

  transform() {
  }

  getSize() {
  }

  isFollower() {
  }

  getColorToReplace() {
  }

  getColorToReplaceWith() {
  }

  getWidthScale() {
  }

  getHeightScale() {
  }

  getFootprintSize() {
  }

  getStats() {
  }

}

