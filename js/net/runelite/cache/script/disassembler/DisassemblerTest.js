import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Disassembler } from './Disassembler.js';
import { Files } from '../../../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { IndexType } from '../../IndexType.js';
import { StoreLocation } from '../../StoreLocation.js';
import { ScriptDefinition } from '../../definitions/ScriptDefinition.js';
import { ScriptLoader } from '../../definitions/loaders/ScriptLoader.js';
import { Archive } from '../../fs/Archive.js';
import { Index } from '../../fs/Index.js';
import { Storage } from '../../fs/Storage.js';
import { Store } from '../../fs/Store.js';
import { TemporaryFolder } from '../../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DisassemblerTest {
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
    if (DisassemblerTest.__clinitDone) return;
    DisassemblerTest.__clinitDone = true;
  }

  test() {
    let outDir = this.folder.newFolder();
    let count = 0;
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.CLIENTSCRIPT);
        let loader = new ScriptLoader().configureForRevision(index.getRevision());
        for (const archive of index.getArchives())
        {
          let contents = archive.decompress(storage.loadArchive(archive));
          if ((contents == null))
          {
            continue;
          }
          let script = loader.load(archive.getArchiveId(), contents);
          let outFile = new File(outDir, (archive.getArchiveId() + ".rs2asm"));
          let disassembler = new Disassembler();
          let out = disassembler.disassemble(script);
          Files.write(__getBytes(out), outFile);
          (count++);
        }
      }
      finally
      {
        store.close();
      }
    }
    DisassemblerTest.log.info("Dumped {} scripts to {}", count, outDir);
  }

}

