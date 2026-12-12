import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldArea } from './WorldArea.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../Client.js';
import { CHUNK_SIZE } from '../Constants.js';
import { REGION_SIZE } from '../Constants.js';
import { SCENE_SIZE } from '../Constants.js';
import { Perspective } from '../Perspective.js';
import { Scene } from '../Scene.js';
import { WorldView } from '../WorldView.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { LocalPoint } from './LocalPoint.js';

export class WorldPoint {
  static __f_REGION_MIRRORS_done = false;
  static get REGION_MIRRORS() {
    if (!WorldPoint.__f_REGION_MIRRORS_done) { WorldPoint.__f_REGION_MIRRORS_done = true; WorldPoint.__f_REGION_MIRRORS = [12894, 8755, 12895, 8756, 13150, 9011, 13151, 9012]; }
    return WorldPoint.__f_REGION_MIRRORS;
  }
  static set REGION_MIRRORS(v) { WorldPoint.__f_REGION_MIRRORS = v; WorldPoint.__f_REGION_MIRRORS_done = true; }
  x = 0;
  y = 0;
  plane = 0;

  static __clinitDone = false;
  static __clinit() {
    if (WorldPoint.__clinitDone) return;
    WorldPoint.__clinitDone = true;
  }

  dx(dx) {
    return new WorldPoint((this.x + dx), this.y, this.plane);
  }

  dy(dy) {
    return new WorldPoint(this.x, (this.y + dy), this.plane);
  }

  dz(dz) {
    return new WorldPoint(this.x, this.y, (this.plane + dz));
  }

