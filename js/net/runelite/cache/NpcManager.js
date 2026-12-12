import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { NpcDefinition } from './definitions/NpcDefinition.js';
import { NpcExporter } from './definitions/exporters/NpcExporter.js';
import { NpcLoader } from './definitions/loaders/NpcLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { IDClass } from './util/IDClass.js';

export class NpcManager {
  store;
  npcs = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcManager.__clinitDone) return;
    NpcManager.__clinitDone = true;
  }

  load() {
    let loader = new NpcLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.NPC.getId());
    loader.configureForRevision(archive.getRevision());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let npc = loader.load(f.getFileId(), f.getContents());
      this.npcs.put(f.getFileId(), npc);
    }
  }

  getNpcs() {
    return Collections.unmodifiableCollection(this.npcs.values());
  }

  get_(npcId) {
    return this.npcs.get_(npcId);
  }

  dump(out) {
    out.mkdirs();
    for (const def of this.npcs.values())
    {
      let exporter = new NpcExporter(def);
      let targ = new File(out, (def.id + ".json"));
      exporter.exportTo(targ);
    }
  }

  java(java) {
    java.mkdirs();
    {
      const ids = IDClass.create(java, "NpcID");
      const nulls = IDClass.create(java, "NullNpcID");
      try {
        for (const def of this.npcs.values())
        {
          if (__eqIgnoreCase(def.name, "NULL"))
          {
            nulls.add(def.name, def.id);
          }
          else
          {
            ids.add(def.name, def.id);
          }
        }
      }
      finally
      {
        ids.close();
        nulls.close();
      }
    }
  }

}

