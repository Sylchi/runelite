import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { BlastFurnaceConfig } from './BlastFurnaceConfig.js';
import { BlastFurnacePlugin } from './BlastFurnacePlugin.js';

export class BlastFurnaceClickBoxOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE_done) { BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE_done = true; BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE = 2350; }
    return BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE = v; BlastFurnaceClickBoxOverlay.__f_MAX_DISTANCE_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BlastFurnacePlugin", ctor: () => BlastFurnacePlugin }, { type: "BlastFurnaceConfig", ctor: () => BlastFurnaceConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastFurnaceClickBoxOverlay.__clinitDone) return;
    BlastFurnaceClickBoxOverlay.__clinitDone = true;
  }

  render(graphics) {
    let dispenserState = this.client.getVarbitValue(VarbitID.BLAST_FURNACE_BARS_HOT);
    if ((this.config.showConveyorBelt() && (this.plugin.getConveyorBelt() != null)))
    {
      let color = ((dispenserState == 1) ? Color.RED : Color.GREEN);
      this.renderObject(this.plugin.getConveyorBelt(), graphics, color);
    }
    if ((this.config.showBarDispenser() && (this.plugin.getBarDispenser() != null)))
    {
      let hasIceGloves = hasIceGloves();
      let color = (((dispenserState == 2) && hasIceGloves) ? Color.GREEN : ((dispenserState == 3) ? Color.GREEN : Color.RED));
      this.renderObject(this.plugin.getBarDispenser(), graphics, color);
    }
    return null;
  }

  hasIceGloves() {
    let equipmentContainer = this.client.getItemContainer(InventoryID.WORN);
    if ((equipmentContainer == null))
    {
      return false;
    }
    return (equipmentContainer.contains(ItemID.ICE_GLOVES) || equipmentContainer.contains(ItemID.SMITHING_UNIFORM_GLOVES_ICE));
  }

  renderObject(object, graphics, color) {
    let localLocation = this.client.getLocalPlayer().getLocalLocation();
    let mousePosition = this.client.getMouseCanvasPosition();
    let location = object.getLocalLocation();
    if ((localLocation.distanceTo(location) <= BlastFurnaceClickBoxOverlay.MAX_DISTANCE))
    {
      let objectClickbox = object.getClickbox();
      if ((objectClickbox != null))
      {
        if (objectClickbox.contains(mousePosition.getX(), mousePosition.getY()))
        {
          graphics.setColor(color.darker());
        }
        else
        {
          graphics.setColor(color);
        }
        graphics.draw(objectClickbox);
        graphics.setColor(new Color(color.getRed(), color.getGreen(), color.getBlue(), 20));
        graphics.fill(objectClickbox);
      }
    }
  }

}

