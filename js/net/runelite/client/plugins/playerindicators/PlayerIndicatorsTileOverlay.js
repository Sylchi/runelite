import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { PlayerIndicatorsService } from './PlayerIndicatorsService.js';

export class PlayerIndicatorsTileOverlay extends Overlay {
  playerIndicatorsService;
  config;

  static __ctorParams = {
    2: [{ type: "PlayerIndicatorsConfig", ctor: () => PlayerIndicatorsConfig }, { type: "PlayerIndicatorsService", ctor: () => PlayerIndicatorsService }],
  };

  constructor(config, playerIndicatorsService) {
    super(...arguments);
    (this.config = config);
    (this.playerIndicatorsService = playerIndicatorsService);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsTileOverlay.__clinitDone) return;
    PlayerIndicatorsTileOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.config.drawTiles()))
    {
      return null;
    }
    this.playerIndicatorsService.forEachPlayer((player, decorations) => {
      let poly = player.getCanvasTilePoly();
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, decorations.getColor());
      }
});
    return null;
  }

}

