import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Archive } from './Archive.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { ArchiveData } from '../index/ArchiveData.js';
import { FileData } from '../index/FileData.js';
import { IndexData } from '../index/IndexData.js';
import { Djb2 } from '../util/Djb2.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Index {
  id = 0;
  protocol = 6;
  named = true;
  sized = false;
  revision = 0;
  crc = 0;
  compression = 0;
  archives = new ArrayList();

  static __fieldAnns = {
    id: { type: "int", anns: ["Getter"] },
    protocol: { type: "int", anns: ["Setter","Getter"] },
    named: { type: "boolean", anns: ["Setter","Getter"] },
    sized: { type: "boolean", anns: ["Setter","Getter"] },
    revision: { type: "int", anns: ["Setter","Getter"] },
    crc: { type: "int", anns: ["Setter","Getter"] },
    compression: { type: "int", anns: ["Setter","Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(id) {
    (this.id = id);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Index.__clinitDone) return;
    Index.__clinitDone = true;
  }

  getArchives() {
    return Collections.unmodifiableList(this.archives);
  }

  addArchive(id) {
    let idx = this.findArchiveIndex(id);
    if ((idx >= 0))
    {
      throw new IllegalArgumentException((("archive " + id) + " already exists"));
    }
    (idx = ((-idx) - 1));
    let archive = new Archive(this, id);
    this.archives.add(idx, archive);
    return archive;
  }

  getArchive(id) {
    let idx = this.findArchiveIndex(id);
    if ((idx < 0))
    {
      return null;
    }
    return this.archives.get_(idx);
  }

  findArchiveIndex(id) {
    let low = 0;
    let high = (this.archives.size() - 1);
    while ((low <= high))
    {
      let mid = ((low + high) >>> 1);
      let a = this.archives.get_(mid);
      let cmp = Integer.compare(a.getArchiveId(), id);
      if ((cmp < 0))
      {
        (low = (mid + 1));
      }
      else
      if ((cmp > 0))
      {
        (high = (mid - 1));
      }
      else
      {
        return mid;
      }
    }
    return (-(low + 1));
  }

  removeArchive(archive) {
    return this.archives.remove(archive);
  }

  findArchiveByName(name) {
    let hash = Djb2.hash(name);
    for (const a of this.archives)
    {
      if ((a.getNameHash() == hash))
      {
        return a;
      }
    }
    return null;
  }

  toIndexData() {
    let data = new IndexData();
    data.setProtocol(this.protocol);
    data.setRevision(this.revision);
    data.setNamed(this.named);
    data.setSized(this.sized);
    let archiveDatas = new Array(this.archives.size());
    data.setArchives(archiveDatas);
    let idx = 0;
    for (const archive of this.archives)
    {
      let ad = (archiveDatas[(idx++)] = new ArchiveData());
      ad.setId(archive.getArchiveId());
      ad.setNameHash(archive.getNameHash());
      ad.setCrc(archive.getCrc());
      ad.setRevision(archive.getRevision());
      ad.setCompressedSize(archive.getCompressedSize());
      ad.setDecompressedSize(archive.getDecompressedSize());
      let files = archive.getFileData();
      ad.setFiles(files);
    }
    return data;
  }

}

