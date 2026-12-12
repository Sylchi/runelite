import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { MapImageDumper } from './MapImageDumper.js';
import { StoreLocation } from './StoreLocation.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Store } from './fs/Store.js';
import { Region } from './region/Region.js';
import { RegionLoader } from './region/RegionLoader.js';
import { XteaKeyManager } from './util/XteaKeyManager.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class MapImageDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!MapImageDumperTest.__f_logger_done) { MapImageDumperTest.__f_logger_done = true; MapImageDumperTest.__f_logger = LoggerFactory.getLogger((MapImageDumperTest).class); }
    return MapImageDumperTest.__f_logger;
  }
  static set logger(v) { MapImageDumperTest.__f_logger = v; MapImageDumperTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MapImageDumperTest.__clinitDone) return;
    MapImageDumperTest.__clinitDone = true;
  }

  dumpMap() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    {
      const store = new Store(base);
      try {
        store.load();
        let keyManager = new XteaKeyManager();
        keyManager.loadKeys(null);
        let dumper = new MapImageDumper(store, keyManager);
        dumper.load();
        for (let i = 0; (i < Region.Z); (i++))
        {
          let image = dumper.drawMap(i);
          let imageFile = new File(outDir, (("img-" + i) + ".png"));
          ImageIO.write(image, "png", imageFile);
          MapImageDumperTest.logger.info("Wrote image {}", imageFile);
        }
      }
      finally
      {
        store.close();
      }
    }
  }

  dumpRegions() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    {
      const store = new Store(base);
      try {
        store.load();
        let keyManager = new XteaKeyManager();
        keyManager.loadKeys(null);
        let regionLoader = new RegionLoader(store, keyManager);
        regionLoader.loadRegions();
        let dumper = new MapImageDumper(store, regionLoader);
        dumper.load();
        let z = 0;
        for (const region of regionLoader.getRegions())
        {
          let imageFile = new File(outDir, (((("img-" + z) + "-") + region.getRegionID()) + ".png"));
          let image = dumper.drawRegion(region, z);
          ImageIO.write(image, "png", imageFile);
        }
      }
      finally
      {
        store.close();
      }
    }
  }

}

