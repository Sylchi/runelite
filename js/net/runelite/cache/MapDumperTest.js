import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { LocationsDefinition } from './definitions/LocationsDefinition.js';
import { MapDefinition } from './definitions/MapDefinition.js';
import { Store } from './fs/Store.js';
import { RegionLoader } from './region/RegionLoader.js';
import { XteaKeyManager } from './util/XteaKeyManager.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';

export class MapDumperTest {
  static __f_MAX_REGIONS_done = false;
  static get MAX_REGIONS() {
    if (!MapDumperTest.__f_MAX_REGIONS_done) { MapDumperTest.__f_MAX_REGIONS_done = true; MapDumperTest.__f_MAX_REGIONS = 25287; }
    return MapDumperTest.__f_MAX_REGIONS;
  }
  static set MAX_REGIONS(v) { MapDumperTest.__f_MAX_REGIONS = v; MapDumperTest.__f_MAX_REGIONS_done = true; }
  gson = new GsonBuilder().setPrettyPrinting().create();
  folder = StoreLocation.getTemporaryFolder();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MapDumperTest.__clinitDone) return;
    MapDumperTest.__clinitDone = true;
  }

  loadRegions(store) {
    let mapMap = new HashMap();
    let keyManager = new XteaKeyManager();
    let regionLoader = new RegionLoader(store, keyManager);
    for (let i = 0; (i < MapDumperTest.MAX_REGIONS); (i++))
    {
      let mapDef = regionLoader.loadMapDef(i);
      let locDef = regionLoader.loadLocDef(i);
      if (((mapDef == null) || (locDef == null)))
      {
        continue;
      }
      mapMap.put(mapDef, locDef);
    }
    return mapMap;
  }

  dumpJson() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    {
      const store = new Store(base);
      try {
        store.load();
        let regions = this.loadRegions(store);
        for (const entry of regions.entrySet())
        {
          let key = entry.getKey();
          let value_ = entry.getValue();
          let x = key.getRegionX();
          let y = key.getRegionY();
          Files.write(__getBytes(this.gson.toJson(key)), new File(outDir, (((("m" + x) + "_") + y) + ".json")));
          if ((value_ != null))
          {
            Files.write(__getBytes(this.gson.toJson(value_)), new File(outDir, (((("l" + x) + "_") + y) + ".json")));
          }
        }
      }
      finally
      {
        store.close();
      }
    }
    MapDumperTest.log.info("Dumped regions to {}", outDir);
  }

}

