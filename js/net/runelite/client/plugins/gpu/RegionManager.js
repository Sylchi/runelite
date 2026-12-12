import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GpuPlugin } from './GpuPlugin.js';
import { SceneUploader } from './SceneUploader.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { Constants } from '../../../api/Constants.js';
import { Scene } from '../../../api/Scene.js';
import { Tile } from '../../../api/Tile.js';
import { Regions } from './regions/Regions.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { GpuPluginConfig } from './GpuPluginConfig.js';

export class RegionManager {
  gpuConfig;
  regions;

  static __ctorParams = {
    1: [{ type: "GpuPluginConfig", ctor: () => GpuPluginConfig }],
  };

  constructor(config) {
    (this.gpuConfig = config);
    {
      const in_ = (SceneUploader).class.getResourceAsStream("regions/regions.txt");
      try {
        (this.regions = new Regions(in_, "regions.txt"));
      }
      catch (ex)
      {
        throw new RuntimeException(ex);
      }
      finally
      {
        in_.close();
      }
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (RegionManager.__clinitDone) return;
    RegionManager.__clinitDone = true;
  }

  prepare(scene) {
    if ((scene.isInstance() || (!this.gpuConfig.hideUnrelatedMaps())))
    {
      return;
    }
    let baseX = (Math.trunc(scene.getBaseX() / 8));
    let baseY = (Math.trunc(scene.getBaseY() / 8));
    let centerX = (baseX + 6);
    let centerY = (baseY + 6);
    let centerId = this.regions.getRegionId(centerX, centerY);
    let r = (Math.trunc(Constants.EXTENDED_SCENE_SIZE / 16));
    for (let offx = (-r); (offx <= r); (offx++))
    {
      for (let offy = (-r); (offy <= r); (offy++))
      {
        let cx = (centerX + offx);
        let cy = (centerY + offy);
        let id = this.regions.getRegionId(cx, cy);
        if ((id != centerId))
        {
          RegionManager.removeZone(scene, cx, cy);
        }
      }
    }
  }

  static removeZone(scene, cx, cy) {
    RegionManager.__clinit();
    let wx = (cx * 8);
    let wy = (cy * 8);
    let sx = (wx - scene.getBaseX());
    let sy = (wy - scene.getBaseY());
    let cmsx = (sx + GpuPlugin.SCENE_OFFSET);
    let cmsy = (sy + GpuPlugin.SCENE_OFFSET);
    let tiles = scene.getExtendedTiles();
    for (let x = 0; (x < 8); (x++))
    {
      for (let y = 0; (y < 8); (y++))
      {
        let msx = (cmsx + x);
        let msy = (cmsy + y);
        if (((((msx >= 0) && (msx < Constants.EXTENDED_SCENE_SIZE)) && (msy >= 0)) && (msy < Constants.EXTENDED_SCENE_SIZE)))
        {
          for (let z = 0; (z < Constants.MAX_Z); (z++))
          {
            let tile = tiles[z][msx][msy];
            if ((tile != null))
            {
              scene.removeTile(tile);
            }
          }
        }
      }
    }
  }

}

