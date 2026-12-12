import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TitheFarmPlantState } from './TitheFarmPlantState.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { TitheFarmPlant } from './TitheFarmPlant.js';
import { TitheFarmPlugin } from './TitheFarmPlugin.js';
import { TitheFarmPluginConfig } from './TitheFarmPluginConfig.js';

export class TitheFarmPlantOverlay extends Overlay {
  client;
  plugin;
  config;
  borders = new HashMap();
  fills = new HashMap();

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "TitheFarmPlugin", ctor: () => TitheFarmPlugin }, { type: "TitheFarmPluginConfig", ctor: () => TitheFarmPluginConfig }],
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
    if (TitheFarmPlantOverlay.__clinitDone) return;
    TitheFarmPlantOverlay.__clinitDone = true;
  }

  updateConfig() {
    this.borders.clear();
    this.fills.clear();
    let colorUnwateredBorder = this.config.getColorUnwatered();
    let colorUnwatered = ColorUtil.colorWithAlpha(colorUnwateredBorder, (((colorUnwateredBorder.getAlpha() / 2.5)) | 0));
    this.borders.put(TitheFarmPlantState.UNWATERED, colorUnwateredBorder);
    this.fills.put(TitheFarmPlantState.UNWATERED, colorUnwatered);
    let colorWateredBorder = this.config.getColorWatered();
    let colorWatered = ColorUtil.colorWithAlpha(colorWateredBorder, (((colorWateredBorder.getAlpha() / 2.5)) | 0));
    this.borders.put(TitheFarmPlantState.WATERED, colorWateredBorder);
    this.fills.put(TitheFarmPlantState.WATERED, colorWatered);
  }

  render(graphics) {
    for (const plant of this.plugin.getPlants())
    {
      if (((plant.getState() == TitheFarmPlantState.DEAD) || (plant.getState() == TitheFarmPlantState.GROWN)))
      {
        continue;
      }
      let localLocation = LocalPoint.fromWorld(this.client, plant.getWorldLocation());
      if ((localLocation == null))
      {
        continue;
      }
      let canvasLocation = Perspective.localToCanvas(this.client, localLocation, this.client.getPlane());
      if ((canvasLocation != null))
      {
        let progressPieComponent = new ProgressPieComponent();
        progressPieComponent.setPosition(canvasLocation);
        progressPieComponent.setProgress((1 - plant.getPlantTimeRelative()));
        progressPieComponent.setBorderColor(this.borders.get_(plant.getState()));
        progressPieComponent.setFill(this.fills.get_(plant.getState()));
        progressPieComponent.render(graphics);
      }
    }
    return null;
  }

}

