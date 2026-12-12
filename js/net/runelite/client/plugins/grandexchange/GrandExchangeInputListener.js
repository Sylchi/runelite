import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Client } from '../../../api/Client.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { KeyListener } from '../../input/KeyListener.js';
import { MouseAdapter } from '../../input/MouseAdapter.js';
import { SEARCH_GRAND_EXCHANGE } from './GrandExchangePlugin.js';
import { Text } from '../../util/Text.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';

export class GrandExchangeInputListener extends MouseAdapter {
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "GrandExchangePlugin", ctor: () => GrandExchangePlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeInputListener.__clinitDone) return;
    GrandExchangeInputListener.__clinitDone = true;
  }

  mouseClicked(e) {
    if (((e.getButton() == MouseEvent.BUTTON1) && e.isAltDown()))
    {
      let menuEntries = this.client.getMenuEntries();
      for (const menuEntry of menuEntries)
      {
        if (__eq(menuEntry.getOption(), SEARCH_GRAND_EXCHANGE))
        {
          this.plugin.search(Text.removeTags(menuEntry.getTarget()));
          e.consume();
          break;
        }
      }
    }
    return super.mouseClicked(e);
  }

  keyTyped(e) {
  }

  keyPressed(e) {
    if (e.isAltDown())
    {
      this.plugin.setHotKeyPressed(true);
    }
  }

  keyReleased(e) {
    if ((!e.isAltDown()))
    {
      this.plugin.setHotKeyPressed(false);
    }
  }

}

