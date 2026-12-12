import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GsonBuilder } from '../../../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { FileWriter } from '../../../../../../tools/runtime/java/io/FileWriter.js';
import { ItemDefinition } from '../ItemDefinition.js';

export class ItemExporter {
  item;
  gson;

  static __ctorParams = {
    1: [{ type: "ItemDefinition", ctor: () => ItemDefinition }],
  };

  constructor(item) {
    (this.item = item);
    let builder = new GsonBuilder().setPrettyPrinting();
    (this.gson = builder.create());
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemExporter.__clinitDone) return;
    ItemExporter.__clinitDone = true;
  }

  export_() {
    return this.gson.toJson(this.item);
  }

  exportTo(file) {
    {
      const fw = new FileWriter(file);
      try {
        fw.write(this.export_());
      }
      finally
      {
        fw.close();
      }
    }
  }

}

