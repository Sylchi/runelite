import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Region } from './Region.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { IndexType } from '../IndexType.js';
import { LocationsDefinition } from '../definitions/LocationsDefinition.js';
import { MapDefinition } from '../definitions/MapDefinition.js';
import { LocationsLoader } from '../definitions/loaders/LocationsLoader.js';
import { MapLoader } from '../definitions/loaders/MapLoader.js';
import { Archive } from '../fs/Archive.js';
import { Index } from '../fs/Index.js';
import { Storage } from '../fs/Storage.js';
import { Store } from '../fs/Store.js';
import { KeyProvider } from '../util/KeyProvider.js';

export class RegionLoader {
  static __f_MAX_REGION_done = false;
  static get MAX_REGION() {
    if (!RegionLoader.__f_MAX_REGION_done) { RegionLoader.__f_MAX_REGION_done = true; RegionLoader.__f_MAX_REGION = 25287; }
    return RegionLoader.__f_MAX_REGION;
  }
  static set MAX_REGION(v) { RegionLoader.__f_MAX_REGION = v; RegionLoader.__f_MAX_REGION_done = true; }
  store;
  index;
  keyProvider;
  regions = new HashMap();
  lowestX = null;
  lowestX = null;
  highestX = null;
  highestX = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "Store", ctor: () => Store }, { type: "KeyProvider" }],
  };

  constructor(store, keyProvider) {
    (this.store = store);
    (this.index = store.getIndex(IndexType.MAPS));
    (this.keyProvider = keyProvider);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RegionLoader.__clinitDone) return;
    RegionLoader.__clinitDone = true;
  }

  loadRegions() {
    if ((!__isEmpty(this.regions)))
    {
      return;
    }
    for (let i = 0; (i < RegionLoader.MAX_REGION); (i++))
    {
      try {
        this.loadRegionFromArchive(i);
      }
      catch (ex)
      {
        RegionLoader.log.debug(("Can't decrypt region " + i), ex);
      }
    }
  }

  loadMapDef(i) {
    let x = (i >> 8);
    let y = (i & 255);
    let storage = this.store.getStorage();
    let data;
    if (this.index.isNamed())
    {
      let map = this.index.findArchiveByName(((("m" + x) + "_") + y));
      if ((map == null))
      {
        return null;
      }
      (data = map.decompress(storage.loadArchive(map)));
    }
    else
    {
      let archive = this.index.getArchive(i);
      if ((archive == null))
      {
        return null;
      }
      (data = archive.getFiles(storage.loadArchive(archive)).findFile(0).getContents());
    }
    return new MapLoader().load(x, y, data);
  }

  loadLocDef(i) {
    let x = (i >> 8);
    let y = (i & 255);
    let storage = this.store.getStorage();
    let data;
    if (this.index.isNamed())
    {
      let locs = this.index.findArchiveByName(((("l" + x) + "_") + y));
      if ((locs == null))
      {
        return null;
      }
      let keys = this.keyProvider.getKey(i);
      if ((keys == null))
      {
        return null;
      }
      (data = locs.decompress(storage.loadArchive(locs), keys));
    }
    else
    {
      let archive = this.index.getArchive(i);
      if ((archive == null))
      {
        return null;
      }
      (data = archive.getFiles(storage.loadArchive(archive)).findFile(1).getContents());
    }
    return new LocationsLoader().load(x, y, data);
  }

  loadRegionFromArchive(i) {
    let mapDef = this.loadMapDef(i);
    let locDef = this.loadLocDef(i);
    if ((mapDef == null))
    {
      return null;
    }
    let region = new Region(i);
    region.loadTerrain(mapDef);
    if ((locDef != null))
    {
      region.loadLocations(locDef);
    }
    this.regions.put(i, region);
    return region;
  }

  loadRegion(id, map, locs) {
    let r = new Region(id);
    r.loadTerrain(map);
    if ((locs != null))
    {
      r.loadLocations(locs);
    }
    this.regions.put(id, r);
    return r;
  }

  calculateBounds() {
    for (const region of this.regions.values())
    {
      if (((this.lowestX == null) || (region.getBaseX() < this.lowestX.getBaseX())))
      {
        (this.lowestX = region);
      }
      if (((this.highestX == null) || (region.getBaseX() > this.highestX.getBaseX())))
      {
        (this.highestX = region);
      }
      if (((lowestY == null) || (region.getBaseY() < lowestY.getBaseY())))
      {
        (lowestY = region);
      }
      if (((highestY == null) || (region.getBaseY() > highestY.getBaseY())))
      {
        (highestY = region);
      }
    }
  }

  getRegions() {
    return this.regions.values();
  }

  findRegionForWorldCoordinates(x, y) {
    (x >>>= 6);
    (y >>>= 6);
    return this.regions.get_(((x << 8) | y));
  }

  findRegionForRegionCoordinates(x, y) {
    return this.regions.get_(((x << 8) | y));
  }

  getLowestX() {
    return this.lowestX;
  }

  getLowestY() {
    return lowestY;
  }

  getHighestX() {
    return this.highestX;
  }

  getHighestY() {
    return highestY;
  }

}

