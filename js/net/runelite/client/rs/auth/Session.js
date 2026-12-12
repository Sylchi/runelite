import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Session {
  sessionId;
  sub;
  nickname;

  getSessionId() {
    return this.sessionId;
  }

  setSessionId(v) {
    this.sessionId = v;
  }

  getSub() {
    return this.sub;
  }

  setSub(v) {
    this.sub = v;
  }

  getNickname() {
    return this.nickname;
  }

  setNickname(v) {
    this.nickname = v;
  }

  constructor(a0, a1, a2) {
    this.sessionId = a0;
    this.sub = a1;
    this.nickname = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Session.__clinitDone) return;
    Session.__clinitDone = true;
  }

}

