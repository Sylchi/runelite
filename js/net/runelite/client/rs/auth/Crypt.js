import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class Crypt {
  static __f_CIPHER_TRANSFORM_done = false;
  static get CIPHER_TRANSFORM() {
    if (!Crypt.__f_CIPHER_TRANSFORM_done) { Crypt.__f_CIPHER_TRANSFORM_done = true; Crypt.__f_CIPHER_TRANSFORM = "AES/GCM/NoPadding"; }
    return Crypt.__f_CIPHER_TRANSFORM;
  }
  static set CIPHER_TRANSFORM(v) { Crypt.__f_CIPHER_TRANSFORM = v; Crypt.__f_CIPHER_TRANSFORM_done = true; }
  static __f_NONCE_LENGTH_done = false;
  static get NONCE_LENGTH() {
    if (!Crypt.__f_NONCE_LENGTH_done) { Crypt.__f_NONCE_LENGTH_done = true; Crypt.__f_NONCE_LENGTH = 12; }
    return Crypt.__f_NONCE_LENGTH;
  }
  static set NONCE_LENGTH(v) { Crypt.__f_NONCE_LENGTH = v; Crypt.__f_NONCE_LENGTH_done = true; }
  static __f_TAG_LENGTH_BITS_done = false;
  static get TAG_LENGTH_BITS() {
    if (!Crypt.__f_TAG_LENGTH_BITS_done) { Crypt.__f_TAG_LENGTH_BITS_done = true; Crypt.__f_TAG_LENGTH_BITS = 128; }
    return Crypt.__f_TAG_LENGTH_BITS;
  }
  static set TAG_LENGTH_BITS(v) { Crypt.__f_TAG_LENGTH_BITS = v; Crypt.__f_TAG_LENGTH_BITS_done = true; }
  static __f_TAG_LENGTH_BYTES_done = false;
  static get TAG_LENGTH_BYTES() {
    if (!Crypt.__f_TAG_LENGTH_BYTES_done) { Crypt.__f_TAG_LENGTH_BYTES_done = true; Crypt.__f_TAG_LENGTH_BYTES = (Math.trunc(Crypt.TAG_LENGTH_BITS / 8)); }
    return Crypt.__f_TAG_LENGTH_BYTES;
  }
  static set TAG_LENGTH_BYTES(v) { Crypt.__f_TAG_LENGTH_BYTES = v; Crypt.__f_TAG_LENGTH_BYTES_done = true; }
  static __f_DATA_VERSION_done = false;
  static get DATA_VERSION() {
    if (!Crypt.__f_DATA_VERSION_done) { Crypt.__f_DATA_VERSION_done = true; Crypt.__f_DATA_VERSION = 1; }
    return Crypt.__f_DATA_VERSION;
  }
  static set DATA_VERSION(v) { Crypt.__f_DATA_VERSION = v; Crypt.__f_DATA_VERSION_done = true; }
  static __f_HEADER_LENGTH_done = false;
  static get HEADER_LENGTH() {
    if (!Crypt.__f_HEADER_LENGTH_done) { Crypt.__f_HEADER_LENGTH_done = true; Crypt.__f_HEADER_LENGTH = (2 + Crypt.NONCE_LENGTH); }
    return Crypt.__f_HEADER_LENGTH;
  }
  static set HEADER_LENGTH(v) { Crypt.__f_HEADER_LENGTH = v; Crypt.__f_HEADER_LENGTH_done = true; }

  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (Crypt.__clinitDone) return;
    Crypt.__clinitDone = true;
  }

  static encryptData(plaintext, key) {
    Crypt.__clinit();
    try {
      let nonce = new Int8Array(Crypt.NONCE_LENGTH);
      new SecureRandom().nextBytes(nonce);
      let cipher = Cipher.getInstance(Crypt.CIPHER_TRANSFORM);
      cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(Crypt.TAG_LENGTH_BITS, nonce));
      let header = Crypt.createHeader(nonce);
      cipher.updateAAD(header);
      let ciphertext = cipher.doFinal(plaintext);
      let output = Arrays.copyOf(header, (header.length + ciphertext.length));
      System.arraycopy(ciphertext, 0, output, header.length, ciphertext.length);
      return output;
    }
    catch (e)
    {
      throw new IOException("unable to encrypt data", e);
    }
  }

  static decryptData(cryptData, key) {
    Crypt.__clinit();
    if (((cryptData.length < (Crypt.HEADER_LENGTH + Crypt.TAG_LENGTH_BYTES)) || (Crypt.getU16(cryptData, 0) != Crypt.DATA_VERSION)))
    {
      throw new IOException("invalid encrypted data");
    }
    try {
      let nonce = Arrays.copyOfRange(cryptData, 2, Crypt.HEADER_LENGTH);
      let cipher = Cipher.getInstance(Crypt.CIPHER_TRANSFORM);
      cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(key, "AES"), new GCMParameterSpec(Crypt.TAG_LENGTH_BITS, nonce));
      cipher.updateAAD(cryptData, 0, Crypt.HEADER_LENGTH);
      return cipher.doFinal(cryptData, Crypt.HEADER_LENGTH, (cryptData.length - Crypt.HEADER_LENGTH));
    }
    catch (e) {
      if (e instanceof AEADBadTagException)
      {
        throw new IOException("incorrect key or corrupt encrypted data", e);
      }
      else if (e instanceof GeneralSecurityException)
      {
        throw new IOException("unable to decrypt data", e);
      }
      else throw e;
    }
  }

  static createHeader(nonce) {
    Crypt.__clinit();
    let header = new Int8Array(Crypt.HEADER_LENGTH);
    Crypt.putU16(header, 0, Crypt.DATA_VERSION);
    System.arraycopy(nonce, 0, header, 2, nonce.length);
    return header;
  }

  static putU16(data, offset, value_) {
    Crypt.__clinit();
    (data[offset] = ((((value_ >> 8)) << 24) >> 24));
    (data[(offset + 1)] = (((value_) << 24) >> 24));
  }

  static getU16(data, offset) {
    Crypt.__clinit();
    return (((data[offset] & 255) << 8) | (data[(offset + 1)] & 255));
  }

}

