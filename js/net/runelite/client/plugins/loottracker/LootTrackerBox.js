import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LootTrackerItem } from './LootTrackerItem.js';
import { LootTrackerMapping } from './LootTrackerMapping.js';
import { LootTrackerPriceType } from './LootTrackerPriceType.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { LootTrackerRecord } from './LootTrackerRecord.js';

export class LootTrackerBox extends JPanel {
  static __f_ITEMS_PER_ROW_done = false;
  static get ITEMS_PER_ROW() {
    if (!LootTrackerBox.__f_ITEMS_PER_ROW_done) { LootTrackerBox.__f_ITEMS_PER_ROW_done = true; LootTrackerBox.__f_ITEMS_PER_ROW = 5; }
    return LootTrackerBox.__f_ITEMS_PER_ROW;
  }
  static set ITEMS_PER_ROW(v) { LootTrackerBox.__f_ITEMS_PER_ROW = v; LootTrackerBox.__f_ITEMS_PER_ROW_done = true; }
  static __f_TITLE_PADDING_done = false;
  static get TITLE_PADDING() {
    if (!LootTrackerBox.__f_TITLE_PADDING_done) { LootTrackerBox.__f_TITLE_PADDING_done = true; LootTrackerBox.__f_TITLE_PADDING = 5; }
    return LootTrackerBox.__f_TITLE_PADDING;
  }
  static set TITLE_PADDING(v) { LootTrackerBox.__f_TITLE_PADDING = v; LootTrackerBox.__f_TITLE_PADDING_done = true; }
  itemContainer = new JPanel();
  priceLabel = new JLabel();
  subTitleLabel = new JLabel();
  logTitle = new JPanel();
  itemManager;
  priceType;
  showPriceType;
  record;
  totalPrice;
  hideIgnoredItems;
  onItemToggle;

