import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AbsorptionCounter } from './AbsorptionCounter.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { NightmareZoneConfig } from './NightmareZoneConfig.js';
import { NightmareZonePlugin } from './NightmareZonePlugin.js';

export class NightmareZoneOverlay extends OverlayPanel {
  client;
  config;
  plugin;
  infoBoxManager;
  itemManager;
  absorptionCounter;

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "NightmareZoneConfig", ctor: () => NightmareZoneConfig }, { type: "NightmareZonePlugin", ctor: () => NightmareZonePlugin }, { type: "InfoBoxManager", ctor: () => InfoBoxManager }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, config, plugin, infoBoxManager, itemManager) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_LOW);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    (this.infoBoxManager = infoBoxManager);
    (this.itemManager = itemManager);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "NMZ overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (NightmareZoneOverlay.__clinitDone) return;
    NightmareZoneOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.plugin.isInNightmareZone()) || (!this.config.moveOverlay())))
    {
      if ((this.absorptionCounter != null))
      {
        this.removeAbsorptionCounter();
        let nmzWidget = this.client.getWidget(InterfaceID.NzoneGame.UNIVERSE);
        if ((nmzWidget != null))
        {
          nmzWidget.setHidden(false);
        }
      }
      return null;
    }
    this.renderAbsorptionCounter();
    let currentPoints = this.client.getVarbitValue(VarbitID.NZONE_CURRENTPOINTS);
    let totalPoints = (currentPoints + this.client.getVarpValue(VarPlayerID.NZONE_REWARDPOINTS));
    panelComponent.getChildren().add(LineComponent.builder().left("Points: ").right(QuantityFormatter.formatNumber(currentPoints)).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Points/Hr: ").right(QuantityFormatter.formatNumber(this.plugin.getPointsPerHour())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Total: ").right(QuantityFormatter.formatNumber(totalPoints)).build());
    return super.render(graphics);
  }

  renderAbsorptionCounter() {
    let absorptionPoints = this.client.getVarbitValue(VarbitID.NZONE_ABSORB_POTION_EFFECTS);
    if ((absorptionPoints == 0))
    {
      if ((this.absorptionCounter != null))
      {
        this.removeAbsorptionCounter();
        (this.absorptionCounter = null);
      }
    }
    else
    if (this.config.moveOverlay())
    {
      if ((this.absorptionCounter == null))
      {
        this.addAbsorptionCounter(absorptionPoints);
      }
      else
      {
        this.absorptionCounter.setCount(absorptionPoints);
      }
    }
  }

  addAbsorptionCounter(startValue) {
    (this.absorptionCounter = new AbsorptionCounter(this.itemManager.getImage(ItemID.NZONE4DOSEABSORPTIONPOTION), this.plugin, startValue, this.config.absorptionThreshold()));
    this.absorptionCounter.setAboveThresholdColor(this.config.absorptionColorAboveThreshold());
    this.absorptionCounter.setBelowThresholdColor(this.config.absorptionColorBelowThreshold());
    this.infoBoxManager.addInfoBox(this.absorptionCounter);
  }

  removeAbsorptionCounter() {
    this.infoBoxManager.removeInfoBox(this.absorptionCounter);
    (this.absorptionCounter = null);
  }

  updateConfig() {
    if ((this.absorptionCounter != null))
    {
      this.absorptionCounter.setAboveThresholdColor(this.config.absorptionColorAboveThreshold());
      this.absorptionCounter.setBelowThresholdColor(this.config.absorptionColorBelowThreshold());
      this.absorptionCounter.setThreshold(this.config.absorptionThreshold());
    }
  }

}

