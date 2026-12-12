import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { FontManager } from '../../ui/FontManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PlayerInfoDrop {
  startCycle = 0;
  endCycle = 0;
  playerIdx = 0;
  text;
  textBackground;
  startHeightOffset = 0;
  endHeightOffset = 200;
  font = FontManager.getRunescapeBoldFont();
  color = Color.WHITE;
  image;

  static __fieldAnns = {
    textBackground: { type: "BufferedImage", anns: ["Nullable"], ctor: () => BufferedImage },
    endHeightOffset: { type: "int", anns: ["Builder.Default"] },
    font: { type: "Font", anns: ["Builder.Default"] },
    color: { type: "Color", anns: ["Builder.Default"], ctor: () => Color },
    image: { type: "BufferedImage", anns: ["NonNull"], ctor: () => BufferedImage },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PlayerInfoDrop.__clinitDone) return;
    PlayerInfoDrop.__clinitDone = true;
  }

}