  static __ctorParams = {
    8: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "LootTrackerRecord", ctor: () => LootTrackerRecord }, { type: "boolean" }, { type: "LootTrackerPriceType", ctor: () => LootTrackerPriceType }, { type: "boolean" }, { type: "BiConsumer" }, { type: "BiConsumer" }, { type: "boolean" }],
  };

  constructor(itemManager, record, hideIgnoredItems, priceType, showPriceType, onItemToggle, onEventToggle, eventIgnored) {
    super(...arguments);
    (this.record = record);
    (this.itemManager = itemManager);
    (this.onItemToggle = onItemToggle);
    (this.hideIgnoredItems = hideIgnoredItems);
    (this.priceType = priceType);
    (this.showPriceType = showPriceType);
    setLayout(new BorderLayout(0, 1));
    setBorder(new EmptyBorder(5, 0, 0, 0));
    this.logTitle.setLayout(new BoxLayout(this.logTitle, BoxLayout.X_AXIS));
    this.logTitle.setBorder(new EmptyBorder(7, 7, 7, 7));
    this.logTitle.setBackground((eventIgnored ? ColorScheme.DARKER_GRAY_HOVER_COLOR : ColorScheme.DARKER_GRAY_COLOR.darker()));
    let titleLabel = new JLabel();
    titleLabel.setText(Text.removeTags(record.getTitle()));
    titleLabel.setFont(FontManager.getRunescapeSmallFont());
    titleLabel.setForeground(Color.WHITE);
    titleLabel.setMinimumSize(new Dimension(1, titleLabel.getPreferredSize().height));
    this.logTitle.add(titleLabel);
    this.subTitleLabel.setFont(FontManager.getRunescapeSmallFont());
    this.subTitleLabel.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    let subtitle = record.getSubTitle();
    if ((!Strings.isNullOrEmpty(subtitle)))
    {
      this.subTitleLabel.setText(subtitle);
    }
    this.logTitle.add(Box.createRigidArea(new Dimension(LootTrackerBox.TITLE_PADDING, 0)));
    this.logTitle.add(this.subTitleLabel);
    this.logTitle.add(Box.createHorizontalGlue());
    this.logTitle.add(Box.createRigidArea(new Dimension(LootTrackerBox.TITLE_PADDING, 0)));
    this.priceLabel.setFont(FontManager.getRunescapeSmallFont());
    this.priceLabel.setForeground(ColorScheme.LIGHT_GRAY_COLOR);
    this.logTitle.add(this.priceLabel);
    add(this.logTitle, BorderLayout.NORTH);
    add(this.itemContainer, BorderLayout.CENTER);
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    this.setComponentPopupMenu(popupMenu);
    let toggle = new JMenuItem((eventIgnored ? "Include loot" : "Hide loot"));
    toggle.addActionListener((e) => onEventToggle.accept(record.getTitle(), (!eventIgnored)));
    popupMenu.add(toggle);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerBox.__clinitDone) return;
    LootTrackerBox.__clinitDone = true;
  }

  matches(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof LootTrackerRecord) return this.matches$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.matches$2(...__args);
    }
  }

  matches$1(r) {
    return ((r.getType() == this.record.getType()) && __eq(r.getTitle(), this.record.getTitle()));
  }

  matches$2(id, type) {
    if ((id == null))
    {
      return true;
    }
    return (__eq(this.record.getTitle(), id) && (this.record.getType() == type));
  }

  rebuild() {
    this.buildItems();
    let priceTypeString = " ";
    if (this.showPriceType)
    {
      (priceTypeString = ((this.priceType == LootTrackerPriceType.HIGH_ALCHEMY) ? "HA: " : "GE: "));
    }
    this.priceLabel.setText(((priceTypeString + QuantityFormatter.quantityToStackSize(this.totalPrice)) + " gp"));
    this.priceLabel.setToolTipText((QuantityFormatter.formatNumber(this.totalPrice) + " gp"));
    let kills = this.record.getKills();
    if ((kills > 1))
    {
      this.subTitleLabel.setText(("x " + kills));
      this.subTitleLabel.setToolTipText((QuantityFormatter.formatNumber((Math.trunc(this.totalPrice / kills))) + " gp (average)"));
    }
    revalidate();
  }

  collapse() {
    if ((!this.isCollapsed()))
    {
      this.itemContainer.setVisible(false);
      this.applyDimmer(false, this.logTitle);
    }
  }

  expand() {
    if (this.isCollapsed())
    {
      this.itemContainer.setVisible(true);
      this.applyDimmer(true, this.logTitle);
    }
  }

  isCollapsed() {
    return (!this.itemContainer.isVisible());
  }

  applyDimmer(brighten, panel) {
    for (const component of panel.getComponents())
    {
      let color = component.getForeground();
      component.setForeground((brighten ? color.brighter() : color.darker()));
    }
  }

  buildItems() {
    (this.totalPrice = 0);
    let getPrice = ((this.priceType == LootTrackerPriceType.HIGH_ALCHEMY) ? __mref(LootTrackerItem, "getTotalHaPrice") : __mref(LootTrackerItem, "getTotalGePrice"));
    let items = Arrays.stream(this.record.getItems()).filter((item) => ((!this.hideIgnoredItems) || (!item.isIgnored()))).sorted(Comparator.comparingLong(getPrice).reversed()).collect(Collectors.toMap((k) => LootTrackerMapping.map(k.getId(), k.getName()), (v) => v, (oldItem, newItem) => {
      let qty = (oldItem.getQuantity() + newItem.getQuantity());
      if ((qty < 0))
      {
        (qty = Integer.MAX_VALUE);
      }
      return new LootTrackerItem(oldItem.getId(), oldItem.getName(), qty, oldItem.getGePrice(), oldItem.getHaPrice(), oldItem.isIgnored());
}, __mref(LinkedHashMap, "new")));
    let isHidden = __isEmpty(items);
    setVisible((!isHidden));
    if (isHidden)
    {
      return;
    }
    (this.totalPrice = items.values().stream().mapToLong(getPrice).sum());
    let rowSize = ((((items.size() % LootTrackerBox.ITEMS_PER_ROW) == 0) ? 0 : 1) + (Math.trunc(items.size() / LootTrackerBox.ITEMS_PER_ROW)));
    this.itemContainer.removeAll();
    this.itemContainer.setLayout(new GridLayout(rowSize, LootTrackerBox.ITEMS_PER_ROW, 1, 1));
    let emptyBorder = new EmptyBorder(5, 5, 5, 5);
    let it = items.values().iterator();
    for (let i = 0; (i < (rowSize * LootTrackerBox.ITEMS_PER_ROW)); (i++))
    {
      let slotContainer = new JPanel();
      slotContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
      if (it.hasNext())
      {
        let item = it.next();
        let imageLabel = new JLabel();
        imageLabel.setToolTipText(LootTrackerBox.buildToolTip(item));
        imageLabel.setVerticalAlignment(SwingConstants.CENTER);
        imageLabel.setHorizontalAlignment(SwingConstants.CENTER);
        let itemImage = this.itemManager.getImage(item.getId(), item.getQuantity(), (item.getQuantity() > 1));
        if (item.isIgnored())
        {
          itemImage.onLoaded(() => {
            let transparentImage = ImageUtil.alphaOffset(itemImage, 0.3);
            imageLabel.setIcon(new ImageIcon(transparentImage));
});
        }
        else
        {
          itemImage.addTo(imageLabel);
        }
        slotContainer.add(imageLabel);
        let popupMenu = new JPopupMenu();
        popupMenu.setBorder(emptyBorder);
        slotContainer.setComponentPopupMenu(popupMenu);
        let toggle = new JMenuItem("Toggle item");
        toggle.addActionListener((e) => {
          item.setIgnored((!item.isIgnored()));
          this.onItemToggle.accept(item.getName(), item.isIgnored());
});
        popupMenu.add(toggle);
      }
      this.itemContainer.add(slotContainer);
    }
    this.itemContainer.revalidate();
  }

  static buildToolTip(item) {
    LootTrackerBox.__clinit();
    let name = item.getName();
    let quantity = item.getQuantity();
    let gePrice = item.getTotalGePrice();
    let haPrice = item.getTotalHaPrice();
    let ignoredLabel = (item.isIgnored() ? " - Ignored" : "");
    let sb = new StringBuilder("<html>");
    sb.append(name).append(" x ").append(QuantityFormatter.formatNumber(quantity)).append(ignoredLabel);
    if ((item.getId() == ItemID.COINS))
    {
      sb.append("</html>");
      return sb.toString();
    }
    sb.append("<br>GE: ").append(QuantityFormatter.quantityToStackSize(gePrice));
    if ((quantity > 1))
    {
      sb.append(" (").append(QuantityFormatter.quantityToStackSize(item.getGePrice())).append(" ea)");
    }
    if ((item.getId() == ItemID.PLATINUM))
    {
      sb.append("</html>");
      return sb.toString();
    }
    sb.append("<br>HA: ").append(QuantityFormatter.quantityToStackSize(haPrice));
    if ((quantity > 1))
    {
      sb.append(" (").append(QuantityFormatter.quantityToStackSize(item.getHaPrice())).append(" ea)");
    }
    sb.append("</html>");
    return sb.toString();
  }

}

