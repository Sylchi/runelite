import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedReader } from '../../../../../../tools/runtime/java/io/BufferedReader.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../../tools/runtime/java/io/FileInputStream.js';
import { FileOutputStream } from '../../../../../../tools/runtime/java/io/FileOutputStream.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { PrintStream } from '../../../../../../tools/runtime/java/io/PrintStream.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Archive } from '../Archive.js';
import { Index } from '../Index.js';
import { Storage } from '../Storage.js';
import { Store } from '../Store.js';
import { FileData } from '../../index/FileData.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FlatStorage {
  static __f_EXTENSION_done = false;
  static get EXTENSION() {
    if (!FlatStorage.__f_EXTENSION_done) { FlatStorage.__f_EXTENSION_done = true; FlatStorage.__f_EXTENSION = ".flatcache"; }
    return FlatStorage.__f_EXTENSION;
  }
  static set EXTENSION(v) { FlatStorage.__f_EXTENSION = v; FlatStorage.__f_EXTENSION_done = true; }
  directory;
  data = new HashMap();

  static __ctorParams = {
    1: [{ type: "File", ctor: () => File }],
    0: [],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof File) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(directory) {
    (this.directory = directory);
  }

  __ctor1() {
    (this.directory = null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FlatStorage.__clinitDone) return;
    FlatStorage.__clinitDone = true;
  }

  openReader(filename) {
    return new FileInputStream(new File(this.directory, filename));
  }

  openWriter(filename) {
    return new FileOutputStream(new File(this.directory, filename));
  }

  listFlatcacheFiles() {
    return this.directory.list((dir, name) => name.endsWith(FlatStorage.EXTENSION));
  }

  init(store) {
    let idxs = this.listFlatcacheFiles();
    for (const idx of idxs)
    {
      let id = Integer.parseInt(idx.substring(0, (idx.length - FlatStorage.EXTENSION.length)));
      store.addIndex(id);
    }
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
    for (const idx of store.getIndexes())
    {
      let file = (idx.getId() + FlatStorage.EXTENSION);
      {
        const br = new BufferedReader(new InputStreamReader(this.openReader(file), StandardCharsets.UTF_8));
        try {
          let lineNo = 0;
          let archive = null;
          let fileData = null;
          for (let line = br.readLine(); (line != null); (line = br.readLine()))
          {
            (lineNo++);
            try {
              let lidx = line.indexOf(61);
              let key = line.substring(0, lidx);
              let value_ = line.substring((lidx + 1));
              if (__eq("file", key))
              {
                if ((fileData == null))
                {
                  (fileData = new ArrayList());
                }
                let vidx = value_.indexOf(61);
                let fd = new FileData();
                fd.setId(Integer.parseInt(value_.substring(0, vidx)));
                fd.setNameHash(Integer.parseInt(value_.substring((vidx + 1))));
                fileData.add(fd);
                continue;
              }
              else
              if ((fileData != null))
              {
                archive.setFileData(fileData.toArray(new Array(0)));
                (fileData = null);
              }
              if (__eq("id", key))
              {
                (archive = idx.addArchive(Integer.parseInt(value_)));
                continue;
              }
              if ((archive == null))
              {
                switch (key) {
                  case "protocol":
                  case "revision":
                  case "compression":
                  case "crc":
                  case "named":
                }
              }
              else
              {
                switch (key) {
                  case "namehash":
                  case "revision":
                  case "crc":
                  case "compression":
                  case "contents":
                }
              }
              throw new IOException((("unknown key: \"" + key) + "\""));
            }
            catch (e)
            {
              throw new IOException(((("error reading flatcache at " + file) + ":") + lineNo), e);
            }
          }
          if ((fileData != null))
          {
            archive.setFileData(fileData.toArray(new Array(0)));
            (fileData = null);
          }
        }
        finally
        {
          br.close();
        }
      }
    }
  }

  load$2(index, archive) {
    return this.data.get_(((index << 32) | archive));
  }

  save(store) {
    store.getIndexes().sort(Comparator.comparingInt(__mref(Index, "getId")));
    for (const idx of store.getIndexes())
    {
      let file = (idx.getId() + FlatStorage.EXTENSION);
      {
        const br = new PrintStream(this.openWriter(file), false, StandardCharsets.UTF_8.name());
        try {
          br.printf("protocol=%d\n", idx.getProtocol());
          br.printf("revision=%d\n", idx.getRevision());
          br.printf("compression=%d\n", idx.getCompression());
          br.printf("crc=%d\n", idx.getCrc());
          br.printf("named=%b\n", idx.isNamed());
          for (const archive of idx.getArchives())
          {
            br.printf("id=%d\n", archive.getArchiveId());
            br.printf("namehash=%d\n", archive.getNameHash());
            br.printf("revision=%d\n", archive.getRevision());
            br.printf("crc=%d\n", archive.getCrc());
            let contents = store.getStorage().loadArchive(archive);
            if ((contents != null))
            {
              br.append("contents=");
              br.write(Base64.getEncoder().encode(contents));
              br.append("\n");
            }
            br.printf("compression=%d\n", archive.getCompression());
            for (const fd of archive.getFileData())
            {
              br.printf("file=%d=%d\n", fd.getId(), fd.getNameHash());
            }
          }
        }
        finally
        {
          br.close();
        }
      }
    }
  }

  store(index, archive, bytes) {
    this.data.put(((index << 32) | archive), bytes);
  }

}

