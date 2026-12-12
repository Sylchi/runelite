import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GroundObject } from '../../../api/GroundObject.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { TileObject } from '../../../api/TileObject.js';
import { WallObject } from '../../../api/WallObject.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { HF_CLICKBOX } from './ColorTileObject.js';
import { HF_HULL } from './ColorTileObject.js';
import { HF_OUTLINE } from './ColorTileObject.js';
import { HF_TILE } from './ColorTileObject.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ModelOutlineRenderer } from '../../ui/overlay/outline/ModelOutlineRenderer.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { ColorTileObject } from './ColorTileObject.js';
import { ObjectIndicatorsConfig } from './ObjectIndicatorsConfig.js';
import { ObjectIndicatorsPlugin } from './ObjectIndicatorsPlugin.js';

export class ObjectIndicatorsOverlay extends Overlay {
  client;
  config;
  plugin;
  modelOutlineRenderer;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "ObjectIndicatorsConfig", ctor: () => ObjectIndicatorsConfig }, { type: "ObjectIndicatorsPlugin", ctor: () => ObjectIndicatorsPlugin }, { type: "ModelOutlineRenderer", ctor: () => ModelOutlineRenderer }],
  };

  constructor(client, config, plugin, modelOutlineRenderer) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    (this.modelOutlineRenderer = modelOutlineRenderer);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_LOW);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectIndicatorsOverlay.__clinitDone) return;
    ObjectIndicatorsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let objects = this.plugin.getObjects();
    if (__isEmpty(objects))
    {
      return null;
    }
    let toplevel = this.client.getTopLevelWorldView();
    let borderWidth = this.config.borderWidth();
    let stroke = new BasicStroke(borderWidth);
    let tileStroke = new BasicStroke(Math.min(borderWidth, 2));
    let defaultFlags = ((((this.config.highlightHull() ? HF_HULL : 0) | (this.config.highlightOutline() ? HF_OUTLINE : 0)) | (this.config.highlightClickbox() ? HF_CLICKBOX : 0)) | (this.config.highlightTile() ? HF_TILE : 0));
    for (const obj of objects)
    {
      let object = obj.getTileObject();
      let wv = object.getWorldView();
      if (((wv == null) || (object.getPlane() != wv.getPlane())))
      {
        continue;
      }
      let we = toplevel.worldEntities().byIndex(wv.getId());
      if (((we != null) && we.isHiddenForOverlap()))
      {
        continue;
      }
      let composition = obj.getComposition();
      if ((composition.getImpostorIds() != null))
      {
        (composition = composition.getImpostor());
        if (((((composition == null) || Strings.isNullOrEmpty(composition.getName())) || __eq("null", composition.getName())) || (!__eq(composition.getName(), obj.getName()))))
        {
          continue;
        }
      }
      let borderColor = obj.getBorderColor();
      if ((borderColor == null))
      {
        (borderColor = this.config.markerColor());
      }
      let flags = ((obj.getHighlightFlags() != 0) ? obj.getHighlightFlags() : defaultFlags);
      if (((flags & HF_HULL) != 0))
      {
        let fillColor = MoreObjects.firstNonNull(obj.getFillColor(), new Color(0, 0, 0, 50));
        this.renderConvexHull(graphics, object, borderColor, fillColor, stroke);
      }
      if (((flags & HF_OUTLINE) != 0))
      {
        this.modelOutlineRenderer.drawOutline(object, ((this.config.borderWidth()) | 0), borderColor, this.config.outlineFeather());
      }
      if (((flags & HF_CLICKBOX) != 0))
      {
        let clickbox = object.getClickbox();
        if ((clickbox != null))
        {
          let fillColor = MoreObjects.firstNonNull(obj.getFillColor(), ColorUtil.colorWithAlpha(borderColor, (Math.trunc(borderColor.getAlpha() / 12))));
          OverlayUtil.renderPolygon(graphics, clickbox, borderColor, fillColor, stroke);
        }
      }
      if (((flags & HF_TILE) != 0))
      {
        let tilePoly = object.getCanvasTilePoly();
        if ((tilePoly != null))
        {
          let fillColor = MoreObjects.firstNonNull(obj.getFillColor(), ColorUtil.colorWithAlpha(borderColor, (Math.trunc(borderColor.getAlpha() / 12))));
          OverlayUtil.renderPolygon(graphics, tilePoly, borderColor, fillColor, tileStroke);
        }
      }
    }
    return null;
  }

  renderConvexHull(graphics, object, color, fillColor, stroke) {
    let polygon;
    let polygon2 = null;
    if ((object instanceof GameObject))
    {
      (polygon = object.getConvexHull());
    }
    else
    if ((object instanceof WallObject))
    {
      (polygon = object.getConvexHull());
      (polygon2 = object.getConvexHull2());
    }
    else
    if ((object instanceof DecorativeObject))
    {
      (polygon = object.getConvexHull());
      (polygon2 = object.getConvexHull2());
    }
    else
    if ((object instanceof GroundObject))
    {
      (polygon = object.getConvexHull());
    }
    else
    {
      (polygon = object.getCanvasTilePoly());
    }
    if ((polygon != null))
    {
      OverlayUtil.renderPolygon(graphics, polygon, color, fillColor, stroke);
    }
    if ((polygon2 != null))
    {
      OverlayUtil.renderPolygon(graphics, polygon2, color, fillColor, stroke);
    }
  }

}

