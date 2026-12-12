import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class FSFile {
  fileId = 0;
  nameHash = 0;
  contents;

  static __fieldAnns = {
    fileId: { type: "int", anns: ["Getter"] },
    nameHash: { type: "int", anns: ["Getter","Setter"] },
    contents: { type: "byte", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(fileId) {
    (this.fileId = fileId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FSFile.__clinitDone) return;
    FSFile.__clinitDone = true;
  }

  getSize() {
    return this.contents.length;
  }

}

