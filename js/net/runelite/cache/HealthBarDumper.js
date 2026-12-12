import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { HealthBarDefinition } from './definitions/HealthBarDefinition.js';
import { HealthBarLoader } from './definitions/loaders/HealthBarLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';

export class HealthBarDumper {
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
    if (HealthBarDumper.__clinitDone) return;
    HealthBarDumper.__clinitDone = true;
  }

  test() {
    let dumpDir = this.folder.newFolder("healthbars");
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.CONFIGS);
        let archive = index.getArchive(ConfigType.HEALTHBAR.getId());
        let archiveData = storage.loadArchive(archive);
        let files = archive.getFiles(archiveData);
        let loader = new HealthBarLoader();
        for (const file of files.getFiles())
        {
          let b = file.getContents();
          let def = loader.load(file.getFileId(), b);
          if ((def != null))
          {
            Files.asCharSink(new File(dumpDir, (file.getFileId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(def));
            (count++);
          }
        }
      }
      finally
      {
        store.close();
      }
    }
    HealthBarDumper.log.info("Dumped {} healthbars to {}", count, dumpDir);
  }

}

