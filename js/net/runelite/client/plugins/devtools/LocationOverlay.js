import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { CHUNK_SIZE } from '../../../api/Constants.js';
import { SCENE_SIZE } from '../../../api/Constants.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class LocationOverlay extends OverlayPanel {
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
    setPosition(OverlayPosition.TOP_LEFT);
  }

  static __clinitDone = false;
  static __clinit() {
    if (LocationOverlay.__clinitDone) return;
    LocationOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.getLocation().isActive()))
    {
      return null;
    }
    let worldPoint = this.client.getLocalPlayer().getWorldLocation();
    let localPoint = this.client.getLocalPlayer().getLocalLocation();
    if (this.client.isInInstancedRegion())
    {
      (worldPoint = WorldPoint.fromLocalInstance(this.client, localPoint));
      panelComponent.getChildren().add(LineComponent.builder().left("Instance").build());
    }
    panelComponent.getChildren().add(LineComponent.builder().left("Local").right(((localPoint.getX() + ", ") + localPoint.getY())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("World").right(((((worldPoint.getX() + ", ") + worldPoint.getY()) + ", ") + this.client.getPlane())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Scene").right(((localPoint.getSceneX() + ", ") + localPoint.getSceneY())).build());
    if (this.client.isInInstancedRegion())
    {
      let instanceTemplateChunks = this.client.getInstanceTemplateChunks();
      let z = this.client.getPlane();
      for (let cy = 0; (cy < (Math.trunc(SCENE_SIZE / CHUNK_SIZE))); (cy++))
      {
        for (let cx = 0; (cx < (Math.trunc(SCENE_SIZE / CHUNK_SIZE))); (cx++))
        {
          let chunkData = instanceTemplateChunks[z][cx][cy];
          if ((chunkData == (-1)))
          {
            continue;
          }
          let rotation = ((chunkData >> 1) & 3);
          let chunkY = ((chunkData >> 3) & 2047);
          let chunkX = ((chunkData >> 14) & 1023);
          let chunkPlane = ((chunkData >> 24) & 3);
          let myChunk = ((cx == (Math.trunc(localPoint.getSceneX() / CHUNK_SIZE))) && (cy == (Math.trunc(localPoint.getSceneY() / CHUNK_SIZE))));
          panelComponent.getChildren().add(LineComponent.builder().left("Chunk").right(((((chunkX + ", ") + chunkY) + ", ") + chunkPlane)).rightColor((myChunk ? Color.GREEN : Color.WHITE)).build());
        }
      }
    }
    else
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Base").right(((this.client.getBaseX() + ", ") + this.client.getBaseY())).build());
    }
    for (let i = 0; (i < this.client.getMapRegions().length); (i++))
    {
      let region = this.client.getMapRegions()[i];
      let mx = (region >> 8);
      let my = (region & 255);
      panelComponent.getChildren().add(LineComponent.builder().left(((i == 0) ? "Map regions" : " ")).right(((mx + ", ") + my)).rightColor(((region == worldPoint.getRegionID()) ? Color.GREEN : Color.WHITE)).build());
    }
    return super.render(graphics);
  }

}

