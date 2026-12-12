import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatCommand {
  name;
  async_;
  execute;
  input;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  isAsync() {
    return this.async_;
  }

  setAsync(v) {
    this.async_ = v;
  }

  getExecute() {
    return this.execute;
  }

  setExecute(v) {
    this.execute = v;
  }

  getInput() {
    return this.input;
  }

  setInput(v) {
    this.input = v;
  }

  constructor(a0, a1, a2, a3) {
    this.name = a0;
    this.async_ = a1;
    this.execute = a2;
    this.input = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatCommand.__clinitDone) return;
    ChatCommand.__clinitDone = true;
  }

}

