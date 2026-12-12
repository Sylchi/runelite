import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Files } from '../../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { RuneLite } from '../RuneLite.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PluginHubManifest {
  static __f_HASH_ENCODER_done = false;
  static get HASH_ENCODER() {
    if (!PluginHubManifest.__f_HASH_ENCODER_done) { PluginHubManifest.__f_HASH_ENCODER_done = true; PluginHubManifest.__f_HASH_ENCODER = Base64.getUrlEncoder().withoutPadding(); }
    return PluginHubManifest.__f_HASH_ENCODER;
  }
  static set HASH_ENCODER(v) { PluginHubManifest.__f_HASH_ENCODER = v; PluginHubManifest.__f_HASH_ENCODER_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (PluginHubManifest.__clinitDone) return;
    PluginHubManifest.__clinitDone = true;
  }

}


export class JarData {
  internalName;
  displayName;
  jarHash;
  jarSize = 0;

  static __clinitDone = false;
  static __clinit() {
    if (JarData.__clinitDone) return;
    JarData.__clinitDone = true;
  }

  getJarFile() {
    return new File(RuneLite.PLUGINS_DIR, (((this.internalName + "_") + this.jarHash) + ".jar"));
  }

  isValid() {
    let file = this.getJarFile();
    try {
      if (file.exists())
      {
        let hash = Files.asByteSource(file).hash(Hashing.sha256());
        if (__eq(this.jarHash, HASH_ENCODER.encodeToString(hash.asBytes())))
        {
          return true;
        }
      }
    }
    catch (e)
    {
    }
    return false;
  }

}


export class ManifestLite {
  jars;

  static __clinitDone = false;
  static __clinit() {
    if (ManifestLite.__clinitDone) return;
    ManifestLite.__clinitDone = true;
  }

}


export class ManifestFull extends ManifestLite {
  display;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ManifestFull.__clinitDone) return;
    ManifestFull.__clinitDone = true;
  }

}


export class DisplayData {
  internalName;
  displayName;
  version;
  iconHash;
  createdAt;
  lastUpdatedAt;
  author;
  description;
  warning;
  tags;
  unavailableReason;

  static __fieldAnns = {
    iconHash: { type: "String", anns: ["Nullable"], ctor: () => String },
    description: { type: "String", anns: ["Nullable"], ctor: () => String },
    warning: { type: "String", anns: ["Nullable"], ctor: () => String },
    tags: { type: "String", anns: ["Nullable"], ctor: () => String },
    unavailableReason: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (DisplayData.__clinitDone) return;
    DisplayData.__clinitDone = true;
  }

  hasIcon() {
    return (this.iconHash != null);
  }

}


export class Stub extends DisplayData {
  plugins;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Stub.__clinitDone) return;
    Stub.__clinitDone = true;
  }

}

