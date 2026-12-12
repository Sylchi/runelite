import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { GRAND_GOLD_CHEST_CLOSED_ID } from './PyramidPlunderPlugin.js';
import { GRAND_GOLD_CHEST_ID } from './PyramidPlunderPlugin.js';
import { SARCOPHAGUS_CLOSED_ID } from './PyramidPlunderPlugin.js';
import { SARCOPHAGUS_ID } from './PyramidPlunderPlugin.js';
import { SPEARTRAP_ID } from './PyramidPlunderPlugin.js';
import { TOMB_DOOR_CLOSED_ID } from './PyramidPlunderPlugin.js';
import { TOMB_DOOR_WALL_IDS } from './PyramidPlunderPlugin.js';
import { URN_CLOSED_IDS } from './PyramidPlunderPlugin.js';
import { URN_IDS } from './PyramidPlunderPlugin.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { PyramidPlunderConfig } from './PyramidPlunderConfig.js';
import { PyramidPlunderPlugin } from './PyramidPlunderPlugin.js';

export class PyramidPlunderOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!PyramidPlunderOverlay.__f_MAX_DISTANCE_done) { PyramidPlunderOverlay.__f_MAX_DISTANCE_done = true; PyramidPlunderOverlay.__f_MAX_DISTANCE = 2350; }
    return PyramidPlunderOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { PyramidPlunderOverlay.__f_MAX_DISTANCE = v; PyramidPlunderOverlay.__f_MAX_DISTANCE_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PyramidPlunderPlugin", ctor: () => PyramidPlunderPlugin }, { type: "PyramidPlunderConfig", ctor: () => PyramidPlunderConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PyramidPlunderOverlay.__clinitDone) return;
    PyramidPlunderOverlay.__clinitDone = true;
  }

  render(graphics) {
    let ppWidget = this.client.getWidget(InterfaceID.NtkOverlay.CONTENT);
    if ((ppWidget == null))
    {
      return null;
    }
    ppWidget.setHidden(this.config.hideTimer());
    let playerLocation = this.client.getLocalPlayer().getLocalLocation();
    let currentFloor = this.client.getVarbitValue(VarbitID.NTK_ROOM_NUMBER);
    for (const object of this.plugin.getObjectsToHighlight())
    {
      if ((((((this.config.highlightUrnsFloor() > currentFloor) && URN_IDS.contains(object.getId())) || ((this.config.highlightChestFloor() > currentFloor) && (GRAND_GOLD_CHEST_ID == object.getId()))) || ((this.config.highlightSarcophagusFloor() > currentFloor) && (SARCOPHAGUS_ID == object.getId()))) || (object.getLocalLocation().distanceTo(playerLocation) >= PyramidPlunderOverlay.MAX_DISTANCE)))
      {
        continue;
      }
      let imposter = this.client.getObjectDefinition(object.getId()).getImpostor();
      if (((URN_CLOSED_IDS.contains(imposter.getId()) || (GRAND_GOLD_CHEST_CLOSED_ID == imposter.getId())) || (SARCOPHAGUS_CLOSED_ID == imposter.getId())))
      {
        let shape = object.getConvexHull();
        if ((shape != null))
        {
          OverlayUtil.renderPolygon(graphics, shape, this.config.highlightContainersColor());
        }
      }
    }
    let mousePosition = this.client.getMouseCanvasPosition();
    this.plugin.getTilesToHighlight().forEach((object, tile) => {
      if ((((((!this.config.highlightDoors()) && TOMB_DOOR_WALL_IDS.contains(object.getId())) || ((!this.config.highlightSpeartraps()) && (SPEARTRAP_ID == object.getId()))) || (tile.getPlane() != this.client.getPlane())) || (object.getLocalLocation().distanceTo(playerLocation) >= PyramidPlunderOverlay.MAX_DISTANCE)))
      {
        return;
      }
      let highlightColor;
      if ((SPEARTRAP_ID == object.getId()))
      {
        if ((this.client.getVarbitValue(VarbitID.NTK_TRAP_ACTIVE) != 1))
        {
          return;
        }
        (highlightColor = this.config.highlightSpeartrapsColor());
      }
      else
      {
        let imposter = this.client.getObjectDefinition(object.getId()).getImpostor();
        if ((imposter.getId() != TOMB_DOOR_CLOSED_ID))
        {
          return;
        }
        (highlightColor = this.config.highlightDoorsColor());
      }
      let objectClickbox = object.getClickbox();
      if ((objectClickbox != null))
      {
        if (objectClickbox.contains(mousePosition.getX(), mousePosition.getY()))
        {
          graphics.setColor(highlightColor.darker());
        }
        else
        {
          graphics.setColor(highlightColor);
        }
        graphics.draw(objectClickbox);
        graphics.setColor(ColorUtil.colorWithAlpha(highlightColor, (Math.trunc(highlightColor.getAlpha() / 5))));
        graphics.fill(objectClickbox);
      }
});
    return null;
  }

}

