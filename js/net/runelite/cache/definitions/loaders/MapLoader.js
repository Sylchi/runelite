import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MapDefinition } from '../MapDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { X } from '../../region/Region.js';
import { Y } from '../../region/Region.js';
import { Z } from '../../region/Region.js';

export class MapLoader {
  static __clinitDone = false;
  static __clinit() {
    if (MapLoader.__clinitDone) return;
    MapLoader.__clinitDone = true;
  }

  load(regionX, regionY, b) {
    let map = new MapDefinition();
    map.setRegionX(regionX);
    map.setRegionY(regionY);
    this.loadTerrain(map, b);
    return map;
  }

  loadTerrain(map, buf) {
    let tiles = map.getTiles();
    let in_ = new InputStream(buf);
    for (let z = 0; (z < Z); (z++))
    {
      for (let x = 0; (x < X); (x++))
      {
        for (let y = 0; (y < Y); (y++))
        {
          let tile = (tiles[z][x][y] = new Tile());
          while (true)
          {
            let attribute = in_.readUnsignedShort();
            if ((attribute == 0))
            {
              break;
            }
            else
            if ((attribute == 1))
            {
              let height = in_.readUnsignedByte();
              (tile.height = height);
              break;
            }
            else
            if ((attribute <= 49))
            {
              (tile.attrOpcode = attribute);
              (tile.overlayId = in_.readShort());
              (tile.overlayPath = ((((Math.trunc((attribute - 2) / 4))) << 24) >> 24));
              (tile.overlayRotation = (((((attribute - 2) & 3)) << 24) >> 24));
            }
            else
            if ((attribute <= 81))
            {
              (tile.settings = ((((attribute - 49)) << 24) >> 24));
            }
            else
            {
              (tile.underlayId = ((((attribute - 81)) << 16) >> 16));
            }
          }
        }
      }
    }
  }

}

