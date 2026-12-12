import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatTabbedPaneUI } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatTabbedPaneUI.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class RuneLiteTabbedPaneUI extends FlatTabbedPaneUI {
  expandWrappedTabs = UIManager.getBoolean("TabbedPane.expandWrappedTabs");
  evenlyWrapTabs = UIManager.getBoolean("TabbedPane.evenlyWrapTabs");
  variableSize = false;
  deselectable = false;

  static __fieldAnns = {
    expandWrappedTabs: { type: "boolean", anns: ["FlatStylingSupport.Styleable"] },
    evenlyWrapTabs: { type: "boolean", anns: ["FlatStylingSupport.Styleable"] },
    variableSize: { type: "boolean", anns: ["FlatStylingSupport.Styleable"] },
    deselectable: { type: "boolean", anns: ["FlatStylingSupport.Styleable"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteTabbedPaneUI.__clinitDone) return;
    RuneLiteTabbedPaneUI.__clinitDone = true;
  }

  static createUI(c) {
    RuneLiteTabbedPaneUI.__clinit();
    return new RuneLiteTabbedPaneUI();
  }

  createLayoutManager() {
    if ((tabPane.getTabLayoutPolicy() == JTabbedPane.WRAP_TAB_LAYOUT))
    {
      return new RuneLiteTabbedPaneLayout();
    }
    return super.createLayoutManager();
  }

  shouldPadTabRun(tabPlacement, run) {
    return (this.expandWrappedTabs && super.shouldPadTabRun(tabPlacement, run));
  }

  createMouseListener() {
    let delegate = super.createMouseListener();
    return new (class extends MouseListener { mouseClicked(e) {
      delegate.mouseClicked(e);
}
mousePressed(e) {
      hackUpdateRollover(e);
      if ((!this.deselectable))
      {
        delegate.mousePressed(e);
        return;
      }
      if (((!tabPane.isEnabled()) || (e.getButton() != MouseEvent.BUTTON1)))
      {
        return;
      }
      let tabIndex = tabForCoordinate(tabPane, e.getX(), e.getY());
      if (((tabIndex < 0) || (!tabPane.isEnabledAt(tabIndex))))
      {
        return;
      }
      tabPane.setSelectedIndex(((tabPane.getSelectedIndex() == tabIndex) ? (-1) : tabIndex));
}
mouseReleased(e) {
      delegate.mouseClicked(e);
}
mouseEntered(e) {
      delegate.mouseEntered(e);
}
mouseExited(e) {
      delegate.mouseExited(e);
}
hackUpdateRollover(e) {
      delegate.mouseEntered(e);
}
 })();
  }

}


export class RuneLiteTabbedPaneLayout extends FlatTabbedPaneLayout {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteTabbedPaneLayout.__clinitDone) return;
    RuneLiteTabbedPaneLayout.__clinitDone = true;
  }

  normalizeTabRuns(tabPlacement, tabCount, start, max) {
    if ((!evenlyWrapTabs))
    {
      return;
    }
    let verticalTabRuns = ((tabPlacement == LEFT) || (tabPlacement == RIGHT));
    let tab = 0;
    for (let run = 0; (run < runCount); (run++))
    {
      (tabRuns[run] = tab);
      let remainingTabs = (tabCount - tab);
      let remainingRuns = (runCount - run);
      let nextRun = (tab + (Math.trunc(((remainingTabs + remainingRuns) - 1) / remainingRuns)));
      for (let i = tab, off = start; (i < nextRun); (i++))
      {
        if (verticalTabRuns)
        {
          (rects[i].y = off);
          (off += rects[i].height);
        }
        else
        {
          (rects[i].x = off);
          (off += rects[i].width);
        }
      }
      (tab = nextRun);
    }
  }

  calculateSize(minimum) {
    if ((!variableSize))
    {
      return super.calculateSize(minimum);
    }
    let tabPlacement = tabPane.getTabPlacement();
    let verticalTabRuns = ((tabPlacement == LEFT) || (tabPlacement == RIGHT));
    let width = 0;
    let height = 0;
    let contentInsets = getContentBorderInsets(tabPlacement);
    let insets = tabPane.getInsets();
    let tabAreaInsets = getTabAreaInsets(tabPlacement);
    let xInsets = (((insets.left + insets.right) + contentInsets.left) + contentInsets.right);
    let yInsets = (((insets.bottom + insets.top) + contentInsets.top) + contentInsets.bottom);
    let component = tabPane.getSelectedComponent();
    if ((component != null))
    {
      let size = (minimum ? component.getMinimumSize() : component.getPreferredSize());
      if ((size != null))
      {
        (width = Math.max(0, size.width));
        (height = Math.max(0, size.height));
      }
    }
    if (verticalTabRuns)
    {
      (height = Math.max(height, calculateMaxTabHeight(tabPlacement)));
      (width += preferredTabAreaWidth(tabPlacement, (((tabPane.getHeight() - yInsets) - tabAreaInsets.top) - tabAreaInsets.bottom)));
    }
    else
    {
      (width = Math.max(width, calculateMaxTabWidth(tabPlacement)));
      (height += preferredTabAreaHeight(tabPlacement, (((tabPane.getWidth() - xInsets) - tabAreaInsets.left) - tabAreaInsets.right)));
    }
    return new Dimension((width + xInsets), (height + yInsets));
  }

}

