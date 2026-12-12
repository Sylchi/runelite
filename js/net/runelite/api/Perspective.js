import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Constants } from './Constants.js';
import { Point } from './Point.js';
import { WorldView } from './WorldView.js';
import { FontMetrics } from '../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { TILE_FLAG_BRIDGE } from './Constants.js';
import { LocalPoint } from './coords/LocalPoint.js';
import { VarbitID } from './gameval/VarbitID.js';
import { RectangleUnion } from './geometry/RectangleUnion.js';
import { Shapes } from './geometry/Shapes.js';
import { SimplePolygon } from './geometry/SimplePolygon.js';
import { Jarvis } from './model/Jarvis.js';
import { Widget } from './widgets/Widget.js';
import { WidgetInfo } from './widgets/WidgetInfo.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { AABB } from './AABB.js';
import { CameraFocusableEntity } from './CameraFocusableEntity.js';
import { Client } from './Client.js';
import { Model } from './Model.js';
import { Projection } from './Projection.js';
import { SpritePixels } from './SpritePixels.js';
import { WorldEntity } from './WorldEntity.js';

export class Perspective {
  static __f_UNIT_done = false;
  static get UNIT() {
    if (!Perspective.__f_UNIT_done) { Perspective.__f_UNIT_done = true; Perspective.__f_UNIT = 0.0030679615; }
    return Perspective.__f_UNIT;
  }
  static set UNIT(v) { Perspective.__f_UNIT = v; Perspective.__f_UNIT_done = true; }
  static __f_UNIT14_done = false;
  static get UNIT14() {
    if (!Perspective.__f_UNIT14_done) { Perspective.__f_UNIT14_done = true; Perspective.__f_UNIT14 = 0.0003834951969714103; }
    return Perspective.__f_UNIT14;
  }
  static set UNIT14(v) { Perspective.__f_UNIT14 = v; Perspective.__f_UNIT14_done = true; }
  static __f_LOCAL_COORD_BITS_done = false;
  static get LOCAL_COORD_BITS() {
    if (!Perspective.__f_LOCAL_COORD_BITS_done) { Perspective.__f_LOCAL_COORD_BITS_done = true; Perspective.__f_LOCAL_COORD_BITS = 7; }
    return Perspective.__f_LOCAL_COORD_BITS;
  }
  static set LOCAL_COORD_BITS(v) { Perspective.__f_LOCAL_COORD_BITS = v; Perspective.__f_LOCAL_COORD_BITS_done = true; }
  static __f_LOCAL_TILE_SIZE_done = false;
  static get LOCAL_TILE_SIZE() {
    if (!Perspective.__f_LOCAL_TILE_SIZE_done) { Perspective.__f_LOCAL_TILE_SIZE_done = true; Perspective.__f_LOCAL_TILE_SIZE = (1 << Perspective.LOCAL_COORD_BITS); }
    return Perspective.__f_LOCAL_TILE_SIZE;
  }
  static set LOCAL_TILE_SIZE(v) { Perspective.__f_LOCAL_TILE_SIZE = v; Perspective.__f_LOCAL_TILE_SIZE_done = true; }
  static __f_LOCAL_HALF_TILE_SIZE_done = false;
  static get LOCAL_HALF_TILE_SIZE() {
    if (!Perspective.__f_LOCAL_HALF_TILE_SIZE_done) { Perspective.__f_LOCAL_HALF_TILE_SIZE_done = true; Perspective.__f_LOCAL_HALF_TILE_SIZE = (Math.trunc(Perspective.LOCAL_TILE_SIZE / 2)); }
    return Perspective.__f_LOCAL_HALF_TILE_SIZE;
  }
  static set LOCAL_HALF_TILE_SIZE(v) { Perspective.__f_LOCAL_HALF_TILE_SIZE = v; Perspective.__f_LOCAL_HALF_TILE_SIZE_done = true; }
  static __f_SCENE_SIZE_done = false;
  static get SCENE_SIZE() {
    if (!Perspective.__f_SCENE_SIZE_done) { Perspective.__f_SCENE_SIZE_done = true; Perspective.__f_SCENE_SIZE = Constants.SCENE_SIZE; }
    return Perspective.__f_SCENE_SIZE;
  }
  static set SCENE_SIZE(v) { Perspective.__f_SCENE_SIZE = v; Perspective.__f_SCENE_SIZE_done = true; }
  static __f_SINE_done = false;
  static get SINE() {
    if (!Perspective.__f_SINE_done) { Perspective.__f_SINE_done = true; Perspective.__f_SINE = new Int32Array(2048); }
    return Perspective.__f_SINE;
  }
  static set SINE(v) { Perspective.__f_SINE = v; Perspective.__f_SINE_done = true; }
  static __f_COSINE_done = false;
  static get COSINE() {
    if (!Perspective.__f_COSINE_done) { Perspective.__f_COSINE_done = true; Perspective.__f_COSINE = new Int32Array(2048); }
    return Perspective.__f_COSINE;
  }
  static set COSINE(v) { Perspective.__f_COSINE = v; Perspective.__f_COSINE_done = true; }
  static __f_SINEF_done = false;
  static get SINEF() {
    if (!Perspective.__f_SINEF_done) { Perspective.__f_SINEF_done = true; Perspective.__f_SINEF = new Float32Array(2048); }
    return Perspective.__f_SINEF;
  }
  static set SINEF(v) { Perspective.__f_SINEF = v; Perspective.__f_SINEF_done = true; }
  static __f_COSINEF_done = false;
  static get COSINEF() {
    if (!Perspective.__f_COSINEF_done) { Perspective.__f_COSINEF_done = true; Perspective.__f_COSINEF = new Float32Array(2048); }
    return Perspective.__f_COSINEF;
  }
  static set COSINEF(v) { Perspective.__f_COSINEF = v; Perspective.__f_COSINEF_done = true; }
  static __f_SINE14_done = false;
  static get SINE14() {
    if (!Perspective.__f_SINE14_done) { Perspective.__f_SINE14_done = true; Perspective.__f_SINE14 = new Int32Array(16384); }
    return Perspective.__f_SINE14;
  }
  static set SINE14(v) { Perspective.__f_SINE14 = v; Perspective.__f_SINE14_done = true; }
  static __f_COSINE14_done = false;
  static get COSINE14() {
    if (!Perspective.__f_COSINE14_done) { Perspective.__f_COSINE14_done = true; Perspective.__f_COSINE14 = new Int32Array(16384); }
    return Perspective.__f_COSINE14;
  }
  static set COSINE14(v) { Perspective.__f_COSINE14 = v; Perspective.__f_COSINE14_done = true; }
  static __f_SINEF14_done = false;
  static get SINEF14() {
    if (!Perspective.__f_SINEF14_done) { Perspective.__f_SINEF14_done = true; Perspective.__f_SINEF14 = new Float32Array(16384); }
    return Perspective.__f_SINEF14;
  }
  static set SINEF14(v) { Perspective.__f_SINEF14 = v; Perspective.__f_SINEF14_done = true; }
  static __f_COSINEF14_done = false;
  static get COSINEF14() {
    if (!Perspective.__f_COSINEF14_done) { Perspective.__f_COSINEF14_done = true; Perspective.__f_COSINEF14 = new Float32Array(16384); }
    return Perspective.__f_COSINEF14;
  }
  static set COSINEF14(v) { Perspective.__f_COSINEF14 = v; Perspective.__f_COSINEF14_done = true; }
  static __f_ESCENE_OFFSET_done = false;
  static get ESCENE_OFFSET() {
    if (!Perspective.__f_ESCENE_OFFSET_done) { Perspective.__f_ESCENE_OFFSET_done = true; Perspective.__f_ESCENE_OFFSET = (Math.trunc((Constants.EXTENDED_SCENE_SIZE - Constants.SCENE_SIZE) / 2)); }
    return Perspective.__f_ESCENE_OFFSET;
  }
  static set ESCENE_OFFSET(v) { Perspective.__f_ESCENE_OFFSET = v; Perspective.__f_ESCENE_OFFSET_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Perspective.__clinitDone) return;
    Perspective.__clinitDone = true;
    for (let i = 0; (i < 2048); (i++))
    {
      let s = Math.sin((i * Perspective.UNIT));
      let c = Math.cos((i * Perspective.UNIT));
      (Perspective.SINEF[i] = s);
      (Perspective.COSINEF[i] = c);
      (Perspective.SINE[i] = (((65536 * s)) | 0));
      (Perspective.COSINE[i] = (((65536 * c)) | 0));
    }
    for (let i = 0; (i < 16384); (i++))
    {
      let s = Math.sin((i * Perspective.UNIT14));
      let c = Math.cos((i * Perspective.UNIT14));
      (Perspective.SINEF14[i] = s);
      (Perspective.COSINEF14[i] = c);
      (Perspective.SINE14[i] = (((65536 * s)) | 0));
      (Perspective.COSINE14[i] = (((65536 * c)) | 0));
    }
  }

  static localToCanvas(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number') return Perspective.localToCanvas$3(...__args);
    }
    if (__args.length === 4) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number' && typeof __args[3] === 'number') return Perspective.localToCanvas$4(...__args);
      if (__args[0] instanceof Client && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return Perspective.localToCanvas$4(...__args);
    }
    if (__args.length === 5) {
      if (__args[0] instanceof Client && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') return Perspective.localToCanvas$5(...__args);
    }
  }

  static localToCanvas$3(client, point, plane) {
    Perspective.__clinit();
    return Perspective.localToCanvas(client, point, plane, 0);
  }

  static localToCanvas$4(client, point, plane, heightOffset) {
    Perspective.__clinit();
    if ((point.getWorldView() != WorldView.TOPLEVEL))
    {
      let wv = client.getTopLevelWorldView();
      let we = wv.worldEntities().byIndex(point.getWorldView());
      if ((we == null))
      {
        return null;
      }
      let entityLocation = we.getLocalLocation();
      let height = we.getWorldView().getTileHeight(point.getX(), point.getY(), plane);
      (height += wv.getTileHeight(entityLocation.getX(), entityLocation.getY(), wv.getPlane()));
      (height -= heightOffset);
      let subWv = we.getWorldView();
      let projection = subWv.getCanvasProjection();
      if ((projection == null))
      {
        return null;
      }
      let p = projection.project(point.getX(), height, point.getY());
      let x0 = p[0];
      let y0 = p[1];
      let z0 = p[2];
      let scale = client.getScale();
      let pointX = ((Math.trunc(client.getViewportWidth() / 2)) + (Math.trunc((x0 * scale) / z0)));
      let pointY = ((Math.trunc(client.getViewportHeight() / 2)) + (Math.trunc((y0 * scale) / z0)));
      return new Point((((pointX) | 0) + client.getViewportXOffset()), (((pointY) | 0) + client.getViewportYOffset()));
    }
    let tileHeight = Perspective.getTileHeight(client, point, plane);
    return Perspective.localToCanvas(client, point.getX(), point.getY(), (tileHeight - heightOffset));
  }

  static localToCanvas$4(client, x, y, z) {
    Perspective.__clinit();
    return (client.isGpu() ? Perspective.localToCanvasGpu(client, x, y, z) : Perspective.localToCanvasCpu(client, x, y, z));
  }

  static localToCanvas$5(client, worldId, x, y, z) {
    Perspective.__clinit();
    if ((worldId != WorldView.TOPLEVEL))
    {
      let wv = client.getTopLevelWorldView();
      let we = wv.worldEntities().byIndex(worldId);
      if ((we == null))
      {
        return null;
      }
      let subWv = we.getWorldView();
      let projection = subWv.getCanvasProjection();
      if ((projection == null))
      {
        return null;
      }
      let p = projection.project(x, z, y);
      let x0 = p[0];
      let y0 = p[1];
      let z0 = p[2];
      let scale = client.getScale();
      let pointX = ((Math.trunc(client.getViewportWidth() / 2)) + (Math.trunc((x0 * scale) / z0)));
      let pointY = ((Math.trunc(client.getViewportHeight() / 2)) + (Math.trunc((y0 * scale) / z0)));
      return new Point((((pointX) | 0) + client.getViewportXOffset()), (((pointY) | 0) + client.getViewportYOffset()));
    }
    return (client.isGpu() ? Perspective.localToCanvasGpu(client, x, y, z) : Perspective.localToCanvasCpu(client, x, y, z));
  }

  static localToCanvasCpu(client, x, y, z) {
    Perspective.__clinit();
    if (((((x >= ((-Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS)) && (y >= ((-Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))) && (x <= ((Perspective.SCENE_SIZE + Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))) && (y <= ((Perspective.SCENE_SIZE + Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))))
    {
      (x -= client.getCameraX());
      (y -= client.getCameraY());
      (z -= client.getCameraZ());
      let cameraPitch = client.getCameraPitch();
      let cameraYaw = client.getCameraYaw();
      let pitchSin = Perspective.SINE14[cameraPitch];
      let pitchCos = Perspective.COSINE14[cameraPitch];
      let yawSin = Perspective.SINE14[cameraYaw];
      let yawCos = Perspective.COSINE14[cameraYaw];
      let x1 = (((x * yawCos) + (y * yawSin)) >> 16);
      let y1 = (((y * yawCos) - (x * yawSin)) >> 16);
      let y2 = (((z * pitchCos) - (y1 * pitchSin)) >> 16);
      let z1 = (((y1 * pitchCos) + (z * pitchSin)) >> 16);
      if ((z1 >= 50))
      {
        let scale = client.getScale();
        let pointX = ((Math.trunc(client.getViewportWidth() / 2)) + (Math.trunc((x1 * scale) / z1)));
        let pointY = ((Math.trunc(client.getViewportHeight() / 2)) + (Math.trunc((y2 * scale) / z1)));
        return new Point((pointX + client.getViewportXOffset()), (pointY + client.getViewportYOffset()));
      }
    }
    return null;
  }

  static localToCanvasGpu(client, x, y, z) {
    Perspective.__clinit();
    if (((((x >= ((-Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS)) && (y >= ((-Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))) && (x <= ((Perspective.SCENE_SIZE + Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))) && (y <= ((Perspective.SCENE_SIZE + Perspective.ESCENE_OFFSET) << Perspective.LOCAL_COORD_BITS))))
    {
      let cameraPitch = client.getCameraFpPitch();
      let cameraYaw = client.getCameraFpYaw();
      let fx = (x - client.getCameraFpX());
      let fy = (y - client.getCameraFpY());
      let fz = (z - client.getCameraFpZ());
      let pitchSin = Math.sin(cameraPitch);
      let pitchCos = Math.cos(cameraPitch);
      let yawSin = Math.sin(cameraYaw);
      let yawCos = Math.cos(cameraYaw);
      let x1 = ((fx * yawCos) + (fy * yawSin));
      let y1 = ((fy * yawCos) - (fx * yawSin));
      let y2 = ((fz * pitchCos) - (y1 * pitchSin));
      let z1 = ((y1 * pitchCos) + (fz * pitchSin));
      if ((z1 >= 50))
      {
        let scale = client.getScale();
        let pointX = Math.round(((Math.trunc(client.getViewportWidth() / 2)) + (Math.trunc((x1 * scale) / z1))));
        let pointY = Math.round(((Math.trunc(client.getViewportHeight() / 2)) + (Math.trunc((y2 * scale) / z1))));
        return new Point((pointX + client.getViewportXOffset()), (pointY + client.getViewportYOffset()));
      }
    }
    return null;
  }

  static modelToCanvas(...__args) {
    if (__args.length === 11) {
      if (__args[0] instanceof Client && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number' && typeof __args[10] === 'number') return Perspective.modelToCanvas$11(...__args);
    }
    if (__args.length === 12) {
      if (__args[0] instanceof Client && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number' && typeof __args[6] === 'number' && typeof __args[7] === 'number' && typeof __args[8] === 'number' && typeof __args[9] === 'number' && typeof __args[10] === 'number' && typeof __args[11] === 'number') return Perspective.modelToCanvas$12(...__args);
    }
  }

  static modelToCanvas$11(client, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d) {
    Perspective.__clinit();
    Perspective.modelToCanvas(client, client.getTopLevelWorldView(), end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d);
  }

  static modelToCanvas$12(client, wv, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d) {
    Perspective.__clinit();
    if ((!wv.isTopLevel()))
    {
      Perspective.modelToCanvasProjection(client, wv, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d);
    }
    else
    if (client.isGpu())
    {
      Perspective.modelToCanvasGpu(client, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d);
    }
    else
    {
      Perspective.modelToCanvasCpu(client, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d);
    }
  }

  static modelToCanvasProjection(client, wv, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d) {
    Perspective.__clinit();
    let rotateSin = (Perspective.SINE[rotate] / 65536);
    let rotateCos = (Perspective.COSINE[rotate] / 65536);
    let viewportXMiddle = (Math.trunc(client.getViewportWidth() / 2));
    let viewportYMiddle = (Math.trunc(client.getViewportHeight() / 2));
    let viewportXOffset = client.getViewportXOffset();
    let viewportYOffset = client.getViewportYOffset();
    let zoom3d = client.getScale();
    let proj = wv.getCanvasProjection();
    if ((proj == null))
    {
      Arrays.fill(x2d, Integer.MIN_VALUE);
      Arrays.fill(y2d, Integer.MIN_VALUE);
      return;
    }
    for (let i = 0; (i < end); (i++))
    {
      let x = x3d[i];
      let y = y3d[i];
      let z = z3d[i];
      if ((rotate != 0))
      {
        let x0 = x;
        (x = ((x0 * rotateCos) + (y * rotateSin)));
        (y = ((y * rotateCos) - (x0 * rotateSin)));
      }
      (x += x3dCenter);
      (y += y3dCenter);
      (z += z3dCenter);
      let p = proj.project(x, z, y);
      let x1 = p[0];
      let y1 = p[1];
      let z1 = p[2];
      let viewX;
      let viewY;
      if ((z1 < 50))
      {
        (viewX = Integer.MIN_VALUE);
        (viewY = Integer.MIN_VALUE);
      }
      else
      {
        (viewX = Math.round(((viewportXMiddle + (Math.trunc((x1 * zoom3d) / z1))) + viewportXOffset)));
        (viewY = Math.round(((viewportYMiddle + (Math.trunc((y1 * zoom3d) / z1))) + viewportYOffset)));
      }
      (x2d[i] = viewX);
      (y2d[i] = viewY);
    }
  }

  static modelToCanvasGpu(client, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d) {
    Perspective.__clinit();
    let cameraPitch = client.getCameraFpPitch();
    let cameraYaw = client.getCameraFpYaw();
    let pitchSin = Math.sin(cameraPitch);
    let pitchCos = Math.cos(cameraPitch);
    let yawSin = Math.sin(cameraYaw);
    let yawCos = Math.cos(cameraYaw);
    let rotateSin = (Perspective.SINE[rotate] / 65536);
    let rotateCos = (Perspective.COSINE[rotate] / 65536);
    let cx = (x3dCenter - client.getCameraFpX());
    let cy = (y3dCenter - client.getCameraFpY());
    let cz = (z3dCenter - client.getCameraFpZ());
    let viewportXMiddle = (Math.trunc(client.getViewportWidth() / 2));
    let viewportYMiddle = (Math.trunc(client.getViewportHeight() / 2));
    let viewportXOffset = client.getViewportXOffset();
    let viewportYOffset = client.getViewportYOffset();
    let zoom3d = client.getScale();
    for (let i = 0; (i < end); (i++))
    {
      let x = x3d[i];
      let y = y3d[i];
      let z = z3d[i];
      if ((rotate != 0))
      {
        let x0 = x;
        (x = ((x0 * rotateCos) + (y * rotateSin)));
        (y = ((y * rotateCos) - (x0 * rotateSin)));
      }
      (x += cx);
      (y += cy);
      (z += cz);
      let x1 = ((x * yawCos) + (y * yawSin));
      let y1 = ((y * yawCos) - (x * yawSin));
      let y2 = ((z * pitchCos) - (y1 * pitchSin));
      let z1 = ((y1 * pitchCos) + (z * pitchSin));
      let viewX;
      let viewY;
      if ((z1 < 50))
      {
        (viewX = Integer.MIN_VALUE);
        (viewY = Integer.MIN_VALUE);
      }
      else
      {
        (viewX = Math.round(((viewportXMiddle + (Math.trunc((x1 * zoom3d) / z1))) + viewportXOffset)));
        (viewY = Math.round(((viewportYMiddle + (Math.trunc((y2 * zoom3d) / z1))) + viewportYOffset)));
      }
      (x2d[i] = viewX);
      (y2d[i] = viewY);
    }
  }

  static modelToCanvasCpu(client, end, x3dCenter, y3dCenter, z3dCenter, rotate, x3d, y3d, z3d, x2d, y2d) {
    Perspective.__clinit();
    let cameraPitch = client.getCameraPitch();
    let cameraYaw = client.getCameraYaw();
    let pitchSin = Perspective.SINEF14[cameraPitch];
    let pitchCos = Perspective.COSINEF14[cameraPitch];
    let yawSin = Perspective.SINEF14[cameraYaw];
    let yawCos = Perspective.COSINEF14[cameraYaw];
    let rotateSin = Perspective.SINEF[rotate];
    let rotateCos = Perspective.COSINEF[rotate];
    let cx = (x3dCenter - client.getCameraX());
    let cy = (y3dCenter - client.getCameraY());
    let cz = (z3dCenter - client.getCameraZ());
    let viewportXMiddle = (Math.trunc(client.getViewportWidth() / 2));
    let viewportYMiddle = (Math.trunc(client.getViewportHeight() / 2));
    let viewportXOffset = client.getViewportXOffset();
    let viewportYOffset = client.getViewportYOffset();
    let zoom3d = client.getScale();
    for (let i = 0; (i < end); (i++))
    {
      let x = x3d[i];
      let y = y3d[i];
      let z = z3d[i];
      if ((rotate != 0))
      {
        let x0 = x;
        (x = ((x0 * rotateCos) + (y * rotateSin)));
        (y = ((y * rotateCos) - (x0 * rotateSin)));
      }
      (x += cx);
      (y += cy);
      (z += cz);
      let x1 = ((x * yawCos) + (y * yawSin));
      let y1 = ((y * yawCos) - (x * yawSin));
      let y2 = ((z * pitchCos) - (y1 * pitchSin));
      let z1 = ((y1 * pitchCos) + (z * pitchSin));
      let viewX;
      let viewY;
      if ((z1 < 50))
      {
        (viewX = Integer.MIN_VALUE);
        (viewY = Integer.MIN_VALUE);
      }
      else
      {
        (viewX = ((((viewportXMiddle + (Math.trunc((x1 * zoom3d) / z1)))) | 0) + viewportXOffset));
        (viewY = ((((viewportYMiddle + (Math.trunc((y2 * zoom3d) / z1)))) | 0) + viewportYOffset));
      }
      (x2d[i] = viewX);
      (y2d[i] = viewY);
    }
  }

  static localToMinimap(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint) return Perspective.localToMinimap$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number') return Perspective.localToMinimap$3(...__args);
    }
  }

  static localToMinimap$2(client, point) {
    Perspective.__clinit();
    let r = (20 << Perspective.LOCAL_COORD_BITS);
    let s = (Math.trunc(4 / client.getMinimapZoom()));
    return Perspective.localToMinimap(client, point, (((r * s)) | 0));
  }

  static localToMinimap$3(client, point, distance) {
    Perspective.__clinit();
    if ((point.getWorldView() != WorldView.TOPLEVEL))
    {
      let toplevel = client.getTopLevelWorldView();
      let we = toplevel.worldEntities().byIndex(point.getWorldView());
      if ((we == null))
      {
        return null;
      }
      (point = we.transformToMainWorld(point));
    }
    let cameraFocus = client.getCameraFocusEntity();
    if ((cameraFocus == null))
    {
      return null;
    }
    let cameraFocusPoint = cameraFocus.getCameraFocus();
    if ((cameraFocusPoint.getWorldView() != WorldView.TOPLEVEL))
    {
      let toplevel = client.getTopLevelWorldView();
      let wv = cameraFocus.getWorldView();
      let we = toplevel.worldEntities().byIndex(wv.getId());
      if ((we != null))
      {
        (cameraFocusPoint = we.transformToMainWorld(cameraFocusPoint));
      }
    }
    let dx = (point.getX() - cameraFocusPoint.getX());
    let dy = (point.getY() - cameraFocusPoint.getY());
    if ((((dx * dx) + (dy * dy)) >= (distance * distance)))
    {
      return null;
    }
    let minimapDrawWidget;
    if (client.isResized())
    {
      if ((client.getVarbitValue(VarbitID.RESIZABLE_STONE_ARRANGEMENT) == 1))
      {
        (minimapDrawWidget = client.getWidget(WidgetInfo.RESIZABLE_MINIMAP_DRAW_AREA));
      }
      else
      {
        (minimapDrawWidget = client.getWidget(WidgetInfo.RESIZABLE_MINIMAP_STONES_DRAW_AREA));
      }
    }
    else
    {
      (minimapDrawWidget = client.getWidget(WidgetInfo.FIXED_VIEWPORT_MINIMAP_DRAW_AREA));
    }
    if (((minimapDrawWidget == null) || minimapDrawWidget.isHidden()))
    {
      return null;
    }
    let zoom = (Math.trunc(client.getMinimapZoom() / Perspective.LOCAL_TILE_SIZE));
    let x = (((dx * zoom)) | 0);
    let y = (((dy * zoom)) | 0);
    let angle = (client.getCameraYawTarget() & 16383);
    let sin = Perspective.SINE14[angle];
    let cos = Perspective.COSINE14[angle];
    let rx = (((cos * x) + (sin * y)) >> 16);
    let ry = (((sin * x) - (cos * y)) >> 16);
    let loc = minimapDrawWidget.getCanvasLocation();
    let miniMapX = ((loc.getX() + (Math.trunc(minimapDrawWidget.getWidth() / 2))) + rx);
    let miniMapY = ((loc.getY() + (Math.trunc(minimapDrawWidget.getHeight() / 2))) + ry);
    return new Point(miniMapX, miniMapY);
  }

  static getTileHeight(client, point, plane) {
    Perspective.__clinit();
    let sceneX = point.getSceneX();
    let sceneY = point.getSceneY();
    let wv = client.getWorldView(point.getWorldView());
    if ((((((wv == null) || (sceneX < 0)) || (sceneY < 0)) || (sceneX >= wv.getSizeX())) || (sceneY >= wv.getSizeY())))
    {
      return 0;
    }
    let tileSettings = wv.getTileSettings();
    let tileHeights = wv.getTileHeights();
    let z1 = plane;
    if (((plane < (Constants.MAX_Z - 1)) && ((tileSettings[1][sceneX][sceneY] & TILE_FLAG_BRIDGE) == TILE_FLAG_BRIDGE)))
    {
      (z1 = (plane + 1));
    }
    let x = (point.getX() & (Perspective.LOCAL_TILE_SIZE - 1));
    let y = (point.getY() & (Perspective.LOCAL_TILE_SIZE - 1));
    let var8 = (((x * tileHeights[z1][(sceneX + 1)][sceneY]) + ((Perspective.LOCAL_TILE_SIZE - x) * tileHeights[z1][sceneX][sceneY])) >> Perspective.LOCAL_COORD_BITS);
    let var9 = (((tileHeights[z1][sceneX][(sceneY + 1)] * (Perspective.LOCAL_TILE_SIZE - x)) + (x * tileHeights[z1][(sceneX + 1)][(sceneY + 1)])) >> Perspective.LOCAL_COORD_BITS);
    return ((((Perspective.LOCAL_TILE_SIZE - y) * var8) + (y * var9)) >> Perspective.LOCAL_COORD_BITS);
  }

  static getFootprintTileHeight(client, p, level, footprintSize) {
    Perspective.__clinit();
    let wv = client.getWorldView(p.getWorldView());
    let x = p.getX();
    let z = p.getY();
    let mapLevel = level;
    if (((level < (Constants.MAX_Z - 1)) && ((wv.getTileSettings()[1][(x >> Perspective.LOCAL_COORD_BITS)][(z >> Perspective.LOCAL_COORD_BITS)] & TILE_FLAG_BRIDGE) == TILE_FLAG_BRIDGE)))
    {
      (mapLevel = (level + 1));
    }
    if ((footprintSize == 0))
    {
      return wv.getTileHeight(x, z, mapLevel);
    }
    let halfFootprint = (Math.trunc(footprintSize / 2));
    let lx = (x - halfFootprint);
    let lz = (z - halfFootprint);
    let ux = (x + halfFootprint);
    let uz = (z + halfFootprint);
    let lsx = ((lx >> Perspective.LOCAL_COORD_BITS) + 1);
    let lsz = ((lz >> Perspective.LOCAL_COORD_BITS) + 1);
    let usx = (ux >> Perspective.LOCAL_COORD_BITS);
    let usz = (uz >> Perspective.LOCAL_COORD_BITS);
    let h = Integer.MAX_VALUE;
    for (let tx = lsx; (tx <= usx); (tx++))
    {
      for (let tz = lsz; (tz <= usz); (tz++))
      {
        (h = Math.min(h, wv.getTileHeight((tx << Perspective.LOCAL_COORD_BITS), (tz << Perspective.LOCAL_COORD_BITS), mapLevel)));
      }
    }
    (h = Math.min(h, wv.getTileHeight(x, z, mapLevel)));
    (h = Math.min(h, wv.getTileHeight((x - halfFootprint), (z - halfFootprint), mapLevel)));
    (h = Math.min(h, wv.getTileHeight((x - halfFootprint), (z + halfFootprint), mapLevel)));
    (h = Math.min(h, wv.getTileHeight((x + halfFootprint), (z - halfFootprint), mapLevel)));
    (h = Math.min(h, wv.getTileHeight((x + halfFootprint), (z + halfFootprint), mapLevel)));
    return h;
  }

  static getCanvasTilePoly(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint) return Perspective.getCanvasTilePoly$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number') return Perspective.getCanvasTilePoly$3(...__args);
    }
  }

  static getCanvasTilePoly$2(client, localLocation) {
    Perspective.__clinit();
    return Perspective.getCanvasTileAreaPoly(client, localLocation, 1);
  }

  static getCanvasTilePoly$3(client, localLocation, zOffset) {
    Perspective.__clinit();
    return Perspective.getCanvasTileAreaPoly(client, localLocation, 1, 1, (-1), zOffset);
  }

  static getCanvasTileAreaPoly(...__args) {
    if (__args.length === 3) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number') return Perspective.getCanvasTileAreaPoly$3(...__args);
    }
    if (__args.length === 6) {
      if (__args[0] instanceof Client && __args[1] instanceof LocalPoint && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && typeof __args[5] === 'number') return Perspective.getCanvasTileAreaPoly$6(...__args);
    }
  }

  static getCanvasTileAreaPoly$3(client, localLocation, size) {
    Perspective.__clinit();
    return Perspective.getCanvasTileAreaPoly(client, localLocation, size, size, (-1), 0);
  }

  static getCanvasTileAreaPoly$6(client, localLocation, sizeX, sizeY, level, heightOffset) {
    Perspective.__clinit();
    let wv = client.getWorldView(localLocation.getWorldView());
    if ((wv == null))
    {
      return null;
    }
    let offset = (wv.isTopLevel() ? Perspective.ESCENE_OFFSET : 0);
    let escene = (offset << 1);
    let msx = (localLocation.getSceneX() + offset);
    let msy = (localLocation.getSceneY() + offset);
    if (((((msx < 0) || (msy < 0)) || (msx >= (wv.getSizeX() + escene))) || (msy >= (wv.getSizeY() + escene))))
    {
      return null;
    }
    if ((level == (-1)))
    {
      (level = wv.getPlane());
    }
    let scene = wv.getScene();
    let tileSettings = scene.getExtendedTileSettings();
    let mapLevel = level;
    if (((level < (Constants.MAX_Z - 1)) && ((tileSettings[1][msx][msy] & TILE_FLAG_BRIDGE) == TILE_FLAG_BRIDGE)))
    {
      (mapLevel = (level + 1));
    }
    let swX = (localLocation.getX() - (Math.trunc((sizeX * Perspective.LOCAL_TILE_SIZE) / 2)));
    let swY = (localLocation.getY() - (Math.trunc((sizeY * Perspective.LOCAL_TILE_SIZE) / 2)));
    let neX = (localLocation.getX() + (Math.trunc((sizeX * Perspective.LOCAL_TILE_SIZE) / 2)));
    let neY = (localLocation.getY() + (Math.trunc((sizeY * Perspective.LOCAL_TILE_SIZE) / 2)));
    let seX = swX;
    let seY = neY;
    let nwX = neX;
    let nwY = swY;
    let swHeight = (wv.getTileHeight(swX, swY, mapLevel) - heightOffset);
    let nwHeight = (wv.getTileHeight(nwX, nwY, mapLevel) - heightOffset);
    let neHeight = (wv.getTileHeight(neX, neY, mapLevel) - heightOffset);
    let seHeight = (wv.getTileHeight(seX, seY, mapLevel) - heightOffset);
    let p1 = Perspective.localToCanvas(client, wv.getId(), swX, swY, swHeight);
    let p2 = Perspective.localToCanvas(client, wv.getId(), nwX, nwY, nwHeight);
    let p3 = Perspective.localToCanvas(client, wv.getId(), neX, neY, neHeight);
    let p4 = Perspective.localToCanvas(client, wv.getId(), seX, seY, seHeight);
    if (((((p1 == null) || (p2 == null)) || (p3 == null)) || (p4 == null)))
    {
      return null;
    }
    let poly = new Polygon();
    poly.addPoint(p1.getX(), p1.getY());
    poly.addPoint(p2.getX(), p2.getY());
    poly.addPoint(p3.getX(), p3.getY());
    poly.addPoint(p4.getX(), p4.getY());
    return poly;
  }

  static getCanvasTextLocation(client, graphics, localLocation, text, zOffset) {
    Perspective.__clinit();
    if ((text == null))
    {
      return null;
    }
    let wv = client.getWorldView(localLocation.getWorldView());
    if ((wv == null))
    {
      return null;
    }
    let plane = wv.getPlane();
    let p = Perspective.localToCanvas(client, localLocation, plane, zOffset);
    if ((p == null))
    {
      return null;
    }
    let fm = graphics.getFontMetrics();
    let bounds = fm.getStringBounds(text, graphics);
    let xOffset = (p.getX() - (((Math.trunc(bounds.getWidth() / 2))) | 0));
    return new Point(xOffset, p.getY());
  }

  static getCanvasImageLocation(client, localLocation, image, zOffset) {
    Perspective.__clinit();
    let wv = client.getWorldView(localLocation.getWorldView());
    if ((wv == null))
    {
      return null;
    }
    let plane = wv.getPlane();
    let p = Perspective.localToCanvas(client, localLocation, plane, zOffset);
    if ((p == null))
    {
      return null;
    }
    let xOffset = (p.getX() - (Math.trunc(image.getWidth() / 2)));
    let yOffset = (p.getY() - (Math.trunc(image.getHeight() / 2)));
    return new Point(xOffset, yOffset);
  }

  static getMiniMapImageLocation(client, localLocation, image) {
    Perspective.__clinit();
    let p = Perspective.localToMinimap(client, localLocation);
    if ((p == null))
    {
      return null;
    }
    let xOffset = (p.getX() - (Math.trunc(image.getWidth() / 2)));
    let yOffset = (p.getY() - (Math.trunc(image.getHeight() / 2)));
    return new Point(xOffset, yOffset);
  }

  static getCanvasSpriteLocation(client, localLocation, sprite, zOffset) {
    Perspective.__clinit();
    let wv = client.getWorldView(localLocation.getWorldView());
    if ((wv == null))
    {
      return null;
    }
    let plane = wv.getPlane();
    let p = Perspective.localToCanvas(client, localLocation, plane, zOffset);
    if ((p == null))
    {
      return null;
    }
    let xOffset = (p.getX() - (Math.trunc(sprite.getWidth() / 2)));
    let yOffset = (p.getY() - (Math.trunc(sprite.getHeight() / 2)));
    return new Point(xOffset, yOffset);
  }

  static getClickbox(client, wv, model, orientation, x, y, z) {
    Perspective.__clinit();
    if ((model == null))
    {
      return null;
    }
    let bounds = Perspective.calculateAABB(client, wv, model, orientation, x, y, z);
    if ((bounds == null))
    {
      return null;
    }
    if (model.useBoundingBox())
    {
      return bounds;
    }
    let bounds2d = Perspective.calculate2DBounds(client, wv, model, orientation, x, y, z);
    if ((bounds2d == null))
    {
      return null;
    }
    for (const poly of bounds2d.getShapes())
    {
      poly.intersectWithConvex(bounds);
    }
    return bounds2d;
  }

  static calculateAABB(client, wv, m, jauOrient, x, y, z) {
    Perspective.__clinit();
    let aabb = m.getAABB(jauOrient);
    let x1 = aabb.getCenterX();
    let y1 = aabb.getCenterZ();
    let z1 = aabb.getCenterY();
    let ex = aabb.getExtremeX();
    let ey = aabb.getExtremeZ();
    let ez = aabb.getExtremeY();
    let x2 = (x1 + ex);
    let y2 = (y1 + ey);
    let z2 = (z1 + ez);
    (x1 -= ex);
    (y1 -= ey);
    (z1 -= ez);
    let xa = [x1, x2, x1, x2, x1, x2, x1, x2];
    let ya = [y1, y1, y2, y2, y1, y1, y2, y2];
    let za = [z1, z1, z1, z1, z2, z2, z2, z2];
    let x2d = new Int32Array(8);
    let y2d = new Int32Array(8);
    Perspective.modelToCanvas(client, wv, 8, x, y, z, 0, xa, ya, za, x2d, y2d);
    return Jarvis.convexHull(x2d, y2d);
  }

  static calculate2DBounds(client, wv, m, jauOrient, x, y, z) {
    Perspective.__clinit();
    let x2d = new Int32Array(m.getVerticesCount());
    let y2d = new Int32Array(m.getVerticesCount());
    let faceColors3 = m.getFaceColors3();
    Perspective.modelToCanvas(client, wv, m.getVerticesCount(), x, y, z, jauOrient, m.getVerticesX(), m.getVerticesZ(), m.getVerticesY(), x2d, y2d);
    let radius = 5;
    let tris = [m.getFaceIndices1(), m.getFaceIndices2(), m.getFaceIndices3()];
    let vpX1 = client.getViewportXOffset();
    let vpY1 = client.getViewportXOffset();
    let vpX2 = (vpX1 + client.getViewportWidth());
    let vpY2 = (vpY1 + client.getViewportHeight());
    let rects = new ArrayList(m.getFaceCount());
    nextTri:
    for (let tri = 0; (tri < m.getFaceCount()); (tri++))
    {
      if ((faceColors3[tri] == (-2)))
      {
        continue;
      }
      let minX = Integer.MAX_VALUE;
      let minY = Integer.MAX_VALUE;
      let maxX = Integer.MIN_VALUE;
      let maxY = Integer.MIN_VALUE;
      for (const vertex of tris)
      {
        let idx = vertex[tri];
        let xs = x2d[idx];
        let ys = y2d[idx];
        if (((xs == Integer.MIN_VALUE) || (ys == Integer.MIN_VALUE)))
        {
          continue;
          nextTri;
        }
        if ((xs < minX))
        {
          (minX = xs);
        }
        if ((xs > maxX))
        {
          (maxX = xs);
        }
        if ((ys < minY))
        {
          (minY = ys);
        }
        if ((ys > maxY))
        {
          (maxY = ys);
        }
      }
      (minX -= radius);
      (minY -= radius);
      (maxX += radius);
      (maxY += radius);
      if (((((vpX1 > maxX) || (vpX2 < minX)) || (vpY1 > maxY)) || (vpY2 < minY)))
      {
        continue;
      }
      let r = new RectangleUnion.Rectangle(minX, minY, maxX, maxY);
      rects.add(r);
    }
    return RectangleUnion.union(rects);
  }

  static getCanvasTextMiniMapLocation(client, graphics, localLocation, text) {
    Perspective.__clinit();
    let p = Perspective.localToMinimap(client, localLocation);
    if ((p == null))
    {
      return null;
    }
    let fm = graphics.getFontMetrics();
    let bounds = fm.getStringBounds(text, graphics);
    let xOffset = (p.getX() - (((Math.trunc(bounds.getWidth() / 2))) | 0));
    let yOffset = ((p.getY() - (((Math.trunc(bounds.getHeight() / 2))) | 0)) + fm.getAscent());
    return new Point(xOffset, yOffset);
  }

}

export const LOCAL_TILE_SIZE = Perspective.LOCAL_TILE_SIZE;
export const getCanvasTilePoly = Perspective.getCanvasTilePoly;
export const SCENE_SIZE = Perspective.SCENE_SIZE;

