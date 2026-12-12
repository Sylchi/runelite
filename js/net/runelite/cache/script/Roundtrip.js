import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instructions } from './Instructions.js';
import { ByteArrayInputStream } from '../../../../../tools/runtime/java/io/ByteArrayInputStream.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { IndexType } from '../IndexType.js';
import { StoreLocation } from '../StoreLocation.js';
import { ScriptDefinition } from '../definitions/ScriptDefinition.js';
import { ScriptLoader } from '../definitions/loaders/ScriptLoader.js';
import { Archive } from '../fs/Archive.js';
import { Index } from '../fs/Index.js';
import { Storage } from '../fs/Storage.js';
import { Store } from '../fs/Store.js';
import { Assembler } from './assembler/Assembler.js';
import { Disassembler } from './disassembler/Disassembler.js';
import { Djb2 } from '../util/Djb2.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Roundtrip {
  static __clinitDone = false;
  static __clinit() {
    if (Roundtrip.__clinitDone) return;
    Roundtrip.__clinitDone = true;
  }

  fullRoundtrip() {
    {
      const store = new Store(StoreLocation.LOCATION);
      try {
        store.load();
        let storage = store.getStorage();
        let index = store.getIndex(IndexType.CLIENTSCRIPT);
        let loader = new ScriptLoader().configureForRevision(index.getRevision());
        let disassembler = new Disassembler();
        let instructions = new Instructions();
        instructions.init();
        let assembler = new Assembler(instructions);
        for (const archive of index.getArchives())
        {
          if ((archive.getNameHash() == Djb2.hash("version.dat")))
          {
            continue;
          }
          let contents = archive.decompress(storage.loadArchive(archive));
          if ((contents == null))
          {
            continue;
          }
          let oldScript = loader.load(archive.getArchiveId(), contents);
          let scriptStr = disassembler.disassemble(oldScript);
          let newScript = assembler.assemble(new ByteArrayInputStream(__getBytes(scriptStr)));
          let message = ("script " + archive.getArchiveId());
          assertEquals(message, oldScript.getId(), newScript.getId());
          assertEquals(message, oldScript.getLocalIntCount(), newScript.getLocalIntCount());
          assertEquals(message, oldScript.getLocalObjCount(), newScript.getLocalObjCount());
          assertEquals(message, oldScript.getIntArgCount(), newScript.getIntArgCount());
          assertEquals(message, oldScript.getObjArgCount(), newScript.getObjArgCount());
          assertArrayEquals(message, oldScript.getInstructions(), newScript.getInstructions());
          assertArrayEquals(message, oldScript.getIntOperands(), newScript.getIntOperands());
          assertArrayEquals(message, oldScript.getStringOperands(), newScript.getStringOperands());
          assertArrayEquals(message, oldScript.getSwitches(), newScript.getSwitches());
        }
      }
      finally
      {
        store.close();
      }
    }
  }

}

