import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HeightCalc } from './HeightCalc.js';
import { Location } from './Location.js';
import { Position } from './Position.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { LocationsDefinition } from '../definitions/LocationsDefinition.js';
import { MapDefinition } from '../definitions/MapDefinition.js';

export class Region {
  static __f_X_done = false;
  static get X() {
    if (!Region.__f_X_done) { Region.__f_X_done = true; Region.__f_X = 64; }
    return Region.__f_X;
  }
  static set X(v) { Region.__f_X = v; Region.__f_X_done = true; }
  static __f_Y_done = false;
  static get Y() {
    if (!Region.__f_Y_done) { Region.__f_Y_done = true; Region.__f_Y = 64; }
    return Region.__f_Y;
  }
  static set Y(v) { Region.__f_Y = v; Region.__f_Y_done = true; }
  static __f_Z_done = false;
  static get Z() {
    if (!Region.__f_Z_done) { Region.__f_Z_done = true; Region.__f_Z = 4; }
    return Region.__f_Z;
  }
  static set Z(v) { Region.__f_Z = v; Region.__f_Z_done = true; }
  regionID = 0;
  baseX = 0;
  baseY = 0;
  tileHeights = new Int32Array(Region.Z);
  tileSettings = new Int8Array(Region.Z);
  overlayIds = new Int16Array(Region.Z);
  overlayPaths = new Int8Array(Region.Z);
  overlayRotations = new Int8Array(Region.Z);
  underlayIds = new Int16Array(Region.Z);
  locations = new ArrayList();

  static __ctorParams = {
    1: [{ type: "int" }],
    2: [{ type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(id) {
    (this.regionID = id);
    (this.baseX = (((id >> 8) & 255) << 6));
    (this.baseY = ((id & 255) << 6));
  }

  __ctor1(x, y) {
    (this.regionID = ((x << 8) | y));
    (this.baseX = (x << 6));
    (this.baseY = (y << 6));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Region.__clinitDone) return;
    Region.__clinitDone = true;
  }

  loadTerrain(map) {
    let tiles = map.getTiles();
    for (let z = 0; (z < Region.Z); (z++))
    {
      for (let x = 0; (x < Region.X); (x++))
      {
        for (let y = 0; (y < Region.Y); (y++))
        {
          let tile = tiles[z][x][y];
          if ((tile.height == null))
          {
            if ((z == 0))
            {
              (this.tileHeights[0][x][y] = ((-HeightCalc.calculate(((this.baseX + x) + 932731), ((this.baseY + y) + 556238))) * 8));
            }
            else
            {
              (this.tileHeights[z][x][y] = (this.tileHeights[(z - 1)][x][y] - 240));
            }
          }
          else
          {
            let height = tile.getHeight();
            if ((height == 1))
            {
              (height = 0);
            }
            if ((z == 0))
            {
              (this.tileHeights[0][x][y] = ((-height) * 8));
            }
            else
            {
              (this.tileHeights[z][x][y] = (this.tileHeights[(z - 1)][x][y] - (height * 8)));
            }
          }
          (this.overlayIds[z][x][y] = tile.getOverlayId());
          (this.overlayPaths[z][x][y] = tile.getOverlayPath());
          (this.overlayRotations[z][x][y] = tile.getOverlayRotation());
          (this.tileSettings[z][x][y] = tile.getSettings());
          (this.underlayIds[z][x][y] = tile.getUnderlayId());
        }
      }
    }
  }

  loadLocations(locs) {
    for (const loc of locs.getLocations())
    {
      let newLoc = new Location(loc.getId(), loc.getType(), loc.getOrientation(), new Position((this.getBaseX() + loc.getPosition().getX()), (this.getBaseY() + loc.getPosition().getY()), loc.getPosition().getZ()));
      this.locations.add(newLoc);
    }
  }

  getRegionID() {
    return this.regionID;
  }

  getBaseX() {
    return this.baseX;
  }

  getBaseY() {
    return this.baseY;
  }

  getTileHeight(z, x, y) {
    return this.tileHeights[z][x][y];
  }

  getTileSetting(z, x, y) {
    return this.tileSettings[z][x][y];
  }

  getOverlayId(z, x, y) {
    return (this.overlayIds[z][x][y] & 32767);
  }

  getOverlayPath(z, x, y) {
    return this.overlayPaths[z][x][y];
  }

  getOverlayRotation(z, x, y) {
    return this.overlayRotations[z][x][y];
  }

  getUnderlayId(z, x, y) {
    return (this.underlayIds[z][x][y] & 32767);
  }

  getLocations() {
    return this.locations;
  }

  getRegionX() {
    return (this.baseX >> 6);
  }

  getRegionY() {
    return (this.baseY >> 6);
  }

}

export const X = Region.X;
export const Y = Region.Y;
export const Z = Region.Z;

