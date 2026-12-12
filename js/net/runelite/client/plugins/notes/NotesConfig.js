import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class NotesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NotesConfig.__clinitDone) return;
    NotesConfig.__clinitDone = true;
  }

  notesData(...__args) {
    if (__args.length === 0) {
      return this.notesData$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.notesData$1(...__args);
    }
  }

  notesData$0() {
    return "";
  }

  notesData$1(str) {
  }

}

