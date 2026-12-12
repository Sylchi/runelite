import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BirdHouse } from './BirdHouse.js';
import { BirdHouseSpace } from './BirdHouseSpace.js';
import { BirdHouseState } from './BirdHouseState.js';
import { BirdHouseTracker } from './BirdHouseTracker.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { TabContentPanel } from '../TabContentPanel.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { TimeablePanel } from '../TimeablePanel.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../../ui/DynamicGridLayout.js';
import { Boolean } from '../../../../../../../tools/runtime/java/lang/Boolean.js';
import { BirdHouseData } from './BirdHouseData.js';

export class BirdHouseTabPanel extends TabContentPanel {
  static __f_COMPLETED_COLOR_done = false;
  static get COMPLETED_COLOR() {
    if (!BirdHouseTabPanel.__f_COMPLETED_COLOR_done) { BirdHouseTabPanel.__f_COMPLETED_COLOR_done = true; BirdHouseTabPanel.__f_COMPLETED_COLOR = ColorScheme.PROGRESS_COMPLETE_COLOR.darker(); }
    return BirdHouseTabPanel.__f_COMPLETED_COLOR;
  }
  static set COMPLETED_COLOR(v) { BirdHouseTabPanel.__f_COMPLETED_COLOR = v; BirdHouseTabPanel.__f_COMPLETED_COLOR_done = true; }
  configManager;
  itemManager;
  birdHouseTracker;
  config;
  spacePanels;

  static __ctorParams = {
    4: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "ItemManager", ctor: () => ItemManager }, { type: "BirdHouseTracker", ctor: () => BirdHouseTracker }, { type: "TimeTrackingConfig" }],
  };

  constructor(configManager, itemManager, birdHouseTracker, config) {
    super(...arguments);
    (this.configManager = configManager);
    (this.itemManager = itemManager);
    (this.birdHouseTracker = birdHouseTracker);
    (this.config = config);
    (this.spacePanels = new ArrayList());
    setLayout(new DynamicGridLayout(0, 1, 0, 0));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let first = true;
    for (const space of BirdHouseSpace.values())
    {
      let panel = new TimeablePanel(space, space.getName(), BirdHouseTracker.BIRD_HOUSE_DURATION);
      this.spacePanels.add(panel);
      add(panel);
      if (first)
      {
        (first = false);
        panel.setBorder(null);
      }
      let toggleNotify = panel.getNotifyButton();
      toggleNotify.addActionListener((e) => {
        if ((configManager.getRSProfileKey() != null))
        {
          configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.BIRDHOUSE_NOTIFY, toggleNotify.isSelected());
        }
        this.spacePanels.forEach((p) => p.getNotifyButton().setSelected(toggleNotify.isSelected()));
});
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (BirdHouseTabPanel.__clinitDone) return;
    BirdHouseTabPanel.__clinitDone = true;
  }

  getUpdateInterval() {
    return 50;
  }

  update() {
    let unixNow = Instant.now().getEpochSecond();
    let notifications = __eq(Boolean.TRUE, this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.BIRDHOUSE_NOTIFY, (boolean_).class));
    for (const panel of this.spacePanels)
    {
      let space = panel.getTimeable();
      let data = this.birdHouseTracker.getBirdHouseData().get_(space);
      let value_ = (-1);
      let startTime = 0;
      if ((data != null))
      {
        (value_ = data.getVarp());
        (startTime = data.getTimestamp());
      }
      let birdHouse = BirdHouse.fromVarpValue(value_);
      let state = BirdHouseState.fromVarpValue(value_);
      if ((birdHouse == null))
      {
        this.itemManager.getImage(ItemID.FEATHER).addTo(panel.getIcon());
        panel.getProgress().setVisible(false);
      }
      else
      {
        this.itemManager.getImage(birdHouse.getItemID()).addTo(panel.getIcon());
        panel.getIcon().setToolTipText(birdHouse.getName());
        panel.getProgress().setVisible(true);
      }
      panel.getNotifyButton().setSelected(notifications);
      panel.getProgress().setForeground(state.getColor().darker());
      switch (state) {
        case (typeof EMPTY === 'undefined' ? null : EMPTY):
        case (typeof BUILT === 'undefined' ? null : BUILT):
        case (typeof SEEDED === 'undefined' ? null : SEEDED):
        default:
      }
    }
  }

}

