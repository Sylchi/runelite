import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Preconditions } from '../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { LinkedHashMap } from '../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { InputStream } from '../io/InputStream.js';
import { OutputStream } from '../io/OutputStream.js';
import { Logger } from '../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { FSFile } from './FSFile.js';

export class ArchiveFiles {
  static __f_logger_done = false;
  static get logger() {
    if (!ArchiveFiles.__f_logger_done) { ArchiveFiles.__f_logger_done = true; ArchiveFiles.__f_logger = LoggerFactory.getLogger((ArchiveFiles).class); }
    return ArchiveFiles.__f_logger;
  }
  static set logger(v) { ArchiveFiles.__f_logger = v; ArchiveFiles.__f_logger_done = true; }
  files = new LinkedHashMap();

  static __clinitDone = false;
  static __clinit() {
    if (ArchiveFiles.__clinitDone) return;
    ArchiveFiles.__clinitDone = true;
  }

  addFile(file) {
    Preconditions.checkArgument((file.getFileId() != (-1)));
    if (this.files.containsKey(file.getFileId()))
    {
      throw new IllegalStateException("duplicate file ids");
    }
    this.files.put(file.getFileId(), file);
  }

  getFiles() {
    return Collections.unmodifiableCollection(this.files.values());
  }

  findFile(fileId) {
    return this.files.get_(fileId);
  }

  clear() {
    this.files.clear();
  }

  loadContents(data) {
    ArchiveFiles.logger.trace("Loading contents of archive ({} files)", this.files.size());
    (!__isEmpty(this.getFiles()));
    if ((this.files.size() == 1))
    {
      let f = this.files.values().iterator().next();
      f.setContents(data);
      return;
    }
    let filesCount = this.getFiles().size();
    let stream = new InputStream(data);
    stream.setOffset((stream.getLength() - 1));
    let chunks = stream.readUnsignedByte();
    stream.setOffset(((stream.getLength() - 1) - ((chunks * filesCount) * 4)));
    let chunkSizes = new Int32Array(filesCount);
    let filesSize = new Int32Array(filesCount);
    for (let chunk = 0; (chunk < chunks); (chunk++))
    {
      let chunkSize = 0;
      for (let id = 0; (id < filesCount); (id++))
      {
        let delta = stream.readInt();
        (chunkSize += delta);
        (chunkSizes[id][chunk] = chunkSize);
        (filesSize[id] += chunkSize);
      }
    }
    let fileContents = new Int8Array(filesCount);
    let fileOffsets = new Int32Array(filesCount);
    for (let i = 0; (i < filesCount); (i++))
    {
      (fileContents[i] = new Int8Array(filesSize[i]));
    }
    stream.setOffset(0);
    for (let chunk = 0; (chunk < chunks); (chunk++))
    {
      for (let id = 0; (id < filesCount); (id++))
      {
        let chunkSize = chunkSizes[id][chunk];
        stream.readBytes(fileContents[id], fileOffsets[id], chunkSize);
        (fileOffsets[id] += chunkSize);
      }
    }
    let iter = this.files.values().iterator();
    for (let i = 0; (i < filesCount); (i++))
    {
      let f = iter.next();
      f.setContents(fileContents[i]);
    }
  }

  saveContents() {
    let stream = new OutputStream();
    let filesCount = this.getFiles().size();
    if ((filesCount == 1))
    {
      let file = this.files.values().iterator().next();
      stream.writeBytes(file.getContents());
    }
    else
    {
      for (const file of this.getFiles())
      {
        let contents = file.getContents();
        stream.writeBytes(contents);
      }
      let offset = 0;
      for (const file of this.getFiles())
      {
        let chunkSize = file.getSize();
        let sz = (chunkSize - offset);
        (offset = chunkSize);
        stream.writeInt(sz);
      }
      stream.writeByte(1);
    }
    let fileData = stream.flip();
    ArchiveFiles.logger.trace("Saved contents of archive ({} files), {} bytes", this.files.size(), fileData.length);
    return fileData;
  }

}