  isInScene(...__args) {
    if (__args.length === 3) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.isInScene$3(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.isInScene$3(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.isInScene$3(...__args);
    }
    if (__args.length === 1) {
      return this.isInScene$1(...__args);
    }
  }

  static isInScene$3(scene, x, y) {
    WorldPoint.__clinit();
    let baseX = scene.getBaseX();
    let baseY = scene.getBaseY();
    let maxX = (baseX + Perspective.SCENE_SIZE);
    let maxY = (baseY + Perspective.SCENE_SIZE);
    return ((((x >= baseX) && (x < maxX)) && (y >= baseY)) && (y < maxY));
  }

  static isInScene$3(client, x, y) {
    WorldPoint.__clinit();
    return WorldPoint.isInScene(client.getTopLevelWorldView(), x, y);
  }

  static isInScene$3(wv, x, y) {
    WorldPoint.__clinit();
    let baseX = wv.getBaseX();
    let baseY = wv.getBaseY();
    let maxX = (baseX + wv.getSizeX());
    let maxY = (baseY + wv.getSizeY());
    return ((((x >= baseX) && (x < maxX)) && (y >= baseY)) && (y < maxY));
  }

  isInScene$1(client) {
    return ((client.getPlane() == this.plane) && WorldPoint.isInScene(client, this.x, this.y));
  }

  static fromLocal(...__args) {
    if (__args.length === 2) {
      if (__args[1] instanceof LocalPoint) return WorldPoint.fromLocal$2(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromLocal$4(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromLocal$4(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromLocal$4(...__args);
    }
  }

  static fromLocal$2(client, local) {
    WorldPoint.__clinit();
    let wv = client.getWorldView(local.getWorldView());
    return WorldPoint.fromLocal(wv, local.getX(), local.getY(), wv.getPlane());
  }

  static fromLocal$4(wv, x, y, plane) {
    WorldPoint.__clinit();
    return new WorldPoint(((x >> Perspective.LOCAL_COORD_BITS) + wv.getBaseX()), ((y >> Perspective.LOCAL_COORD_BITS) + wv.getBaseY()), plane);
  }

  static fromLocal$4(scene, x, y, plane) {
    WorldPoint.__clinit();
    return new WorldPoint(((x >> Perspective.LOCAL_COORD_BITS) + scene.getBaseX()), ((y >> Perspective.LOCAL_COORD_BITS) + scene.getBaseY()), plane);
  }

  static fromLocal$4(client, x, y, plane) {
    WorldPoint.__clinit();
    return WorldPoint.fromLocal(client.getTopLevelWorldView(), x, y, plane);
  }

  static fromLocalInstance(...__args) {
    if (__args.length === 2) {
      if (__args[1] instanceof LocalPoint) return WorldPoint.fromLocalInstance$2(...__args);
    }
    if (__args.length === 3) {
      if (__args[1] instanceof LocalPoint && typeof __args[2] === 'number') return WorldPoint.fromLocalInstance$3(...__args);
      if (__args[1] instanceof LocalPoint && typeof __args[2] === 'number') return WorldPoint.fromLocalInstance$3(...__args);
      if (__args[1] instanceof LocalPoint && typeof __args[2] === 'number') return WorldPoint.fromLocalInstance$3(...__args);
    }
  }

  static fromLocalInstance$2(client, localPoint) {
    WorldPoint.__clinit();
    let wv = client.getWorldView(localPoint.getWorldView());
    return WorldPoint.fromLocalInstance(client, localPoint, wv.getPlane());
  }

  static fromLocalInstance$3(client, localPoint, plane) {
    WorldPoint.__clinit();
    let wv = client.getWorldView(localPoint.getWorldView());
    if (wv.isInstance())
    {
      return WorldPoint.fromLocalInstance(wv.getInstanceTemplateChunks(), localPoint, plane);
    }
    else
    {
      return WorldPoint.fromLocal(client, localPoint.getX(), localPoint.getY(), plane);
    }
  }

  static fromLocalInstance$3(scene, localPoint, plane) {
    WorldPoint.__clinit();
    if (scene.isInstance())
    {
      return WorldPoint.fromLocalInstance(scene.getInstanceTemplateChunks(), localPoint, plane);
    }
    else
    {
      return WorldPoint.fromLocal(scene, localPoint.getX(), localPoint.getY(), plane);
    }
  }

  static fromLocalInstance$3(instanceTemplateChunks, localPoint, plane) {
    WorldPoint.__clinit();
    let sceneX = localPoint.getSceneX();
    let sceneY = localPoint.getSceneY();
    let chunkX = (Math.trunc(sceneX / CHUNK_SIZE));
    let chunkY = (Math.trunc(sceneY / CHUNK_SIZE));
    let templateChunk = (-1);
    if (((((chunkX >= 0) && (chunkX < (Math.trunc(SCENE_SIZE / CHUNK_SIZE)))) && (chunkY >= 0)) && (chunkY < (Math.trunc(SCENE_SIZE / CHUNK_SIZE)))))
    {
      (templateChunk = instanceTemplateChunks[plane][chunkX][chunkY]);
    }
    let rotation = ((templateChunk >> 1) & 3);
    let templateChunkY = (((templateChunk >> 3) & 2047) * CHUNK_SIZE);
    let templateChunkX = (((templateChunk >> 14) & 1023) * CHUNK_SIZE);
    let templateChunkPlane = ((templateChunk >> 24) & 3);
    let x = (templateChunkX + (sceneX & (CHUNK_SIZE - 1)));
    let y = (templateChunkY + (sceneY & (CHUNK_SIZE - 1)));
    return WorldPoint.rotate(new WorldPoint(x, y, templateChunkPlane), (4 - rotation));
  }

  static toLocalInstance(...__args) {
    if (__args.length === 2) {
      return WorldPoint.toLocalInstance$2(...__args);
      return WorldPoint.toLocalInstance$2(...__args);
      return WorldPoint.toLocalInstance$2(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number') return WorldPoint.toLocalInstance$4(...__args);
    }
  }

  static toLocalInstance$2(client, worldPoint) {
    WorldPoint.__clinit();
    return WorldPoint.toLocalInstance(client.getTopLevelWorldView(), worldPoint);
  }

  static toLocalInstance$2(wv, worldPoint) {
    WorldPoint.__clinit();
    if (wv.isInstance())
    {
      return WorldPoint.toLocalInstance(wv.getInstanceTemplateChunks(), wv.getBaseX(), wv.getBaseY(), worldPoint);
    }
    else
    if (wv.contains(worldPoint))
    {
      return Collections.singleton(worldPoint);
    }
    else
    {
      return Collections.emptyList();
    }
  }

  static toLocalInstance$2(scene, worldPoint) {
    WorldPoint.__clinit();
    if (scene.isInstance())
    {
      return WorldPoint.toLocalInstance(scene.getInstanceTemplateChunks(), scene.getBaseX(), scene.getBaseY(), worldPoint);
    }
    else
    if (WorldPoint.isInScene(scene, worldPoint.getX(), worldPoint.getY()))
    {
      return Collections.singleton(worldPoint);
    }
    else
    {
      return Collections.emptyList();
    }
  }

  static toLocalInstance$4(instanceTemplateChunks, baseX, baseY, worldPoint) {
    WorldPoint.__clinit();
    let worldPoints = new ArrayList();
    for (let z = 0; (z < instanceTemplateChunks.length); (z++))
    {
      for (let x = 0; (x < instanceTemplateChunks[z].length); (x++))
      {
        for (let y = 0; (y < instanceTemplateChunks[z][x].length); (y++))
        {
          let chunkData = instanceTemplateChunks[z][x][y];
          let rotation = ((chunkData >> 1) & 3);
          let templateChunkY = (((chunkData >> 3) & 2047) * CHUNK_SIZE);
          let templateChunkX = (((chunkData >> 14) & 1023) * CHUNK_SIZE);
          let plane = ((chunkData >> 24) & 3);
          if ((((((worldPoint.getX() >= templateChunkX) && (worldPoint.getX() < (templateChunkX + CHUNK_SIZE))) && (worldPoint.getY() >= templateChunkY)) && (worldPoint.getY() < (templateChunkY + CHUNK_SIZE))) && (plane == worldPoint.getPlane())))
          {
            let p = new WorldPoint(((baseX + (x * CHUNK_SIZE)) + (worldPoint.getX() & (CHUNK_SIZE - 1))), ((baseY + (y * CHUNK_SIZE)) + (worldPoint.getY() & (CHUNK_SIZE - 1))), z);
            (p = WorldPoint.rotate(p, rotation));
            worldPoints.add(p);
          }
        }
      }
    }
    return worldPoints;
  }

  static rotate(point, rotation) {
    WorldPoint.__clinit();
    let chunkX = (point.getX() & (~(CHUNK_SIZE - 1)));
    let chunkY = (point.getY() & (~(CHUNK_SIZE - 1)));
    let x = (point.getX() & (CHUNK_SIZE - 1));
    let y = (point.getY() & (CHUNK_SIZE - 1));
    switch (rotation) {
      case 1:
      case 2:
      case 3:
    }
    return point;
  }

  distanceTo(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof WorldArea) return this.distanceTo$1(...__args);
      return this.distanceTo$1(...__args);
    }
  }

  distanceTo$1(other) {
    return this.toWorldArea().distanceTo(other);
  }

  distanceTo$1(other) {
    if ((other.plane != this.plane))
    {
      return Integer.MAX_VALUE;
    }
    return this.distanceTo2D(other);
  }

  distanceTo2D(other) {
    return Math.max(Math.abs((getX() - other.getX())), Math.abs((getY() - other.getY())));
  }

  static fromScene(...__args) {
    if (__args.length === 4) {
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromScene$4(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromScene$4(...__args);
      if (typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return WorldPoint.fromScene$4(...__args);
    }
  }

  static fromScene$4(client, x, y, plane) {
    WorldPoint.__clinit();
    return WorldPoint.fromScene(client.getTopLevelWorldView(), x, y, plane);
  }

  static fromScene$4(wv, x, y, plane) {
    WorldPoint.__clinit();
    return new WorldPoint((x + wv.getBaseX()), (y + wv.getBaseY()), plane);
  }

  static fromScene$4(scene, x, y, plane) {
    WorldPoint.__clinit();
    return new WorldPoint((x + scene.getBaseX()), (y + scene.getBaseY()), plane);
  }

  getRegionID() {
    return (((this.x >> 6) << 8) | (this.y >> 6));
  }

  static fromRegion(regionId, regionX, regionY, plane) {
    WorldPoint.__clinit();
    return new WorldPoint((((regionId >>> 8) << 6) + regionX), (((regionId & 255) << 6) + regionY), plane);
  }

  getRegionX() {
    return WorldPoint.getRegionOffset(this.x);
  }

  getRegionY() {
    return WorldPoint.getRegionOffset(this.y);
  }

  static getRegionOffset(position) {
    WorldPoint.__clinit();
    return (position & (REGION_SIZE - 1));
  }

  static getMirrorPoint(worldPoint, toOverworld) {
    WorldPoint.__clinit();
    let region = worldPoint.getRegionID();
    for (let i = 0; (i < WorldPoint.REGION_MIRRORS.length); (i += 2))
    {
      let real = WorldPoint.REGION_MIRRORS[i];
      let overworld = WorldPoint.REGION_MIRRORS[(i + 1)];
      if ((region == (toOverworld ? real : overworld)))
      {
        return WorldPoint.fromRegion((toOverworld ? overworld : real), worldPoint.getRegionX(), worldPoint.getRegionY(), worldPoint.getPlane());
      }
    }
    return worldPoint;
  }

  isInArea(worldAreas) {
    for (const area of worldAreas)
    {
      if (area.contains(this))
      {
        return true;
      }
    }
    return false;
  }

  isInArea2D(worldAreas) {
    for (const area of worldAreas)
    {
      if (area.contains2D(this))
      {
        return true;
      }
    }
    return false;
  }

  toWorldArea() {
    return new WorldArea(this, 1, 1);
  }

  static fromCoord(c) {
    WorldPoint.__clinit();
    return new WorldPoint(((c >>> 14) & 16383), (c & 16383), ((c >>> 28) & 3));
  }

}

