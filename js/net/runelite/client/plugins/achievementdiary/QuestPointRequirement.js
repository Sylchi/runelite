import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Requirement } from './Requirement.js';
import { Client } from '../../../api/Client.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';

export class QuestPointRequirement {
  qp = 0;

  getQp() {
    return this.qp;
  }

  setQp(v) {
    this.qp = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (QuestPointRequirement.__clinitDone) return;
    QuestPointRequirement.__clinitDone = true;
  }

  toString() {
    return ((this.qp + " ") + "Quest points");
  }

  satisfiesRequirement(client) {
    return (client.getVarpValue(VarPlayerID.QP) >= this.qp);
  }

}

