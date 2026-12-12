import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { TabContentPanel } from '../TabContentPanel.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { TimeablePanel } from '../TimeablePanel.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingTracker } from './FarmingTracker.js';

export class FarmingNextTickPanel extends TabContentPanel {
  farmingTracker;
  config;
  configManager;
  patchPanels;
  infoTextArea;

  static __ctorParams = {
    3: [{ type: "FarmingTracker", ctor: () => FarmingTracker }, { type: "TimeTrackingConfig" }, { type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(farmingTracker, config, configManager) {
    super(...arguments);
    (this.farmingTracker = farmingTracker);
    (this.config = config);
    (this.configManager = configManager);
    (this.patchPanels = new ArrayList());
    setLayout(new GridBagLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.weightx = 1);
    (c.gridx = 0);
    (c.gridy = 0);
    let times = [5, 10, 20, 40, 80, 160, 320, 640];
    for (const time of times)
    {
      let panel = new TimeablePanel(null, (time + " minute tick"), time);
      this.patchPanels.add(panel);
      add(panel, c);
      (c.gridy++);
    }
    (this.infoTextArea = new JTextArea());
    add(this.infoTextArea, c);
    (c.gridy++);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingNextTickPanel.__clinitDone) return;
    FarmingNextTickPanel.__clinitDone = true;
  }

  getUpdateInterval() {
    return 50;
  }

  update() {
    let unixNow = Instant.now().getEpochSecond();
    for (const panel of this.patchPanels)
    {
      let tickLength = panel.getProgress().getMaximumValue();
      let nextTick = this.farmingTracker.getTickTime(tickLength, 1);
      panel.getEstimate().setText(getFormattedEstimate((nextTick - unixNow), this.config.timeFormatMode()));
    }
    let offsetPrecisionMins = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION);
    let offsetTimeMins = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET);
    this.infoTextArea.setText(((("Offset precision:" + offsetPrecisionMins) + "\nFarming tick offset: -") + offsetTimeMins));
  }

}

