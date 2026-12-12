import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberMessage } from '../../party/messages/PartyMemberMessage.js';
import { SpecialWeapon } from './SpecialWeapon.js';

export class SpecialCounterUpdate extends PartyMemberMessage {
  npcIndex = 0;
  weapon;
  hit = 0;
  world = 0;
  playerId = 0;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpecialCounterUpdate.__clinitDone) return;
    SpecialCounterUpdate.__clinitDone = true;
  }

}

