import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InventoryTagsConfig } from './InventoryTagsConfig.js';
import { Tag } from './Tag.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { MenuOpened } from '../../../api/events/MenuOpened.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { InventoryTagsOverlay } from './InventoryTagsOverlay.js';

export class InventoryTagsPlugin extends Plugin {
  static __f_ITEM_KEY_PREFIX_done = false;
  static get ITEM_KEY_PREFIX() {
    if (!InventoryTagsPlugin.__f_ITEM_KEY_PREFIX_done) { InventoryTagsPlugin.__f_ITEM_KEY_PREFIX_done = true; InventoryTagsPlugin.__f_ITEM_KEY_PREFIX = "item_"; }
    return InventoryTagsPlugin.__f_ITEM_KEY_PREFIX;
  }
  static set ITEM_KEY_PREFIX(v) { InventoryTagsPlugin.__f_ITEM_KEY_PREFIX = v; InventoryTagsPlugin.__f_ITEM_KEY_PREFIX_done = true; }
  static __f_TAG_KEY_PREFIX_done = false;
  static get TAG_KEY_PREFIX() {
    if (!InventoryTagsPlugin.__f_TAG_KEY_PREFIX_done) { InventoryTagsPlugin.__f_TAG_KEY_PREFIX_done = true; InventoryTagsPlugin.__f_TAG_KEY_PREFIX = "tag_"; }
    return InventoryTagsPlugin.__f_TAG_KEY_PREFIX;
  }
  static set TAG_KEY_PREFIX(v) { InventoryTagsPlugin.__f_TAG_KEY_PREFIX = v; InventoryTagsPlugin.__f_TAG_KEY_PREFIX_done = true; }
  client;
  configManager;
  overlay;
  overlayManager;
  gson;
  colorPickerManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlay: { type: "InventoryTagsOverlay", anns: ["Inject"], ctor: () => InventoryTagsOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    gson: { type: "Gson", anns: ["Inject"] },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Inject"], ctor: () => ColorPickerManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryTagsPlugin.__clinitDone) return;
    InventoryTagsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((InventoryTagsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.convertConfig();
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

  getTag(itemId) {
    let tag = this.configManager.getConfiguration(InventoryTagsConfig.GROUP, (InventoryTagsPlugin.TAG_KEY_PREFIX + itemId));
    if (((tag == null) || __isEmpty(tag)))
    {
      return null;
    }
    return this.gson.fromJson(tag, (Tag).class);
  }

  setTag(itemId, tag) {
    let json = this.gson.toJson(tag);
    this.configManager.setConfiguration(InventoryTagsConfig.GROUP, (InventoryTagsPlugin.TAG_KEY_PREFIX + itemId), json);
  }

  unsetTag(itemId) {
    this.configManager.unsetConfiguration(InventoryTagsConfig.GROUP, (InventoryTagsPlugin.TAG_KEY_PREFIX + itemId));
  }

  convertConfig() {
    let migrated = this.configManager.getConfiguration(InventoryTagsConfig.GROUP, "migrated");
    if ((!__eq("1", migrated)))
    {
      return;
    }
    let removed = 0;
    let keys = this.configManager.getConfigurationKeys(((InventoryTagsConfig.GROUP + ".") + InventoryTagsPlugin.ITEM_KEY_PREFIX));
    for (const key of keys)
    {
      let str = key.split("\\.", 2);
      if ((str.length == 2))
      {
        this.configManager.unsetConfiguration(str[0], str[1]);
        (removed++);
      }
    }
    InventoryTagsPlugin.log.debug("Removed {} old tags", removed);
    this.configManager.setConfiguration(InventoryTagsConfig.GROUP, "migrated", "2");
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), InventoryTagsConfig.GROUP))
    {
      this.overlay.invalidateCache();
    }
  }

  onMenuOpened(event) {
    if ((!this.client.isKeyPressed(KeyCode.KC_SHIFT)))
    {
      return;
    }
    let entries = event.getMenuEntries();
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      let w = entry.getWidget();
      if (((((w != null) && (WidgetUtil.componentToInterface(w.getId()) == InterfaceID.INVENTORY)) && __eq("Examine", entry.getOption())) && (entry.getIdentifier() == 10)))
      {
        let itemId = w.getItemId();
        let tag = this.getTag(itemId);
        let parent = this.client.createMenuEntry(idx).setOption("Inventory tag").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let submenu = parent.createSubMenu();
        let invEquipmentColors = new HashSet();
        invEquipmentColors.addAll(this.getColorsFromItemContainer(InventoryID.INV));
        invEquipmentColors.addAll(this.getColorsFromItemContainer(InventoryID.WORN));
        for (const color of invEquipmentColors)
        {
          if (((tag == null) || (!__eq(tag.color, color))))
          {
            submenu.createMenuEntry(0).setOption(ColorUtil.prependColorTag("Color", color)).setType(MenuAction.RUNELITE).onClick((e) => {
              let t = new Tag();
              (t.color = color);
              this.setTag(itemId, t);
});
          }
        }
        submenu.createMenuEntry(0).setOption("Pick").setType(MenuAction.RUNELITE).onClick((e) => {
          let color = ((tag == null) ? Color.WHITE : tag.color);
          SwingUtilities.invokeLater(() => {
            let colorPicker = this.colorPickerManager.create(this.client, color, "Inventory Tag", true);
            colorPicker.setOnClose((c) => {
              let t = new Tag();
              (t.color = c);
              this.setTag(itemId, t);
    });
            colorPicker.setVisible(true);
  });
});
        if ((tag != null))
        {
          submenu.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => this.unsetTag(itemId));
        }
      }
    }
  }

  getColorsFromItemContainer(inventoryID) {
    let colors = new ArrayList();
    let container = this.client.getItemContainer(inventoryID);
    if ((container != null))
    {
      for (const item of container.getItems())
      {
        let tag = this.getTag(item.getId());
        if (((tag != null) && (tag.color != null)))
        {
          if ((!colors.contains(tag.color)))
          {
            colors.add(tag.color);
          }
        }
      }
    }
    return colors;
  }

}

