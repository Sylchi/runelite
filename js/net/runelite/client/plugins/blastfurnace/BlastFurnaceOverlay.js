import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarsOres } from './BarsOres.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentOrientation } from '../../ui/overlay/components/ComponentOrientation.js';
import { ImageComponent } from '../../ui/overlay/components/ImageComponent.js';
import { BlastFurnacePlugin } from './BlastFurnacePlugin.js';

export class BlastFurnaceOverlay extends OverlayPanel {
  client;
  plugin;
  itemManager;

  static __fieldAnns = {
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
  };

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "BlastFurnacePlugin", ctor: () => BlastFurnacePlugin }],
  };

  constructor(client, plugin) {
    super(this.plugin);
    (this.plugin = plugin);
    (this.client = client);
    setPosition(OverlayPosition.TOP_LEFT);
    panelComponent.setOrientation(ComponentOrientation.HORIZONTAL);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Blast furnace overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastFurnaceOverlay.__clinitDone) return;
    BlastFurnaceOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.plugin.getConveyorBelt() == null))
    {
      return null;
    }
    for (const varbit of BarsOres.values())
    {
      let amount = this.client.getVarbitValue(varbit.getVarbit());
      if ((amount == 0))
      {
        continue;
      }
      panelComponent.getChildren().add(new ImageComponent(this.getImage(varbit.getItemID(), amount)));
    }
    return super.render(graphics);
  }

  getImage(itemID, amount) {
    let image = this.itemManager.getImage(itemID, amount, true);
    return image;
  }

}

