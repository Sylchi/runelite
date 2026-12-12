import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DataFile } from './DataFile.js';
import { IndexEntry } from './IndexEntry.js';
import { IndexFile } from './IndexFile.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Archive } from '../Archive.js';
import { Container } from '../Container.js';
import { Index } from '../Index.js';
import { Storage } from '../Storage.js';
import { Store } from '../Store.js';
import { ArchiveData } from '../../index/ArchiveData.js';
import { IndexData } from '../../index/IndexData.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DataFileWriteResult } from './DataFileWriteResult.js';

export class DiskStorage {
  static __f_logger_done = false;
  static get logger() {
    if (!DiskStorage.__f_logger_done) { DiskStorage.__f_logger_done = true; DiskStorage.__f_logger = LoggerFactory.getLogger((DiskStorage).class); }
    return DiskStorage.__f_logger;
  }
  static set logger(v) { DiskStorage.__f_logger = v; DiskStorage.__f_logger_done = true; }
  static __f_MAIN_FILE_CACHE_DAT_done = false;
  static get MAIN_FILE_CACHE_DAT() {
    if (!DiskStorage.__f_MAIN_FILE_CACHE_DAT_done) { DiskStorage.__f_MAIN_FILE_CACHE_DAT_done = true; DiskStorage.__f_MAIN_FILE_CACHE_DAT = "main_file_cache.dat2"; }
    return DiskStorage.__f_MAIN_FILE_CACHE_DAT;
  }
  static set MAIN_FILE_CACHE_DAT(v) { DiskStorage.__f_MAIN_FILE_CACHE_DAT = v; DiskStorage.__f_MAIN_FILE_CACHE_DAT_done = true; }
  static __f_MAIN_FILE_CACHE_IDX_done = false;
  static get MAIN_FILE_CACHE_IDX() {
    if (!DiskStorage.__f_MAIN_FILE_CACHE_IDX_done) { DiskStorage.__f_MAIN_FILE_CACHE_IDX_done = true; DiskStorage.__f_MAIN_FILE_CACHE_IDX = "main_file_cache.idx"; }
    return DiskStorage.__f_MAIN_FILE_CACHE_IDX;
  }
  static set MAIN_FILE_CACHE_IDX(v) { DiskStorage.__f_MAIN_FILE_CACHE_IDX = v; DiskStorage.__f_MAIN_FILE_CACHE_IDX_done = true; }
  folder;
  data;
  index255;
  indexFiles = new ArrayList();

  static __ctorParams = {
    1: [{ type: "File", ctor: () => File }],
  };

  constructor(folder) {
    (this.folder = folder);
    (this.data = new DataFile(new File(folder, DiskStorage.MAIN_FILE_CACHE_DAT)));
    (this.index255 = new IndexFile(255, new File(folder, (DiskStorage.MAIN_FILE_CACHE_IDX + "255"))));
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiskStorage.__clinitDone) return;
    DiskStorage.__clinitDone = true;
  }

  init(store) {
    for (let i = 0; (i < this.index255.getIndexCount()); (i++))
    {
      store.addIndex(i);
      this.getIndex(i);
    }
    (store.getIndexes().size() == this.indexFiles.size());
  }

  close() {
    this.data.close();
    this.index255.close();
    for (const indexFile of this.indexFiles)
    {
      indexFile.close();
    }
  }

  getIndex(i) {
    if ((i == 255))
    {
      return this.index255;
    }
    for (const indexFile of this.indexFiles)
    {
      if ((indexFile.getIndexFileId() == i))
      {
        return indexFile;
      }
    }
    let indexFile = new IndexFile(i, new File(this.folder, (DiskStorage.MAIN_FILE_CACHE_IDX + i)));
    this.indexFiles.add(indexFile);
    return indexFile;
  }

  load(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Store) return this.load$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.load$2(...__args);
    }
  }

  load$1(store) {
    for (const index of store.getIndexes())
    {
      this.loadIndex(index);
    }
  }

  load$2(index, archive) {
    let indexFile = this.getIndex(index);
    (indexFile.getIndexFileId() == index);
    let entry = indexFile.read(archive);
    if ((entry == null))
    {
      DiskStorage.logger.debug("can't read archive {} from index {}", archive, index);
      return null;
    }
    (entry.getId() == archive);
    DiskStorage.logger.trace("Loading archive {} for index {} from sector {} length {}", archive, index, entry.getSector(), entry.getLength());
    let archiveData = this.data.read(index, entry.getId(), entry.getSector(), entry.getLength());
    return archiveData;
  }

  readIndex(indexId) {
    let entry = this.index255.read(indexId);
    if ((entry == null))
    {
      return null;
    }
    let indexData = this.data.read(this.index255.getIndexFileId(), entry.getId(), entry.getSector(), entry.getLength());
    return indexData;
  }

  loadIndex(index) {
    DiskStorage.logger.trace("Loading index {}", index.getId());
    let indexData = this.readIndex(index.getId());
    if ((indexData == null))
    {
      return;
    }
    let res = Container.decompress(indexData, null);
    let data = res.data;
    let id = new IndexData();
    id.load(data);
    index.setProtocol(id.getProtocol());
    index.setRevision(id.getRevision());
    index.setNamed(id.isNamed());
    index.setSized(id.isSized());
    for (const ad of id.getArchives())
    {
      let archive = index.addArchive(ad.getId());
      archive.setNameHash(ad.getNameHash());
      archive.setCrc(ad.getCrc());
      archive.setCompressedSize(ad.getCompressedSize());
      archive.setDecompressedSize(ad.getDecompressedSize());
      archive.setRevision(ad.getRevision());
      archive.setFileData(ad.getFiles());
      (ad.getFiles().length > 0);
    }
    index.setCrc(res.crc);
    index.setCompression(res.compression);
    (res.revision == (-1));
  }

  save(store) {
    DiskStorage.logger.debug("Saving store");
    for (const i of store.getIndexes())
    {
      this.saveIndex(i);
    }
  }

  saveIndex(index) {
    let indexData = index.toIndexData();
    let data = indexData.writeIndexData();
    let container = new Container(index.getCompression(), (-1));
    container.compress(data, null);
    let compressedData = container.data;
    this.store(255, index.getId(), compressedData);
    index.setCrc(container.crc);
  }

  store(index, archive, archiveData) {
    let indexFile = this.getIndex(index);
    (indexFile.getIndexFileId() == index);
    let res = this.data.write(index, archive, archiveData);
    indexFile.write(new IndexEntry(indexFile, archive, res.sector, res.compressedLength));
    DiskStorage.logger.trace("Saved archive {}/{} at sector {}, compressed length {}", index, archive, res.sector, res.compressedLength);
  }

}

