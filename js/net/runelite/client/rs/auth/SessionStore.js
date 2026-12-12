import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Crypt } from './Crypt.js';
import { MacOSCredentialStore } from './MacOSCredentialStore.js';
import { WindowsCredentialStore } from './WindowsCredentialStore.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../../../tools/runtime/java/nio/file/Path.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { RuneLite } from '../../RuneLite.js';
import { OSType } from '../../util/OSType.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class SessionStore {
  static __f_SESSIONS_FILE_done = false;
  static get SESSIONS_FILE() {
    if (!SessionStore.__f_SESSIONS_FILE_done) { SessionStore.__f_SESSIONS_FILE_done = true; SessionStore.__f_SESSIONS_FILE = RuneLite.RUNELITE_DIR.toPath().resolve("jagex-accounts.dat"); }
    return SessionStore.__f_SESSIONS_FILE;
  }
  static set SESSIONS_FILE(v) { SessionStore.__f_SESSIONS_FILE = v; SessionStore.__f_SESSIONS_FILE_done = true; }
  gson;

  static __ctorParams = {
    1: [{ type: "Gson" }],
  };

  constructor(gson) {
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SessionStore.__clinitDone) return;
    SessionStore.__clinitDone = true;
  }

  load() {
    if ((!Files.exists(SessionStore.SESSIONS_FILE)))
    {
      return Collections.emptyList();
    }
    let encrypted = Files.readAllBytes(SessionStore.SESSIONS_FILE);
    let key = SessionStore.getEncryptionKey();
    let json;
    try {
      (json = Crypt.decryptData(encrypted, key));
    }
    finally
    {
      Arrays.fill(key, (((0) << 24) >> 24));
    }
    let sessions = this.gson.fromJson(new String(json, StandardCharsets.UTF_8), new TypeToken().getType());
    return ((sessions == null) ? Collections.emptyList() : sessions);
  }

  save(sessions) {
    Files.createDirectories(SessionStore.SESSIONS_FILE.getParent());
    let json = __getBytes(this.gson.toJson(sessions, new TypeToken().getType()));
    let key = SessionStore.getEncryptionKey();
    try {
      Files.write(SessionStore.SESSIONS_FILE, Crypt.encryptData(json, key));
    }
    finally
    {
      Arrays.fill(key, (((0) << 24) >> 24));
      Arrays.fill(json, (((0) << 24) >> 24));
    }
  }

  static getEncryptionKey() {
    SessionStore.__clinit();
    switch (OSType.getOSType()) {
      case (typeof Windows === 'undefined' ? null : Windows):
      case (typeof MacOS === 'undefined' ? null : MacOS):
      default:
    }
  }

  static getEncryptionKeyDefault() {
    SessionStore.__clinit();
    try {
      let digest = MessageDigest.getInstance("SHA-256");
      let username = __getBytes(System.getProperty("user.name", ""));
      digest.update(username);
      try {
        let machineid = Files.readAllBytes(Path.of_("/etc/machine-id"));
        digest.update(machineid);
      }
      catch (ignored)
      {
      }
      return digest.digest();
    }
    catch (e)
    {
      throw new RuntimeException("Unable to derive session store key", e);
    }
  }

}

