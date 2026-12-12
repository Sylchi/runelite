import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IndexType } from './IndexType.js';
import { StoreLocation } from './StoreLocation.js';
import { Files } from '../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../tools/runtime/java/io/FileInputStream.js';
import { TrackDefinition } from './definitions/TrackDefinition.js';
import { TrackLoader } from './definitions/loaders/TrackLoader.js';
import { Archive } from './fs/Archive.js';
import { Index } from './fs/Index.js';
import { Storage } from './fs/Storage.js';
import { Store } from './fs/Store.js';
import { Djb2Manager } from './util/Djb2Manager.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { Logger } from '../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { Thread } from '../../../../tools/runtime/java/lang/Thread.js';

export class TrackDumperTest {
  static __f_logger_done = false;
  static get logger() {
    if (!TrackDumperTest.__f_logger_done) { TrackDumperTest.__f_logger_done = true; TrackDumperTest.__f_logger = LoggerFactory.getLogger((TrackDumperTest).class); }
    return TrackDumperTest.__f_logger;
  }
  static set logger(v) { TrackDumperTest.__f_logger = v; TrackDumperTest.__f_logger_done = true; }
  folder = StoreLocation.getTemporaryFolder();
  djb2 = new Djb2Manager();

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TrackDumperTest.__clinitDone) return;
    TrackDumperTest.__clinitDone = true;
  }

  test() {
    let dumpDir1 = this.folder.newFolder();
    let dumpDir2 = this.folder.newFolder();
    let idx1 = 0;
    let idx2 = 0;
    this.djb2.load();
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.MUSIC_TRACKS);
        let index2 = store.getIndex(IndexType.MUSIC_JINGLES);
        for (const archive of index.getArchives())
        {
          this.dumpTrackArchive(dumpDir1, storage, archive);
          (idx1++);
        }
        for (const archive of index2.getArchives())
        {
          this.dumpTrackArchive(dumpDir2, storage, archive);
          (idx2++);
        }
      }
      finally
      {
        store.close();
      }
    }
    TrackDumperTest.logger.info("Dumped {} sound tracks ({} idx1, {} idx2) to {} and {}", (idx1 + idx2), idx1, idx2, dumpDir1, dumpDir2);
  }

  dumpTrackArchive(dumpDir, storage, archive) {
    let contents = archive.decompress(storage.loadArchive(archive));
    if ((contents == null))
    {
      return;
    }
    let loader = new TrackLoader();
    let def = loader.load(contents);
    let name;
    if ((archive.getNameHash() != 0))
    {
      (name = this.djb2.getName(archive.getNameHash()));
      if ((name == null))
      {
        (name = ("name-" + archive.getNameHash()));
      }
    }
    else
    {
      (name = ("archive-" + archive.getArchiveId()));
    }
    let dest = new File(dumpDir, (name + ".midi"));
    (!dest.exists());
    Files.write(def.midi, dest);
  }

  play() {
    let sequencer = MidiSystem.getSequencer();
    sequencer.open();
    try {
      let is = new FileInputStream(new File("D:\\rs\\07\\cache\\track1\\name-687938017.midi"));
      sequencer.setSequence(is);
      sequencer.start();
      while (sequencer.isRunning())
      {
        Thread.sleep(1000);
      }
    }
    finally
    {
      sequencer.close();
    }
  }

}

