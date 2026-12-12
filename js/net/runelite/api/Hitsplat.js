import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { BLOCK_ME } from './HitsplatID.js';
import { BLOCK_OTHER } from './HitsplatID.js';
import { DAMAGE_MAX_ME } from './HitsplatID.js';
import { DAMAGE_MAX_ME_CYAN } from './HitsplatID.js';
import { DAMAGE_MAX_ME_ORANGE } from './HitsplatID.js';
import { DAMAGE_MAX_ME_WHITE } from './HitsplatID.js';
import { DAMAGE_MAX_ME_YELLOW } from './HitsplatID.js';
import { DAMAGE_MAX_ME_POISE } from './HitsplatID.js';
import { DAMAGE_ME } from './HitsplatID.js';
import { DAMAGE_ME_CYAN } from './HitsplatID.js';
import { DAMAGE_ME_ORANGE } from './HitsplatID.js';
import { DAMAGE_ME_WHITE } from './HitsplatID.js';
import { DAMAGE_ME_YELLOW } from './HitsplatID.js';
import { DAMAGE_ME_POISE } from './HitsplatID.js';
import { DAMAGE_OTHER } from './HitsplatID.js';
import { DAMAGE_OTHER_CYAN } from './HitsplatID.js';
import { DAMAGE_OTHER_ORANGE } from './HitsplatID.js';
import { DAMAGE_OTHER_WHITE } from './HitsplatID.js';
import { DAMAGE_OTHER_YELLOW } from './HitsplatID.js';
import { DAMAGE_OTHER_POISE } from './HitsplatID.js';

export class Hitsplat {
  static __clinitDone = false;
  static __clinit() {
    if (Hitsplat.__clinitDone) return;
    Hitsplat.__clinitDone = true;
  }

  getHitsplatType() {
  }

  getAmount() {
  }

  getDisappearsOnGameCycle() {
  }

  isMine() {
    switch (this.getHitsplatType()) {
      case BLOCK_ME:
      case DAMAGE_ME:
      case DAMAGE_ME_CYAN:
      case DAMAGE_ME_YELLOW:
      case DAMAGE_ME_ORANGE:
      case DAMAGE_ME_WHITE:
      case DAMAGE_ME_POISE:
      case DAMAGE_MAX_ME:
      case DAMAGE_MAX_ME_CYAN:
      case DAMAGE_MAX_ME_ORANGE:
      case DAMAGE_MAX_ME_YELLOW:
      case DAMAGE_MAX_ME_WHITE:
      case DAMAGE_MAX_ME_POISE:
      default:
    }
  }

  isOthers() {
    switch (this.getHitsplatType()) {
      case BLOCK_OTHER:
      case DAMAGE_OTHER:
      case DAMAGE_OTHER_CYAN:
      case DAMAGE_OTHER_YELLOW:
      case DAMAGE_OTHER_ORANGE:
      case DAMAGE_OTHER_WHITE:
      case DAMAGE_OTHER_POISE:
      default:
    }
  }

}

