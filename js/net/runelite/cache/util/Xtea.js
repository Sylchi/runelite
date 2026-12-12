import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { InputStream } from '../io/InputStream.js';
import { OutputStream } from '../io/OutputStream.js';

export class Xtea {
  static __f_GOLDEN_RATIO_done = false;
  static get GOLDEN_RATIO() {
    if (!Xtea.__f_GOLDEN_RATIO_done) { Xtea.__f_GOLDEN_RATIO_done = true; Xtea.__f_GOLDEN_RATIO = 2654435769; }
    return Xtea.__f_GOLDEN_RATIO;
  }
  static set GOLDEN_RATIO(v) { Xtea.__f_GOLDEN_RATIO = v; Xtea.__f_GOLDEN_RATIO_done = true; }
  static __f_ROUNDS_done = false;
  static get ROUNDS() {
    if (!Xtea.__f_ROUNDS_done) { Xtea.__f_ROUNDS_done = true; Xtea.__f_ROUNDS = 32; }
    return Xtea.__f_ROUNDS;
  }
  static set ROUNDS(v) { Xtea.__f_ROUNDS = v; Xtea.__f_ROUNDS_done = true; }
  key = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(key) {
    (this.key = key);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Xtea.__clinitDone) return;
    Xtea.__clinitDone = true;
  }

  encrypt(data, len) {
    let in_ = new InputStream(data);
    let out = new OutputStream(len);
    let numBlocks = (Math.trunc(len / 8));
    for (let block = 0; (block < numBlocks); (block++))
    {
      let v0 = in_.readInt();
      let v1 = in_.readInt();
      let sum = 0;
      for (let i = 0; (i < Xtea.ROUNDS); (i++))
      {
        (v0 += ((((v1 << 4) ^ (v1 >>> 5)) + v1) ^ (sum + this.key[(sum & 3)])));
        (sum += Xtea.GOLDEN_RATIO);
        (v1 += ((((v0 << 4) ^ (v0 >>> 5)) + v0) ^ (sum + this.key[((sum >>> 11) & 3)])));
      }
      out.writeInt(v0);
      out.writeInt(v1);
    }
    out.writeBytes(in_.getRemaining());
    return out.flip();
  }

  decrypt(data, len) {
    let in_ = new InputStream(data);
    let out = new OutputStream(len);
    let numBlocks = (Math.trunc(len / 8));
    for (let block = 0; (block < numBlocks); (block++))
    {
      let v0 = in_.readInt();
      let v1 = in_.readInt();
      let sum = (Xtea.GOLDEN_RATIO * Xtea.ROUNDS);
      for (let i = 0; (i < Xtea.ROUNDS); (i++))
      {
        (v1 -= ((((v0 << 4) ^ (v0 >>> 5)) + v0) ^ (sum + this.key[((sum >>> 11) & 3)])));
        (sum -= Xtea.GOLDEN_RATIO);
        (v0 -= ((((v1 << 4) ^ (v1 >>> 5)) + v1) ^ (sum + this.key[(sum & 3)])));
      }
      out.writeInt(v0);
      out.writeInt(v1);
    }
    out.writeBytes(in_.getRemaining());
    return out.flip();
  }

}

