import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { GsonBuilder } from '../../../../tools/runtime/com/google/gson/GsonBuilder.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { FrameDefinition } from './definitions/FrameDefinition.js';
import { FramemapDefinition } from './definitions/FramemapDefinition.js';
import { FrameLoader } from './definitions/loaders/FrameLoader.js';
import { FramemapLoader } from './definitions/loaders/FramemapLoader.js';
import { Archive } from './fs/Archive.js';
import { ArchiveFiles } from './fs/ArchiveFiles.js';
import { FSFile } from './fs/FSFile.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class FrameDumper {
  static __f_logger_done = false;
  static get logger() {
    if (!FrameDumper.__f_logger_done) { FrameDumper.__f_logger_done = true; FrameDumper.__f_logger = LoggerFactory.getLogger((FrameDumper).class); }
    return FrameDumper.__f_logger;
  }
  static set logger(v) { FrameDumper.__f_logger = v; FrameDumper.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  gson = new GsonBuilder().setPrettyPrinting().create();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FrameDumper.__clinitDone) return;
    FrameDumper.__clinitDone = true;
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
        let frameIndex = store.getIndex(IndexType.ANIMATIONS);
        let framemapIndex = store.getIndex(IndexType.SKELETONS);
        for (const archive of frameIndex.getArchives())
        {
          let frames = new ArrayList();
          let archiveData = storage.loadArchive(archive);
          let archiveFiles = archive.getFiles(archiveData);
          for (const archiveFile of archiveFiles.getFiles())
          {
            let contents = archiveFile.getContents();
            let framemapArchiveId = (((contents[0] & 255) << 8) | (contents[1] & 255));
            let framemapArchive = framemapIndex.getArchive(framemapArchiveId);
            (archiveData = storage.loadArchive(framemapArchive));
            let framemapContents = framemapArchive.decompress(archiveData);
            let fmloader = new FramemapLoader();
            let framemap = fmloader.load(framemapArchive.getArchiveId(), framemapContents);
            let frameLoader = new FrameLoader();
            let frame = frameLoader.load(framemap, archiveFile.getFileId(), contents);
            frames.add(frame);
          }
          Files.asCharSink(new File(outDir, (archive.getArchiveId() + ".json")), Charset.defaultCharset()).write(this.gson.toJson(frames));
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    FrameDumper.logger.info("Dumped {} frames to {}", count, outDir);
  }

}

