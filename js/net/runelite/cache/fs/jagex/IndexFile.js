import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IndexEntry } from './IndexEntry.js';
import { Closeable } from '../../../../../../tools/runtime/java/io/Closeable.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { RandomAccessFile } from '../../../../../../tools/runtime/java/io/RandomAccessFile.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class IndexFile {
  static __f_logger_done = false;
  static get logger() {
    if (!IndexFile.__f_logger_done) { IndexFile.__f_logger_done = true; IndexFile.__f_logger = LoggerFactory.getLogger((IndexFile).class); }
    return IndexFile.__f_logger;
  }
  static set logger(v) { IndexFile.__f_logger = v; IndexFile.__f_logger_done = true; }
  static __f_INDEX_ENTRY_LEN_done = false;
  static get INDEX_ENTRY_LEN() {
    if (!IndexFile.__f_INDEX_ENTRY_LEN_done) { IndexFile.__f_INDEX_ENTRY_LEN_done = true; IndexFile.__f_INDEX_ENTRY_LEN = 6; }
    return IndexFile.__f_INDEX_ENTRY_LEN;
  }
  static set INDEX_ENTRY_LEN(v) { IndexFile.__f_INDEX_ENTRY_LEN = v; IndexFile.__f_INDEX_ENTRY_LEN_done = true; }
  indexFileId = 0;
  file;
  idx;
  buffer = new Int8Array(IndexFile.INDEX_ENTRY_LEN);

  static __fieldAnns = {
    indexFileId: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    2: [{ type: "int" }, { type: "File", ctor: () => File }],
  };

  constructor(indexFileId, file) {
    (this.indexFileId = indexFileId);
    (this.file = file);
    (this.idx = new RandomAccessFile(file, "rw"));
  }

  static __clinitDone = false;
  static __clinit() {
    if (IndexFile.__clinitDone) return;
    IndexFile.__clinitDone = true;
  }

  close() {
    this.idx.close();
  }

  clear() {
    this.idx.setLength(0);
  }

  write(entry) {
    this.idx.seek((entry.getId() * IndexFile.INDEX_ENTRY_LEN));
    (this.buffer[0] = ((((entry.getLength() >> 16)) << 24) >> 24));
    (this.buffer[1] = ((((entry.getLength() >> 8)) << 24) >> 24));
    (this.buffer[2] = (((entry.getLength()) << 24) >> 24));
    (this.buffer[3] = ((((entry.getSector() >> 16)) << 24) >> 24));
    (this.buffer[4] = ((((entry.getSector() >> 8)) << 24) >> 24));
    (this.buffer[5] = (((entry.getSector()) << 24) >> 24));
    this.idx.write(this.buffer);
  }

  read(id) {
    this.idx.seek((id * IndexFile.INDEX_ENTRY_LEN));
    let i = this.idx.read(this.buffer);
    if ((i != IndexFile.INDEX_ENTRY_LEN))
    {
      IndexFile.logger.debug("short read for id {} on index {}: {}", id, this.indexFileId, i);
      return null;
    }
    let length = ((((this.buffer[0] & 255) << 16) | ((this.buffer[1] & 255) << 8)) | (this.buffer[2] & 255));
    let sector = ((((this.buffer[3] & 255) << 16) | ((this.buffer[4] & 255) << 8)) | (this.buffer[5] & 255));
    if (((length <= 0) || (sector <= 0)))
    {
      IndexFile.logger.debug("invalid length or sector {}/{}", length, sector);
      return null;
    }
    return new IndexEntry(this, id, sector, length);
  }

  getIndexCount() {
    return (((Math.trunc(this.idx.length / IndexFile.INDEX_ENTRY_LEN))) | 0);
  }

}

