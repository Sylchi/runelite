import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Library } from '../../../../../../tools/runtime/com/sun/jna/Library.js';
import { Native } from '../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MacOSCredentialStore {
  static __f_SERVICE_done = false;
  static get SERVICE() {
    if (!MacOSCredentialStore.__f_SERVICE_done) { MacOSCredentialStore.__f_SERVICE_done = true; MacOSCredentialStore.__f_SERVICE = "RuneLite"; }
    return MacOSCredentialStore.__f_SERVICE;
  }
  static set SERVICE(v) { MacOSCredentialStore.__f_SERVICE = v; MacOSCredentialStore.__f_SERVICE_done = true; }
  static __f_ACCOUNT_done = false;
  static get ACCOUNT() {
    if (!MacOSCredentialStore.__f_ACCOUNT_done) { MacOSCredentialStore.__f_ACCOUNT_done = true; MacOSCredentialStore.__f_ACCOUNT = "SessionStore"; }
    return MacOSCredentialStore.__f_ACCOUNT;
  }
  static set ACCOUNT(v) { MacOSCredentialStore.__f_ACCOUNT = v; MacOSCredentialStore.__f_ACCOUNT_done = true; }
  static __f_ERR_SEC_ITEM_NOT_FOUND_done = false;
  static get ERR_SEC_ITEM_NOT_FOUND() {
    if (!MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND_done) { MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND_done = true; MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND = (-25300); }
    return MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND;
  }
  static set ERR_SEC_ITEM_NOT_FOUND(v) { MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND = v; MacOSCredentialStore.__f_ERR_SEC_ITEM_NOT_FOUND_done = true; }
  static __f_KEY_LENGTH_done = false;
  static get KEY_LENGTH() {
    if (!MacOSCredentialStore.__f_KEY_LENGTH_done) { MacOSCredentialStore.__f_KEY_LENGTH_done = true; MacOSCredentialStore.__f_KEY_LENGTH = 32; }
    return MacOSCredentialStore.__f_KEY_LENGTH;
  }
  static set KEY_LENGTH(v) { MacOSCredentialStore.__f_KEY_LENGTH = v; MacOSCredentialStore.__f_KEY_LENGTH_done = true; }
  static __f_K_CF_STRING_ENCODING_UTF8_done = false;
  static get K_CF_STRING_ENCODING_UTF8() {
    if (!MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8_done) { MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8_done = true; MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8 = 134217984; }
    return MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8;
  }
  static set K_CF_STRING_ENCODING_UTF8(v) { MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8 = v; MacOSCredentialStore.__f_K_CF_STRING_ENCODING_UTF8_done = true; }
  static __f_CF_TYPE_DICTIONARY_KEY_CALLBACKS_done = false;
  static get CF_TYPE_DICTIONARY_KEY_CALLBACKS() {
    if (!MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS_done) { MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS_done = true; MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS = MacOSCredentialStore.globalAddress("CoreFoundation", "kCFTypeDictionaryKeyCallBacks"); }
    return MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS;
  }
  static set CF_TYPE_DICTIONARY_KEY_CALLBACKS(v) { MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS = v; MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_KEY_CALLBACKS_done = true; }
  static __f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS_done = false;
  static get CF_TYPE_DICTIONARY_VALUE_CALLBACKS() {
    if (!MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS_done) { MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS_done = true; MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS = MacOSCredentialStore.globalAddress("CoreFoundation", "kCFTypeDictionaryValueCallBacks"); }
    return MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS;
  }
  static set CF_TYPE_DICTIONARY_VALUE_CALLBACKS(v) { MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS = v; MacOSCredentialStore.__f_CF_TYPE_DICTIONARY_VALUE_CALLBACKS_done = true; }
  static __f_CF_BOOLEAN_TRUE_done = false;
  static get CF_BOOLEAN_TRUE() {
    if (!MacOSCredentialStore.__f_CF_BOOLEAN_TRUE_done) { MacOSCredentialStore.__f_CF_BOOLEAN_TRUE_done = true; MacOSCredentialStore.__f_CF_BOOLEAN_TRUE = MacOSCredentialStore.global("CoreFoundation", "kCFBooleanTrue"); }
    return MacOSCredentialStore.__f_CF_BOOLEAN_TRUE;
  }
  static set CF_BOOLEAN_TRUE(v) { MacOSCredentialStore.__f_CF_BOOLEAN_TRUE = v; MacOSCredentialStore.__f_CF_BOOLEAN_TRUE_done = true; }
  static __f_SEC_CLASS_done = false;
  static get SEC_CLASS() {
    if (!MacOSCredentialStore.__f_SEC_CLASS_done) { MacOSCredentialStore.__f_SEC_CLASS_done = true; MacOSCredentialStore.__f_SEC_CLASS = MacOSCredentialStore.global("Security", "kSecClass"); }
    return MacOSCredentialStore.__f_SEC_CLASS;
  }
  static set SEC_CLASS(v) { MacOSCredentialStore.__f_SEC_CLASS = v; MacOSCredentialStore.__f_SEC_CLASS_done = true; }
  static __f_SEC_CLASS_GENERIC_PASSWORD_done = false;
  static get SEC_CLASS_GENERIC_PASSWORD() {
    if (!MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD_done) { MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD_done = true; MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD = MacOSCredentialStore.global("Security", "kSecClassGenericPassword"); }
    return MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD;
  }
  static set SEC_CLASS_GENERIC_PASSWORD(v) { MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD = v; MacOSCredentialStore.__f_SEC_CLASS_GENERIC_PASSWORD_done = true; }
  static __f_SEC_ATTR_SERVICE_done = false;
  static get SEC_ATTR_SERVICE() {
    if (!MacOSCredentialStore.__f_SEC_ATTR_SERVICE_done) { MacOSCredentialStore.__f_SEC_ATTR_SERVICE_done = true; MacOSCredentialStore.__f_SEC_ATTR_SERVICE = MacOSCredentialStore.global("Security", "kSecAttrService"); }
    return MacOSCredentialStore.__f_SEC_ATTR_SERVICE;
  }
  static set SEC_ATTR_SERVICE(v) { MacOSCredentialStore.__f_SEC_ATTR_SERVICE = v; MacOSCredentialStore.__f_SEC_ATTR_SERVICE_done = true; }
  static __f_SEC_ATTR_ACCOUNT_done = false;
  static get SEC_ATTR_ACCOUNT() {
    if (!MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT_done) { MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT_done = true; MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT = MacOSCredentialStore.global("Security", "kSecAttrAccount"); }
    return MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT;
  }
  static set SEC_ATTR_ACCOUNT(v) { MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT = v; MacOSCredentialStore.__f_SEC_ATTR_ACCOUNT_done = true; }
  static __f_SEC_RETURN_DATA_done = false;
  static get SEC_RETURN_DATA() {
    if (!MacOSCredentialStore.__f_SEC_RETURN_DATA_done) { MacOSCredentialStore.__f_SEC_RETURN_DATA_done = true; MacOSCredentialStore.__f_SEC_RETURN_DATA = MacOSCredentialStore.global("Security", "kSecReturnData"); }
    return MacOSCredentialStore.__f_SEC_RETURN_DATA;
  }
  static set SEC_RETURN_DATA(v) { MacOSCredentialStore.__f_SEC_RETURN_DATA = v; MacOSCredentialStore.__f_SEC_RETURN_DATA_done = true; }
  static __f_SEC_MATCH_LIMIT_done = false;
  static get SEC_MATCH_LIMIT() {
    if (!MacOSCredentialStore.__f_SEC_MATCH_LIMIT_done) { MacOSCredentialStore.__f_SEC_MATCH_LIMIT_done = true; MacOSCredentialStore.__f_SEC_MATCH_LIMIT = MacOSCredentialStore.global("Security", "kSecMatchLimit"); }
    return MacOSCredentialStore.__f_SEC_MATCH_LIMIT;
  }
  static set SEC_MATCH_LIMIT(v) { MacOSCredentialStore.__f_SEC_MATCH_LIMIT = v; MacOSCredentialStore.__f_SEC_MATCH_LIMIT_done = true; }
  static __f_SEC_MATCH_LIMIT_ONE_done = false;
  static get SEC_MATCH_LIMIT_ONE() {
    if (!MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE_done) { MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE_done = true; MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE = MacOSCredentialStore.global("Security", "kSecMatchLimitOne"); }
    return MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE;
  }
  static set SEC_MATCH_LIMIT_ONE(v) { MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE = v; MacOSCredentialStore.__f_SEC_MATCH_LIMIT_ONE_done = true; }
  static __f_SEC_VALUE_DATA_done = false;
  static get SEC_VALUE_DATA() {
    if (!MacOSCredentialStore.__f_SEC_VALUE_DATA_done) { MacOSCredentialStore.__f_SEC_VALUE_DATA_done = true; MacOSCredentialStore.__f_SEC_VALUE_DATA = MacOSCredentialStore.global("Security", "kSecValueData"); }
    return MacOSCredentialStore.__f_SEC_VALUE_DATA;
  }
  static set SEC_VALUE_DATA(v) { MacOSCredentialStore.__f_SEC_VALUE_DATA = v; MacOSCredentialStore.__f_SEC_VALUE_DATA_done = true; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (MacOSCredentialStore.__clinitDone) return;
    MacOSCredentialStore.__clinitDone = true;
  }

  static getOrCreateKey() {
    MacOSCredentialStore.__clinit();
    let status;
    let resultRef = new PointerByReference();
    let query = MacOSCredentialStore.createQuery(true);
    try {
      (status = Security.INSTANCE.SecItemCopyMatching(query, resultRef));
    }
    finally
    {
      CoreFoundation.INSTANCE.CFRelease(query);
    }
    if ((status == 0))
    {
      let result = resultRef.getValue();
      try {
        if (((result == null) || (CoreFoundation.INSTANCE.CFDataGetLength(result).longValue() != MacOSCredentialStore.KEY_LENGTH)))
        {
          throw new IOException("Invalid encryption key in macOS Keychain");
        }
        let data = CoreFoundation.INSTANCE.CFDataGetBytePtr(result);
        if ((data == null))
        {
          throw new IOException("Unable to read encryption key from macOS Keychain");
        }
        return data.getByteArray(0, MacOSCredentialStore.KEY_LENGTH);
      }
      finally
      {
        CoreFoundation.INSTANCE.CFRelease(result);
      }
    }
    if ((status != MacOSCredentialStore.ERR_SEC_ITEM_NOT_FOUND))
    {
      throw new IOException((("Unable to read encryption key from macOS Keychain (error " + status) + ")"));
    }
    let key = new Int8Array(MacOSCredentialStore.KEY_LENGTH);
    new SecureRandom().nextBytes(key);
    let attributes = MacOSCredentialStore.createQuery(false);
    let keyData = CoreFoundation.INSTANCE.CFDataCreate(null, key, new NativeLong(key.length));
    try {
      MacOSCredentialStore.put(attributes, MacOSCredentialStore.SEC_VALUE_DATA, keyData);
      (status = Security.INSTANCE.SecItemAdd(attributes, null));
    }
    finally
    {
      CoreFoundation.INSTANCE.CFRelease(keyData);
      CoreFoundation.INSTANCE.CFRelease(attributes);
    }
    if ((status == 0))
    {
      return key;
    }
    Arrays.fill(key, (((0) << 24) >> 24));
    throw new IOException((("Unable to save encryption key to macOS Keychain (error " + status) + ")"));
  }

  static createQuery(returnData) {
    MacOSCredentialStore.__clinit();
    let query = CoreFoundation.INSTANCE.CFDictionaryCreateMutable(null, new NativeLong(4), MacOSCredentialStore.CF_TYPE_DICTIONARY_KEY_CALLBACKS, MacOSCredentialStore.CF_TYPE_DICTIONARY_VALUE_CALLBACKS);
    MacOSCredentialStore.put(query, MacOSCredentialStore.SEC_CLASS, MacOSCredentialStore.SEC_CLASS_GENERIC_PASSWORD);
    MacOSCredentialStore.putString(query, MacOSCredentialStore.SEC_ATTR_SERVICE, MacOSCredentialStore.SERVICE);
    MacOSCredentialStore.putString(query, MacOSCredentialStore.SEC_ATTR_ACCOUNT, MacOSCredentialStore.ACCOUNT);
    if (returnData)
    {
      MacOSCredentialStore.put(query, MacOSCredentialStore.SEC_RETURN_DATA, MacOSCredentialStore.CF_BOOLEAN_TRUE);
      MacOSCredentialStore.put(query, MacOSCredentialStore.SEC_MATCH_LIMIT, MacOSCredentialStore.SEC_MATCH_LIMIT_ONE);
    }
    return query;
  }

  static putString(dictionary, key, value_) {
    MacOSCredentialStore.__clinit();
    let cfString = CoreFoundation.INSTANCE.CFStringCreateWithCString(null, value_, MacOSCredentialStore.K_CF_STRING_ENCODING_UTF8);
    try {
      MacOSCredentialStore.put(dictionary, key, cfString);
    }
    finally
    {
      CoreFoundation.INSTANCE.CFRelease(cfString);
    }
  }

  static put(dictionary, key, value_) {
    MacOSCredentialStore.__clinit();
    CoreFoundation.INSTANCE.CFDictionarySetValue(dictionary, key, value_);
  }

  static global(library, name) {
    MacOSCredentialStore.__clinit();
    let nativeLibrary = NativeLibrary.getInstance(library);
    return nativeLibrary.getGlobalVariableAddress(name).getPointer(0);
  }

  static globalAddress(library, name) {
    MacOSCredentialStore.__clinit();
    return NativeLibrary.getInstance(library).getGlobalVariableAddress(name);
  }

}


export class Security extends Library {
  INSTANCE = Native.load("Security", (Security).class);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Security.__clinitDone) return;
    Security.__clinitDone = true;
  }

  SecItemAdd(attributes, result) {
  }

  SecItemCopyMatching(query, result) {
  }

}


export class CoreFoundation extends Library {
  INSTANCE = Native.load("CoreFoundation", (CoreFoundation).class);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CoreFoundation.__clinitDone) return;
    CoreFoundation.__clinitDone = true;
  }

  CFDictionaryCreateMutable(allocator, capacity, keyCallBacks, valueCallBacks) {
  }

  CFDictionarySetValue(dictionary, key, value_) {
  }

  CFStringCreateWithCString(allocator, string, encoding) {
  }

  CFDataCreate(allocator, bytes, length) {
  }

  CFDataGetLength(data) {
  }

  CFDataGetBytePtr(data) {
  }

  CFRelease(object) {
  }

}

