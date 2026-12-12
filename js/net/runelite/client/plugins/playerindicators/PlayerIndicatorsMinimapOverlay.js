import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Player } from '../../../api/Player.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { PlayerIndicatorsService } from './PlayerIndicatorsService.js';

export class PlayerIndicatorsMinimapOverlay extends Overlay {
  playerIndicatorsService;
  config;

  static __ctorParams = {
    2: [{ type: "PlayerIndicatorsConfig", ctor: () => PlayerIndicatorsConfig }, { type: "PlayerIndicatorsService", ctor: () => PlayerIndicatorsService }],
  };

  constructor(config, playerIndicatorsService) {
    super(...arguments);
    (this.config = config);
    (this.playerIndicatorsService = playerIndicatorsService);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsMinimapOverlay.__clinitDone) return;
    PlayerIndicatorsMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.playerIndicatorsService.forEachPlayer((player, decorations) => this.renderPlayerOverlay(graphics, player, decorations));
    return null;
  }

  renderPlayerOverlay(graphics, actor, decorations) {
    let name = actor.getName().replace(160, 32);
    if (this.config.drawMinimapNames())
    {
      let minimapLocation = actor.getMinimapLocation();
      if ((minimapLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, minimapLocation, name, decorations.getColor());
      }
    }
  }

}

