import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DataFileWriteResult } from './DataFileWriteResult.js';
import { Closeable } from '../../../../../../tools/runtime/java/io/Closeable.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { RandomAccessFile } from '../../../../../../tools/runtime/java/io/RandomAccessFile.js';
import { ByteBuffer } from '../../../../../../tools/runtime/java/nio/ByteBuffer.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';

export class DataFile {
  static __f_logger_done = false;
  static get logger() {
    if (!DataFile.__f_logger_done) { DataFile.__f_logger_done = true; DataFile.__f_logger = LoggerFactory.getLogger((DataFile).class); }
    return DataFile.__f_logger;
  }
  static set logger(v) { DataFile.__f_logger = v; DataFile.__f_logger_done = true; }
  static __f_SECTOR_SIZE_done = false;
  static get SECTOR_SIZE() {
    if (!DataFile.__f_SECTOR_SIZE_done) { DataFile.__f_SECTOR_SIZE_done = true; DataFile.__f_SECTOR_SIZE = 520; }
    return DataFile.__f_SECTOR_SIZE;
  }
  static set SECTOR_SIZE(v) { DataFile.__f_SECTOR_SIZE = v; DataFile.__f_SECTOR_SIZE_done = true; }
  dat;

  static __ctorParams = {
    1: [{ type: "File", ctor: () => File }],
  };

  constructor(file) {
    (this.dat = new RandomAccessFile(file, "rw"));
  }

  static __clinitDone = false;
  static __clinit() {
    if (DataFile.__clinitDone) return;
    DataFile.__clinitDone = true;
  }

  close() {
    this.dat.close();
  }

  clear() {
    this.dat.setLength(0);
  }

  read(indexId, archiveId, sector, size) {
    if (((sector <= 0) || ((Math.trunc(this.dat.length / DataFile.SECTOR_SIZE)) < sector)))
    {
      DataFile.logger.warn("bad read, dat length {}, requested sector {}", this.dat.length, sector);
      return null;
    }
    let readBuffer = new Int8Array(DataFile.SECTOR_SIZE);
    let buffer = ByteBuffer.allocate(size);
    for (let part = 0, readBytesCount = 0, nextSector = undefined; (size > readBytesCount); (sector = nextSector))
    {
      if ((sector == 0))
      {
        DataFile.logger.warn("Unexpected end of file");
        return null;
      }
      this.dat.seek((DataFile.SECTOR_SIZE * sector));
      let dataBlockSize = (size - readBytesCount);
      let headerSize;
      let currentIndex;
      let currentPart;
      let currentArchive;
      if ((archiveId > 65535))
      {
        (headerSize = 10);
        if ((dataBlockSize > (DataFile.SECTOR_SIZE - headerSize)))
        {
          (dataBlockSize = (DataFile.SECTOR_SIZE - headerSize));
        }
        let i = this.dat.read(readBuffer, 0, (headerSize + dataBlockSize));
        if ((i != (headerSize + dataBlockSize)))
        {
          DataFile.logger.warn("Short read when reading file data for {}/{}", indexId, archiveId);
          return null;
        }
        (currentArchive = (((((readBuffer[0] & 255) << 24) | ((readBuffer[1] & 255) << 16)) | ((readBuffer[2] & 255) << 8)) | (readBuffer[3] & 255)));
        (currentPart = (((readBuffer[4] & 255) << 8) + (readBuffer[5] & 255)));
        (nextSector = ((((readBuffer[6] & 255) << 16) | ((readBuffer[7] & 255) << 8)) | (readBuffer[8] & 255)));
        (currentIndex = (readBuffer[9] & 255));
      }
      else
      {
        (headerSize = 8);
        if ((dataBlockSize > (DataFile.SECTOR_SIZE - headerSize)))
        {
          (dataBlockSize = (DataFile.SECTOR_SIZE - headerSize));
        }
        let i = this.dat.read(readBuffer, 0, (headerSize + dataBlockSize));
        if ((i != (headerSize + dataBlockSize)))
        {
          DataFile.logger.warn("short read");
          return null;
        }
        (currentArchive = (((readBuffer[0] & 255) << 8) | (readBuffer[1] & 255)));
        (currentPart = (((readBuffer[2] & 255) << 8) | (readBuffer[3] & 255)));
        (nextSector = ((((readBuffer[4] & 255) << 16) | ((readBuffer[5] & 255) << 8)) | (readBuffer[6] & 255)));
        (currentIndex = (readBuffer[7] & 255));
      }
      if ((((archiveId != currentArchive) || (currentPart != part)) || (indexId != currentIndex)))
      {
        DataFile.logger.warn("data mismatch {} != {}, {} != {}, {} != {}", archiveId, currentArchive, part, currentPart, indexId, currentIndex);
        return null;
      }
      if (((nextSector < 0) || ((Math.trunc(this.dat.length / DataFile.SECTOR_SIZE)) < nextSector)))
      {
        DataFile.logger.warn("Invalid next sector");
        return null;
      }
      buffer.put(readBuffer, headerSize, dataBlockSize);
      (readBytesCount += dataBlockSize);
      (part++);
    }
    buffer.flip();
    return buffer.array();
  }

