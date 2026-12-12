import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';

export class OverlayOrigin {
  static AUTO = Object.assign(new OverlayOrigin(), { __enumName: "AUTO" });
  static MANUAL = Object.assign(new OverlayOrigin(), { __enumName: "MANUAL" });
  static SIDEPANEL = Object.assign(new OverlayOrigin(), { __enumName: "SIDEPANEL" });
  static CHATBOX = Object.assign(new OverlayOrigin(), { __enumName: "CHATBOX" });
  static MINIMAP = Object.assign(new OverlayOrigin(), { __enumName: "MINIMAP" });
  name() { return this.__enumName; }
  static values() { return [OverlayOrigin.AUTO, OverlayOrigin.MANUAL, OverlayOrigin.SIDEPANEL, OverlayOrigin.CHATBOX, OverlayOrigin.MINIMAP]; }

  coord = new Point();

  static __clinitDone = false;
  static __clinit() {
    if (OverlayOrigin.__clinitDone) return;
    OverlayOrigin.__clinitDone = true;
  }

  getWidget(client) {
    return null;
  }

  static getComponent(client, stretch, eoc, fixed) {
    OverlayOrigin.__clinit();
    if (client.isResized())
    {
      if ((client.getTopLevelInterfaceId() == InterfaceID.TOPLEVEL_PRE_EOC))
      {
        return client.getWidget(eoc);
      }
      else
      {
        return client.getWidget(stretch);
      }
    }
    return client.getWidget(fixed);
  }

}

