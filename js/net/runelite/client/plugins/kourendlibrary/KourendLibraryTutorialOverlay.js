import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KourendLibraryPlugin } from './KourendLibraryPlugin.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { KourendLibraryConfig } from './KourendLibraryConfig.js';
import { Library } from './Library.js';

export class KourendLibraryTutorialOverlay extends OverlayPanel {
  client;
  config;
  library;
  noDataMessageComponent;
  incompleteMessageComponent;
  completeMessageComponent;
  sidebarMessageComponent;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "KourendLibraryConfig", ctor: () => KourendLibraryConfig }, { type: "Library", ctor: () => Library }],
  };

  constructor(client, config, library) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.library = library);
    panelComponent.setPreferredSize(new Dimension(177, 0));
    (this.noDataMessageComponent = LineComponent.builder().left("Click on the white squares to start finding books.").build());
    (this.incompleteMessageComponent = LineComponent.builder().left("Some books have been found. Keep checking marked bookcases to find more.").build());
    (this.completeMessageComponent = LineComponent.builder().left("All books found.").build());
    (this.sidebarMessageComponent = LineComponent.builder().left("Locations are in the sidebar.").build());
    setPriority(PRIORITY_LOW);
    setPosition(OverlayPosition.TOP_LEFT);
  }

  static __clinitDone = false;
  static __clinit() {
    if (KourendLibraryTutorialOverlay.__clinitDone) return;
    KourendLibraryTutorialOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.config.showTutorialOverlay()))
    {
      return null;
    }
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    let playerLoc = player.getWorldLocation();
    if ((playerLoc.getRegionID() != KourendLibraryPlugin.REGION))
    {
      return null;
    }
    switch (this.library.getState()) {
      case (typeof NO_DATA === 'undefined' ? null : NO_DATA):
      case (typeof INCOMPLETE === 'undefined' ? null : INCOMPLETE):
      case (typeof COMPLETE === 'undefined' ? null : COMPLETE):
    }
    return super.render(graphics);
  }

}

