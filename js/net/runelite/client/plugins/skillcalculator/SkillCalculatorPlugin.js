import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { WorldType } from '../../../api/WorldType.js';
import { WorldChanged } from '../../../api/events/WorldChanged.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';

export class SkillCalculatorPlugin extends Plugin {
  client;
  clientToolbar;
  uiPanel;
  uiNavigationButton;
  lastWorldWasMembers;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    uiPanel: { type: "Provider", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillCalculatorPlugin.__clinitDone) return;
    SkillCalculatorPlugin.__clinitDone = true;
  }

  startUp() {
    let icon = ImageUtil.loadImageResource(getClass(), "calc.png");
    (this.uiNavigationButton = NavigationButton.builder().tooltip("Skill Calculator").icon(icon).priority(6).panel(this.uiPanel.get_()).build());
    this.clientToolbar.addNavigation(this.uiNavigationButton);
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.uiNavigationButton);
  }

  onWorldChanged(event) {
    let currentWorldIsMembers = this.client.getWorldType().contains(WorldType.MEMBERS);
    if ((currentWorldIsMembers != this.lastWorldWasMembers))
    {
      this.uiPanel.get_().reloadCurrentCalculator();
    }
    (this.lastWorldWasMembers = currentWorldIsMembers);
  }

}

