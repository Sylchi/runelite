import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { ObjectDefinition } from './definitions/ObjectDefinition.js';
import { ObjectExporter } from './definitions/exporters/ObjectExporter.js';
import { ObjectLoader } from './definitions/loaders/ObjectLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { IDClass } from './util/IDClass.js';

export class ObjectManager {
  store;
  objects = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectManager.__clinitDone) return;
    ObjectManager.__clinitDone = true;
  }

  load() {
    let loader = new ObjectLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.OBJECT.getId());
    loader.configureForRevision(archive.getRevision());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let def = loader.load(f.getFileId(), f.getContents());
      this.objects.put(f.getFileId(), def);
    }
  }

  getObjects() {
    return Collections.unmodifiableCollection(this.objects.values());
  }

  getObject(id) {
    return this.objects.get_(id);
  }

  dump(out) {
    out.mkdirs();
    for (const def of this.objects.values())
    {
      let exporter = new ObjectExporter(def);
      let targ = new File(out, (def.getId() + ".json"));
      exporter.exportTo(targ);
    }
  }

  java(java) {
    java.mkdirs();
    {
      const ids = IDClass.create(java, "ObjectID");
      const nulls = IDClass.create(java, "NullObjectID");
      try {
        for (const def of this.objects.values())
        {
          if (__eq("null", def.getName()))
          {
            nulls.add(def.getName(), def.getId());
          }
          else
          {
            ids.add(def.getName(), def.getId());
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

