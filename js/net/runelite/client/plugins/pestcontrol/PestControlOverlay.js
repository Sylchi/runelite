import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Game } from './Game.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { BLUE } from './Portal.js';
import { PURPLE } from './Portal.js';
import { RED } from './Portal.js';
import { YELLOW } from './Portal.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PestControlPlugin } from './PestControlPlugin.js';
import { Portal } from './Portal.js';
import { PortalContext } from './PortalContext.js';

export class PestControlOverlay extends Overlay {
  plugin;
  client;
  game;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    game: { type: "Game", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Game },
  };

  static __ctorParams = {
    2: [{ type: "PestControlPlugin", ctor: () => PestControlPlugin }, { type: "Client" }],
  };

  constructor(plugin, client) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    (this.plugin = plugin);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PestControlOverlay.__clinitDone) return;
    PestControlOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.client.getWidget(InterfaceID.PestStatusOverlay.PEST_STATUS_PORT2) == null))
    {
      if ((this.game != null))
      {
        PestControlOverlay.log.debug("Pest control game has ended");
        (this.game = null);
      }
      return null;
    }
    if ((this.game == null))
    {
      PestControlOverlay.log.debug("Pest control game has started");
      (this.game = new Game());
    }
    this.renderSpinners(graphics);
    this.renderPortalWidgets(graphics);
    return null;
  }

  renderSpinners(graphics) {
    for (const npc of this.plugin.getSpinners())
    {
      OverlayUtil.renderActorOverlay(graphics, npc, npc.getName(), Color.CYAN);
    }
  }

  renderPortalWidgets(graphics) {
    let purple = this.game.getPurple();
    let blue = this.game.getBlue();
    let yellow = this.game.getYellow();
    let red = this.game.getRed();
    let purpleHealth = this.client.getWidget(PURPLE.getHitpoints());
    let blueHealth = this.client.getWidget(BLUE.getHitpoints());
    let yellowHealth = this.client.getWidget(YELLOW.getHitpoints());
    let redHealth = this.client.getWidget(RED.getHitpoints());
    if (PestControlOverlay.isZero(purpleHealth))
    {
      this.game.die(purple);
    }
    if (PestControlOverlay.isZero(blueHealth))
    {
      this.game.die(blue);
    }
    if (PestControlOverlay.isZero(yellowHealth))
    {
      this.game.die(yellow);
    }
    if (PestControlOverlay.isZero(redHealth))
    {
      this.game.die(red);
    }
    this.renderAttack(graphics, purple);
    this.renderAttack(graphics, blue);
    this.renderAttack(graphics, yellow);
    this.renderAttack(graphics, red);
    for (const portal of this.game.getNextPortals())
    {
      this.renderWidgetOverlay(graphics, portal, "NEXT", Color.ORANGE);
    }
    this.renderProgressWidget(graphics);
  }

  renderProgressWidget(graphics) {
    let bar = this.client.getWidget(InterfaceID.PestStatusOverlay.ACTIVITY_CONTAINER).getChild(0);
    let bounds = bar.getBounds().getBounds2D();
    let prgs = this.client.getWidget(InterfaceID.PestStatusOverlay.ACTIVITY_BAR).getChild(0);
    let perc = ((((Math.trunc(prgs.getBounds().getWidth() / bounds.getWidth())) * 100)) | 0);
    let color = Color.GREEN;
    if ((perc < 25))
    {
      (color = Color.RED);
    }
    let text = (String.valueOf(perc) + "%");
    let fm = graphics.getFontMetrics();
    let textBounds = fm.getStringBounds(text, graphics);
    let x = (((bounds.getX() - textBounds.getWidth())) | 0);
    let y = ((((bounds.getY() + fm.getHeight()) - 2)) | 0);
    graphics.setColor(Color.BLACK);
    graphics.drawString(text, (x + 1), (y + 1));
    graphics.setColor(color);
    graphics.drawString(text, x, y);
  }

  renderWidgetOverlay(graphics, portal, text, color) {
    let shield = this.client.getWidget(portal.getShield());
    let icon = this.client.getWidget(portal.getIcon());
    let hp = this.client.getWidget(portal.getHitpoints());
    let bar = this.client.getWidget(InterfaceID.PestStatusOverlay.ACTIVITY_CONTAINER).getChild(0);
    let barBounds = bar.getBounds().getBounds2D();
    let bounds = PestControlOverlay.union(shield.getBounds().getBounds2D(), icon.getBounds().getBounds2D());
    (bounds = PestControlOverlay.union(bounds, hp.getBounds().getBounds2D()));
    graphics.setColor(color);
    graphics.draw(new Rectangle2D.Double(bounds.getX(), (bounds.getY() - 2), bounds.getWidth(), (bounds.getHeight() - 3)));
    let fm = graphics.getFontMetrics();
    let textBounds = fm.getStringBounds(text, graphics);
    let x = ((((bounds.getX() + (Math.trunc(bounds.getWidth() / 2))) - (Math.trunc(textBounds.getWidth() / 2)))) | 0);
    let y = (((((bounds.getY() + bounds.getHeight()) + textBounds.getHeight()) + barBounds.getHeight())) | 0);
    graphics.setColor(Color.BLACK);
    graphics.drawString(text, (x + 1), (y + 5));
    graphics.setColor(color);
    graphics.drawString(text, x, (y + 4));
  }

  static union(src1, src2) {
    PestControlOverlay.__clinit();
    let x1 = Math.min(src1.getMinX(), src2.getMinX());
    let y1 = Math.min(src1.getMinY(), src2.getMinY());
    let x2 = Math.max(src1.getMaxX(), src2.getMaxX());
    let y2 = Math.max(src1.getMaxY(), src2.getMaxY());
    let result = new Rectangle2D.Double();
    result.setFrameFromDiagonal(x1, y1, x2, y2);
    return result;
  }

  renderAttack(graphics, portal) {
    if ((portal.isShielded() || portal.isDead()))
    {
      return;
    }
    this.renderWidgetOverlay(graphics, portal.getPortal(), "ATK", Color.RED);
  }

  static isZero(widget) {
    PestControlOverlay.__clinit();
    return __eq(widget.getText().trim(), "0");
  }

}

