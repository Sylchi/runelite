import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { PohConfig } from './PohConfig.js';
import { PohPlugin } from './PohPlugin.js';

export class BurnerOverlay extends Overlay {
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PohConfig", ctor: () => PohConfig }, { type: "PohPlugin", ctor: () => PohPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BurnerOverlay.__clinitDone) return;
    BurnerOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.config.showBurner()))
    {
      return null;
    }
    this.plugin.getIncenseBurners().forEach((tile, burner) => {
      if (((tile.getPlane() != this.client.getPlane()) || (!burner.isLit())))
      {
        return;
      }
      let now = Instant.now();
      let startCountdown = Duration.between(burner.getStart(), now).getSeconds();
      let certainSec = (burner.getCountdownTimer() - startCountdown);
      let endCountdown = 0;
      if ((certainSec <= 0))
      {
        if ((burner.getEnd() == null))
        {
          burner.setEnd(Instant.now());
        }
        (endCountdown = Duration.between(burner.getEnd(), now).getSeconds());
      }
      let randomSec = (burner.getRandomTimer() - endCountdown);
      let pieComponent = new ProgressPieComponent();
      let loc = Perspective.localToCanvas(this.client, tile.getLocalLocation(), tile.getPlane());
      if ((loc == null))
      {
        return;
      }
      pieComponent.setPosition(loc);
      if ((certainSec > 0))
      {
        pieComponent.setProgress((Math.trunc(certainSec / burner.getCountdownTimer())));
        pieComponent.setFill(Color.GREEN);
        pieComponent.setBorderColor(Color.GREEN);
        pieComponent.render(graphics);
      }
      else
      if ((randomSec > 0))
      {
        pieComponent.setProgress((Math.trunc(randomSec / burner.getRandomTimer())));
        pieComponent.setFill(Color.ORANGE);
        pieComponent.setBorderColor(Color.ORANGE);
        pieComponent.render(graphics);
      }
});
    return null;
  }

}

