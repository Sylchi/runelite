import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FlatNativeWindowsLibrary } from '../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatNativeWindowsLibrary.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { JFrame } from '../../../../../tools/runtime/javax/swing/JFrame.js';
import { OSType } from '../util/OSType.js';
import { WinUtil } from '../util/WinUtil.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class ContainableFrame extends JFrame {
  static __f_SCREEN_EDGE_CLOSE_DISTANCE_done = false;
  static get SCREEN_EDGE_CLOSE_DISTANCE() {
    if (!ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE_done) { ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE_done = true; ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE = 40; }
    return ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE;
  }
  static set SCREEN_EDGE_CLOSE_DISTANCE(v) { ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE = v; ContainableFrame.__f_SCREEN_EDGE_CLOSE_DISTANCE_done = true; }
  containedInScreen;
  rightSideSuction;
  leftSideSuction;
  scaleMinSize = false;
  overrideUndecorated;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    containedInScreen: { type: "Mode", anns: ["Setter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ContainableFrame.__clinitDone) return;
    ContainableFrame.__clinitDone = true;
  }

  applyChange(wX, wY, wWidth, wHeight, wOldx, wOldY, wOldWidth, contain, expandLeft) {
    let isSnapped = WinUtil.isWindowArranged(this);
    if (((contain || isSnapped) && (!this.isFullScreen())))
    {
      let cDpyBounds = this.getGraphicsConfiguration().getBounds();
      let insets = this.getInsets();
      let cRect = new Rectangle((wX + insets.left), (wY + insets.top), (wWidth - (insets.left + insets.right)), (wHeight - (insets.top + insets.bottom)));
      let cOldLeft = (wOldx + insets.left);
      let cOldRight = ((wOldx + wOldWidth) - insets.right);
      if (expandLeft)
      {
        if ((this.leftSideSuction || isSnapped))
        {
          (this.leftSideSuction = ((cOldLeft - ContainableFrame.SCREEN_EDGE_CLOSE_DISTANCE) <= cDpyBounds.x));
        }
        if ((this.leftSideSuction && (wWidth < wOldWidth)))
        {
          (cRect.x -= (wOldWidth - wWidth));
        }
        if (((((wWidth > wOldWidth) && (cRect.x < cDpyBounds.x)) && ((cOldLeft - ContainableFrame.SCREEN_EDGE_CLOSE_DISTANCE) < cDpyBounds.x)) && (cOldLeft >= cDpyBounds.x)))
        {
          (cRect.x += (wWidth - wOldWidth));
        }
      }
      else
      {
        if ((this.rightSideSuction || isSnapped))
        {
          (this.rightSideSuction = ((cOldRight + ContainableFrame.SCREEN_EDGE_CLOSE_DISTANCE) >= cDpyBounds.getMaxX()));
        }
        if ((this.rightSideSuction && (wWidth < wOldWidth)))
        {
          (cRect.x += (wOldWidth - wWidth));
        }
        if (((((wWidth > wOldWidth) && (cRect.getMaxX() > cDpyBounds.getMaxX())) && ((cOldRight + ContainableFrame.SCREEN_EDGE_CLOSE_DISTANCE) > cDpyBounds.getMaxX())) && (cOldRight <= cDpyBounds.getMaxX())))
        {
          (cRect.x -= (wWidth - wOldWidth));
        }
      }
      (cRect.x -= Math.max(0, (cRect.getMaxX() - cDpyBounds.getMaxX())));
      (cRect.y -= Math.max(0, (cRect.getMaxY() - cDpyBounds.getMaxY())));
      if ((cRect.x != cOldLeft))
      {
        (cRect.x = Math.max(cRect.x, cDpyBounds.x));
      }
      if ((cRect.y != (wOldY + insets.top)))
      {
        (cRect.y = Math.max(cRect.y, cDpyBounds.y));
      }
      if ((wWidth > wOldWidth))
      {
        if ((expandLeft && (cRect.getMaxX() > cOldRight)))
        {
          (this.leftSideSuction = true);
        }
        else
        if (((!expandLeft) && (cRect.x < cOldLeft)))
        {
          (this.rightSideSuction = true);
        }
      }
      (wX = (cRect.x - insets.left));
      (wY = (cRect.y - insets.top));
      (wWidth = ((cRect.width + insets.left) + insets.right));
      (wHeight = ((cRect.height + insets.top) + insets.bottom));
    }
    let xyDifferent = ((getX() != wX) || (getY() != wY));
    let whDifferent = ((getWidth() != wWidth) || (getHeight() != wHeight));
    if ((xyDifferent && whDifferent))
    {
      super.reshape(wX, wY, wWidth, wHeight);
    }
    else
    if (xyDifferent)
    {
      super.move(wX, wY);
    }
    else
    if (whDifferent)
    {
      super.resize(wWidth, wHeight);
    }
  }

  containedSetSize(size, oldBounds, expandLeft) {
    let x = getX();
    if (expandLeft)
    {
      (x -= (size.width - oldBounds.width));
    }
    this.applyChange(x, getY(), size.width, size.height, oldBounds.x, oldBounds.y, oldBounds.width, (this.containedInScreen != Mode.NEVER), expandLeft);
  }

  revalidateMinimumSize() {
    let minSize = getLayout().minimumLayoutSize(this);
    this.setMinimumSize(minSize);
  }

  setMinimumSize(minSize) {
    if ((OSType.getOSType() == OSType.Windows))
    {
      {
        try {
          (this.scaleMinSize = true);
          super.setMinimumSize(minSize);
        }
        finally
        {
          (this.scaleMinSize = false);
        }
      }
    }
    else
    {
      super.setMinimumSize(minSize);
    }
  }

  getMinimumSize() {
    let minSize = super.getMinimumSize();
    if (((OSType.getOSType() == OSType.Windows) && (minSize != null)))
    {
      {
        if (this.scaleMinSize)
        {
          let transform = getGraphicsConfiguration().getDefaultTransform();
          let scaledX = ((Math.round((minSize.width * transform.getScaleX()))) | 0);
          let scaledY = ((Math.round((minSize.height * transform.getScaleY()))) | 0);
          (minSize = new Dimension(scaledX, scaledY));
        }
      }
    }
    return minSize;
  }

  isFullScreen() {
    return ((getExtendedState() & Frame.MAXIMIZED_BOTH) == Frame.MAXIMIZED_BOTH);
  }

  updateContainsInScreen() {
    if (FlatNativeWindowsLibrary.isLoaded())
    {
      FlatNativeWindowsLibrary.setContainInScreen(this, (this.containedInScreen == Mode.ALWAYS));
    }
  }

  setOpacity(opacity) {
    (this.overrideUndecorated = true);
    try {
      super.setOpacity(opacity);
    }
    catch (__e)
    {
      ContainableFrame.log.warn("unable to set opacity {}", opacity, ex);
    }
    finally
    {
      (this.overrideUndecorated = false);
    }
  }

  isUndecorated() {
    return (this.overrideUndecorated || super.isUndecorated());
  }

}


export class Mode {
  static ALWAYS = Object.assign(new Mode(), { __enumName: "ALWAYS" });
  static RESIZING = Object.assign(new Mode(), { __enumName: "RESIZING" });
  static NEVER = Object.assign(new Mode(), { __enumName: "NEVER" });
  name() { return this.__enumName; }
  static values() { return [Mode.ALWAYS, Mode.RESIZING, Mode.NEVER]; }

  static __clinitDone = false;
  static __clinit() {
    if (Mode.__clinitDone) return;
    Mode.__clinitDone = true;
  }

}

