import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class ChatHistoryConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatHistoryConfig.__clinitDone) return;
    ChatHistoryConfig.__clinitDone = true;
  }

  retainChatHistory() {
    return true;
  }

  pmTargetCycling() {
    return true;
  }

  copyToClipboard() {
    return true;
  }

  clearHistory() {
    return true;
  }

}

