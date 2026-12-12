import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class CameraOverlay extends OverlayPanel {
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
    if (CameraOverlay.__clinitDone) return;
    CameraOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.getCameraPosition().isActive()))
    {
      return null;
    }
    panelComponent.setPreferredSize(new Dimension(175, 0));
    let camX = this.client.getCameraX();
    let camY = this.client.getCameraZ();
    let camZ = this.client.getCameraY();
    panelComponent.getChildren().add(LineComponent.builder().left("Camera").right(((((camX + ", ") + camY) + ", ") + camZ)).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Pitch").right(("" + this.client.getCameraPitch())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Yaw").right(("" + this.client.getCameraYaw())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Scale").right(("" + this.client.getScale())).build());
    return super.render(graphics);
  }

}

