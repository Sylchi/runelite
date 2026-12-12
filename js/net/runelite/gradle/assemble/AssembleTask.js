import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Files } from '../../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../tools/runtime/java/io/FileInputStream.js';
import { FileNotFoundException } from '../../../../../tools/runtime/java/io/FileNotFoundException.js';
import { IndexType } from '../../cache/IndexType.js';
import { ScriptDefinition } from '../../cache/definitions/ScriptDefinition.js';
import { ScriptSaver } from '../../cache/definitions/savers/ScriptSaver.js';
import { RuneLiteInstructions } from '../../cache/script/RuneLiteInstructions.js';
import { Assembler } from '../../cache/script/assembler/Assembler.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class AssembleTask extends DefaultTask {
  log = getLogger();

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AssembleTask.__clinitDone) return;
    AssembleTask.__clinitDone = true;
  }

  getScriptDirectory() {
  }

  getOutputDirectory() {
  }

  getLongSupport() {
  }

  assembleRs2Asm() {
    let scriptDirectory = this.getScriptDirectory().getAsFile().get_();
    let outputDirectory = this.getOutputDirectory().getAsFile().get_();
    let instructions = new RuneLiteInstructions();
    instructions.init();
    let assembler = new Assembler(instructions);
    let saver = new ScriptSaver(this.getLongSupport().getOrElse(true));
    let count = 0;
    let scriptOut = new File(outputDirectory, Integer.toString(IndexType.CLIENTSCRIPT.getNumber()));
    getProject().delete_(scriptOut);
    scriptOut.mkdirs();
    for (const scriptFile of scriptDirectory.listFiles((dir, name) => name.endsWith(".rs2asm")))
    {
      this.log.debug("Assembling {}", scriptFile);
      {
        const fin = new FileInputStream(scriptFile);
        try {
          let script = assembler.assemble(fin);
          let packedScript = saver.save(script);
          let targetFile = new File(scriptOut, Integer.toString(script.getId()));
          Files.write(packedScript, targetFile);
          let hashFile = new File(scriptDirectory, (Files.getNameWithoutExtension(scriptFile.getName()) + ".hash"));
          if (hashFile.exists())
          {
            Files.copy(hashFile, new File(scriptOut, (Integer.toString(script.getId()) + ".hash")));
          }
          else
          /* unhandled stmt postinc */;
          count;
        }
        finally
        {
          fin.close();
        }
      }
    }
    this.log.lifecycle("Assembled {} scripts", count);
  }

}

