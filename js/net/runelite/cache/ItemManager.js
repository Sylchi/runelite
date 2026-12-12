import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { ItemDefinition } from './definitions/ItemDefinition.js';
import { ItemExporter } from './definitions/exporters/ItemExporter.js';
import { ItemLoader } from './definitions/loaders/ItemLoader.js';
import { ItemProvider } from './definitions/providers/ItemProvider.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { IDClass } from './util/IDClass.js';

export class ItemManager {
  store;
  items = new HashMap();

  static __ctorParams = {
    1: [{ type: "Store", ctor: () => Store }],
  };

  constructor(store) {
    (this.store = store);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemManager.__clinitDone) return;
    ItemManager.__clinitDone = true;
  }

  load() {
    let loader = new ItemLoader();
    let storage = this.store.getStorage();
    let index = this.store.getIndex(IndexType.CONFIGS);
    let archive = index.getArchive(ConfigType.ITEM.getId());
    let archiveData = storage.loadArchive(archive);
    let files = archive.getFiles(archiveData);
    for (const f of files.getFiles())
    {
      let def = loader.load(f.getFileId(), f.getContents());
      this.items.put(f.getFileId(), def);
    }
  }

  link(...__args) {
    if (__args.length === 0) {
      return this.link$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof ItemDefinition) return this.link$1(...__args);
    }
  }

  link$0() {
    for (const oc of this.items.values())
    {
      this.link(oc);
    }
  }

  link$1(item) {
    if ((item.notedTemplate != (-1)))
    {
      item.linkNote(this.getItem(item.notedTemplate), this.getItem(item.notedID));
    }
    if ((item.boughtTemplateId != (-1)))
    {
      item.linkBought(this.getItem(item.boughtTemplateId), this.getItem(item.boughtId));
    }
    if ((item.placeholderTemplateId != (-1)))
    {
      item.linkPlaceholder(this.getItem(item.placeholderTemplateId), this.getItem(item.placeholderId));
    }
  }

  getItems() {
    return Collections.unmodifiableCollection(this.items.values());
  }

  getItem(itemId) {
    return this.items.get_(itemId);
  }

  export_(out) {
    out.mkdirs();
    for (const def of this.items.values())
    {
      let exporter = new ItemExporter(def);
      let targ = new File(out, (def.id + ".json"));
      exporter.exportTo(targ);
    }
  }

  java(java) {
    java.mkdirs();
    {
      const ids = IDClass.create(java, "ItemID");
      const nulls = IDClass.create(java, "NullItemID");
      try {
        for (const def of this.items.values())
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

  provide(itemId) {
    return this.getItem(itemId);
  }

}

