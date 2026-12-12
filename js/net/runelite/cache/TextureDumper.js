import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { TextureManager } from './TextureManager.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { TextureDefinition } from './definitions/TextureDefinition.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class TextureDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!TextureDumper.__f_logger_done) { TextureDumper.__f_logger_done = true; TextureDumper.__f_logger = LoggerFactory.getLogger((TextureDumper).class); }
    return TextureDumper.__f_logger;
  }
  static set logger(v) { TextureDumper.__f_logger = v; TextureDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TextureDumper.__clinitDone) return;
    TextureDumper.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(base);
      try {
        store.load();
        let tm = new TextureManager(store);
        tm.load();
        for (const texture of tm.getTextures())
        {
          Files.asCharSink(new File(outDir, (texture.getId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(texture));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    TextureDumper.logger.info("Dumped {} textures to {}", count, outDir);
  }

}

