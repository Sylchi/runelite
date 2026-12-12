import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ChatPlayer } from './ChatPlayer.js';

export class FriendsChatMember extends ChatPlayer {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendsChatMember.__clinitDone) return;
    FriendsChatMember.__clinitDone = true;
  }

  getWorld() {
  }

  getRank() {
  }

}

