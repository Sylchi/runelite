import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentOrientation } from '../../ui/overlay/components/ComponentOrientation.js';
import { ImageComponent } from '../../ui/overlay/components/ImageComponent.js';
import { BlastMinePlugin } from './BlastMinePlugin.js';
import { BlastMinePluginConfig } from './BlastMinePluginConfig.js';

export class BlastMineOreCountOverlay extends OverlayPanel {
  client;
  config;
  itemManager;

  static __ctorParams = {
    4: [{ type: "BlastMinePlugin", ctor: () => BlastMinePlugin }, { type: "Client" }, { type: "BlastMinePluginConfig", ctor: () => BlastMinePluginConfig }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(plugin, client, config, itemManager) {
    super(plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.config = config);
    (this.itemManager = itemManager);
    panelComponent.setOrientation(ComponentOrientation.HORIZONTAL);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Blast mine overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMineOreCountOverlay.__clinitDone) return;
    BlastMineOreCountOverlay.__clinitDone = true;
  }

  render(graphics) {
    let blastMineWidget = this.client.getWidget(InterfaceID.LovakengjBlastMiningHud.DATA);
    if ((blastMineWidget == null))
    {
      return null;
    }
    if (this.config.showOreOverlay())
    {
      blastMineWidget.setHidden(true);
      panelComponent.getChildren().add(new ImageComponent(this.getImage(ItemID.COAL, this.client.getVarbitValue(VarbitID.LOVAKENGJ_ORE_COAL_BIGGER))));
      panelComponent.getChildren().add(new ImageComponent(this.getImage(ItemID.GOLD_ORE, this.client.getVarbitValue(VarbitID.LOVAKENGJ_ORE_GOLD_BIGGER))));
      panelComponent.getChildren().add(new ImageComponent(this.getImage(ItemID.MITHRIL_ORE, this.client.getVarbitValue(VarbitID.LOVAKENGJ_ORE_MITHRIL_BIGGER))));
      panelComponent.getChildren().add(new ImageComponent(this.getImage(ItemID.ADAMANTITE_ORE, this.client.getVarbitValue(VarbitID.LOVAKENGJ_ORE_ADAMANTITE_BIGGER))));
      panelComponent.getChildren().add(new ImageComponent(this.getImage(ItemID.RUNITE_ORE, this.client.getVarbitValue(VarbitID.LOVAKENGJ_ORE_RUNITE_BIGGER))));
    }
    else
    {
      blastMineWidget.setHidden(false);
    }
    return super.render(graphics);
  }

  getImage(itemID, amount) {
    return this.itemManager.getImage(itemID, amount, true);
  }

}

