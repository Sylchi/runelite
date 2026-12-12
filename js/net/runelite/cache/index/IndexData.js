import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ArchiveData } from './ArchiveData.js';
import { FileData } from './FileData.js';
import { InputStream } from '../io/InputStream.js';
import { OutputStream } from '../io/OutputStream.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';

export class IndexData {
  static __f_NAMED_done = false;
  static get NAMED() {
    if (!IndexData.__f_NAMED_done) { IndexData.__f_NAMED_done = true; IndexData.__f_NAMED = 1; }
    return IndexData.__f_NAMED;
  }
  static set NAMED(v) { IndexData.__f_NAMED = v; IndexData.__f_NAMED_done = true; }
  static __f_SIZED_done = false;
  static get SIZED() {
    if (!IndexData.__f_SIZED_done) { IndexData.__f_SIZED_done = true; IndexData.__f_SIZED = 4; }
    return IndexData.__f_SIZED;
  }
  static set SIZED(v) { IndexData.__f_SIZED = v; IndexData.__f_SIZED_done = true; }
  protocol = 0;
  revision = 0;
  named;
  sized;
  archives;

  getProtocol() {
    return this.protocol;
  }

  setProtocol(v) {
    this.protocol = v;
  }

  getRevision() {
    return this.revision;
  }

  setRevision(v) {
    this.revision = v;
  }

  isNamed() {
    return this.named;
  }

  setNamed(v) {
    this.named = v;
  }

  isSized() {
    return this.sized;
  }

  setSized(v) {
    this.sized = v;
  }

  getArchives() {
    return this.archives;
  }

  setArchives(v) {
    this.archives = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (IndexData.__clinitDone) return;
    IndexData.__clinitDone = true;
  }

  load(data) {
    let stream = new InputStream(data);
    (this.protocol = stream.readUnsignedByte());
    if (((this.protocol < 5) || (this.protocol > 7)))
    {
      throw new IllegalArgumentException("Unsupported protocol");
    }
    if ((this.protocol >= 6))
    {
      (this.revision = stream.readInt());
    }
    let flags = stream.readUnsignedByte();
    (this.named = ((flags & IndexData.NAMED) != 0));
    (this.sized = ((flags & IndexData.SIZED) != 0));
    if (((flags & (~(IndexData.NAMED | IndexData.SIZED))) != 0))
    {
      throw new IllegalArgumentException(("Unknown flags: " + flags));
    }
    let validArchivesCount = ((this.protocol >= 7) ? stream.readBigSmart() : stream.readUnsignedShort());
    let lastArchiveId = 0;
    (this.archives = new Array(validArchivesCount));
    for (let index = 0; (index < validArchivesCount); (index++))
    {
      let archive = (lastArchiveId += ((this.protocol >= 7) ? stream.readBigSmart() : stream.readUnsignedShort()));
      let ad = new ArchiveData();
      (ad.id = archive);
      (this.archives[index] = ad);
    }
    if (this.named)
    {
      for (let index = 0; (index < validArchivesCount); (index++))
      {
        let nameHash = stream.readInt();
        let ad = this.archives[index];
        (ad.nameHash = nameHash);
      }
    }
    for (let index = 0; (index < validArchivesCount); (index++))
    {
      let crc = stream.readInt();
      let ad = this.archives[index];
      (ad.crc = crc);
    }
    if (this.sized)
    {
      for (let i = 0; (i < validArchivesCount); (i++))
      {
        let ad = this.archives[i];
        (ad.compressedSize = stream.readInt());
        (ad.decompressedSize = stream.readInt());
      }
    }
    for (let index = 0; (index < validArchivesCount); (index++))
    {
      let revision = stream.readInt();
      let ad = this.archives[index];
      (ad.revision = revision);
    }
    let numberOfFiles = new Int32Array(validArchivesCount);
    for (let index = 0; (index < validArchivesCount); (index++))
    {
      let num = ((this.protocol >= 7) ? stream.readBigSmart() : stream.readUnsignedShort());
      (numberOfFiles[index] = num);
    }
    for (let index = 0; (index < validArchivesCount); (index++))
    {
      let ad = this.archives[index];
      let num = numberOfFiles[index];
      (ad.files = new Array(num));
      let last = 0;
      for (let i = 0; (i < num); (i++))
      {
        let fileId = (last += ((this.protocol >= 7) ? stream.readBigSmart() : stream.readUnsignedShort()));
        let fd = (ad.files[i] = new FileData());
        (fd.id = fileId);
      }
    }
    if (this.named)
    {
      for (let index = 0; (index < validArchivesCount); (index++))
      {
        let ad = this.archives[index];
        let num = numberOfFiles[index];
        for (let i = 0; (i < num); (i++))
        {
          let fd = ad.files[i];
          let name = stream.readInt();
          (fd.nameHash = name);
        }
      }
    }
  }

  writeIndexData() {
    let stream = new OutputStream();
    stream.writeByte(this.protocol);
    if ((this.protocol >= 6))
    {
      stream.writeInt(this.revision);
    }
    stream.writeByte(((this.named ? IndexData.NAMED : 0) | (this.sized ? IndexData.SIZED : 0)));
    if ((this.protocol >= 7))
    {
      stream.writeBigSmart(this.archives.length);
    }
    else
    {
      stream.writeShort(this.archives.length);
    }
    for (let i = 0; (i < this.archives.length); (i++))
    {
      let a = this.archives[i];
      let archive = a.getId();
      if ((i != 0))
      {
        let prev = this.archives[(i - 1)];
        (a.id > prev.id);
        (archive -= prev.getId());
      }
      if ((this.protocol >= 7))
      {
        stream.writeBigSmart(archive);
      }
      else
      {
        stream.writeShort(archive);
      }
    }
    if (this.named)
    {
      for (let i = 0; (i < this.archives.length); (i++))
      {
        let a = this.archives[i];
        stream.writeInt(a.getNameHash());
      }
    }
    for (let i = 0; (i < this.archives.length); (i++))
    {
      let a = this.archives[i];
      stream.writeInt(a.getCrc());
    }
    if (this.sized)
    {
      for (let i = 0; (i < this.archives.length); (i++))
      {
        let a = this.archives[i];
        stream.writeInt(a.getCompressedSize());
        stream.writeInt(a.getDecompressedSize());
      }
    }
    for (let i = 0; (i < this.archives.length); (i++))
    {
      let a = this.archives[i];
      stream.writeInt(a.getRevision());
    }
    for (let i = 0; (i < this.archives.length); (i++))
    {
      let a = this.archives[i];
      let len = a.getFiles().length;
      if ((this.protocol >= 7))
      {
        stream.writeBigSmart(len);
      }
      else
      {
        stream.writeShort(len);
      }
    }
    for (let i = 0; (i < this.archives.length); (i++))
    {
      let a = this.archives[i];
      for (let j = 0; (j < a.getFiles().length); (j++))
      {
        let file = a.getFiles()[j];
        let offset = file.getId();
        if ((j != 0))
        {
          let prev = a.getFiles()[(j - 1)];
          (file.id > prev.id);
          (offset -= prev.getId());
        }
        if ((this.protocol >= 7))
        {
          stream.writeBigSmart(offset);
        }
        else
        {
          stream.writeShort(offset);
        }
      }
    }
    if (this.named)
    {
      for (let i = 0; (i < this.archives.length); (i++))
      {
        let a = this.archives[i];
        for (let j = 0; (j < a.getFiles().length); (j++))
        {
          let file = a.getFiles()[j];
          stream.writeInt(file.getNameHash());
        }
      }
    }
    return stream.flip();
  }

}

