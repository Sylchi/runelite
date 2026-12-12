import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { DataOutputStream } from '../../../../../tools/runtime/java/io/DataOutputStream.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileOutputStream } from '../../../../../tools/runtime/java/io/FileOutputStream.js';
import { parseInt } from '../../../../../tools/runtime/java/lang/Integer.js';
import { NumberFormatException } from '../../../../../tools/runtime/java/lang/NumberFormatException.js';

export class IndexTask extends DefaultTask {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (IndexTask.__clinitDone) return;
    IndexTask.__clinitDone = true;
  }

  getArchiveOverlayDirectory() {
  }

  getIndexFile() {
  }

  buildRs2Index() {
    let archiveOverlayDirectory = this.getArchiveOverlayDirectory().getAsFile().get_();
    let indexFile = this.getIndexFile().getAsFile().get_();
    {
      const fout = new DataOutputStream(new FileOutputStream(indexFile));
      try {
        for (const indexFolder of archiveOverlayDirectory.listFiles())
        {
          if (indexFolder.isDirectory())
          {
            let indexId = parseInt(indexFolder.getName());
            for (const archiveFile of indexFolder.listFiles())
            {
              let archiveId;
              try {
                (archiveId = parseInt(archiveFile.getName()));
              }
              catch (ex)
              {
                continue;
              }
              fout.writeInt(((indexId << 16) | archiveId));
            }
          }
        }
        fout.writeInt((-1));
      }
      finally
      {
        fout.close();
      }
    }
  }

}

