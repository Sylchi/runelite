import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class FileData {
  id = 0;
  nameHash = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getNameHash() {
    return this.nameHash;
  }

  setNameHash(v) {
    this.nameHash = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FileData.__clinitDone) return;
    FileData.__clinitDone = true;
  }

}

