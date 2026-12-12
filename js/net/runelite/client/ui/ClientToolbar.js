import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { NavigationButton } from './NavigationButton.js';

export class ClientToolbar {
  clientToolbar;
  sidebar;

  static __ctorParams = {
    2: [{ type: "Provider" }, { type: "Provider" }],
  };

  constructor(clientToolbar, sidebar) {
    (this.clientToolbar = clientToolbar);
    (this.sidebar = sidebar);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientToolbar.__clinitDone) return;
    ClientToolbar.__clinitDone = true;
  }

  addNavigation(button) {
    SwingUtilities.invokeLater(() => {
      if ((button.getPanel() != null))
      {
        this.sidebar.get_().add(button);
      }
      else
      {
        this.clientToolbar.get_().add(button, true);
      }
});
  }

  removeNavigation(button) {
    SwingUtilities.invokeLater(() => {
      if ((button.getPanel() != null))
      {
        this.sidebar.get_().remove(button);
      }
      else
      {
        this.clientToolbar.get_().remove(button);
      }
});
  }

  openPanel(button) {
    SwingUtilities.isEventDispatchThread();
    this.sidebar.get_().openPanel(button);
  }

}

