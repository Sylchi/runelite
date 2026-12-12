import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { HeightMapDumper } from './HeightMapDumper.js';
import { StoreLocation } from './StoreLocation.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class HeightMapDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!HeightMapDumperTest.__f_logger_done) { HeightMapDumperTest.__f_logger_done = true; HeightMapDumperTest.__f_logger = LoggerFactory.getLogger((HeightMapDumperTest).class); }
    return HeightMapDumperTest.__f_logger;
  }
  static set logger(v) { HeightMapDumperTest.__f_logger = v; HeightMapDumperTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HeightMapDumperTest.__clinitDone) return;
    HeightMapDumperTest.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    {
      const store = new Store(base);
      try {
        store.load();
        let dumper = new HeightMapDumper(store);
        dumper.load(null);
        let image = dumper.drawHeightMap(0);
        let imageFile = new File(outDir, "heightmap-0.png");
        ImageIO.write(image, "png", imageFile);
        HeightMapDumperTest.logger.info("Wrote image {}", imageFile);
      }
      finally
      {
        store.close();
      }
    }
  }

}

