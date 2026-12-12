import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RuneLiteButtonUI } from './RuneLiteButtonUI.js';
import { FlatCheckBoxUI } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatCheckBoxUI.js';
import { FlatUIUtils } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatUIUtils.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';

export class RuneLiteCheckBoxUI extends FlatCheckBoxUI {
  rolloverIconAlpha = 1;

  static __fieldAnns = {
    rolloverIconAlpha: { type: "float", anns: ["FlatStylingSupport.Styleable"] },
  };

  static __ctorParams = {
    1: [{ type: "boolean" }],
  };

  constructor(shared) {
    super(shared);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteCheckBoxUI.__clinitDone) return;
    RuneLiteCheckBoxUI.__clinitDone = true;
  }

  static createUI(c) {
    RuneLiteCheckBoxUI.__clinit();
    return (FlatUIUtils.canUseSharedUI(c) ? FlatUIUtils.createSharedUI((RuneLiteCheckBoxUI).class, () => new RuneLiteCheckBoxUI(true)) : new RuneLiteCheckBoxUI(false));
  }

  installDefaults(b) {
    super.installDefaults(b);
    LookAndFeel.installProperty(b, "contentAreaFilled", false);
  }

  paintIcon(g, c, iconRect) {
    if (((this.rolloverIconAlpha != 1) && RuneLiteButtonUI.useRolloverEffect(c)))
    {
      let g2d = g;
      let composite = g2d.getComposite();
      try {
        g2d.setComposite(AlphaComposite.getInstance(AlphaComposite.SRC_OVER, this.rolloverIconAlpha));
        super.paintIcon(g, c, iconRect);
      }
      finally
      {
        g2d.setComposite(composite);
      }
      return;
    }
    super.paintIcon(g, c, iconRect);
  }

}

