import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { TileObject } from '../../../api/TileObject.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class OverlayUtil {
  static __f_MINIMAP_DOT_RADIUS_done = false;
  static get MINIMAP_DOT_RADIUS() {
    if (!OverlayUtil.__f_MINIMAP_DOT_RADIUS_done) { OverlayUtil.__f_MINIMAP_DOT_RADIUS_done = true; OverlayUtil.__f_MINIMAP_DOT_RADIUS = 4; }
    return OverlayUtil.__f_MINIMAP_DOT_RADIUS;
  }
  static set MINIMAP_DOT_RADIUS(v) { OverlayUtil.__f_MINIMAP_DOT_RADIUS = v; OverlayUtil.__f_MINIMAP_DOT_RADIUS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayUtil.__clinitDone) return;
    OverlayUtil.__clinitDone = true;
  }

  static renderPolygon(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof Graphics2D && __args[2] instanceof Color) return OverlayUtil.renderPolygon$3(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof Graphics2D && __args[2] instanceof Color) return OverlayUtil.renderPolygon$4(...__args);
    }
    if (__args.length === 5) {
      if (__args[0] instanceof Graphics2D && __args[2] instanceof Color && __args[3] instanceof Color) return OverlayUtil.renderPolygon$5(...__args);
    }
  }

  static renderPolygon$3(graphics, poly, color) {
    OverlayUtil.__clinit();
    OverlayUtil.renderPolygon(graphics, poly, color, new BasicStroke(2));
  }

  static renderPolygon$4(graphics, poly, color, borderStroke) {
    OverlayUtil.__clinit();
    OverlayUtil.renderPolygon(graphics, poly, color, new Color(0, 0, 0, 50), borderStroke);
  }

  static renderPolygon$5(graphics, poly, color, fillColor, borderStroke) {
    OverlayUtil.__clinit();
    graphics.setColor(color);
    let originalStroke = graphics.getStroke();
    graphics.setStroke(borderStroke);
    graphics.draw(poly);
    graphics.setColor(fillColor);
    graphics.fill(poly);
    graphics.setStroke(originalStroke);
  }

  static renderMinimapLocation(graphics, mini, color) {
    OverlayUtil.__clinit();
    graphics.setColor(Color.BLACK);
    graphics.fillOval((mini.getX() - (Math.trunc(OverlayUtil.MINIMAP_DOT_RADIUS / 2))), ((mini.getY() - (Math.trunc(OverlayUtil.MINIMAP_DOT_RADIUS / 2))) + 1), OverlayUtil.MINIMAP_DOT_RADIUS, OverlayUtil.MINIMAP_DOT_RADIUS);
    graphics.setColor(ColorUtil.colorWithAlpha(color, 255));
    graphics.fillOval((mini.getX() - (Math.trunc(OverlayUtil.MINIMAP_DOT_RADIUS / 2))), (mini.getY() - (Math.trunc(OverlayUtil.MINIMAP_DOT_RADIUS / 2))), OverlayUtil.MINIMAP_DOT_RADIUS, OverlayUtil.MINIMAP_DOT_RADIUS);
  }

  static renderMinimapRect(client, graphics, center, width, height, color) {
    OverlayUtil.__clinit();
    let angle = (client.getCameraYawTarget() * Perspective.UNIT);
    graphics.setColor(color);
    graphics.rotate(angle, center.getX(), center.getY());
    graphics.drawRect((center.getX() - (Math.trunc(width / 2))), (center.getY() - (Math.trunc(height / 2))), (width - 1), (height - 1));
    graphics.rotate((-angle), center.getX(), center.getY());
  }

  static renderTextLocation(graphics, txtLoc, text, color) {
    OverlayUtil.__clinit();
    if (Strings.isNullOrEmpty(text))
    {
      return;
    }
    let x = txtLoc.getX();
    let y = txtLoc.getY();
    graphics.setColor(Color.BLACK);
    graphics.drawString(text, (x + 1), (y + 1));
    graphics.setColor(ColorUtil.colorWithAlpha(color, 255));
    graphics.drawString(text, x, y);
  }

  static renderImageLocation(...__args) {
    if (__args.length === 5) {
      if (__args[1] instanceof Graphics2D && __args[2] instanceof LocalPoint && __args[3] instanceof BufferedImage && typeof __args[4] === 'number') return OverlayUtil.renderImageLocation$5(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Graphics2D && __args[1] instanceof Point && __args[2] instanceof BufferedImage) return OverlayUtil.renderImageLocation$3(...__args);
    }
  }

  static renderImageLocation$5(client, graphics, localPoint, image, zOffset) {
    OverlayUtil.__clinit();
    let imageLocation = Perspective.getCanvasImageLocation(client, localPoint, image, zOffset);
    if ((imageLocation != null))
    {
      OverlayUtil.renderImageLocation(graphics, imageLocation, image);
    }
  }

  static renderImageLocation$3(graphics, imgLoc, image) {
    OverlayUtil.__clinit();
    let x = imgLoc.getX();
    let y = imgLoc.getY();
    graphics.drawImage(image, x, y, null);
  }

  static renderActorOverlay(graphics, actor, text, color) {
    OverlayUtil.__clinit();
    let poly = actor.getCanvasTilePoly();
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    let textLocation = actor.getCanvasTextLocation(graphics, text, (actor.getLogicalHeight() + 40));
    if ((textLocation != null))
    {
      OverlayUtil.renderTextLocation(graphics, textLocation, text, color);
    }
  }

  static renderActorOverlayImage(graphics, actor, image, color, zOffset) {
    OverlayUtil.__clinit();
    let poly = actor.getCanvasTilePoly();
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    let imageLocation = actor.getCanvasImageLocation(image, zOffset);
    if ((imageLocation != null))
    {
      OverlayUtil.renderImageLocation(graphics, imageLocation, image);
    }
  }

  static renderTileOverlay(...__args) {
    if (__args.length === 4) {
      if (__args[0] instanceof Graphics2D && typeof __args[2] === 'string' && __args[3] instanceof Color) return OverlayUtil.renderTileOverlay$4(...__args);
    }
    if (__args.length === 5) {
      if (__args[1] instanceof Graphics2D && __args[2] instanceof LocalPoint && __args[3] instanceof BufferedImage && __args[4] instanceof Color) return OverlayUtil.renderTileOverlay$5(...__args);
    }
  }

  static renderTileOverlay$4(graphics, tileObject, text, color) {
    OverlayUtil.__clinit();
    let poly = tileObject.getCanvasTilePoly();
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    let minimapLocation = tileObject.getMinimapLocation();
    if ((minimapLocation != null))
    {
      OverlayUtil.renderMinimapLocation(graphics, minimapLocation, color);
    }
    let textLocation = tileObject.getCanvasTextLocation(graphics, text, 0);
    if ((textLocation != null))
    {
      OverlayUtil.renderTextLocation(graphics, textLocation, text, color);
    }
  }

  static renderTileOverlay$5(client, graphics, localLocation, image, color) {
    OverlayUtil.__clinit();
    let poly = Perspective.getCanvasTilePoly(client, localLocation);
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    OverlayUtil.renderImageLocation(client, graphics, localLocation, image, 0);
  }

  static renderHoverableArea(graphics, area, mousePosition, fillColor, borderColor, borderHoverColor) {
    OverlayUtil.__clinit();
    if ((area != null))
    {
      if (area.contains(mousePosition.getX(), mousePosition.getY()))
      {
        graphics.setColor(borderHoverColor);
      }
      else
      {
        graphics.setColor(borderColor);
      }
      graphics.draw(area);
      graphics.setColor(fillColor);
      graphics.fill(area);
    }
  }

  static setGraphicProperties(graphics) {
    OverlayUtil.__clinit();
    graphics.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
  }

}

