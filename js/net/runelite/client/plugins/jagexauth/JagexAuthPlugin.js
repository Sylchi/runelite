import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JagexAuthPanel } from './JagexAuthPanel.js';
import { Plugin } from '../Plugin.js';
import { JagexAuthService } from '../../rs/auth/JagexAuthService.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';

export class JagexAuthPlugin extends Plugin {
  clientToolbar;
  jagexAuthService;
  navButton;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    jagexAuthService: { type: "JagexAuthService", anns: ["Inject"], ctor: () => JagexAuthService },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (JagexAuthPlugin.__clinitDone) return;
    JagexAuthPlugin.__clinitDone = true;
  }

  startUp() {
    let panel = injector.getInstance((JagexAuthPanel).class);
    (this.navButton = NavigationButton.builder().tooltip("Jagex Accounts").icon(ImageUtil.loadImageResource(getClass(), "icon.png")).priority(2).panel(panel).build());
    this.clientToolbar.addNavigation(this.navButton);
    this.jagexAuthService.loadFromStore().thenRun(() => SwingUtilities.invokeLater(__mref(panel, "rebuild")));
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.navButton);
  }

}

