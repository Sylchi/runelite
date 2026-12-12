import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Point } from '../../../api/Point.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { TearsOfGuthixConfig } from './TearsOfGuthixConfig.js';
import { TearsOfGuthixPlugin } from './TearsOfGuthixPlugin.js';

export class TearsOfGuthixOverlay extends Overlay {
  static __f_MAX_TIME_done = false;
  static get MAX_TIME() {
    if (!TearsOfGuthixOverlay.__f_MAX_TIME_done) { TearsOfGuthixOverlay.__f_MAX_TIME_done = true; TearsOfGuthixOverlay.__f_MAX_TIME = Duration.ofSeconds(9); }
    return TearsOfGuthixOverlay.__f_MAX_TIME;
  }
  static set MAX_TIME(v) { TearsOfGuthixOverlay.__f_MAX_TIME = v; TearsOfGuthixOverlay.__f_MAX_TIME_done = true; }
  config;
  plugin;

  static __ctorParams = {
    2: [{ type: "TearsOfGuthixConfig", ctor: () => TearsOfGuthixConfig }, { type: "TearsOfGuthixPlugin", ctor: () => TearsOfGuthixPlugin }],
  };

  constructor(config, plugin) {
    super(...arguments);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TearsOfGuthixOverlay.__clinitDone) return;
    TearsOfGuthixOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (__isEmpty(this.plugin.getStreams()))
    {
      return null;
    }
    let blueTearsFill = this.config.getBlueTearsColor();
    let greenTearsFill = this.config.getGreenTearsColor();
    let blueTearsBorder = ColorUtil.colorWithAlpha(blueTearsFill, 255);
    let greenTearsBorder = ColorUtil.colorWithAlpha(greenTearsFill, 255);
    this.plugin.getStreams().forEach((object, timer) => {
      if ((((object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_R) || (object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_L)) && (!this.config.showGreenTearsTimer())))
      {
        return;
      }
      let position = object.getCanvasLocation(100);
      if ((position == null))
      {
        return;
      }
      let progressPie = new ProgressPieComponent();
      progressPie.setDiameter(15);
      if (((object.getId() == ObjectID.TOG_WEEPING_WALL_GOOD_R) || (object.getId() == ObjectID.TOG_WEEPING_WALL_GOOD_L)))
      {
        progressPie.setFill(blueTearsFill);
        progressPie.setBorderColor(blueTearsBorder);
      }
      else
      if (((object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_R) || (object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_L)))
      {
        progressPie.setFill(greenTearsFill);
        progressPie.setBorderColor(greenTearsBorder);
      }
      progressPie.setPosition(position);
      let duration = Duration.between(timer, Instant.now());
      progressPie.setProgress((1 - ((__cmp(duration, TearsOfGuthixOverlay.MAX_TIME) < 0) ? (duration.toMillis() / TearsOfGuthixOverlay.MAX_TIME.toMillis()) : 1)));
      progressPie.render(graphics);
});
    return null;
  }

}

