import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { ScriptDefinition } from './definitions/ScriptDefinition.js';
import { WorldMapCompositeDefinition } from './definitions/WorldMapCompositeDefinition.js';
import { ScriptLoader } from './definitions/loaders/ScriptLoader.js';
import { WorldMapCompositeLoader } from './definitions/loaders/WorldMapCompositeLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { Index } from './fs/Index.js';
import { Position } from './region/Position.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../tools/runtime/java/util/List.js';

export class WorldMapManager {
  static __f_DETAILS_ID_done = false;
  static get DETAILS_ID() {
    if (!WorldMapManager.__f_DETAILS_ID_done) { WorldMapManager.__f_DETAILS_ID_done = true; WorldMapManager.__f_DETAILS_ID = 0; }
    return WorldMapManager.__f_DETAILS_ID;
  }
  static set DETAILS_ID(v) { WorldMapManager.__f_DETAILS_ID = v; WorldMapManager.__f_DETAILS_ID_done = true; }
  static __f_COMPOSITEMAP_ID_done = false;
  static get COMPOSITEMAP_ID() {
    if (!WorldMapManager.__f_COMPOSITEMAP_ID_done) { WorldMapManager.__f_COMPOSITEMAP_ID_done = true; WorldMapManager.__f_COMPOSITEMAP_ID = 1; }
    return WorldMapManager.__f_COMPOSITEMAP_ID;
  }
  static set COMPOSITEMAP_ID(v) { WorldMapManager.__f_COMPOSITEMAP_ID = v; WorldMapManager.__f_COMPOSITEMAP_ID_done = true; }
  store;
  worldMapCompositeDefinitions = new ArrayList();
  elements = new ArrayList();
  intermapLinks = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapManager.__clinitDone) return;
    WorldMapManager.__clinitDone = true;
  }

  load() {
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.WORLDMAP);
    let compositeMapArchive = (index.isNamed() ? index.findArchiveByName("compositemap") : index.getArchive(WorldMapManager.COMPOSITEMAP_ID));
    let worldMapCompositeLoader = new WorldMapCompositeLoader();
    worldMapCompositeLoader.configureForRevision(index.getRevision());
    let compositeMapFiles = compositeMapArchive.getFiles(storage.loadArchive(compositeMapArchive));
    for (const compositeFile of compositeMapFiles.getFiles())
    {
      let composite = worldMapCompositeLoader.load(compositeFile.getContents());
      this.worldMapCompositeDefinitions.add(composite);
    }
    for (const compositeDefinition of this.worldMapCompositeDefinitions)
    {
      this.elements.addAll(compositeDefinition.getWorldMapElementDefinitions());
    }
    let intermapLinkScriptId = 1705;
    let scriptIndex = this.store.getIndex(IndexType.CLIENTSCRIPT);
    let intermapLinkScript = scriptIndex.getArchive(intermapLinkScriptId);
    let data = storage.loadArchive(intermapLinkScript);
    let file = intermapLinkScript.getFiles(data).findFile(0);
    let scriptLoader = new ScriptLoader().configureForRevision(scriptIndex.getRevision());
    let scriptDefinition = scriptLoader.load(intermapLinkScriptId, file.getContents());
    let linkEnds = new ArrayList();
    for (let i = 1; (i < scriptDefinition.getIntOperands().length); (i++))
    {
      if ((scriptDefinition.getIntOperands()[i] == 1706))
      {
        linkEnds.add(Position.fromPacked(scriptDefinition.getIntOperands()[(i - 1)]));
      }
    }
    let linkSwitch = scriptDefinition.getSwitches()[0];
    let linkStarts = Arrays.stream(linkSwitch.keySet().toArray()).sorted(Comparator.comparingInt(__mref(linkSwitch, "get"))).mapToInt((i) => ((i) | 0)).toArray();
    (assert((linkStarts.length - 1)) == linkEnds.size());
    for (let i = 0; (i < linkStarts.length); (i++))
    {
      let linkStartPosition = Position.fromPacked(linkStarts[i]);
      let linkEndPosition = linkEnds.get_(i);
      this.intermapLinks.put(linkStartPosition, linkEndPosition);
    }
  }

  getElements() {
    return this.elements;
  }

  getIntermapLinks() {
    return this.intermapLinks;
  }

}

