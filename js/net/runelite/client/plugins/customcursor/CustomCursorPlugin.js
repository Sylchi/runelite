import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CustomCursor } from './CustomCursor.js';
import { CustomCursorConfig } from './CustomCursorConfig.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { RuneLite } from '../../RuneLite.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { ClientUI } from '../../ui/ClientUI.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';

export class CustomCursorPlugin extends Plugin {
  static __f_CUSTOM_IMAGE_FILE_done = false;
  static get CUSTOM_IMAGE_FILE() {
    if (!CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE_done) { CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE_done = true; CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE = new File(RuneLite.RUNELITE_DIR, "cursor.png"); }
    return CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE;
  }
  static set CUSTOM_IMAGE_FILE(v) { CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE = v; CustomCursorPlugin.__f_CUSTOM_IMAGE_FILE_done = true; }
  client;
  clientThread;
  clientUI;
  config;
  itemManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    clientUI: { type: "ClientUI", anns: ["Inject"], ctor: () => ClientUI },
    config: { type: "CustomCursorConfig", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CustomCursorPlugin.__clinitDone) return;
    CustomCursorPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((CustomCursorConfig).class);
  }

  startUp() {
    this.updateCursor();
  }

  shutDown() {
    this.clientUI.resetCursor();
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), "customcursor") && __eq(event.getKey(), "cursorStyle")))
    {
      this.updateCursor();
    }
  }

  onItemContainerChanged(event) {
    if (((this.config.selectedCursor() == CustomCursor.EQUIPPED_WEAPON) && (event.getContainerId() == InventoryID.WORN)))
    {
      this.updateCursor();
    }
  }

  updateCursor() {
    let selectedCursor = this.config.selectedCursor();
    if ((selectedCursor == CustomCursor.CUSTOM_IMAGE))
    {
      if (CustomCursorPlugin.CUSTOM_IMAGE_FILE.exists())
      {
        try {
          let image;
          {
            (image = ImageIO.read(CustomCursorPlugin.CUSTOM_IMAGE_FILE));
          }
          this.clientUI.setCursor(image, selectedCursor.getName());
        }
        catch (e)
        {
          CustomCursorPlugin.log.error("error setting custom cursor", e);
          this.clientUI.resetCursor();
        }
      }
      else
      {
        this.clientUI.resetCursor();
      }
    }
    else
    if ((selectedCursor == CustomCursor.EQUIPPED_WEAPON))
    {
      this.clientThread.invokeLater(() => {
        let equipment = this.client.getItemContainer(InventoryID.WORN);
        if ((equipment == null))
        {
          this.clientUI.resetCursor();
          return;
        }
        let weapon = equipment.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx());
        if ((weapon == null))
        {
          this.clientUI.resetCursor();
          return;
        }
        let image = this.itemManager.getImage(weapon.getId());
        if ((weapon.getQuantity() > 0))
        {
          this.clientUI.setCursor(image, selectedCursor.getName());
        }
        else
        {
          this.clientUI.resetCursor();
        }
});
    }
    else
    {
      (selectedCursor.getCursorImage() != null);
      this.clientUI.setCursor(selectedCursor.getCursorImage(), selectedCursor.getName());
    }
  }

}

