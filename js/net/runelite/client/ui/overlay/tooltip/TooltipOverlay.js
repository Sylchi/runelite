import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../../api/Client.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { RuneLiteConfig } from '../../../config/RuneLiteConfig.js';
import { TooltipPositionType } from '../../../config/TooltipPositionType.js';
import { Overlay } from '../Overlay.js';
import { OverlayLayer } from '../OverlayLayer.js';
import { OverlayPosition } from '../OverlayPosition.js';
import { LayoutableRenderableEntity } from '../components/LayoutableRenderableEntity.js';
import { PanelComponent } from '../components/PanelComponent.js';
import { TooltipComponent } from '../components/TooltipComponent.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { Tooltip } from './Tooltip.js';
import { TooltipManager } from './TooltipManager.js';

export class TooltipOverlay extends Overlay {
  static __f_UNDER_OFFSET_done = false;
  static get UNDER_OFFSET() {
    if (!TooltipOverlay.__f_UNDER_OFFSET_done) { TooltipOverlay.__f_UNDER_OFFSET_done = true; TooltipOverlay.__f_UNDER_OFFSET = 24; }
    return TooltipOverlay.__f_UNDER_OFFSET;
  }
  static set UNDER_OFFSET(v) { TooltipOverlay.__f_UNDER_OFFSET = v; TooltipOverlay.__f_UNDER_OFFSET_done = true; }
  static __f_PADDING_done = false;
  static get PADDING() {
    if (!TooltipOverlay.__f_PADDING_done) { TooltipOverlay.__f_PADDING_done = true; TooltipOverlay.__f_PADDING = 2; }
    return TooltipOverlay.__f_PADDING;
  }
  static set PADDING(v) { TooltipOverlay.__f_PADDING = v; TooltipOverlay.__f_PADDING_done = true; }
  tooltipManager;
  client;
  runeLiteConfig;
  prevWidth = 0;
  prevWidth = 0;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "RuneLiteConfig" }],
  };

  constructor(client, tooltipManager, runeLiteConfig) {
    super(...arguments);
    (this.client = client);
    (this.tooltipManager = tooltipManager);
    (this.runeLiteConfig = runeLiteConfig);
    setPosition(OverlayPosition.TOOLTIP);
    setPriority(PRIORITY_HIGHEST);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    drawAfterInterface(InterfaceID.TOPLEVEL_DISPLAY);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TooltipOverlay.__clinitDone) return;
    TooltipOverlay.__clinitDone = true;
  }

  render(graphics) {
    let tooltips = this.tooltipManager.getTooltips();
    if (__isEmpty(tooltips))
    {
      return null;
    }
    try {
      return this.renderTooltips(graphics, tooltips);
    }
    finally
    {
      this.tooltipManager.clear();
    }
  }

  renderTooltips(graphics, tooltips) {
    let canvasWidth = this.client.getCanvasWidth();
    let canvasHeight = this.client.getCanvasHeight();
    let mouseCanvasPosition = this.client.getMouseCanvasPosition();
    let tooltipX = Math.min((canvasWidth - this.prevWidth), mouseCanvasPosition.getX());
    let tooltipY = ((this.runeLiteConfig.tooltipPosition() == TooltipPositionType.ABOVE_CURSOR) ? Math.max(0, (mouseCanvasPosition.getY() - prevHeight)) : Math.min((canvasHeight - prevHeight), (mouseCanvasPosition.getY() + TooltipOverlay.UNDER_OFFSET)));
    let width = 0;
    let height = 0;
    for (const tooltip of tooltips)
    {
      let entity;
      if ((tooltip.getComponent() != null))
      {
        (entity = tooltip.getComponent());
        if ((entity instanceof PanelComponent))
        {
          entity.setBackgroundColor(this.runeLiteConfig.overlayBackgroundColor());
        }
      }
      else
      {
        let tooltipComponent = new TooltipComponent();
        tooltipComponent.setModIcons(this.client.getModIcons());
        tooltipComponent.setText(tooltip.getText());
        tooltipComponent.setBackgroundColor(this.runeLiteConfig.overlayBackgroundColor());
        (entity = tooltipComponent);
      }
      entity.setPreferredLocation(new Point(tooltipX, (tooltipY + height)));
      let dimension = entity.render(graphics);
      (height += (dimension.height + TooltipOverlay.PADDING));
      (width = Math.max(width, dimension.width));
    }
    (this.prevWidth = width);
    (prevHeight = height);
    return null;
  }

}

