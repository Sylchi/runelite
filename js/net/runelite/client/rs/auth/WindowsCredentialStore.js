import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Memory } from '../../../../../../tools/runtime/com/sun/jna/Memory.js';
import { Native } from '../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { Structure } from '../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { StdCallLibrary } from '../../../../../../tools/runtime/com/sun/jna/win32/StdCallLibrary.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WindowsCredentialStore {
  static __f_TARGET_done = false;
  static get TARGET() {
    if (!WindowsCredentialStore.__f_TARGET_done) { WindowsCredentialStore.__f_TARGET_done = true; WindowsCredentialStore.__f_TARGET = "RuneLite SessionStore"; }
    return WindowsCredentialStore.__f_TARGET;
  }
  static set TARGET(v) { WindowsCredentialStore.__f_TARGET = v; WindowsCredentialStore.__f_TARGET_done = true; }
  static __f_CRED_TYPE_GENERIC_done = false;
  static get CRED_TYPE_GENERIC() {
    if (!WindowsCredentialStore.__f_CRED_TYPE_GENERIC_done) { WindowsCredentialStore.__f_CRED_TYPE_GENERIC_done = true; WindowsCredentialStore.__f_CRED_TYPE_GENERIC = 1; }
    return WindowsCredentialStore.__f_CRED_TYPE_GENERIC;
  }
  static set CRED_TYPE_GENERIC(v) { WindowsCredentialStore.__f_CRED_TYPE_GENERIC = v; WindowsCredentialStore.__f_CRED_TYPE_GENERIC_done = true; }
  static __f_CRED_PERSIST_LOCAL_MACHINE_done = false;
  static get CRED_PERSIST_LOCAL_MACHINE() {
    if (!WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE_done) { WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE_done = true; WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE = 2; }
    return WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE;
  }
  static set CRED_PERSIST_LOCAL_MACHINE(v) { WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE = v; WindowsCredentialStore.__f_CRED_PERSIST_LOCAL_MACHINE_done = true; }
  static __f_ERROR_NOT_FOUND_done = false;
  static get ERROR_NOT_FOUND() {
    if (!WindowsCredentialStore.__f_ERROR_NOT_FOUND_done) { WindowsCredentialStore.__f_ERROR_NOT_FOUND_done = true; WindowsCredentialStore.__f_ERROR_NOT_FOUND = 1168; }
    return WindowsCredentialStore.__f_ERROR_NOT_FOUND;
  }
  static set ERROR_NOT_FOUND(v) { WindowsCredentialStore.__f_ERROR_NOT_FOUND = v; WindowsCredentialStore.__f_ERROR_NOT_FOUND_done = true; }
  static __f_KEY_LENGTH_done = false;
  static get KEY_LENGTH() {
    if (!WindowsCredentialStore.__f_KEY_LENGTH_done) { WindowsCredentialStore.__f_KEY_LENGTH_done = true; WindowsCredentialStore.__f_KEY_LENGTH = 32; }
    return WindowsCredentialStore.__f_KEY_LENGTH;
  }
  static set KEY_LENGTH(v) { WindowsCredentialStore.__f_KEY_LENGTH = v; WindowsCredentialStore.__f_KEY_LENGTH_done = true; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (WindowsCredentialStore.__clinitDone) return;
    WindowsCredentialStore.__clinitDone = true;
  }

  static getOrCreateKey() {
    WindowsCredentialStore.__clinit();
    let credentialRef = new PointerByReference();
    if (Advapi32.INSTANCE.CredReadW(new WString(WindowsCredentialStore.TARGET), WindowsCredentialStore.CRED_TYPE_GENERIC, 0, credentialRef))
    {
      let credentialPointer = credentialRef.getValue();
      try {
        let credential = new Credential(credentialPointer);
        credential.read();
        if (((credential.credentialBlobSize.intValue() != WindowsCredentialStore.KEY_LENGTH) || (credential.credentialBlob == null)))
        {
          throw new IOException("Invalid encryption key in Windows Credential Manager");
        }
        return credential.credentialBlob.getByteArray(0, WindowsCredentialStore.KEY_LENGTH);
      }
      finally
      {
        Advapi32.INSTANCE.CredFree(credentialPointer);
      }
    }
    let error = Kernel32.INSTANCE.GetLastError();
    if ((error != WindowsCredentialStore.ERROR_NOT_FOUND))
    {
      throw new IOException((("Unable to read Windows credential (error " + error) + ")"));
    }
    let key = new Int8Array(WindowsCredentialStore.KEY_LENGTH);
    new SecureRandom().nextBytes(key);
    WindowsCredentialStore.writeKey(key);
    return key;
  }

  static writeKey(key) {
    WindowsCredentialStore.__clinit();
    let blob = new Memory(key.length);
    blob.write(0, key, 0, key.length);
    let credential = new Credential();
    (credential.flags = new DWORD(0));
    (credential.type = new DWORD(WindowsCredentialStore.CRED_TYPE_GENERIC));
    (credential.targetName = new WString(WindowsCredentialStore.TARGET));
    (credential.comment = new WString("RuneLite Jagex account session token encryption key"));
    (credential.lastWritten = new WinBase.FILETIME());
    (credential.credentialBlobSize = new DWORD(key.length));
    (credential.credentialBlob = blob);
    (credential.persist = new DWORD(WindowsCredentialStore.CRED_PERSIST_LOCAL_MACHINE));
    (credential.attributeCount = new DWORD(0));
    (credential.attributes = null);
    (credential.targetAlias = null);
    (credential.userName = new WString("RuneLite"));
    credential.write();
    if ((!Advapi32.INSTANCE.CredWriteW(credential, 0)))
    {
      throw new IOException((("Unable to save encryption key to Windows Credential Manager (error " + Kernel32.INSTANCE.GetLastError()) + ")"));
    }
  }

}


export class Advapi32 extends StdCallLibrary {
  INSTANCE = Native.load("Advapi32", (Advapi32).class, W32APIOptions.UNICODE_OPTIONS);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Advapi32.__clinitDone) return;
    Advapi32.__clinitDone = true;
  }

  CredReadW(target, type, flags, credential) {
  }

  CredWriteW(credential, flags) {
  }

  CredFree(credential) {
  }

}


export class Credential extends Structure {
  flags;
  type;
  targetName;
  comment;
  lastWritten;
  credentialBlobSize;
  credentialBlob;
  persist;
  attributeCount;
  attributes;
  targetAlias;
  userName;

  static __ctorParams = {
    0: [],
    1: [{ type: "Pointer", ctor: () => Pointer }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Pointer) {
      super(pointer);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
  }

  __ctor1(pointer) {
  }

  static __clinitDone = false;
  static __clinit() {
    if (Credential.__clinitDone) return;
    Credential.__clinitDone = true;
  }

}

