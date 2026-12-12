import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatButtonUI } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatButtonUI.js';
import { FlatUIUtils } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatUIUtils.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';

export class RuneLiteButtonUI extends FlatButtonUI {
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
    if (RuneLiteButtonUI.__clinitDone) return;
    RuneLiteButtonUI.__clinitDone = true;
  }

  static createUI(c) {
    RuneLiteButtonUI.__clinit();
    return (FlatUIUtils.canUseSharedUI(c) ? FlatUIUtils.createSharedUI((RuneLiteButtonUI).class, () => new RuneLiteButtonUI(true)) : new RuneLiteButtonUI(false));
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

  static useRolloverEffect(c) {
    RuneLiteButtonUI.__clinit();
    let btn = c;
    let model = btn.getModel();
    if ((btn.isRolloverEnabled() && model.isRollover()))
    {
      let icon = (model.isSelected() ? btn.getRolloverSelectedIcon() : null);
      if ((icon == null))
      {
        (icon = btn.getRolloverIcon());
      }
      return (icon == null);
    }
    return false;
  }

}

