import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Tile } from '../../../api/Tile.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { TileIndicatorsConfig } from './TileIndicatorsConfig.js';

export class TileIndicatorsOverlay extends Overlay {
  client;
  config;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "TileIndicatorsConfig", ctor: () => TileIndicatorsConfig }],
  };

  constructor(client, config) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TileIndicatorsOverlay.__clinitDone) return;
    TileIndicatorsOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.client.getVarbitValue(VarbitID.CUTSCENE_STATUS) == 1))
    {
      return null;
    }
    if (this.config.highlightHoveredTile())
    {
      let wv = this.client.getLocalPlayer().getWorldView();
      let tile = wv.getSelectedSceneTile();
      if ((tile != null))
      {
        this.renderTile(graphics, tile.getLocalLocation(), this.config.highlightHoveredColor(), this.config.hoveredTileBorderWidth(), this.config.hoveredTileFillColor());
      }
    }
    if (this.config.highlightDestinationTile())
    {
      this.renderTile(graphics, this.client.getLocalDestinationLocation(), this.config.highlightDestinationColor(), this.config.destinationTileBorderWidth(), this.config.destinationTileFillColor());
    }
    if (this.config.highlightCurrentTile())
    {
      let player = this.client.getLocalPlayer();
      if ((player == null))
      {
        return null;
      }
      let playerPos = player.getWorldLocation();
      if ((playerPos == null))
      {
        return null;
      }
      let playerPosLocal = LocalPoint.fromWorld(this.client, playerPos);
      if ((playerPosLocal == null))
      {
        return null;
      }
      this.renderTile(graphics, playerPosLocal, this.config.highlightCurrentColor(), this.config.currentTileBorderWidth(), this.config.currentTileFillColor());
    }
    return null;
  }

  renderTile(graphics, dest, color, borderWidth, fillColor) {
    if ((dest == null))
    {
      return;
    }
    let poly = Perspective.getCanvasTilePoly(this.client, dest);
    if ((poly == null))
    {
      return;
    }
    OverlayUtil.renderPolygon(graphics, poly, color, fillColor, new BasicStroke(borderWidth));
  }

}

