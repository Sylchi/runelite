import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AutoCloseable } from '../../../../../tools/runtime/java/lang/AutoCloseable.js';
import { Archive } from './Archive.js';
import { Store } from './Store.js';

export class Storage extends AutoCloseable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Storage.__clinitDone) return;
    Storage.__clinitDone = true;
  }

  init(store) {
  }

  close() {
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
  }

  load$2(index, archive) {
  }

  save(store) {
  }

  store(index, archive, data) {
  }

  loadArchive(archive) {
    return this.load(archive.getIndex().getId(), archive.getArchiveId());
  }

  saveArchive(archive, data) {
    this.store(archive.getIndex().getId(), archive.getArchiveId(), data);
  }

}

