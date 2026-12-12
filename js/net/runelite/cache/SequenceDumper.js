import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ConfigType } from './ConfigType.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { SequenceDefinition } from './definitions/SequenceDefinition.js';
import { SequenceLoader } from './definitions/loaders/SequenceLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class SequenceDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!SequenceDumper.__f_logger_done) { SequenceDumper.__f_logger_done = true; SequenceDumper.__f_logger = LoggerFactory.getLogger((SequenceDumper).class); }
    return SequenceDumper.__f_logger;
  }
  static set logger(v) { SequenceDumper.__f_logger = v; SequenceDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SequenceDumper.__clinitDone) return;
    SequenceDumper.__clinitDone = true;
  }

  extract() {
    let base = StoreLocation.LOCATION;
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(base);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.CONFIGS);
        let archive = index.getArchive(ConfigType.SEQUENCE.getId());
        let archiveData = storage.loadArchive(archive);
        let files = archive.getFiles(archiveData);
        for (const file of files.getFiles())
        {
          let loader = new SequenceLoader();
          loader.configureForRevision(archive.getRevision());
          let seq = loader.load(file.getFileId(), file.getContents());
          Files.asCharSink(new File(outDir, (file.getFileId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(seq));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    SequenceDumper.logger.info("Dumped {} sequences to {}", count, outDir);
  }

}

