import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AntiDragConfig } from './AntiDragConfig.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AntiDragPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!AntiDragPlugin.__f_CONFIG_GROUP_done) { AntiDragPlugin.__f_CONFIG_GROUP_done = true; AntiDragPlugin.__f_CONFIG_GROUP = "antiDrag"; }
    return AntiDragPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { AntiDragPlugin.__f_CONFIG_GROUP = v; AntiDragPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_DEFAULT_DELAY_done = false;
  static get DEFAULT_DELAY() {
    if (!AntiDragPlugin.__f_DEFAULT_DELAY_done) { AntiDragPlugin.__f_DEFAULT_DELAY_done = true; AntiDragPlugin.__f_DEFAULT_DELAY = 5; }
    return AntiDragPlugin.__f_DEFAULT_DELAY;
  }
  static set DEFAULT_DELAY(v) { AntiDragPlugin.__f_DEFAULT_DELAY = v; AntiDragPlugin.__f_DEFAULT_DELAY_done = true; }
  client;
  clientThread;
  config;
  keyManager;
  shiftHeld;
  ctrlHeld;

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
    config: { type: "AntiDragConfig", anns: ["Inject"] },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AntiDragPlugin.__clinitDone) return;
    AntiDragPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((AntiDragConfig).class);
  }

  startUp() {
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invokeLater(() => {
        if ((!this.config.onShiftOnly()))
        {
          this.setDragDelay();
        }
});
    }
    this.keyManager.registerKeyListener(this);
  }

  shutDown() {
    this.clientThread.invoke(__mref(this, "resetDragDelay"));
    this.keyManager.unregisterKeyListener(this);
  }

  keyTyped(e) {
  }

  keyPressed(e) {
    if ((((e.getKeyCode() == KeyEvent.VK_CONTROL) && this.config.disableOnCtrl()) && (!this.config.onShiftOnly())))
    {
      this.resetDragDelay();
      (this.ctrlHeld = true);
    }
    else
    if (((e.getKeyCode() == KeyEvent.VK_SHIFT) && this.config.onShiftOnly()))
    {
      this.setDragDelay();
      (this.shiftHeld = true);
    }
  }

  keyReleased(e) {
    if ((((e.getKeyCode() == KeyEvent.VK_CONTROL) && this.config.disableOnCtrl()) && (!this.config.onShiftOnly())))
    {
      this.setDragDelay();
      (this.ctrlHeld = false);
    }
    else
    if (((e.getKeyCode() == KeyEvent.VK_SHIFT) && this.config.onShiftOnly()))
    {
      this.resetDragDelay();
      (this.shiftHeld = false);
    }
  }

  isOverriding() {
    return (((!this.config.onShiftOnly()) || this.shiftHeld) && (!this.ctrlHeld));
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), AntiDragPlugin.CONFIG_GROUP))
    {
      if ((!this.config.disableOnCtrl()))
      {
        (this.ctrlHeld = false);
      }
      if (this.config.onShiftOnly())
      {
        (this.shiftHeld = false);
        this.clientThread.invoke(__mref(this, "resetDragDelay"));
      }
      else
      {
        this.clientThread.invoke(__mref(this, "setDragDelay"));
      }
    }
  }

  onFocusChanged(focusChanged) {
    if ((!focusChanged.isFocused()))
    {
      (this.shiftHeld = false);
      (this.ctrlHeld = false);
      this.clientThread.invoke(__mref(this, "resetDragDelay"));
    }
    else
    if ((!this.config.onShiftOnly()))
    {
      this.clientThread.invoke(__mref(this, "setDragDelay"));
    }
  }

  onWidgetLoaded(widgetLoaded) {
    if ((!this.isOverriding()))
    {
      return;
    }
    if (((((widgetLoaded.getGroupId() == InterfaceID.BANKMAIN) || (widgetLoaded.getGroupId() == InterfaceID.BANKSIDE)) || (widgetLoaded.getGroupId() == InterfaceID.SHARED_BANK)) || (widgetLoaded.getGroupId() == InterfaceID.SHARED_BANK_SIDE)))
    {
      this.setBankDragDelay(this.config.dragDelay());
    }
    else
    if ((widgetLoaded.getGroupId() == InterfaceID.INVENTORY))
    {
      this.setInvDragDelay(this.config.dragDelay());
    }
    else
    if ((widgetLoaded.getGroupId() == InterfaceID.RUNE_POUCH))
    {
      this.setRunePouchDragDelay(this.config.dragDelay());
    }
  }

  onScriptPostFired(ev) {
    if ((ev.getScriptId() == ScriptID.INVENTORY_DRAWITEM))
    {
      let child = this.client.getScriptActiveWidget();
      if (((child.getParentId() == InterfaceID.Bankmain.ITEMS) || (child.getParentId() == InterfaceID.Inventory.ITEMS)))
      {
        let delay = this.config.dragDelay();
        let overriding = this.isOverriding();
        child.setOnMouseRepeatListener(null);
        if (overriding)
        {
          child.setDragDeadTime(delay);
        }
      }
    }
    else
    if ((ev.getScriptId() == ScriptID.INTERFACE_INV_DRAW_SLOT_BIG))
    {
      let child = this.client.getScriptActiveWidget();
      if (((child.getParentId() == InterfaceID.EquipmentSide.ITEMS) && this.isOverriding()))
      {
        child.setDragDeadTime(this.config.dragDelay());
      }
    }
    else
    if ((ev.getScriptId() == ScriptID.RAIDS_STORAGE_PRIVATE_ITEMS))
    {
      if (this.isOverriding())
      {
        this.setCoxDragDelay(this.config.dragDelay());
      }
    }
    else
    if ((ev.getScriptId() == ScriptID.BANK_DEPOSITBOX_INIT))
    {
      if (this.isOverriding())
      {
        this.setBankDragDelay(this.config.dragDelay());
      }
    }
    else
    if ((ev.getScriptId() == ScriptID.SEED_VAULT_BUILD))
    {
      if (this.isOverriding())
      {
        this.setSeedVaultDragDelay(this.config.dragDelay());
      }
    }
  }

  static applyDragDelay(widget, delay) {
    AntiDragPlugin.__clinit();
    if ((widget != null))
    {
      for (const item of widget.getDynamicChildren())
      {
        item.setDragDeadTime(delay);
      }
    }
  }

  setBankDragDelay(delay) {
    let bankItemContainer = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    let bankInventoryItemsContainer = this.client.getWidget(InterfaceID.Bankside.ITEMS);
    let groupStorageItems = this.client.getWidget(InterfaceID.SharedBank.ITEMS);
    let groupStorageInventoryItems = this.client.getWidget(InterfaceID.SharedBankSide.ITEMS);
    let bankInventoryEquipmentItemsContainer = this.client.getWidget(InterfaceID.Bankside.WORNOPS);
    let bankDepositContainer = this.client.getWidget(InterfaceID.BankDepositbox.INVENTORY);
    let coxPrivateChest = this.client.getWidget(InterfaceID.RaidsStoragePrivate.ITEMS);
    AntiDragPlugin.applyDragDelay(bankItemContainer, delay);
    AntiDragPlugin.applyDragDelay(bankInventoryItemsContainer, delay);
    AntiDragPlugin.applyDragDelay(groupStorageItems, delay);
    AntiDragPlugin.applyDragDelay(groupStorageInventoryItems, delay);
    AntiDragPlugin.applyDragDelay(bankInventoryEquipmentItemsContainer, delay);
    AntiDragPlugin.applyDragDelay(bankDepositContainer, delay);
    AntiDragPlugin.applyDragDelay(coxPrivateChest, delay);
  }

  setInvDragDelay(delay) {
    let inventory = this.client.getWidget(InterfaceID.Inventory.ITEMS);
    let equipmentInventory = this.client.getWidget(InterfaceID.EquipmentSide.ITEMS);
    AntiDragPlugin.applyDragDelay(inventory, delay);
    AntiDragPlugin.applyDragDelay(equipmentInventory, delay);
  }

  setCoxDragDelay(delay) {
    let coxChest = this.client.getWidget(InterfaceID.RaidsStoragePrivate.ITEMS);
    AntiDragPlugin.applyDragDelay(coxChest, delay);
  }

  setRunePouchDragDelay(delay) {
    let runePouchSlots = this.client.getWidget(InterfaceID.RunePouch.POUCH);
    AntiDragPlugin.applyDragDelay(runePouchSlots, delay);
  }

  setSeedVaultDragDelay(delay) {
    let seedVaultItems = this.client.getWidget(InterfaceID.SeedVault.OBJ_LIST);
    let seedVaultText = this.client.getWidget(InterfaceID.SeedVault.TEXT_LIST);
    AntiDragPlugin.applyDragDelay(seedVaultItems, delay);
    AntiDragPlugin.applyDragDelay(seedVaultText, delay);
  }

  setDragDelay() {
    let delay = this.config.dragDelay();
    AntiDragPlugin.log.debug("Set delay to {}", delay);
    this.client.setInventoryDragDelay(delay);
    this.setInvDragDelay(delay);
    this.setBankDragDelay(delay);
    this.setCoxDragDelay(delay);
    this.setSeedVaultDragDelay(delay);
    this.setRunePouchDragDelay(delay);
  }

  resetDragDelay() {
    AntiDragPlugin.log.debug("Reset delay to {}", AntiDragPlugin.DEFAULT_DELAY);
    this.client.setInventoryDragDelay(AntiDragPlugin.DEFAULT_DELAY);
    this.setInvDragDelay(AntiDragPlugin.DEFAULT_DELAY);
    this.setBankDragDelay(AntiDragPlugin.DEFAULT_DELAY);
    this.setCoxDragDelay(AntiDragPlugin.DEFAULT_DELAY);
    this.setSeedVaultDragDelay(AntiDragPlugin.DEFAULT_DELAY);
    this.setRunePouchDragDelay(AntiDragPlugin.DEFAULT_DELAY);
  }

}

