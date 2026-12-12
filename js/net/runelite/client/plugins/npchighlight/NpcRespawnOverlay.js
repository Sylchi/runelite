import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { NumberFormat } from '../../../../../../tools/runtime/java/text/NumberFormat.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Locale } from '../../../../../../tools/runtime/java/util/Locale.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MemorizedNpc } from './MemorizedNpc.js';
import { NpcIndicatorsConfig } from './NpcIndicatorsConfig.js';
import { NpcIndicatorsPlugin } from './NpcIndicatorsPlugin.js';

export class NpcRespawnOverlay extends Overlay {
  static __f_TEXT_COLOR_done = false;
  static get TEXT_COLOR() {
    if (!NpcRespawnOverlay.__f_TEXT_COLOR_done) { NpcRespawnOverlay.__f_TEXT_COLOR_done = true; NpcRespawnOverlay.__f_TEXT_COLOR = Color.WHITE; }
    return NpcRespawnOverlay.__f_TEXT_COLOR;
  }
  static set TEXT_COLOR(v) { NpcRespawnOverlay.__f_TEXT_COLOR = v; NpcRespawnOverlay.__f_TEXT_COLOR_done = true; }
  static __f_TIME_LEFT_FORMATTER_done = false;
  static get TIME_LEFT_FORMATTER() {
    if (!NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER_done) { NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER_done = true; NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER = DecimalFormat.getInstance(Locale.US); }
    return NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER;
  }
  static set TIME_LEFT_FORMATTER(v) { NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER = v; NpcRespawnOverlay.__f_TIME_LEFT_FORMATTER_done = true; }
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "NpcIndicatorsConfig", ctor: () => NpcIndicatorsConfig }, { type: "NpcIndicatorsPlugin", ctor: () => NpcIndicatorsPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcRespawnOverlay.__clinitDone) return;
    NpcRespawnOverlay.__clinitDone = true;
    NpcRespawnOverlay.TIME_LEFT_FORMATTER.applyPattern("#0.0");
  }

  render(graphics) {
    let deadNpcsToDisplay = this.plugin.getDeadNpcsToDisplay();
    if ((__isEmpty(deadNpcsToDisplay) || (!this.config.showRespawnTimer())))
    {
      return null;
    }
    deadNpcsToDisplay.forEach((id, npc) => this.renderNpcRespawn(npc, graphics));
    return null;
  }

  renderNpcRespawn(npc, graphics) {
    if (__isEmpty(npc.getPossibleRespawnLocations()))
    {
      return;
    }
    let respawnLocation = npc.getPossibleRespawnLocations().get_(0);
    let lp = LocalPoint.fromWorld(this.client, respawnLocation.getX(), respawnLocation.getY());
    if ((lp == null))
    {
      return;
    }
    let centerLp = new LocalPoint((lp.getX() + (Math.trunc((Perspective.LOCAL_TILE_SIZE * (npc.getNpcSize() - 1)) / 2))), (lp.getY() + (Math.trunc((Perspective.LOCAL_TILE_SIZE * (npc.getNpcSize() - 1)) / 2))));
    let poly = Perspective.getCanvasTileAreaPoly(this.client, centerLp, npc.getNpcSize());
    this.renderPoly(graphics, this.config.highlightColor(), this.config.fillColor(), poly);
    let now = Instant.now();
    let baseTick = (((npc.getDiedOnTick() + npc.getRespawnTime()) - this.client.getTickCount()) * (Constants.GAME_TICK_LENGTH / 1000));
    let sinceLast = ((now.toEpochMilli() - this.plugin.getLastTickUpdate().toEpochMilli()) / 1000);
    let timeLeft = Math.max(0, (baseTick - sinceLast));
    let timeLeftStr = NpcRespawnOverlay.TIME_LEFT_FORMATTER.format(timeLeft);
    let textWidth = graphics.getFontMetrics().stringWidth(timeLeftStr);
    let textHeight = graphics.getFontMetrics().getAscent();
    let canvasPoint = Perspective.localToCanvas(this.client, centerLp, respawnLocation.getPlane());
    if ((canvasPoint != null))
    {
      let canvasCenterPoint = new Point((canvasPoint.getX() - (Math.trunc(textWidth / 2))), (canvasPoint.getY() + (Math.trunc(textHeight / 2))));
      OverlayUtil.renderTextLocation(graphics, canvasCenterPoint, timeLeftStr, NpcRespawnOverlay.TEXT_COLOR);
    }
  }

  renderPoly(graphics, borderColor, fillColor, polygon) {
    if ((polygon != null))
    {
      graphics.setColor(borderColor);
      graphics.setStroke(new BasicStroke(this.config.borderWidth()));
      graphics.draw(polygon);
      graphics.setColor(fillColor);
      graphics.fill(polygon);
    }
  }

}

