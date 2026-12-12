import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverviewTabPanel } from './OverviewTabPanel.js';
import { Tab } from './Tab.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ClockManager } from './clocks/ClockManager.js';
import { FarmingContractManager } from './farming/FarmingContractManager.js';
import { FarmingNextTickPanel } from './farming/FarmingNextTickPanel.js';
import { FarmingTracker } from './farming/FarmingTracker.js';
import { BirdHouseTracker } from './hunter/BirdHouseTracker.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { MaterialTab } from '../../ui/components/materialtabs/MaterialTab.js';
import { MaterialTabGroup } from '../../ui/components/materialtabs/MaterialTabGroup.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { TabContentPanel } from './TabContentPanel.js';
import { TimeTrackingConfig } from './TimeTrackingConfig.js';

export class TimeTrackingPanel extends PluginPanel {
  itemManager;
  config;
  display = new JPanel();
  uiTabs = new HashMap();
  tabGroup = new MaterialTabGroup(this.display);
  active;
  activeTabPanel = null;

  static __fieldAnns = {
    activeTabPanel: { type: "TabContentPanel", anns: ["Nullable"], ctor: () => TabContentPanel },
  };

  static __ctorParams = {
    8: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "TimeTrackingConfig", ctor: () => TimeTrackingConfig }, { type: "FarmingTracker", ctor: () => FarmingTracker }, { type: "BirdHouseTracker", ctor: () => BirdHouseTracker }, { type: "ClockManager", ctor: () => ClockManager }, { type: "FarmingContractManager", ctor: () => FarmingContractManager }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "boolean" }],
  };

  constructor(itemManager, config, farmingTracker, birdHouseTracker, clockManager, farmingContractManager, configManager, developerMode) {
    super(false);
    (this.itemManager = itemManager);
    (this.config = config);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.display.setBorder(new EmptyBorder(10, 10, 8, 10));
    this.tabGroup.setLayout(new GridLayout(0, 6, 7, 7));
    this.tabGroup.setBorder(new EmptyBorder(10, 10, 0, 10));
    add(this.tabGroup, BorderLayout.NORTH);
    add(this.display, BorderLayout.CENTER);
    this.addTab(Tab.OVERVIEW, new OverviewTabPanel(itemManager, config, this, farmingTracker, birdHouseTracker, clockManager, farmingContractManager));
    this.addTab(Tab.CLOCK, clockManager.getClockTabPanel());
    this.addTab(Tab.BIRD_HOUSE, birdHouseTracker.createBirdHouseTabPanel());
    for (const tab of Tab.FARMING_TABS)
    {
      this.addTab(tab, farmingTracker.createTabPanel(tab, farmingContractManager));
    }
    if (developerMode)
    {
      this.addTab(Tab.TIME_OFFSET, new FarmingNextTickPanel(farmingTracker, config, configManager));
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeTrackingPanel.__clinitDone) return;
    TimeTrackingPanel.__clinitDone = true;
  }

  addTab(tab, tabContentPanel) {
    let wrapped = new JPanel(new BorderLayout());
    wrapped.add(tabContentPanel, BorderLayout.NORTH);
    wrapped.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let scroller = new JScrollPane(wrapped);
    scroller.setHorizontalScrollBarPolicy(JScrollPane.HORIZONTAL_SCROLLBAR_NEVER);
    scroller.getVerticalScrollBar().setPreferredSize(new Dimension(16, 0));
    scroller.getVerticalScrollBar().setBorder(new EmptyBorder(0, 9, 0, 0));
    scroller.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let materialTab = new MaterialTab(new ImageIcon(), this.tabGroup, scroller);
    materialTab.setPreferredSize(new Dimension(30, 27));
    materialTab.setName(tab.getName());
    materialTab.setToolTipText(tab.getName());
    let icon = this.itemManager.getImage(tab.getItemID());
    icon.onLoaded(() => {
      let subIcon = icon.getSubimage(0, 0, 32, 32);
      materialTab.setIcon(new ImageIcon(subIcon.getScaledInstance(24, 24, Image.SCALE_SMOOTH)));
});
    materialTab.setOnSelectEvent(() => {
      this.config.setActiveTab(tab);
      (this.activeTabPanel = tabContentPanel);
      tabContentPanel.update();
      return true;
});
    this.uiTabs.put(tab, materialTab);
    this.tabGroup.addTab(materialTab);
    if ((this.config.activeTab() == tab))
    {
      this.tabGroup.select(materialTab);
    }
  }

  switchTab(tab) {
    this.tabGroup.select(this.uiTabs.get_(tab));
  }

  getUpdateInterval() {
    return ((this.activeTabPanel == null) ? Integer.MAX_VALUE : this.activeTabPanel.getUpdateInterval());
  }

  update() {
    if (((!this.active) || (this.activeTabPanel == null)))
    {
      return;
    }
    SwingUtilities.invokeLater(__mref(this.activeTabPanel, "update"));
  }

  onActivate() {
    (this.active = true);
    this.update();
  }

  onDeactivate() {
    (this.active = false);
  }

}

