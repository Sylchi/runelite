import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';

export class GrandExchangeItemPanel extends JPanel {
  static __f_ICON_SIZE_done = false;
  static get ICON_SIZE() {
    if (!GrandExchangeItemPanel.__f_ICON_SIZE_done) { GrandExchangeItemPanel.__f_ICON_SIZE_done = true; GrandExchangeItemPanel.__f_ICON_SIZE = new Dimension(32, 32); }
    return GrandExchangeItemPanel.__f_ICON_SIZE;
  }
  static set ICON_SIZE(v) { GrandExchangeItemPanel.__f_ICON_SIZE = v; GrandExchangeItemPanel.__f_ICON_SIZE_done = true; }

  static __ctorParams = {
    7: [{ type: "GrandExchangePlugin", ctor: () => GrandExchangePlugin }, { type: "AsyncBufferedImage", ctor: () => AsyncBufferedImage }, { type: "String", ctor: () => String }, { type: "int" }, { type: "long" }, { type: "int" }, { type: "int" }],
  };

  constructor(grandExchangePlugin, icon, name, itemID, gePrice, haPrice, geItemLimit) {
    super(...arguments);
    let layout = new BorderLayout();
    layout.setHgap(5);
    setLayout(layout);
    setToolTipText(name);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let background = getBackground();
    let panels = new ArrayList();
    panels.add(this);
    let itemPanelMouseListener = new (class extends MouseAdapter { mouseEntered(e) {
      for (const panel of panels)
      {
        this.matchComponentBackground(panel, ColorScheme.DARK_GRAY_HOVER_COLOR);
      }
      setCursor(new Cursor(Cursor.HAND_CURSOR));
}
mouseExited(e) {
      for (const panel of panels)
      {
        this.matchComponentBackground(panel, background);
      }
      setCursor(new Cursor(Cursor.DEFAULT_CURSOR));
}
mouseReleased(e) {
      grandExchangePlugin.openGeLink(name, itemID);
}
 })();
    addMouseListener(itemPanelMouseListener);
    setBorder(new EmptyBorder(5, 5, 5, 0));
    let itemIcon = new JLabel();
    itemIcon.setPreferredSize(GrandExchangeItemPanel.ICON_SIZE);
    if ((icon != null))
    {
      icon.addTo(itemIcon);
    }
    add(itemIcon, BorderLayout.LINE_START);
    let rightPanel = new JPanel(new GridLayout(3, 1));
    panels.add(rightPanel);
    rightPanel.setBackground(background);
    let itemName = new JLabel();
    itemName.setForeground(Color.WHITE);
    itemName.setMaximumSize(new Dimension(0, 0));
    itemName.setPreferredSize(new Dimension(0, 0));
    itemName.setText(name);
    rightPanel.add(itemName);
    let gePriceLabel = new JLabel();
    if ((gePrice > 0))
    {
      gePriceLabel.setText((QuantityFormatter.formatNumber(gePrice) + " gp"));
    }
    else
    {
      gePriceLabel.setText("N/A");
    }
    gePriceLabel.setForeground(ColorScheme.GRAND_EXCHANGE_PRICE);
    rightPanel.add(gePriceLabel);
    let alchAndLimitPanel = new JPanel(new BorderLayout());
    panels.add(alchAndLimitPanel);
    alchAndLimitPanel.setBackground(background);
    let haPriceLabel = new JLabel();
    haPriceLabel.setText((QuantityFormatter.formatNumber(haPrice) + " alch"));
    haPriceLabel.setForeground(ColorScheme.GRAND_EXCHANGE_ALCH);
    alchAndLimitPanel.add(haPriceLabel, BorderLayout.WEST);
    let geLimitLabel = new JLabel();
    let limitLabelText = ((geItemLimit == 0) ? "" : ("Limit " + QuantityFormatter.formatNumber(geItemLimit)));
    geLimitLabel.setText(limitLabelText);
    geLimitLabel.setForeground(ColorScheme.GRAND_EXCHANGE_LIMIT);
    geLimitLabel.setBorder(new CompoundBorder(geLimitLabel.getBorder(), new EmptyBorder(0, 0, 0, 7)));
    alchAndLimitPanel.add(geLimitLabel, BorderLayout.EAST);
    rightPanel.add(alchAndLimitPanel);
    add(rightPanel, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeItemPanel.__clinitDone) return;
    GrandExchangeItemPanel.__clinitDone = true;
  }

  matchComponentBackground(panel, color) {
    panel.setBackground(color);
    for (const c of panel.getComponents())
    {
      c.setBackground(color);
    }
  }

}

