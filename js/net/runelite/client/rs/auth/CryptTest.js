import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Crypt } from './Crypt.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class CryptTest {
  static __clinitDone = false;
  static __clinit() {
    if (CryptTest.__clinitDone) return;
    CryptTest.__clinitDone = true;
  }

  testDataRoundtrip() {
    let plaintext = __getBytes("session store payload");
    let key = new Int8Array(32);
    Arrays.fill(key, (((7) << 24) >> 24));
    let encryptedA = Crypt.encryptData(plaintext, key);
    let encryptedB = Crypt.encryptData(plaintext, key);
    Assert.assertFalse(__eq(Arrays, encryptedA, encryptedB));
    Assert.assertArrayEquals(plaintext, Crypt.decryptData(encryptedA, key));
    Assert.assertArrayEquals(plaintext, Crypt.decryptData(encryptedB, key));
    (encryptedA[(encryptedA.length - 1)] ^= 1);
    try {
      Crypt.decryptData(encryptedA, key);
      Assert.fail("Tampered ciphertext must not decrypt");
    }
    catch (expected)
    {
    }
  }

}

