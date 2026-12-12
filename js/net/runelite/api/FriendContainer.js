import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { NameableContainer } from './NameableContainer.js';

export class FriendContainer extends NameableContainer {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendContainer.__clinitDone) return;
    FriendContainer.__clinitDone = true;
  }

  getPendingLogins() {
  }

}

