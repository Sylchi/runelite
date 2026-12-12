import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { HunterConfig } from './HunterConfig.js';
import { HunterPlugin } from './HunterPlugin.js';
import { HunterTrap } from './HunterTrap.js';

export class TrapOverlay extends Overlay {
  static __f_TIMER_LOW_done = false;
  static get TIMER_LOW() {
    if (!TrapOverlay.__f_TIMER_LOW_done) { TrapOverlay.__f_TIMER_LOW_done = true; TrapOverlay.__f_TIMER_LOW = 0.25; }
    return TrapOverlay.__f_TIMER_LOW;
  }
  static set TIMER_LOW(v) { TrapOverlay.__f_TIMER_LOW = v; TrapOverlay.__f_TIMER_LOW_done = true; }
  client;
  plugin;
  config;
  colorOpen;
  colorOpen;
  colorEmpty;
  colorEmpty;
  colorFull;
  colorFull;
  colorTrans;
  colorTrans;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "HunterPlugin", ctor: () => HunterPlugin }, { type: "HunterConfig", ctor: () => HunterConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.plugin = plugin);
    (this.config = config);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TrapOverlay.__clinitDone) return;
    TrapOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.drawTraps(graphics);
    return null;
  }

  updateConfig() {
    (colorEmptyBorder = this.config.getEmptyTrapColor());
    (this.colorEmpty = ColorUtil.colorWithAlpha(colorEmptyBorder, (((colorEmptyBorder.getAlpha() / 2.5)) | 0)));
    (colorFullBorder = this.config.getFullTrapColor());
    (this.colorFull = ColorUtil.colorWithAlpha(colorFullBorder, (((colorFullBorder.getAlpha() / 2.5)) | 0)));
    (colorOpenBorder = this.config.getOpenTrapColor());
    (this.colorOpen = ColorUtil.colorWithAlpha(colorOpenBorder, (((colorOpenBorder.getAlpha() / 2.5)) | 0)));
    (colorTransBorder = this.config.getTransTrapColor());
    (this.colorTrans = ColorUtil.colorWithAlpha(colorTransBorder, (((colorTransBorder.getAlpha() / 2.5)) | 0)));
  }

  drawTraps(graphics) {
    for (const entry of this.plugin.getTraps().entrySet())
    {
      let trap = entry.getValue();
      switch (trap.getState()) {
        case (typeof OPEN === 'undefined' ? null : OPEN):
        case (typeof EMPTY === 'undefined' ? null : EMPTY):
        case (typeof FULL === 'undefined' ? null : FULL):
        case (typeof TRANSITION === 'undefined' ? null : TRANSITION):
      }
    }
  }

  drawTimerOnTrap(graphics, trap, fill, border, fillTimeLow, borderTimeLow) {
    if ((trap.getWorldLocation().getPlane() != this.client.getPlane()))
    {
      return;
    }
    let localLoc = LocalPoint.fromWorld(this.client, trap.getWorldLocation());
    if ((localLoc == null))
    {
      return;
    }
    let loc = Perspective.localToCanvas(this.client, localLoc, this.client.getPlane());
    if ((loc == null))
    {
      return;
    }
    if (trap.isIgnoreTimer())
    {
      this.drawCircleOnTrap(graphics, trap, fill, border);
      return;
    }
    let timeLeft = (1 - trap.getTrapTimeRelative());
    let pie = new ProgressPieComponent();
    pie.setFill(((timeLeft > TrapOverlay.TIMER_LOW) ? fill : fillTimeLow));
    pie.setBorderColor(((timeLeft > TrapOverlay.TIMER_LOW) ? border : borderTimeLow));
    pie.setPosition(loc);
    pie.setProgress(timeLeft);
    pie.render(graphics);
  }

  drawCircleOnTrap(graphics, trap, fill, border) {
    if ((trap.getWorldLocation().getPlane() != this.client.getPlane()))
    {
      return;
    }
    let localLoc = LocalPoint.fromWorld(this.client, trap.getWorldLocation());
    if ((localLoc == null))
    {
      return;
    }
    let loc = Perspective.localToCanvas(this.client, localLoc, this.client.getPlane());
    let pie = new ProgressPieComponent();
    pie.setFill(fill);
    pie.setBorderColor(border);
    pie.setPosition(loc);
    pie.setProgress(1);
    pie.render(graphics);
  }

}

