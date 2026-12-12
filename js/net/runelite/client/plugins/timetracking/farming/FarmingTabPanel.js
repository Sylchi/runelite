import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Produce } from './Produce.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { TabContentPanel } from '../TabContentPanel.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { TimeablePanel } from '../TimeablePanel.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { FontManager } from '../../../ui/FontManager.js';
import { AsyncBufferedImage } from '../../../util/AsyncBufferedImage.js';
import { Boolean } from '../../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { CompostState } from './CompostState.js';
import { CompostTracker } from './CompostTracker.js';
import { FarmingContractManager } from './FarmingContractManager.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingTracker } from './FarmingTracker.js';
import { PatchImplementation } from './PatchImplementation.js';
import { PatchPrediction } from './PatchPrediction.js';
import { PaymentTracker } from './PaymentTracker.js';

export class FarmingTabPanel extends TabContentPanel {
  farmingTracker;
  compostTracker;
  paymentTracker;
  itemManager;
  configManager;
  config;
  patchPanels;
  farmingContractManager;

  static __ctorParams = {
    8: [{ type: "FarmingTracker", ctor: () => FarmingTracker }, { type: "CompostTracker", ctor: () => CompostTracker }, { type: "PaymentTracker", ctor: () => PaymentTracker }, { type: "ItemManager", ctor: () => ItemManager }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "TimeTrackingConfig" }, { type: "Set" }, { type: "FarmingContractManager", ctor: () => FarmingContractManager }],
  };

  constructor(farmingTracker, compostTracker, paymentTracker, itemManager, configManager, config, patches, farmingContractManager) {
    super(...arguments);
    (this.farmingTracker = farmingTracker);
    (this.compostTracker = compostTracker);
    (this.paymentTracker = paymentTracker);
    (this.itemManager = itemManager);
    (this.configManager = configManager);
    (this.config = config);
    (this.patchPanels = new ArrayList());
    (this.farmingContractManager = farmingContractManager);
    setLayout(new GridBagLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let c = new GridBagConstraints();
    (c.fill = GridBagConstraints.HORIZONTAL);
    (c.weightx = 1);
    (c.gridx = 0);
    (c.gridy = 0);
    let lastImpl = null;
    let first = true;
    for (const patch of patches)
    {
      let title = (patch.getRegion().getName() + (Strings.isNullOrEmpty(patch.getName()) ? "" : ((" (" + patch.getName()) + ")")));
      let p = new TimeablePanel(patch, title, 1);
      if (((patch.getImplementation() != lastImpl) && (!Strings.isNullOrEmpty(patch.getImplementation().getName()))))
      {
        let groupLabel = new JLabel(patch.getImplementation().getName());
        if (first)
        {
          (first = false);
          groupLabel.setBorder(new EmptyBorder(4, 0, 0, 0));
        }
        else
        {
          groupLabel.setBorder(new EmptyBorder(15, 0, 0, 0));
        }
        groupLabel.setFont(FontManager.getRunescapeSmallFont());
        add(groupLabel, c);
        (c.gridy++);
        (lastImpl = patch.getImplementation());
      }
      let toggleNotify = p.getNotifyButton();
      let configKey = patch.notifyConfigKey();
      toggleNotify.addActionListener((e) => {
        if ((configManager.getRSProfileKey() != null))
        {
          configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, configKey, toggleNotify.isSelected());
        }
});
      this.patchPanels.add(p);
      add(p, c);
      (c.gridy++);
      if (first)
      {
        (first = false);
        p.setBorder(null);
      }
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingTabPanel.__clinitDone) return;
    FarmingTabPanel.__clinitDone = true;
  }

  getUpdateInterval() {
    return 50;
  }

  update() {
    let unixNow = Instant.now().getEpochSecond();
    for (const panel of this.patchPanels)
    {
      let patch = panel.getTimeable();
      let prediction = this.farmingTracker.predictPatch(patch);
      let protected_ = this.paymentTracker.getProtectedState(patch);
      let compostState = this.compostTracker.getCompostState(patch);
      let img = this.getPatchImage(compostState, protected_);
      let tooltip = this.getPatchTooltip(compostState, protected_);
      if ((img != null))
      {
        img.onLoaded(() => panel.setOverlayIconImage(img));
      }
      else
      {
        panel.setOverlayIconImage(null);
      }
      if ((prediction == null))
      {
        this.itemManager.getImage(Produce.WEEDS.getItemID()).addTo(panel.getIcon());
        panel.getIcon().setToolTipText(("Unknown state" + tooltip));
        panel.getProgress().setMaximumValue(0);
        panel.getProgress().setValue(0);
        panel.getProgress().setVisible(false);
        panel.getEstimate().setText("Unknown");
        panel.getProgress().setBackground(null);
      }
      else
      {
        if ((prediction.getProduce().getItemID() < 0))
        {
          panel.getIcon().setIcon(null);
          panel.getIcon().setToolTipText(("Unknown state" + tooltip));
        }
        else
        {
          this.itemManager.getImage(prediction.getProduce().getItemID()).addTo(panel.getIcon());
          panel.getIcon().setToolTipText((prediction.getProduce().getName() + tooltip));
        }
        switch (prediction.getCropState()) {
          case (typeof HARVESTABLE === 'undefined' ? null : HARVESTABLE):
          case (typeof GROWING === 'undefined' ? null : GROWING):
          case (typeof DISEASED === 'undefined' ? null : DISEASED):
          case (typeof DEAD === 'undefined' ? null : DEAD):
          case (typeof EMPTY === 'undefined' ? null : EMPTY):
          case (typeof FILLING === 'undefined' ? null : FILLING):
        }
        if (((prediction.getProduce() != Produce.WEEDS) || (prediction.getStage() < (prediction.getStages() - 1))))
        {
          panel.getProgress().setVisible(true);
          panel.getProgress().setForeground(prediction.getCropState().getColor().darker());
          panel.getProgress().setMaximumValue((prediction.getStages() - 1));
          panel.getProgress().setValue(prediction.getStage());
        }
        else
        {
          panel.getProgress().setVisible(false);
        }
      }
      let farmingContractIcon = panel.getFarmingContractIcon();
      if (this.farmingContractManager.shouldHighlightFarmingTabPanel(patch))
      {
        this.itemManager.getImage(ItemID.SEEDBOX).addTo(farmingContractIcon);
        farmingContractIcon.setToolTipText(this.farmingContractManager.getContract().getName());
      }
      else
      {
        farmingContractIcon.setIcon(null);
        farmingContractIcon.setToolTipText("");
      }
      let configKey = patch.notifyConfigKey();
      let toggleNotify = panel.getNotifyButton();
      let notifyEnabled = __eq(Boolean.TRUE, this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, configKey, (Boolean).class));
      toggleNotify.setSelected(notifyEnabled);
    }
  }

  getPatchImage(compostState, protected_) {
    return (protected_ ? this.itemManager.getImage(ItemID.BASKET_APPLE_5) : ((compostState != null) ? this.itemManager.getImage(compostState.getItemId()) : null));
  }

  getPatchTooltip(compostState, protected_) {
    let stringBuilder = new StringBuilder();
    if (protected_)
    {
      stringBuilder.append(" protected");
      if ((compostState != null))
      {
        stringBuilder.append(" and ").append(compostState.name().toLowerCase()).append("ed");
      }
    }
    else
    if ((compostState != null))
    {
      stringBuilder.append(" with ").append(compostState.name().toLowerCase());
    }
    return stringBuilder.toString();
  }

}

