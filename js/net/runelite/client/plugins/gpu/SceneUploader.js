import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GpuIntBuffer } from './GpuIntBuffer.js';
import { GpuPlugin } from './GpuPlugin.js';
import { ModelUploader } from './ModelUploader.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Constants } from '../../../api/Constants.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { DynamicObject } from '../../../api/DynamicObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GroundObject } from '../../../api/GroundObject.js';
import { Model } from '../../../api/Model.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { Renderable } from '../../../api/Renderable.js';
import { Scene } from '../../../api/Scene.js';
import { SceneTileModel } from '../../../api/SceneTileModel.js';
import { SceneTilePaint } from '../../../api/SceneTilePaint.js';
import { Tile } from '../../../api/Tile.js';
import { WallObject } from '../../../api/WallObject.js';
import { WorldView } from '../../../api/WorldView.js';
import { RenderCallbackManager } from '../../callback/RenderCallbackManager.js';
import { Zone } from './Zone.js';

export class SceneUploader {
  modelLocalXI = 0;
  modelLocalYI = 0;
  modelLocalZI = 0;
  u;
  u;
  renderCallbackManager;
  basex = 0;
  basex = 0;
  basex = 0;
  basex = 0;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "RenderCallbackManager", ctor: () => RenderCallbackManager }],
  };

  constructor(renderCallbackManager) {
    (this.renderCallbackManager = renderCallbackManager);
    (this.modelLocalXI = new Int32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelLocalYI = new Int32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.modelLocalZI = new Int32Array(ModelUploader.MAX_VERTEX_COUNT));
    (this.u = new Float32Array(3));
    (v = new Float32Array(3));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SceneUploader.__clinitDone) return;
    SceneUploader.__clinitDone = true;
  }

  zoneSize(...__args) {
    if (__args.length === 4) {
      if (__args[1] instanceof Zone && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.zoneSize$4(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Zone) return this.zoneSize$2(...__args);
    }
  }

  zoneSize$4(scene, zone, mzx, mzz) {
    let tiles = scene.getExtendedTiles();
    for (let z = 3; (z >= 0); (z--))
    {
      for (let xoff = 0; (xoff < 8); (xoff++))
      {
        for (let zoff = 0; (zoff < 8); (zoff++))
        {
          let t = tiles[z][((mzx << 3) + xoff)][((mzz << 3) + zoff)];
          if ((t != null))
          {
            this.zoneSize(zone, t);
          }
        }
      }
    }
  }

  zoneSize$2(z, t) {
    let paint = t.getSceneTilePaint();
    if ((paint != null))
    {
      (z.sizeO += 2);
    }
    let model = t.getSceneTileModel();
    if ((model != null))
    {
      (z.sizeO += model.getFaceX().length);
    }
    let wallObject = t.getWallObject();
    if ((wallObject != null))
    {
      this.zoneRenderableSize(z, wallObject.getRenderable1());
      this.zoneRenderableSize(z, wallObject.getRenderable2());
    }
    let decorativeObject = t.getDecorativeObject();
    if ((decorativeObject != null))
    {
      this.zoneRenderableSize(z, decorativeObject.getRenderable());
      this.zoneRenderableSize(z, decorativeObject.getRenderable2());
    }
    let groundObject = t.getGroundObject();
    if ((groundObject != null))
    {
      this.zoneRenderableSize(z, groundObject.getRenderable());
    }
    let gameObjects = t.getGameObjects();
    for (const gameObject of gameObjects)
    {
      if ((gameObject == null))
      {
        continue;
      }
      if ((!__eq(gameObject.getSceneMinLocation(), t.getSceneLocation())))
      {
        continue;
      }
      let renderable = gameObject.getRenderable();
      this.zoneRenderableSize(z, renderable);
    }
    let bridge = t.getBridge();
    if ((bridge != null))
    {
      this.zoneSize(z, bridge);
    }
  }

  uploadZone(scene, zone, mzx, mzz) {
    let roofs = scene.getRoofs();
    let roofIds = new HashSet();
    let vb = ((zone.vboO != null) ? new GpuIntBuffer(zone.vboO.vb) : null);
    let ab = ((zone.vboA != null) ? new GpuIntBuffer(zone.vboA.vb) : null);
    for (let level = 0; (level <= 3); (level++))
    {
      for (let xoff = 0; (xoff < 8); (xoff++))
      {
        for (let zoff = 0; (zoff < 8); (zoff++))
        {
          let rid = roofs[level][((mzx << 3) + xoff)][((mzz << 3) + zoff)];
          if ((rid > 0))
          {
            roofIds.add(rid);
          }
        }
      }
    }
    (zone.rids = new Int32Array(4));
    (zone.roofStart = new Int32Array(4));
    (zone.roofEnd = new Int32Array(4));
    for (let level = 0; (level <= 3); (level++))
    {
      (this.level = level);
      if ((level == 0))
      {
        this.uploadZoneLevel(scene, zone, mzx, mzz, level, false, roofIds, vb, ab);
        this.uploadZoneLevel(scene, zone, mzx, mzz, level, true, roofIds, vb, ab);
        this.uploadZoneLevel(scene, zone, mzx, mzz, 1, true, roofIds, vb, ab);
        this.uploadZoneLevel(scene, zone, mzx, mzz, 2, true, roofIds, vb, ab);
        this.uploadZoneLevel(scene, zone, mzx, mzz, 3, true, roofIds, vb, ab);
      }
      else
      {
        this.uploadZoneLevel(scene, zone, mzx, mzz, level, false, roofIds, vb, ab);
      }
      if ((zone.vboO != null))
      {
        let pos = zone.vboO.vb.position();
        (zone.levelOffsets[level] = pos);
      }
    }
  }

  uploadZoneLevel(scene, zone, mzx, mzz, level, visbelow, roofIds, vb, ab) {
    let ridx = 0;
    for (const id of roofIds)
    {
      let pos = ((zone.vboO != null) ? zone.vboO.vb.position() : 0);
      this.uploadZoneLevelRoof(scene, zone, mzx, mzz, level, id, visbelow, vb, ab);
      let endpos = ((zone.vboO != null) ? zone.vboO.vb.position() : 0);
      if ((endpos > pos))
      {
        (zone.rids[level][ridx] = id);
        (zone.roofStart[level][ridx] = pos);
        (zone.roofEnd[level][ridx] = endpos);
        (ridx++);
      }
    }
    this.uploadZoneLevelRoof(scene, zone, mzx, mzz, level, 0, visbelow, vb, ab);
  }

  uploadZoneLevelRoof(scene, zone, mzx, mzz, level, roofId, visbelow, vb, ab) {
    let settings = scene.getExtendedTileSettings();
    let roofs = scene.getRoofs();
    let tiles = scene.getExtendedTiles();
    let offset = ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? (GpuPlugin.SCENE_OFFSET >> 3) : 0);
    (this.basex = ((mzx - offset) << 10));
    (this.basez = ((mzz - offset) << 10));
    for (let xoff = 0; (xoff < 8); (xoff++))
    {
      for (let zoff = 0; (zoff < 8); (zoff++))
      {
        let msx = ((mzx << 3) + xoff);
        let msz = ((mzz << 3) + zoff);
        let isbridge = ((settings[1][msx][msz] & Constants.TILE_FLAG_BRIDGE) != 0);
        let maplevel = level;
        if (isbridge)
        {
          (maplevel++);
        }
        let isvisbelow = ((maplevel <= 3) && ((settings[maplevel][msx][msz] & Constants.TILE_FLAG_VIS_BELOW) != 0));
        if ((isvisbelow != visbelow))
        {
          continue;
        }
        let rid;
        if ((isvisbelow || (maplevel == 0)))
        {
          (rid = 0);
        }
        else
        {
          (rid = roofs[(maplevel - 1)][msx][msz]);
        }
        if ((rid == roofId))
        {
          let t = tiles[level][msx][msz];
          if ((t != null))
          {
            (this.rid = rid);
            this.uploadZoneTile(scene, zone, t, vb, ab);
          }
        }
      }
    }
  }

  uploadZoneTile(scene, zone, t, vertexBuffer, ab) {
    let len = 0;
    let drawTile = this.renderCallbackManager.drawTile(scene, t);
    let paint = t.getSceneTilePaint();
    if (((paint != null) && drawTile))
    {
      let tilePoint = t.getSceneLocation();
      (len = this.upload(scene, paint, t.getRenderLevel(), tilePoint.getX(), tilePoint.getY(), vertexBuffer, ((tilePoint.getX() * 128) - this.basex), ((tilePoint.getY() * 128) - basez)));
    }
    let model = t.getSceneTileModel();
    if (((model != null) && drawTile))
    {
      let tilePoint = t.getSceneLocation();
      (len += this.upload(model, (tilePoint.getX() << 7), (tilePoint.getY() << 7), vertexBuffer));
    }
    let wallObject = t.getWallObject();
    if (((wallObject != null) && this.renderCallbackManager.drawObject(scene, wallObject)))
    {
      let renderable1 = wallObject.getRenderable1();
      this.uploadZoneRenderable(renderable1, zone, 0, wallObject.getX(), wallObject.getZ(), wallObject.getY(), (-1), (-1), (-1), (-1), wallObject.getId(), vertexBuffer, ab);
      let renderable2 = wallObject.getRenderable2();
      this.uploadZoneRenderable(renderable2, zone, 0, wallObject.getX(), wallObject.getZ(), wallObject.getY(), (-1), (-1), (-1), (-1), wallObject.getId(), vertexBuffer, ab);
    }
    let decorativeObject = t.getDecorativeObject();
    if (((decorativeObject != null) && this.renderCallbackManager.drawObject(scene, decorativeObject)))
    {
      let renderable = decorativeObject.getRenderable();
      this.uploadZoneRenderable(renderable, zone, 0, (decorativeObject.getX() + decorativeObject.getXOffset()), decorativeObject.getZ(), (decorativeObject.getY() + decorativeObject.getYOffset()), (-1), (-1), (-1), (-1), decorativeObject.getId(), vertexBuffer, ab);
      let renderable2 = decorativeObject.getRenderable2();
      this.uploadZoneRenderable(renderable2, zone, 0, (decorativeObject.getX() + decorativeObject.getXOffset2()), decorativeObject.getZ(), (decorativeObject.getY() + decorativeObject.getYOffset2()), (-1), (-1), (-1), (-1), decorativeObject.getId(), vertexBuffer, ab);
    }
    let groundObject = t.getGroundObject();
    if (((groundObject != null) && this.renderCallbackManager.drawObject(scene, groundObject)))
    {
      let renderable = groundObject.getRenderable();
      this.uploadZoneRenderable(renderable, zone, 0, groundObject.getX(), groundObject.getZ(), groundObject.getY(), (-1), (-1), (-1), (-1), groundObject.getId(), vertexBuffer, ab);
    }
    let gameObjects = t.getGameObjects();
    for (const gameObject of gameObjects)
    {
      if ((gameObject == null))
      {
        continue;
      }
      let min = gameObject.getSceneMinLocation();
      let max = gameObject.getSceneMaxLocation();
      if ((!__eq(min, t.getSceneLocation())))
      {
        continue;
      }
      if ((!this.renderCallbackManager.drawObject(scene, gameObject)))
      {
        continue;
      }
      let renderable = gameObject.getRenderable();
      this.uploadZoneRenderable(renderable, zone, gameObject.getModelOrientation(), gameObject.getX(), gameObject.getZ(), gameObject.getY(), min.getX(), min.getY(), max.getX(), max.getY(), gameObject.getId(), vertexBuffer, ab);
    }
    let bridge = t.getBridge();
    if ((bridge != null))
    {
      (len += this.uploadZoneTile(scene, zone, bridge, vertexBuffer, ab));
    }
    return len;
  }

  zoneRenderableSize(z, r) {
    let m = null;
    if ((r instanceof Model))
    {
      (m = r);
    }
    else
    if ((r instanceof DynamicObject))
    {
      (m = r.getModelZbuf());
    }
    if ((m == null))
    {
      return;
    }
    let transparencies = m.getFaceTransparencies();
    let faceCount = m.getFaceCount();
    if ((transparencies != null))
    {
      for (let face = 0; (face < faceCount); (face++))
      {
        let alpha = (transparencies[face] != 0);
        if (alpha)
        {
          (z.sizeA++);
        }
        else
        {
          (z.sizeO++);
        }
      }
      return;
    }
    (z.sizeO += faceCount);
  }

  uploadZoneRenderable(r, zone, orient, x, y, z, lx, lz, ux, uz, id, vb, ab) {
    let pos = ((zone.vboA != null) ? zone.vboA.vb.position() : 0);
    let model = null;
    if ((r instanceof Model))
    {
      (model = r);
      this.uploadStaticModel(model, orient, (x - this.basex), y, (z - basez), vb, ab);
    }
    else
    if ((r instanceof DynamicObject))
    {
      (model = r.getModelZbuf());
      if ((model != null))
      {
        this.uploadStaticModel(model, orient, (x - this.basex), y, (z - basez), vb, ab);
      }
    }
    let endpos = ((zone.vboA != null) ? zone.vboA.vb.position() : 0);
    if ((endpos > pos))
    {
      (model != null);
      if ((lx > (-1)))
      {
        (lx -= (this.basex >> 7));
        (lz -= (basez >> 7));
        (ux -= (this.basex >> 7));
        (uz -= (basez >> 7));
        (lx >= 0);
        (lz >= 0);
        (ux < 25);
        (uz < 25);
      }
      zone.addAlphaModel(zone.glVaoA, model, pos, endpos, (x - this.basex), y, (z - basez), lx, lz, ux, uz, rid, level, id);
    }
  }

  upload(...__args) {
    if (__args.length === 8) {
      if (typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number' && __args[5] instanceof GpuIntBuffer && typeof __args[6] === 'number' && typeof __args[7] === 'number') return this.upload$8(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && __args[3] instanceof GpuIntBuffer) return this.upload$4(...__args);
    }
  }

  upload$8(scene, tile, tileZ, tileX, tileY, vertexBuffer, lx, lz) {
    (tileX += ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? GpuPlugin.SCENE_OFFSET : 0));
    (tileY += ((scene.getWorldViewId() == WorldView.TOPLEVEL) ? GpuPlugin.SCENE_OFFSET : 0));
    let tileHeights = scene.getTileHeights();
    let swHeight = tileHeights[tileZ][tileX][tileY];
    let seHeight = tileHeights[tileZ][(tileX + 1)][tileY];
    let neHeight = tileHeights[tileZ][(tileX + 1)][(tileY + 1)];
    let nwHeight = tileHeights[tileZ][tileX][(tileY + 1)];
    let swColor = tile.getSwColor();
    let seColor = tile.getSeColor();
    let neColor = tile.getNeColor();
    let nwColor = tile.getNwColor();
    if ((neColor == 12345678))
    {
      return 0;
    }
    let lx0 = lx;
    let ly0 = swHeight;
    let lz0 = lz;
    let hsl0 = swColor;
    let lx1 = (lx + Perspective.LOCAL_TILE_SIZE);
    let ly1 = seHeight;
    let lz1 = lz;
    let hsl1 = seColor;
    let lx2 = (lx + Perspective.LOCAL_TILE_SIZE);
    let ly2 = neHeight;
    let lz2 = (lz + Perspective.LOCAL_TILE_SIZE);
    let hsl2 = neColor;
    let lx3 = lx;
    let ly3 = nwHeight;
    let lz3 = (lz + Perspective.LOCAL_TILE_SIZE);
    let hsl3 = nwColor;
    let tex = (tile.getTexture() + 1);
    vertexBuffer.put22224(lx2, ly2, lz2, hsl2);
    vertexBuffer.put2222(tex, 256, 256, 0);
    vertexBuffer.put22224(lx3, ly3, lz3, hsl3);
    vertexBuffer.put2222(tex, 0, 256, 0);
    vertexBuffer.put22224(lx1, ly1, lz1, hsl1);
    vertexBuffer.put2222(tex, 256, 0, 0);
    vertexBuffer.put22224(lx0, ly0, lz0, hsl0);
    vertexBuffer.put2222(tex, 0, 0, 0);
    vertexBuffer.put22224(lx1, ly1, lz1, hsl1);
    vertexBuffer.put2222(tex, 256, 0, 0);
    vertexBuffer.put22224(lx3, ly3, lz3, hsl3);
    vertexBuffer.put2222(tex, 0, 256, 0);
    return 6;
  }

  upload$4(sceneTileModel, lx, lz, vertexBuffer) {
    let faceX = sceneTileModel.getFaceX();
    let faceY = sceneTileModel.getFaceY();
    let faceZ = sceneTileModel.getFaceZ();
    let vertexX = sceneTileModel.getVertexX();
    let vertexY = sceneTileModel.getVertexY();
    let vertexZ = sceneTileModel.getVertexZ();
    let triangleColorA = sceneTileModel.getTriangleColorA();
    let triangleColorB = sceneTileModel.getTriangleColorB();
    let triangleColorC = sceneTileModel.getTriangleColorC();
    let triangleTextures = sceneTileModel.getTriangleTextureId();
    let faceCount = faceX.length;
    let cnt = 0;
    for (let i = 0; (i < faceCount); (i++))
    {
      let vertex0 = faceX[i];
      let vertex1 = faceY[i];
      let vertex2 = faceZ[i];
      let hsl0 = triangleColorA[i];
      let hsl1 = triangleColorB[i];
      let hsl2 = triangleColorC[i];
      if ((hsl0 == 12345678))
      {
        continue;
      }
      (cnt += 3);
      let lx0 = (vertexX[vertex0] - this.basex);
      let ly0 = vertexY[vertex0];
      let lz0 = (vertexZ[vertex0] - basez);
      let lx1 = (vertexX[vertex1] - this.basex);
      let ly1 = vertexY[vertex1];
      let lz1 = (vertexZ[vertex1] - basez);
      let lx2 = (vertexX[vertex2] - this.basex);
      let ly2 = vertexY[vertex2];
      let lz2 = (vertexZ[vertex2] - basez);
      let tex = ((triangleTextures != null) ? (triangleTextures[i] + 1) : 0);
      vertexBuffer.put22224(lx0, ly0, lz0, hsl0);
      vertexBuffer.put2222(tex, ((((vertexX[vertex0] - lx) * 2)) | 0), ((((vertexZ[vertex0] - lz) * 2)) | 0), 0);
      vertexBuffer.put22224(lx1, ly1, lz1, hsl1);
      vertexBuffer.put2222(tex, ((((vertexX[vertex1] - lx) * 2)) | 0), ((((vertexZ[vertex1] - lz) * 2)) | 0), 0);
      vertexBuffer.put22224(lx2, ly2, lz2, hsl2);
      vertexBuffer.put2222(tex, ((((vertexX[vertex2] - lx) * 2)) | 0), ((((vertexZ[vertex2] - lz) * 2)) | 0), 0);
    }
    return cnt;
  }

  uploadStaticModel(model, orient, x, y, z, vb, ab) {
    let vertexCount = model.getVerticesCount();
    let triangleCount = model.getFaceCount();
    let vertexX = model.getVerticesX();
    let vertexY = model.getVerticesY();
    let vertexZ = model.getVerticesZ();
    let indices1 = model.getFaceIndices1();
    let indices2 = model.getFaceIndices2();
    let indices3 = model.getFaceIndices3();
    let color1s = model.getFaceColors1();
    let color2s = model.getFaceColors2();
    let color3s = model.getFaceColors3();
    let faceTextures = model.getFaceTextures();
    let transparencies = model.getFaceTransparencies();
    let bias = model.getFaceBias();
    let orientSin = 0;
    let orientCos = 0;
    if ((orient != 0))
    {
      (orientSin = Perspective.SINE[orient]);
      (orientCos = Perspective.COSINE[orient]);
    }
    for (let v = 0; (v < vertexCount); (v++))
    {
      let vx = ((vertexX[v]) | 0);
      let vy = ((vertexY[v]) | 0);
      let vz = ((vertexZ[v]) | 0);
      if ((orient != 0))
      {
        let x0 = vx;
        (vx = (((vz * orientSin) + (x0 * orientCos)) >> 16));
        (vz = (((vz * orientCos) - (x0 * orientSin)) >> 16));
      }
      (vx += x);
      (vy += y);
      (vz += z);
      (this.modelLocalXI[v] = vx);
      (this.modelLocalYI[v] = vy);
      (this.modelLocalZI[v] = vz);
    }
    let len = 0;
    for (let face = 0; (face < triangleCount); (face++))
    {
      let color1 = color1s[face];
      let color2 = color2s[face];
      let color3 = color3s[face];
      let alpha = ((transparencies != null) && (transparencies[face] != 0));
      if ((color3 == (-1)))
      {
        (color2 = (color3 = color1));
      }
      else
      if ((color3 == (-2)))
      {
        continue;
      }
      let triangleA = indices1[face];
      let triangleB = indices2[face];
      let triangleC = indices3[face];
      let vx1 = this.modelLocalXI[triangleA];
      let vy1 = this.modelLocalYI[triangleA];
      let vz1 = this.modelLocalZI[triangleA];
      let vx2 = this.modelLocalXI[triangleB];
      let vy2 = this.modelLocalYI[triangleB];
      let vz2 = this.modelLocalZI[triangleB];
      let vx3 = this.modelLocalXI[triangleC];
      let vy3 = this.modelLocalYI[triangleC];
      let vz3 = this.modelLocalZI[triangleC];
      ModelUploader.computeFaceUvs(model, face, 0, 0, 0, false, this.u, v);
      let su0 = (((this.u[0] * 256)) | 0);
      let sv0 = (((v[0] * 256)) | 0);
      let su1 = (((this.u[1] * 256)) | 0);
      let sv1 = (((v[1] * 256)) | 0);
      let su2 = (((this.u[2] * 256)) | 0);
      let sv2 = (((v[2] * 256)) | 0);
      let alphaBias = 0;
      (alphaBias |= ((transparencies != null) ? ((transparencies[face] & 255) << 24) : 0));
      (alphaBias |= ((bias != null) ? ((bias[face] & 255) << 16) : 0));
      let texture = ((faceTextures != null) ? (faceTextures[face] + 1) : 0);
      let buf = (alpha ? ab : vb);
      buf.put22224(vx1, vy1, vz1, (alphaBias | color1));
      buf.put2222(texture, su0, sv0, 0);
      buf.put22224(vx2, vy2, vz2, (alphaBias | color2));
      buf.put2222(texture, su1, sv1, 0);
      buf.put22224(vx3, vy3, vz3, (alphaBias | color3));
      buf.put2222(texture, su2, sv2, 0);
      (len += 3);
    }
    return len;
  }

}

