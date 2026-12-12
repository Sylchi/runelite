import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ArchiveFiles } from './ArchiveFiles.js';
import { Container } from './Container.js';
import { FSFile } from './FSFile.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { FileData } from '../index/FileData.js';
import { Logger } from '../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Index } from './Index.js';

export class Archive {
  static __f_logger_done = false;
  static get logger() {
    if (!Archive.__f_logger_done) { Archive.__f_logger_done = true; Archive.__f_logger = LoggerFactory.getLogger((Archive).class); }
    return Archive.__f_logger;
  }
  static set logger(v) { Archive.__f_logger = v; Archive.__f_logger_done = true; }
  index;
  archiveId = 0;
  nameHash = 0;
  crc = 0;
  compressedSize = 0;
  decompressedSize = 0;
  revision = 0;
  compression = 0;
  fileData;

  static __fieldAnns = {
    index: { type: "Index", anns: ["Getter"], ctor: () => Index },
    archiveId: { type: "int", anns: ["Getter"] },
    nameHash: { type: "int", anns: ["Getter","Setter"] },
    crc: { type: "int", anns: ["Getter","Setter"] },
    compressedSize: { type: "int", anns: ["Getter","Setter"] },
    decompressedSize: { type: "int", anns: ["Getter","Setter"] },
    revision: { type: "int", anns: ["Getter","Setter"] },
    compression: { type: "int", anns: ["Getter","Setter"] },
    fileData: { type: "FileData", anns: ["Getter","Setter"], ctor: () => FileData },
  };

  static __ctorParams = {
    2: [{ type: "Index", ctor: () => Index }, { type: "int" }],
  };

  constructor(index, id) {
    (this.index = index);
    (this.archiveId = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Archive.__clinitDone) return;
    Archive.__clinitDone = true;
  }

  decompress(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.decompress$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.decompress$2(...__args);
    }
  }

  decompress$1(data) {
    return this.decompress(data, null);
  }

  decompress$2(data, keys) {
    if ((data == null))
    {
      return null;
    }
    let container = Container.decompress(data, keys);
    let decompressedData = container.data;
    if ((this.crc != container.crc))
    {
      Archive.logger.warn("crc mismatch for archive {}/{}", this.index.getId(), this.getArchiveId());
      throw new IOException(((("CRC mismatch for " + this.index.getId()) + "/") + this.getArchiveId()));
    }
    if (((container.revision != (-1)) && (this.revision != container.revision)))
    {
      Archive.logger.warn("revision mismatch for archive {}/{}, expected {} was {}", this.index.getId(), this.getArchiveId(), this.revision, container.revision);
      (this.revision = container.revision);
    }
    (this.compression = container.compression);
    return decompressedData;
  }

  getFiles(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getFiles$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.getFiles$2(...__args);
    }
  }

  getFiles$1(data) {
    return this.getFiles(data, null);
  }

  getFiles$2(data, keys) {
    let decompressedData = this.decompress(data, keys);
    let files = new ArchiveFiles();
    for (const fileEntry of this.fileData)
    {
      let file = new FSFile(fileEntry.getId());
      file.setNameHash(fileEntry.getNameHash());
      files.addFile(file);
    }
    files.loadContents(decompressedData);
    return files;
  }

}

