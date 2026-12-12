import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InfoPanel } from './InfoPanel.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Plugin } from '../Plugin.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { ImageUtil } from '../../util/ImageUtil.js';

export class InfoPlugin extends Plugin {
  clientToolbar;
  panel;
  navButton;

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InfoPlugin.__clinitDone) return;
    InfoPlugin.__clinitDone = true;
  }

  startUp() {
    (this.panel = injector.getInstance((InfoPanel).class));
    this.panel.init();
    let icon = ImageUtil.loadImageResource(getClass(), "info_icon.png");
    (this.navButton = NavigationButton.builder().tooltip("Info").icon(icon).priority(10).panel(this.panel).build());
    this.clientToolbar.addNavigation(this.navButton);
  }

  shutDown() {
    this.panel.deinit();
    this.clientToolbar.removeNavigation(this.navButton);
    (this.panel = null);
    (this.navButton = null);
  }

}

