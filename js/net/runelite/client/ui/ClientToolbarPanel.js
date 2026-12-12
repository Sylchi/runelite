import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ColorScheme } from './ColorScheme.js';
import { DynamicGridLayout } from './DynamicGridLayout.js';
import { NavigationButton } from './NavigationButton.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { SwingUtil } from '../util/SwingUtil.js';

export class ClientToolbarPanel extends JPanel {
  static __f_COMPARATOR_done = false;
  static get COMPARATOR() {
    if (!ClientToolbarPanel.__f_COMPARATOR_done) { ClientToolbarPanel.__f_COMPARATOR_done = true; ClientToolbarPanel.__f_COMPARATOR = Comparator.comparing(__mref(NavigationButton, "getPriority")).thenComparing(__mref(NavigationButton, "getTooltip")); }
    return ClientToolbarPanel.__f_COMPARATOR;
  }
  static set COMPARATOR(v) { ClientToolbarPanel.__f_COMPARATOR = v; ClientToolbarPanel.__f_COMPARATOR_done = true; }
  entries = new TreeMap(ClientToolbarPanel.COMPARATOR);

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.setInSidebar(false);
    revalidate();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientToolbarPanel.__clinitDone) return;
    ClientToolbarPanel.__clinitDone = true;
  }

  setInSidebar(isInSidebar) {
    if (isInSidebar)
    {
      setLayout(new DynamicGridLayout(0, 1, 0, 4));
    }
    else
    {
      setLayout(new DynamicGridLayout(1, 0, 4, 0));
    }
  }

  add(nb, resize) {
    let icon = new ImageIcon((resize ? ImageUtil.resizeImage(nb.getIcon(), 16, 16) : nb.getIcon()));
    let jb = new JButton(icon);
    SwingUtil.removeButtonDecorations(jb);
    jb.setToolTipText(nb.getTooltip());
    jb.setFocusable(false);
    jb.setPreferredSize(new Dimension(23, 23));
    jb.addActionListener((l) => {
      if ((nb.getOnClick() != null))
      {
        nb.getOnClick().run();
      }
});
    if ((nb.getPopup() != null))
    {
      let menu = new JPopupMenu();
      nb.getPopup().forEach((name, cb) => {
        let menuItem = new JMenuItem(name);
        menuItem.addActionListener((e) => cb.run());
        menu.add(menuItem);
});
      jb.setComponentPopupMenu(menu);
    }
    if ((this.entries.putIfAbsent(nb, jb) != null))
    {
      return null;
    }
    this.add(jb, this.entries.headMap(nb).size());
    revalidate();
    this.revalidateMaxSize();
    return jb;
  }

  remove(btn) {
    let c = this.entries.remove(btn);
    if ((c != null))
    {
      this.remove(c);
      revalidate();
      this.revalidateMaxSize();
    }
  }

  revalidateMaxSize() {
    setMaximumSize(getPreferredSize());
  }

}

