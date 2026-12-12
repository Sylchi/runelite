import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FriendNotesPlugin } from './FriendNotesPlugin.js';
import { HoveredFriend } from './HoveredFriend.js';

export class FriendNoteOverlay extends Overlay {
  client;
  plugin;
  tooltipManager;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "FriendNotesPlugin", ctor: () => FriendNotesPlugin }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(client, plugin, tooltipManager) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
    (this.tooltipManager = tooltipManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendNoteOverlay.__clinitDone) return;
    FriendNoteOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.client.isMenuOpen())
    {
      return null;
    }
    let hovered = this.plugin.getHoveredFriend();
    if ((hovered != null))
    {
      let content = hovered.getNote();
      this.tooltipManager.add(new Tooltip(content));
    }
    return null;
  }

}

