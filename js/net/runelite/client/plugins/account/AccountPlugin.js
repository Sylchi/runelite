import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { AccountSession } from '../../account/AccountSession.js';
import { SessionManager } from '../../account/SessionManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { SessionClose } from '../../events/SessionClose.js';
import { SessionOpen } from '../../events/SessionOpen.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';

export class AccountPlugin extends Plugin {
  sessionManager;
  configManager;
  clientToolbar;
  executor;
  loginButton;
  logoutButton;
  static __f_LOGIN_IMAGE;
  static get LOGIN_IMAGE() {
    AccountPlugin.__clinit();
    return AccountPlugin.__f_LOGIN_IMAGE;
  }
  static set LOGIN_IMAGE(v) { AccountPlugin.__clinit(); AccountPlugin.__f_LOGIN_IMAGE = v; }
  static __f_LOGIN_IMAGE;
  static get LOGIN_IMAGE() {
    AccountPlugin.__clinit();
    return AccountPlugin.__f_LOGIN_IMAGE;
  }
  static set LOGIN_IMAGE(v) { AccountPlugin.__clinit(); AccountPlugin.__f_LOGIN_IMAGE = v; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    sessionManager: { type: "SessionManager", anns: ["Inject"], ctor: () => SessionManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AccountPlugin.__clinitDone) return;
    AccountPlugin.__clinitDone = true;
    (AccountPlugin.LOGIN_IMAGE = ImageUtil.loadImageResource((AccountPlugin).class, "login_icon.png"));
    (LOGOUT_IMAGE = ImageUtil.loadImageResource((AccountPlugin).class, "logout_icon.png"));
  }

  startUp() {
    (this.loginButton = NavigationButton.builder().icon(AccountPlugin.LOGIN_IMAGE).tooltip("Sign in to RuneLite").onClick(__mref(this, "loginClick")).build());
    (this.logoutButton = NavigationButton.builder().icon(LOGOUT_IMAGE).tooltip("Sign out of RuneLite").onClick(__mref(this, "logoutClick")).build());
    this.addAndRemoveButtons();
  }

  addAndRemoveButtons() {
    this.clientToolbar.removeNavigation(this.loginButton);
    this.clientToolbar.removeNavigation(this.logoutButton);
    this.clientToolbar.addNavigation(((this.sessionManager.getAccountSession() == null) ? this.loginButton : this.logoutButton));
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.loginButton);
    this.clientToolbar.removeNavigation(this.logoutButton);
  }

  loginClick() {
    this.executor.execute(__mref(this.sessionManager, "login"));
  }

  logoutClick() {
    if ((JOptionPane.YES_OPTION == JOptionPane.showConfirmDialog(null, "Are you sure you want to sign out of RuneLite?", "Sign Out Confirmation", JOptionPane.YES_NO_OPTION)))
    {
      this.executor.execute(() => {
        this.configManager.sendConfig();
        this.sessionManager.logout();
});
    }
  }

  onSessionClose(e) {
    this.addAndRemoveButtons();
  }

  onSessionOpen(sessionOpen) {
    let session = this.sessionManager.getAccountSession();
    if ((session.getUsername() == null))
    {
      return;
    }
    AccountPlugin.log.debug("Session opened as {}", session.getUsername());
    this.addAndRemoveButtons();
  }

}

