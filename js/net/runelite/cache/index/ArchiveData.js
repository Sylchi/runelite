import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FileData } from './FileData.js';

export class ArchiveData {
  id = 0;
  nameHash = 0;
  crc = 0;
  revision = 0;
  compressedSize = 0;
  decompressedSize = 0;
  files;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getNameHash() {
    return this.nameHash;
  }

  setNameHash(v) {
    this.nameHash = v;
  }

  getCrc() {
    return this.crc;
  }

  setCrc(v) {
    this.crc = v;
  }

  getRevision() {
    return this.revision;
  }

  setRevision(v) {
    this.revision = v;
  }

  getCompressedSize() {
    return this.compressedSize;
  }

  setCompressedSize(v) {
    this.compressedSize = v;
  }

  getDecompressedSize() {
    return this.decompressedSize;
  }

  setDecompressedSize(v) {
    this.decompressedSize = v;
  }

  getFiles() {
    return this.files;
  }

  setFiles(v) {
    this.files = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ArchiveData.__clinitDone) return;
    ArchiveData.__clinitDone = true;
  }

}

