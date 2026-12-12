import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { WorldView } from '../../../api/WorldView.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerInfoDrop } from './PlayerInfoDrop.js';
import { SpecialCounterConfig } from './SpecialCounterConfig.js';
import { SpecialCounterPlugin } from './SpecialCounterPlugin.js';

export class PlayerInfoDropOverlay extends Overlay {
  plugin;
  config;
  client;

  static __ctorParams = {
    3: [{ type: "SpecialCounterPlugin", ctor: () => SpecialCounterPlugin }, { type: "SpecialCounterConfig", ctor: () => SpecialCounterConfig }, { type: "Client" }],
  };

  constructor(plugin, config, client) {
    super(...arguments);
    (this.plugin = plugin);
    (this.config = config);
    (this.client = client);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerInfoDropOverlay.__clinitDone) return;
    PlayerInfoDropOverlay.__clinitDone = true;
  }

  render(graphics) {
    let infoDrops = this.plugin.getPlayerInfoDrops();
    if (__isEmpty(infoDrops))
    {
      return null;
    }
    let wv = this.client.getTopLevelWorldView();
    let cycle = this.client.getGameCycle();
    for (let iterator = infoDrops.iterator(); iterator.hasNext(); )
    {
      let infoDrop = iterator.next();
      if ((cycle < infoDrop.getStartCycle()))
      {
        continue;
      }
      if ((cycle > infoDrop.getEndCycle()))
      {
        iterator.remove();
        continue;
      }
      if ((!this.config.specDrops()))
      {
        continue;
      }
      let player = wv.players().byIndex(infoDrop.getPlayerIdx());
      if ((player == null))
      {
        continue;
      }
      let elapsed = (cycle - infoDrop.getStartCycle());
      let percent = (Math.trunc((elapsed * 100) / (infoDrop.getEndCycle() - infoDrop.getStartCycle())));
      let currentHeight = (Math.trunc((infoDrop.getEndHeightOffset() * percent) / 100));
      let text = infoDrop.getText();
      graphics.setFont(infoDrop.getFont());
      let playerLocation = player.getCanvasTextLocation(graphics, text, ((player.getLogicalHeight() + infoDrop.getStartHeightOffset()) + currentHeight));
      if ((playerLocation == null))
      {
        continue;
      }
      let fontMetrics = graphics.getFontMetrics();
      let alpha = (255 - (Math.trunc((255 * percent) / 100)));
      let sprite = infoDrop.getImage();
      let textHeight = (fontMetrics.getHeight() - fontMetrics.getMaxDescent());
      let textWidth = fontMetrics.stringWidth(text);
      let textMargin = (Math.trunc(sprite.getWidth() / 2));
      let imageLocation = new Point(((playerLocation.getX() - textMargin) - 1), ((playerLocation.getY() - (Math.trunc(textHeight / 2))) - (Math.trunc(sprite.getHeight() / 2))));
      let textLocation = new Point((playerLocation.getX() + textMargin), playerLocation.getY());
      let backgroundSprite = infoDrop.getTextBackground();
      if ((backgroundSprite != null))
      {
        let x = textLocation.getX();
        let y = textLocation.getY();
        (y -= (Math.trunc(textHeight / 2)));
        (y -= (Math.trunc(backgroundSprite.getHeight() / 2)));
        (x += (Math.trunc((textWidth + 1) / 2)));
        (x -= (Math.trunc(backgroundSprite.getWidth() / 2)));
        OverlayUtil.renderImageLocation(graphics, new Point(x, y), ImageUtil.alphaOffset(backgroundSprite, (alpha - 255)));
      }
      OverlayUtil.renderImageLocation(graphics, imageLocation, ImageUtil.alphaOffset(sprite, (alpha - 255)));
      PlayerInfoDropOverlay.drawText(graphics, textLocation, text, infoDrop.getColor(), alpha);
    }
    return null;
  }

  static drawText(g, point, text, color, colorAlpha) {
    PlayerInfoDropOverlay.__clinit();
    g.setColor(ColorUtil.colorWithAlpha(Color.BLACK, colorAlpha));
    g.drawString(text, (point.getX() + 1), (point.getY() + 1));
    g.setColor(ColorUtil.colorWithAlpha(color, colorAlpha));
    g.drawString(text, point.getX(), point.getY());
  }

}

