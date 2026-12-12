import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ImageUploadStyle {
  static NEITHER = Object.assign(new ImageUploadStyle(), { __enumName: "NEITHER" });
  static IMGUR = Object.assign(new ImageUploadStyle(), { __enumName: "IMGUR" });
  static CLIPBOARD = Object.assign(new ImageUploadStyle(), { __enumName: "CLIPBOARD" });
  name() { return this.__enumName; }
  static values() { return [ImageUploadStyle.NEITHER, ImageUploadStyle.IMGUR, ImageUploadStyle.CLIPBOARD]; }

  static __clinitDone = false;
  static __clinit() {
    if (ImageUploadStyle.__clinitDone) return;
    ImageUploadStyle.__clinitDone = true;
  }

}

