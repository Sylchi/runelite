import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';

export class TransferableBufferedImage {
  image;

  static __fieldAnns = {
    image: { type: "BufferedImage", anns: ["NonNull"], ctor: () => BufferedImage },
  };

  constructor(a0) {
    this.image = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TransferableBufferedImage.__clinitDone) return;
    TransferableBufferedImage.__clinitDone = true;
  }

  getTransferData(flavor) {
    if (__eq(flavor, DataFlavor.imageFlavor))
    {
      return this.image;
    }
    else
    {
      throw new UnsupportedFlavorException(flavor);
    }
  }

  getTransferDataFlavors() {
    return [DataFlavor.imageFlavor];
  }

  isDataFlavorSupported(flavor) {
    return __eq(flavor, DataFlavor.imageFlavor);
  }

}

