import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class CompressionType {
  static __f_NONE_done = false;
  static get NONE() {
    if (!CompressionType.__f_NONE_done) { CompressionType.__f_NONE_done = true; CompressionType.__f_NONE = 0; }
    return CompressionType.__f_NONE;
  }
  static set NONE(v) { CompressionType.__f_NONE = v; CompressionType.__f_NONE_done = true; }
  static __f_BZ2_done = false;
  static get BZ2() {
    if (!CompressionType.__f_BZ2_done) { CompressionType.__f_BZ2_done = true; CompressionType.__f_BZ2 = 1; }
    return CompressionType.__f_BZ2;
  }
  static set BZ2(v) { CompressionType.__f_BZ2 = v; CompressionType.__f_BZ2_done = true; }
  static __f_GZ_done = false;
  static get GZ() {
    if (!CompressionType.__f_GZ_done) { CompressionType.__f_GZ_done = true; CompressionType.__f_GZ = 2; }
    return CompressionType.__f_GZ;
  }
  static set GZ(v) { CompressionType.__f_GZ = v; CompressionType.__f_GZ_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (CompressionType.__clinitDone) return;
    CompressionType.__clinitDone = true;
  }

}

export const GZ = CompressionType.GZ;

