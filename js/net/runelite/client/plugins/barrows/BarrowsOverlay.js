import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarrowsBrothers } from './BarrowsBrothers.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BarrowsConfig } from './BarrowsConfig.js';
import { BarrowsPlugin } from './BarrowsPlugin.js';

export class BarrowsOverlay extends Overlay {
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BarrowsPlugin", ctor: () => BarrowsPlugin }, { type: "BarrowsConfig", ctor: () => BarrowsConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarrowsOverlay.__clinitDone) return;
    BarrowsOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.plugin.isBarrowsLoaded() && this.config.showBrotherLoc()))
    {
      this.renderBarrowsBrothers(graphics);
    }
    let puzzleAnswer = this.plugin.getPuzzleAnswer();
    if ((((puzzleAnswer != null) && this.config.showPuzzleAnswer()) && (!puzzleAnswer.isHidden())))
    {
      let answerRect = puzzleAnswer.getBounds();
      graphics.setColor(Color.GREEN);
      graphics.draw(answerRect);
    }
    return null;
  }

  renderBarrowsBrothers(graphics) {
    for (const brother of BarrowsBrothers.values())
    {
      let localLocation = LocalPoint.fromWorld(this.client, brother.getLocation());
      if ((localLocation == null))
      {
        continue;
      }
      let brotherLetter = Character.toString(brother.getName().charCodeAt(0));
      let miniMapLocation = Perspective.getCanvasTextMiniMapLocation(this.client, graphics, localLocation, brotherLetter);
      if ((miniMapLocation != null))
      {
        graphics.setColor(Color.black);
        graphics.drawString(brotherLetter, (miniMapLocation.getX() + 1), (miniMapLocation.getY() + 1));
        if ((this.client.getVarbitValue(brother.getKilledVarbit()) > 0))
        {
          graphics.setColor(this.config.deadBrotherLocColor());
        }
        else
        {
          graphics.setColor(this.config.brotherLocColor());
        }
        graphics.drawString(brotherLetter, miniMapLocation.getX(), miniMapLocation.getY());
      }
    }
  }

}

