import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { PartyMemberMessage } from '../../../party/messages/PartyMemberMessage.js';

export class MemberColorUpdate extends PartyMemberMessage {
  color;

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  constructor(a0) {
    super(...arguments);
    this.color = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MemberColorUpdate.__clinitDone) return;
    MemberColorUpdate.__clinitDone = true;
  }

}

