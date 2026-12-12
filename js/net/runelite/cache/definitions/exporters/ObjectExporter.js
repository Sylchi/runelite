import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GsonBuilder } from '../../../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { FileWriter } from '../../../../../../tools/runtime/java/io/FileWriter.js';
import { ObjectDefinition } from '../ObjectDefinition.js';

export class ObjectExporter {
  object;
  gson;

  static __ctorParams = {
    1: [{ type: "ObjectDefinition", ctor: () => ObjectDefinition }],
  };

  constructor(object) {
    (this.object = object);
    let builder = new GsonBuilder().setPrettyPrinting();
    (this.gson = builder.create());
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectExporter.__clinitDone) return;
    ObjectExporter.__clinitDone = true;
  }

  export_() {
    return this.gson.toJson(this.object);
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

