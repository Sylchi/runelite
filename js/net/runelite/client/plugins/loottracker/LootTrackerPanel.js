import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LootTrackerBox } from './LootTrackerBox.js';
import { LootTrackerPlugin } from './LootTrackerPlugin.js';
import { LootTrackerPriceType } from './LootTrackerPriceType.js';
import { LootTrackerRecord } from './LootTrackerRecord.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { PluginErrorPanel } from '../../ui/components/PluginErrorPanel.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { SwingUtil } from '../../util/SwingUtil.js';
import { Iterable } from '../../../../../../tools/runtime/java/lang/Iterable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { LootTrackerConfig } from './LootTrackerConfig.js';
import { LootTrackerItem } from './LootTrackerItem.js';

export class LootTrackerPanel extends PluginPanel {
  static __f_MAX_LOOT_BOXES_done = false;
  static get MAX_LOOT_BOXES() {
    if (!LootTrackerPanel.__f_MAX_LOOT_BOXES_done) { LootTrackerPanel.__f_MAX_LOOT_BOXES_done = true; LootTrackerPanel.__f_MAX_LOOT_BOXES = 500; }
    return LootTrackerPanel.__f_MAX_LOOT_BOXES;
  }
  static set MAX_LOOT_BOXES(v) { LootTrackerPanel.__f_MAX_LOOT_BOXES = v; LootTrackerPanel.__f_MAX_LOOT_BOXES_done = true; }
  static __f_MAX_SESSION_RECORDS_done = false;
  static get MAX_SESSION_RECORDS() {
    if (!LootTrackerPanel.__f_MAX_SESSION_RECORDS_done) { LootTrackerPanel.__f_MAX_SESSION_RECORDS_done = true; LootTrackerPanel.__f_MAX_SESSION_RECORDS = 1024; }
    return LootTrackerPanel.__f_MAX_SESSION_RECORDS;
  }
  static set MAX_SESSION_RECORDS(v) { LootTrackerPanel.__f_MAX_SESSION_RECORDS = v; LootTrackerPanel.__f_MAX_SESSION_RECORDS_done = true; }
  static __f_SINGLE_LOOT_VIEW;
  static get SINGLE_LOOT_VIEW() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_SINGLE_LOOT_VIEW;
  }
  static set SINGLE_LOOT_VIEW(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_SINGLE_LOOT_VIEW = v; }
  static __f_SINGLE_LOOT_VIEW_FADED;
  static get SINGLE_LOOT_VIEW_FADED() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_SINGLE_LOOT_VIEW_FADED;
  }
  static set SINGLE_LOOT_VIEW_FADED(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_SINGLE_LOOT_VIEW_FADED = v; }
  static __f_SINGLE_LOOT_VIEW_HOVER;
  static get SINGLE_LOOT_VIEW_HOVER() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_SINGLE_LOOT_VIEW_HOVER;
  }
  static set SINGLE_LOOT_VIEW_HOVER(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_SINGLE_LOOT_VIEW_HOVER = v; }
  static __f_GROUPED_LOOT_VIEW;
  static get GROUPED_LOOT_VIEW() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_GROUPED_LOOT_VIEW;
  }
  static set GROUPED_LOOT_VIEW(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_GROUPED_LOOT_VIEW = v; }
  static __f_GROUPED_LOOT_VIEW_FADED;
  static get GROUPED_LOOT_VIEW_FADED() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_GROUPED_LOOT_VIEW_FADED;
  }
  static set GROUPED_LOOT_VIEW_FADED(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_GROUPED_LOOT_VIEW_FADED = v; }
  static __f_GROUPED_LOOT_VIEW_HOVER;
  static get GROUPED_LOOT_VIEW_HOVER() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_GROUPED_LOOT_VIEW_HOVER;
  }
  static set GROUPED_LOOT_VIEW_HOVER(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_GROUPED_LOOT_VIEW_HOVER = v; }
  static __f_BACK_ARROW_ICON;
  static get BACK_ARROW_ICON() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_BACK_ARROW_ICON;
  }
  static set BACK_ARROW_ICON(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_BACK_ARROW_ICON = v; }
  static __f_BACK_ARROW_ICON_HOVER;
  static get BACK_ARROW_ICON_HOVER() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_BACK_ARROW_ICON_HOVER;
  }
  static set BACK_ARROW_ICON_HOVER(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_BACK_ARROW_ICON_HOVER = v; }
  static __f_VISIBLE_ICON;
  static get VISIBLE_ICON() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_VISIBLE_ICON;
  }
  static set VISIBLE_ICON(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_VISIBLE_ICON = v; }
  static __f_VISIBLE_ICON_HOVER;
  static get VISIBLE_ICON_HOVER() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_VISIBLE_ICON_HOVER;
  }
  static set VISIBLE_ICON_HOVER(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_VISIBLE_ICON_HOVER = v; }
  static __f_INVISIBLE_ICON;
  static get INVISIBLE_ICON() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_INVISIBLE_ICON;
  }
  static set INVISIBLE_ICON(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_INVISIBLE_ICON = v; }
  static __f_INVISIBLE_ICON_HOVER;
  static get INVISIBLE_ICON_HOVER() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_INVISIBLE_ICON_HOVER;
  }
  static set INVISIBLE_ICON_HOVER(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_INVISIBLE_ICON_HOVER = v; }
  static __f_COLLAPSE_ICON;
  static get COLLAPSE_ICON() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_COLLAPSE_ICON;
  }
  static set COLLAPSE_ICON(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_COLLAPSE_ICON = v; }
  static __f_EXPAND_ICON;
  static get EXPAND_ICON() {
    LootTrackerPanel.__clinit();
    return LootTrackerPanel.__f_EXPAND_ICON;
  }
  static set EXPAND_ICON(v) { LootTrackerPanel.__clinit(); LootTrackerPanel.__f_EXPAND_ICON = v; }
  static __f_HTML_LABEL_TEMPLATE_done = false;
  static get HTML_LABEL_TEMPLATE() {
    if (!LootTrackerPanel.__f_HTML_LABEL_TEMPLATE_done) { LootTrackerPanel.__f_HTML_LABEL_TEMPLATE_done = true; LootTrackerPanel.__f_HTML_LABEL_TEMPLATE = "<html><body style='color:%s'>%s<span style='color:white'>%s</span></body></html>"; }
    return LootTrackerPanel.__f_HTML_LABEL_TEMPLATE;
  }
  static set HTML_LABEL_TEMPLATE(v) { LootTrackerPanel.__f_HTML_LABEL_TEMPLATE = v; LootTrackerPanel.__f_HTML_LABEL_TEMPLATE_done = true; }
  static __f_RESET_ALL_WARNING_TEXT_done = false;
  static get RESET_ALL_WARNING_TEXT() {
    if (!LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT_done) { LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT_done = true; LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT = "<html>This will permanently delete <b>all</b> loot.</html>"; }
    return LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT;
  }
  static set RESET_ALL_WARNING_TEXT(v) { LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT = v; LootTrackerPanel.__f_RESET_ALL_WARNING_TEXT_done = true; }
  static __f_RESET_CURRENT_WARNING_TEXT_done = false;
  static get RESET_CURRENT_WARNING_TEXT() {
    if (!LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT_done) { LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT_done = true; LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT = "This will permanently delete \"%s\" loot."; }
    return LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT;
  }
  static set RESET_CURRENT_WARNING_TEXT(v) { LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT = v; LootTrackerPanel.__f_RESET_CURRENT_WARNING_TEXT_done = true; }
  static __f_RESET_ONE_WARNING_TEXT_done = false;
  static get RESET_ONE_WARNING_TEXT() {
    if (!LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT_done) { LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT_done = true; LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT = "This will delete one kill."; }
    return LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT;
  }
  static set RESET_ONE_WARNING_TEXT(v) { LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT = v; LootTrackerPanel.__f_RESET_ONE_WARNING_TEXT_done = true; }
  errorPanel = new PluginErrorPanel();
  logsContainer = new JPanel();
  overallPanel;
  overallKillsLabel = new JLabel();
  overallGpLabel = new JLabel();
  overallIcon = new JLabel();
  actionsPanel;
  detailsTitle = new JLabel();
  backBtn = new JButton();
  viewHiddenBtn = new JToggleButton();
  singleLootBtn = new JRadioButton();
  groupedLootBtn = new JRadioButton();
  collapseBtn = new JButton();
  aggregateRecords = new LinkedHashMap(16, 0.75, true);
  sessionRecords = new ArrayDeque();
  boxes = new ArrayList();
  itemManager;
  plugin;
  config;
  groupLoot;
  hideIgnoredItems;
  currentView;
  currentType;

  static __ctorParams = {
    3: [{ type: "LootTrackerPlugin", ctor: () => LootTrackerPlugin }, { type: "ItemManager", ctor: () => ItemManager }, { type: "LootTrackerConfig", ctor: () => LootTrackerConfig }],
  };

  constructor(plugin, itemManager, config) {
    super(...arguments);
    (this.itemManager = itemManager);
    (this.plugin = plugin);
    (this.config = config);
    (this.hideIgnoredItems = true);
    setBorder(new EmptyBorder(6, 6, 6, 6));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setLayout(new BorderLayout());
    let layoutPanel = new JPanel();
    layoutPanel.setLayout(new BoxLayout(layoutPanel, BoxLayout.Y_AXIS));
    this.add(layoutPanel, BorderLayout.NORTH);
    (this.actionsPanel = this.buildActionsPanel());
    (this.overallPanel = this.buildOverallPanel());
    this.logsContainer.setLayout(new BoxLayout(this.logsContainer, BoxLayout.Y_AXIS));
    layoutPanel.add(this.actionsPanel);
    layoutPanel.add(this.overallPanel);
    layoutPanel.add(this.logsContainer);
    this.errorPanel.setContent("Loot tracker", "You have not received any loot yet.");
    this.add(this.errorPanel);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerPanel.__clinitDone) return;
    LootTrackerPanel.__clinitDone = true;
    let singleLootImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "single_loot_icon.png");
    let groupedLootImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "grouped_loot_icon.png");
    let backArrowImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "back_icon.png");
    let visibleImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "visible_icon.png");
    let invisibleImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "invisible_icon.png");
    let collapseImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "collapsed.png");
    let expandedImg = ImageUtil.loadImageResource((LootTrackerPlugin).class, "expanded.png");
    (LootTrackerPanel.SINGLE_LOOT_VIEW = new ImageIcon(singleLootImg));
    (LootTrackerPanel.SINGLE_LOOT_VIEW_FADED = new ImageIcon(ImageUtil.alphaOffset(singleLootImg, (-180))));
    (LootTrackerPanel.SINGLE_LOOT_VIEW_HOVER = new ImageIcon(ImageUtil.alphaOffset(singleLootImg, (-220))));
    (LootTrackerPanel.GROUPED_LOOT_VIEW = new ImageIcon(groupedLootImg));
    (LootTrackerPanel.GROUPED_LOOT_VIEW_FADED = new ImageIcon(ImageUtil.alphaOffset(groupedLootImg, (-180))));
    (LootTrackerPanel.GROUPED_LOOT_VIEW_HOVER = new ImageIcon(ImageUtil.alphaOffset(groupedLootImg, (-220))));
    (LootTrackerPanel.BACK_ARROW_ICON = new ImageIcon(backArrowImg));
    (LootTrackerPanel.BACK_ARROW_ICON_HOVER = new ImageIcon(ImageUtil.alphaOffset(backArrowImg, (-180))));
    (LootTrackerPanel.VISIBLE_ICON = new ImageIcon(visibleImg));
    (LootTrackerPanel.VISIBLE_ICON_HOVER = new ImageIcon(ImageUtil.alphaOffset(visibleImg, (-220))));
    (LootTrackerPanel.INVISIBLE_ICON = new ImageIcon(invisibleImg));
    (LootTrackerPanel.INVISIBLE_ICON_HOVER = new ImageIcon(ImageUtil.alphaOffset(invisibleImg, (-220))));
    (LootTrackerPanel.COLLAPSE_ICON = new ImageIcon(collapseImg));
    (LootTrackerPanel.EXPAND_ICON = new ImageIcon(expandedImg));
  }

  buildActionsPanel() {
    let actionsContainer = new JPanel();
    actionsContainer.setLayout(new BorderLayout());
    actionsContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    actionsContainer.setPreferredSize(new Dimension(0, 30));
    actionsContainer.setBorder(new EmptyBorder(5, 5, 5, 10));
    actionsContainer.setVisible(false);
    let viewControls = new JPanel(new GridLayout(1, 3, 10, 0));
    viewControls.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    SwingUtil.removeButtonDecorations(this.collapseBtn);
    this.collapseBtn.setIcon(LootTrackerPanel.EXPAND_ICON);
    this.collapseBtn.setSelectedIcon(LootTrackerPanel.COLLAPSE_ICON);
    SwingUtil.addModalTooltip(this.collapseBtn, "Expand All", "Collapse All");
    this.collapseBtn.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.collapseBtn.setUI(new BasicButtonUI());
    this.collapseBtn.addActionListener((ev) => this.changeCollapse());
    viewControls.add(this.collapseBtn);
    SwingUtil.removeButtonDecorations(this.singleLootBtn);
    this.singleLootBtn.setIcon(LootTrackerPanel.SINGLE_LOOT_VIEW_FADED);
    this.singleLootBtn.setRolloverIcon(LootTrackerPanel.SINGLE_LOOT_VIEW_HOVER);
    this.singleLootBtn.setSelectedIcon(LootTrackerPanel.SINGLE_LOOT_VIEW);
    this.singleLootBtn.setToolTipText("Show each kill separately");
    this.singleLootBtn.addActionListener((e) => this.changeGrouping(false));
    SwingUtil.removeButtonDecorations(this.groupedLootBtn);
    this.groupedLootBtn.setIcon(LootTrackerPanel.GROUPED_LOOT_VIEW_FADED);
    this.groupedLootBtn.setRolloverIcon(LootTrackerPanel.GROUPED_LOOT_VIEW_HOVER);
    this.groupedLootBtn.setSelectedIcon(LootTrackerPanel.GROUPED_LOOT_VIEW);
    this.groupedLootBtn.setToolTipText("Group loot by source");
    this.groupedLootBtn.addActionListener((e) => this.changeGrouping(true));
    let groupSingleGroup = new ButtonGroup();
    groupSingleGroup.add(this.singleLootBtn);
    groupSingleGroup.add(this.groupedLootBtn);
    viewControls.add(this.groupedLootBtn);
    viewControls.add(this.singleLootBtn);
    this.changeGrouping(true);
    SwingUtil.removeButtonDecorations(this.viewHiddenBtn);
    this.viewHiddenBtn.setIconTextGap(0);
    this.viewHiddenBtn.setIcon(LootTrackerPanel.VISIBLE_ICON);
    this.viewHiddenBtn.setRolloverIcon(LootTrackerPanel.INVISIBLE_ICON_HOVER);
    this.viewHiddenBtn.setSelectedIcon(LootTrackerPanel.INVISIBLE_ICON);
    this.viewHiddenBtn.setRolloverSelectedIcon(LootTrackerPanel.VISIBLE_ICON_HOVER);
    this.viewHiddenBtn.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.viewHiddenBtn.setUI(new BasicToggleButtonUI());
    this.viewHiddenBtn.addActionListener((e) => this.changeItemHiding(this.viewHiddenBtn.isSelected()));
    SwingUtil.addModalTooltip(this.viewHiddenBtn, "Show ignored items", "Hide ignored items");
    this.changeItemHiding(true);
    viewControls.add(this.viewHiddenBtn);
    let leftTitleContainer = new JPanel(new BorderLayout(5, 0));
    leftTitleContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.detailsTitle.setForeground(Color.WHITE);
    SwingUtil.removeButtonDecorations(this.backBtn);
    this.backBtn.setIcon(LootTrackerPanel.BACK_ARROW_ICON);
    this.backBtn.setRolloverIcon(LootTrackerPanel.BACK_ARROW_ICON_HOVER);
    this.backBtn.setVisible(false);
    this.backBtn.addActionListener((ev) => {
      (this.currentView = null);
      (this.currentType = null);
      this.backBtn.setVisible(false);
      this.detailsTitle.setText("");
      this.rebuild();
});
    leftTitleContainer.add(this.backBtn, BorderLayout.WEST);
    leftTitleContainer.add(this.detailsTitle, BorderLayout.CENTER);
    actionsContainer.add(viewControls, BorderLayout.EAST);
    actionsContainer.add(leftTitleContainer, BorderLayout.WEST);
    return actionsContainer;
  }

  buildOverallPanel() {
    let overallPanel = new JPanel();
    overallPanel.setBorder(BorderFactory.createCompoundBorder(BorderFactory.createMatteBorder(5, 0, 0, 0, ColorScheme.DARK_GRAY_COLOR), BorderFactory.createEmptyBorder(8, 10, 8, 10)));
    overallPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    overallPanel.setLayout(new BorderLayout());
    overallPanel.setVisible(false);
    let overallInfo = new JPanel();
    overallInfo.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    overallInfo.setLayout(new GridLayout(2, 1));
    overallInfo.setBorder(new EmptyBorder(2, 10, 2, 0));
    this.overallKillsLabel.setFont(FontManager.getRunescapeSmallFont());
    this.overallGpLabel.setFont(FontManager.getRunescapeSmallFont());
    overallInfo.add(this.overallKillsLabel);
    overallInfo.add(this.overallGpLabel);
    overallPanel.add(this.overallIcon, BorderLayout.WEST);
    overallPanel.add(overallInfo, BorderLayout.CENTER);
    let reset = new JMenuItem("Reset All");
    reset.addActionListener((e) => {
      let result = JOptionPane.showOptionDialog(overallPanel, ((this.currentView == null) ? LootTrackerPanel.RESET_ALL_WARNING_TEXT : String.format(LootTrackerPanel.RESET_CURRENT_WARNING_TEXT, this.currentView)), "Are you sure?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
      if ((result != JOptionPane.YES_OPTION))
      {
        return;
      }
      this.sessionRecords.removeIf((r) => r.matches(this.currentView, this.currentType));
      this.aggregateRecords.values().removeIf((r) => r.matches(this.currentView, this.currentType));
      this.boxes.removeIf((b) => b.matches(this.currentView, this.currentType));
      this.updateOverall();
      this.logsContainer.removeAll();
      this.logsContainer.revalidate();
      if ((this.currentView != null))
      {
        (this.currentType != null);
        this.plugin.removeLootConfig(this.currentType, this.currentView);
      }
      else
      {
        this.plugin.removeAllLoot();
      }
});
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    popupMenu.add(reset);
    overallPanel.setComponentPopupMenu(popupMenu);
    return overallPanel;
  }

  updateCollapseText() {
    this.collapseBtn.setSelected(this.isAllCollapsed());
  }

  isAllCollapsed() {
    return (this.boxes.stream().filter(__mref(LootTrackerBox, "isCollapsed")).count() == this.boxes.size());
  }

  loadHeaderIcon(img) {
    this.overallIcon.setIcon(new ImageIcon(img));
  }

  add(eventName, type, actorLevel, items, kills) {
    let subTitle;
    if ((type == LootRecordType.PICKPOCKET))
    {
      (subTitle = "(pickpocket)");
    }
    else
    {
      (subTitle = ((actorLevel > 0) ? (("(lvl-" + actorLevel) + ")") : ""));
    }
    let sessRecord = new LootTrackerRecord(eventName, subTitle, type, items, kills);
    this.sessionRecords.add(sessRecord);
    if ((this.sessionRecords.size() > LootTrackerPanel.MAX_SESSION_RECORDS))
    {
      this.sessionRecords.removeFirst();
    }
    let aggRecord = this.aggregateRecords.get_(sessRecord);
    if ((aggRecord != null))
    {
      aggRecord.merge(sessRecord);
    }
    else
    {
      (aggRecord = new LootTrackerRecord(eventName, subTitle, type, items.clone(), kills));
      this.aggregateRecords.put(aggRecord, aggRecord);
    }
    if ((this.hideIgnoredItems && this.plugin.isEventIgnored(eventName)))
    {
      return;
    }
    let box = this.buildBox((this.groupLoot ? aggRecord : sessRecord));
    if ((box != null))
    {
      box.rebuild();
      this.updateOverall();
    }
  }

  hasRecord(type, name) {
    let r = new LootTrackerRecord(name, null, type, null, 0);
    return this.aggregateRecords.containsKey(r);
  }

  clearRecords() {
    this.aggregateRecords.clear();
    this.sessionRecords.clear();
  }

  addRecords(recs) {
    recs.forEach((r) => this.aggregateRecords.put(r, r));
    this.rebuild();
  }

  changeGrouping(group) {
    (this.groupLoot = group);
    (group ? this.groupedLootBtn : this.singleLootBtn).setSelected(true);
    this.rebuild();
  }

  changeItemHiding(hide) {
    (this.hideIgnoredItems = hide);
    this.viewHiddenBtn.setSelected(hide);
    this.rebuild();
  }

  changeCollapse() {
    let isAllCollapsed = isAllCollapsed();
    for (const box of this.boxes)
    {
      if (isAllCollapsed)
      {
        box.expand();
      }
      else
      if ((!box.isCollapsed()))
      {
        box.collapse();
      }
    }
    this.updateCollapseText();
  }

  updateIgnoredRecords() {
    for (const record of concat(this.aggregateRecords.values(), this.sessionRecords))
    {
      for (const item of record.getItems())
      {
        item.setIgnored(this.plugin.isIgnored(item.getName()));
      }
    }
    this.rebuild();
  }

  rebuild() {
    SwingUtil.fastRemoveAll(this.logsContainer);
    this.boxes.clear();
    if (this.groupLoot)
    {
      this.aggregateRecords.values().forEach(__mref(this, "buildBox"));
    }
    else
    {
      for (const r of this.sessionRecords)
      {
        if (((!this.hideIgnoredItems) || (!this.plugin.isEventIgnored(r.getTitle()))))
        {
          this.buildBox(r);
        }
      }
    }
    this.boxes.forEach(__mref(LootTrackerBox, "rebuild"));
    this.updateOverall();
    this.logsContainer.revalidate();
  }

  buildBox(record) {
    if ((!record.matches(this.currentView, this.currentType)))
    {
      return null;
    }
    let isIgnored = this.plugin.isEventIgnored(record.getTitle());
    if ((this.hideIgnoredItems && isIgnored))
    {
      return null;
    }
    if (this.groupLoot)
    {
      for (const box of this.boxes)
      {
        if (box.matches(record))
        {
          this.logsContainer.setComponentZOrder(box, 0);
          return box;
        }
      }
    }
    remove(this.errorPanel);
    this.actionsPanel.setVisible(true);
    this.overallPanel.setVisible(true);
    let box = new LootTrackerBox(this.itemManager, record, this.hideIgnoredItems, this.config.priceType(), this.config.showPriceType(), __mref(this.plugin, "toggleItem"), __mref(this.plugin, "toggleEvent"), isIgnored);
    let popupMenu = box.getComponentPopupMenu();
    if ((popupMenu == null))
    {
      (popupMenu = new JPopupMenu());
      popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
      box.setComponentPopupMenu(popupMenu);
    }
    box.addMouseListener(new (class extends MouseAdapter { mouseClicked(e) {
      if ((e.getButton() == MouseEvent.BUTTON1))
      {
        if (box.isCollapsed())
        {
          box.expand();
        }
        else
        {
          box.collapse();
        }
        this.updateCollapseText();
      }
}
 })());
    let reset = new JMenuItem("Reset");
    reset.addActionListener((e) => {
      let result = JOptionPane.showOptionDialog(box, (this.groupLoot ? String.format(LootTrackerPanel.RESET_CURRENT_WARNING_TEXT, record.getTitle()) : LootTrackerPanel.RESET_ONE_WARNING_TEXT), "Are you sure?", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE, null, ["Yes", "No"], "No");
      if ((result != JOptionPane.YES_OPTION))
      {
        return;
      }
      let match = (this.groupLoot ? (r) => r.matches(record.getTitle(), record.getType()) : (r) => (r == record));
      this.sessionRecords.removeIf(match);
      this.aggregateRecords.values().removeIf(match);
      this.boxes.remove(box);
      this.updateOverall();
      this.logsContainer.remove(box);
      this.logsContainer.revalidate();
      if (this.groupLoot)
      {
        this.plugin.removeLootConfig(record.getType(), record.getTitle());
      }
});
    popupMenu.add(reset);
    let details = new JMenuItem("View details");
    details.addActionListener((e) => {
      (this.currentView = record.getTitle());
      (this.currentType = record.getType());
      this.detailsTitle.setText(this.currentView);
      this.backBtn.setVisible(true);
      this.rebuild();
});
    popupMenu.add(details);
    this.boxes.add(box);
    this.logsContainer.add(box, 0);
    if (((!this.groupLoot) && (this.boxes.size() > LootTrackerPanel.MAX_LOOT_BOXES)))
    {
      this.logsContainer.remove(this.boxes.remove(0));
    }
    return box;
  }

  updateOverall() {
    let overallKills = 0;
    let overallGe = 0;
    let overallHa = 0;
    let records = (this.groupLoot ? this.aggregateRecords.values() : this.sessionRecords);
    for (const record of records)
    {
      if ((!record.matches(this.currentView, this.currentType)))
      {
        continue;
      }
      if ((this.hideIgnoredItems && this.plugin.isEventIgnored(record.getTitle())))
      {
        continue;
      }
      let present = record.getItems().length;
      for (const item of record.getItems())
      {
        if ((this.hideIgnoredItems && item.isIgnored()))
        {
          (present--);
          continue;
        }
        (overallGe += item.getTotalGePrice());
        (overallHa += item.getTotalHaPrice());
      }
      if ((present > 0))
      {
        (overallKills += record.getKills());
      }
    }
    let priceType = "";
    if (this.config.showPriceType())
    {
      (priceType = ((this.config.priceType() == LootTrackerPriceType.HIGH_ALCHEMY) ? "HA " : "GE "));
    }
    this.overallKillsLabel.setText(LootTrackerPanel.htmlLabel("Total count: ", overallKills));
    this.overallGpLabel.setText(LootTrackerPanel.htmlLabel((("Total " + priceType) + "value: "), ((this.config.priceType() == LootTrackerPriceType.HIGH_ALCHEMY) ? overallHa : overallGe)));
    this.overallGpLabel.setToolTipText((((("<html>Total GE price: " + QuantityFormatter.formatNumber(overallGe)) + "<br>Total HA price: ") + QuantityFormatter.formatNumber(overallHa)) + "</html>"));
    this.updateCollapseText();
  }

  static htmlLabel(key, value_) {
    LootTrackerPanel.__clinit();
    let valueStr = QuantityFormatter.quantityToStackSize(value_);
    return String.format(LootTrackerPanel.HTML_LABEL_TEMPLATE, ColorUtil.toHexColor(ColorScheme.LIGHT_GRAY_COLOR), key, valueStr);
  }

}