  write(indexId, archiveId, compressedData) {
    let sector;
    let startSector;
    let writeBuffer = new Int8Array(DataFile.SECTOR_SIZE);
    let data = ByteBuffer.wrap(compressedData);
    (sector = (((Math.trunc((this.dat.length + (DataFile.SECTOR_SIZE - 1)) / DataFile.SECTOR_SIZE))) | 0));
    if ((sector == 0))
    {
      (sector = 1);
    }
    (startSector = sector);
    for (let part = 0; data.hasRemaining(); (part++))
    {
      let nextSector = (sector + 1);
      let dataToWrite;
      if ((65535 < archiveId))
      {
        if ((data.remaining() <= 510))
        {
          (nextSector = 0);
        }
        (writeBuffer[0] = ((((archiveId >> 24)) << 24) >> 24));
        (writeBuffer[1] = ((((archiveId >> 16)) << 24) >> 24));
        (writeBuffer[2] = ((((archiveId >> 8)) << 24) >> 24));
        (writeBuffer[3] = (((archiveId) << 24) >> 24));
        (writeBuffer[4] = ((((part >> 8)) << 24) >> 24));
        (writeBuffer[5] = (((part) << 24) >> 24));
        (writeBuffer[6] = ((((nextSector >> 16)) << 24) >> 24));
        (writeBuffer[7] = ((((nextSector >> 8)) << 24) >> 24));
        (writeBuffer[8] = (((nextSector) << 24) >> 24));
        (writeBuffer[9] = (((indexId) << 24) >> 24));
        this.dat.seek((DataFile.SECTOR_SIZE * sector));
        this.dat.write(writeBuffer, 0, 10);
        (dataToWrite = data.remaining());
        if ((dataToWrite > 510))
        {
          (dataToWrite = 510);
        }
      }
      else
      {
        if ((data.remaining() <= 512))
        {
          (nextSector = 0);
        }
        (writeBuffer[0] = ((((archiveId >> 8)) << 24) >> 24));
        (writeBuffer[1] = (((archiveId) << 24) >> 24));
        (writeBuffer[2] = ((((part >> 8)) << 24) >> 24));
        (writeBuffer[3] = (((part) << 24) >> 24));
        (writeBuffer[4] = ((((nextSector >> 16)) << 24) >> 24));
        (writeBuffer[5] = ((((nextSector >> 8)) << 24) >> 24));
        (writeBuffer[6] = (((nextSector) << 24) >> 24));
        (writeBuffer[7] = (((indexId) << 24) >> 24));
        this.dat.seek((DataFile.SECTOR_SIZE * sector));
        this.dat.write(writeBuffer, 0, 8);
        (dataToWrite = data.remaining());
        if ((dataToWrite > 512))
        {
          (dataToWrite = 512);
        }
      }
      data.get_(writeBuffer, 0, dataToWrite);
      this.dat.write(writeBuffer, 0, dataToWrite);
      (sector = nextSector);
    }
    let res = new DataFileWriteResult();
    (res.sector = startSector);
    (res.compressedLength = compressedData.length);
    return res;
  }

}

