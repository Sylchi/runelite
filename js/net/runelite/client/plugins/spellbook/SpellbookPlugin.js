import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SpellbookConfig } from './SpellbookConfig.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ParamID } from '../../../api/ParamID.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetDrag } from '../../../api/events/WidgetDrag.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { DRAG } from '../../../api/widgets/WidgetConfig.js';
import { DRAG_ON } from '../../../api/widgets/WidgetConfig.js';
import { WidgetSizeMode } from '../../../api/widgets/WidgetSizeMode.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { MenuManager } from '../../menus/MenuManager.js';
import { WidgetMenuOption } from '../../menus/WidgetMenuOption.js';
import { Plugin } from '../Plugin.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class SpellbookPlugin extends Plugin {
  static __f_LOCK_done = false;
  static get LOCK() {
    if (!SpellbookPlugin.__f_LOCK_done) { SpellbookPlugin.__f_LOCK_done = true; SpellbookPlugin.__f_LOCK = "Disable spell reordering"; }
    return SpellbookPlugin.__f_LOCK;
  }
  static set LOCK(v) { SpellbookPlugin.__f_LOCK = v; SpellbookPlugin.__f_LOCK_done = true; }
  static __f_UNLOCK_done = false;
  static get UNLOCK() {
    if (!SpellbookPlugin.__f_UNLOCK_done) { SpellbookPlugin.__f_UNLOCK_done = true; SpellbookPlugin.__f_UNLOCK = "Enable spell reordering"; }
    return SpellbookPlugin.__f_UNLOCK;
  }
  static set UNLOCK(v) { SpellbookPlugin.__f_UNLOCK = v; SpellbookPlugin.__f_UNLOCK_done = true; }
  static __f_HIDE_UNHIDE_OP_done = false;
  static get HIDE_UNHIDE_OP() {
    if (!SpellbookPlugin.__f_HIDE_UNHIDE_OP_done) { SpellbookPlugin.__f_HIDE_UNHIDE_OP_done = true; SpellbookPlugin.__f_HIDE_UNHIDE_OP = 6; }
    return SpellbookPlugin.__f_HIDE_UNHIDE_OP;
  }
  static set HIDE_UNHIDE_OP(v) { SpellbookPlugin.__f_HIDE_UNHIDE_OP = v; SpellbookPlugin.__f_HIDE_UNHIDE_OP_done = true; }
  static __f_FIXED_MAGIC_TAB_LOCK_done = false;
  static get FIXED_MAGIC_TAB_LOCK() {
    if (!SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK_done) { SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK_done = true; SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK = new WidgetMenuOption(SpellbookPlugin.LOCK, "", InterfaceID.Toplevel.STONE6); }
    return SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK;
  }
  static set FIXED_MAGIC_TAB_LOCK(v) { SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK = v; SpellbookPlugin.__f_FIXED_MAGIC_TAB_LOCK_done = true; }
  static __f_FIXED_MAGIC_TAB_UNLOCK_done = false;
  static get FIXED_MAGIC_TAB_UNLOCK() {
    if (!SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK_done) { SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK_done = true; SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK = new WidgetMenuOption(SpellbookPlugin.UNLOCK, "", InterfaceID.Toplevel.STONE6); }
    return SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK;
  }
  static set FIXED_MAGIC_TAB_UNLOCK(v) { SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK = v; SpellbookPlugin.__f_FIXED_MAGIC_TAB_UNLOCK_done = true; }
  static __f_RESIZABLE_MAGIC_TAB_LOCK_done = false;
  static get RESIZABLE_MAGIC_TAB_LOCK() {
    if (!SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK_done) { SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK_done = true; SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK = new WidgetMenuOption(SpellbookPlugin.LOCK, "", InterfaceID.ToplevelOsrsStretch.STONE6); }
    return SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK;
  }
  static set RESIZABLE_MAGIC_TAB_LOCK(v) { SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK = v; SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_LOCK_done = true; }
  static __f_RESIZABLE_MAGIC_TAB_UNLOCK_done = false;
  static get RESIZABLE_MAGIC_TAB_UNLOCK() {
    if (!SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK_done) { SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK_done = true; SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK = new WidgetMenuOption(SpellbookPlugin.UNLOCK, "", InterfaceID.ToplevelOsrsStretch.STONE6); }
    return SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK;
  }
  static set RESIZABLE_MAGIC_TAB_UNLOCK(v) { SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK = v; SpellbookPlugin.__f_RESIZABLE_MAGIC_TAB_UNLOCK_done = true; }
  static __f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK_done = false;
  static get RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK() {
    if (!SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK_done) { SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK_done = true; SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK = new WidgetMenuOption(SpellbookPlugin.LOCK, "", InterfaceID.ToplevelPreEoc.STONE6); }
    return SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK;
  }
  static set RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK(v) { SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK = v; SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK_done = true; }
  static __f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK_done = false;
  static get RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK() {
    if (!SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK_done) { SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK_done = true; SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK = new WidgetMenuOption(SpellbookPlugin.UNLOCK, "", InterfaceID.ToplevelPreEoc.STONE6); }
    return SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK;
  }
  static set RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK(v) { SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK = v; SpellbookPlugin.__f_RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK_done = true; }
  client;
  clientThread;
  menuManager;
  chatMessageManager;
  configManager;
  reordering;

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
    menuManager: { type: "MenuManager", anns: ["Inject"], ctor: () => MenuManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpellbookPlugin.__clinitDone) return;
    SpellbookPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((SpellbookConfig).class);
  }

  startUp() {
    this.refreshReorderMenus();
    this.clientThread.invokeLater(__mref(this, "reinitializeSpellbook"));
  }

  shutDown() {
    this.clearReoderMenus();
    this.clientThread.invokeLater(__mref(this, "reinitializeSpellbook"));
  }

  onProfileChanged(event) {
    this.clientThread.invokeLater(__mref(this, "redrawSpellbook"));
  }

  resetConfiguration() {
    for (const key of this.configManager.getConfigurationKeys((SpellbookConfig.GROUP + ".spell_")))
    {
      let str = key.split("\\.", 2);
      if ((str.length == 2))
      {
        this.configManager.unsetConfiguration(str[0], str[1]);
      }
    }
    this.clientThread.invokeLater(__mref(this, "redrawSpellbook"));
    SpellbookPlugin.log.debug("Reset spellbook");
  }

  clearReoderMenus() {
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.FIXED_MAGIC_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.RESIZABLE_MAGIC_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.FIXED_MAGIC_TAB_UNLOCK);
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.RESIZABLE_MAGIC_TAB_UNLOCK);
    this.menuManager.removeManagedCustomMenu(SpellbookPlugin.RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK);
  }

  refreshReorderMenus() {
    this.clearReoderMenus();
    if (this.reordering)
    {
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.FIXED_MAGIC_TAB_LOCK, (e) => this.reordering(false));
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.RESIZABLE_MAGIC_TAB_LOCK, (e) => this.reordering(false));
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.RESIZABLE_BOTTOM_LINE_MAGIC_TAB_LOCK, (e) => this.reordering(false));
    }
    else
    {
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.FIXED_MAGIC_TAB_UNLOCK, (e) => this.reordering(true));
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.RESIZABLE_MAGIC_TAB_UNLOCK, (e) => this.reordering(true));
      this.menuManager.addManagedCustomMenu(SpellbookPlugin.RESIZABLE_BOTTOM_LINE_MAGIC_TAB_UNLOCK, (e) => this.reordering(true));
    }
  }

  reordering(state) {
    (this.reordering = state);
    let message = (this.reordering ? "Spell book reordering is now enabled." : "Spell book reordering is now disabled.");
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
    this.refreshReorderMenus();
    this.redrawSpellbook();
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.MAGIC_SPELLBOOK_INITIALISESPELLS))
    {
      let stack = this.client.getIntStack();
      let sz = this.client.getIntStackSize();
      let spellBookEnum = stack[(sz - 12)];
      this.clientThread.invokeLater(() => this.initializeSpells(spellBookEnum));
    }
  }

  onWidgetDrag(event) {
    if ((this.client.getMouseCurrentButton() == 0))
    {
      let draggedWidget = this.client.getDraggedWidget();
      let draggedOnWidget = this.client.getDraggedOnWidget();
      if (((draggedWidget == null) || (draggedOnWidget == null)))
      {
        return;
      }
      let draggedGroupId = WidgetUtil.componentToInterface(draggedWidget.getId());
      let draggedOnGroupId = WidgetUtil.componentToInterface(draggedOnWidget.getId());
      if (((draggedGroupId != InterfaceID.MAGIC_SPELLBOOK) || (draggedOnGroupId != InterfaceID.MAGIC_SPELLBOOK)))
      {
        return;
      }
      let subSpellbookId = this.client.getEnum(EnumID.SPELLBOOKS_SUB).getIntValue(this.client.getVarbitValue(VarbitID.SPELLBOOK));
      let spellbookId = this.client.getEnum(subSpellbookId).getIntValue(this.client.getVarbitValue(VarbitID.SPELLBOOK_SUBLIST));
      let spellbook = this.client.getEnum(spellbookId);
      let order = this.calculateSpellbookOrder(spellbookId, spellbook);
      let fromIdx = this.findSpellIdxForComponent(spellbook, order, draggedWidget);
      let toIdx = this.findSpellIdxForComponent(spellbook, order, draggedOnWidget);
      let fromSpell = this.client.getItemDefinition(spellbook.getIntValue(order[fromIdx]));
      let toSpell = this.client.getItemDefinition(spellbook.getIntValue(order[toIdx]));
      SpellbookPlugin.log.debug("Insert {} ({}) at {} ({}) spellbook {}", fromSpell.getStringValue(ParamID.SPELL_NAME), fromIdx, toSpell.getStringValue(ParamID.SPELL_NAME), toIdx, spellbookId);
      SpellbookPlugin.log.debug("Set {} to {}", this.client.getItemDefinition(spellbook.getIntValue(order[fromIdx])).getStringValue(ParamID.SPELL_NAME), toIdx);
      this.setPosition(spellbookId, spellbook.getIntValue(order[fromIdx]), toIdx);
      if ((fromIdx < toIdx))
      {
        for (let i = (fromIdx + 1); (i <= toIdx); (i++))
        {
          SpellbookPlugin.log.debug("Set {} to {}", this.client.getItemDefinition(spellbook.getIntValue(order[i])).getStringValue(ParamID.SPELL_NAME), (i - 1));
          this.setPosition(spellbookId, spellbook.getIntValue(order[i]), (i - 1));
        }
      }
      else
      {
        for (let i = toIdx; (i < fromIdx); (i++))
        {
          SpellbookPlugin.log.debug("Set {} to {}", this.client.getItemDefinition(spellbook.getIntValue(order[i])).getStringValue(ParamID.SPELL_NAME), (i + 1));
          this.setPosition(spellbookId, spellbook.getIntValue(order[i]), (i + 1));
        }
      }
      this.redrawSpellbook();
    }
  }

  findSpellIdxForComponent(spellbook, spells, c) {
    for (let i = 0; (i < spells.length); (i++))
    {
      let spellObj = this.client.getItemDefinition(spellbook.getIntValue(spells[i]));
      let w = this.client.getWidget(spellObj.getIntValue(ParamID.SPELL_BUTTON));
      if ((w == c))
      {
        return i;
      }
    }
    return (-1);
  }

  onScriptCallbackEvent(event) {
    if ((!__eq("spellbookSort", event.getEventName())))
    {
      return;
    }
    this.createWarning(this.reordering);
    let stack = this.client.getIntStack();
    let size = this.client.getIntStackSize();
    let spellbookEnumId = stack[(size - 3)];
    let spellArrayId = stack[(size - 2)];
    let numSpells = stack[(size - 1)];
    let spellbookEnum = this.client.getEnum(spellbookEnumId);
    let spells = this.client.getArray(spellArrayId);
    let newSpells = new Int32Array(numSpells);
    let numNewSpells = 0;
    for (let i = 0; (i < numSpells); (i++))
    {
      let spellObj = this.client.getItemDefinition(spellbookEnum.getIntValue(spells[i]));
      let w = this.client.getWidget(spellObj.getIntValue(ParamID.SPELL_BUTTON));
      let hidden = this.isHidden(spellbookEnumId, spellObj.getId());
      let widgetConfig = w.getClickMask();
      if (this.reordering)
      {
        if (hidden)
        {
          w.setOpacity(100);
          w.setAction(SpellbookPlugin.HIDE_UNHIDE_OP, "Unhide");
        }
        else
        {
          w.setOpacity(0);
          w.setAction(SpellbookPlugin.HIDE_UNHIDE_OP, "Hide");
        }
        (newSpells[(numNewSpells++)] = spells[i]);
        (widgetConfig |= (DRAG | DRAG_ON));
      }
      else
      {
        if (hidden)
        {
          w.setHidden(true);
        }
        else
        {
          (newSpells[(numNewSpells++)] = spells[i]);
          w.setOpacity(0);
          w.setAction(SpellbookPlugin.HIDE_UNHIDE_OP, null);
        }
        (widgetConfig &= (~(DRAG | DRAG_ON)));
      }
      w.setClickMask(widgetConfig);
    }
    let order = this.calculateSpellbookOrder(spellbookEnumId, spellbookEnum);
    let indices = new Int32Array(order.length);
    for (let i = 0; (i < order.length); (i++))
    {
      (indices[order[i]] = i);
    }
    (newSpells = Arrays.stream(newSpells, 0, numNewSpells).boxed().sorted(Comparator.comparingInt((i) => indices[i])).mapToInt((i) => i).toArray());
    System.arraycopy(newSpells, 0, spells, 0, numNewSpells);
    (stack[(size - 1)] = (numSpells = numNewSpells));
  }

  createWarning(unlocked) {
    let w = this.client.getWidget(InterfaceID.MagicSpellbook.UNIVERSE);
    w.deleteAllChildren();
    if (unlocked)
    {
      let c = w.createChild(WidgetType.RECTANGLE);
      c.setHeightMode(WidgetSizeMode.MINUS);
      c.setWidthMode(WidgetSizeMode.MINUS);
      c.setTextColor(16711680);
      c.setFilled(true);
      c.setOpacity(220);
      c.revalidate();
    }
  }

  initializeSpells(spellbookEnum) {
    let spellbook = this.client.getEnum(spellbookEnum);
    for (let i = 0; (i < spellbook.size()); (i++))
    {
      let spellObjId = spellbook.getIntValue(i);
      let spellObj = this.client.getItemDefinition(spellObjId);
      let spellComponent = spellObj.getIntValue(ParamID.SPELL_BUTTON);
      let w = this.client.getWidget(spellComponent);
      if ((w == null))
      {
        continue;
      }
      let opListener = w.getOnOpListener();
      w.setOnOpListener((e) => {
        if ((e.getOp() == (SpellbookPlugin.HIDE_UNHIDE_OP + 1)))
        {
          let s = e.getSource();
          let subSpellbookId = this.client.getEnum(EnumID.SPELLBOOKS_SUB).getIntValue(this.client.getVarbitValue(VarbitID.SPELLBOOK));
          let spellbookId = this.client.getEnum(subSpellbookId).getIntValue(this.client.getVarbitValue(VarbitID.SPELLBOOK_SUBLIST));
          let hidden = this.isHidden(spellbookId, spellObjId);
          (hidden = (!hidden));
          SpellbookPlugin.log.debug("Changing {} to hidden: {}", s.getName(), hidden);
          this.setHidden(spellbookId, spellObjId, hidden);
          s.setOpacity((hidden ? 100 : 0));
          s.setAction(SpellbookPlugin.HIDE_UNHIDE_OP, (hidden ? "Unhide" : "Hide"));
          return;
        }
        if ((opListener != null))
        {
          this.client.runScript(opListener);
        }
});
    }
  }

  reinitializeSpellbook() {
    let w = this.client.getWidget(InterfaceID.MagicSpellbook.UNIVERSE);
    if (((w != null) && (w.getOnLoadListener() != null)))
    {
      this.client.createScriptEventBuilder(w.getOnLoadListener()).setSource(w).build().run();
    }
  }

  redrawSpellbook() {
    let w = this.client.getWidget(InterfaceID.MagicSpellbook.UNIVERSE);
    if (((w != null) && (w.getOnInvTransmitListener() != null)))
    {
      this.client.createScriptEventBuilder(w.getOnInvTransmitListener()).setSource(w).build().run();
    }
  }

  calculateSpellbookOrder(spellbookId, spellbook) {
    let spells = this.defaultSpellbookOrder(spellbook);
    let indices = new Int32Array(spells.length);
    for (let i = 0; (i < spells.length); (i++))
    {
      let pos = this.getPosition(spellbookId, spellbook.getIntValue(spells[i]));
      (indices[spells[i]] = ((pos != (-1)) ? pos : i));
    }
    return Arrays.stream(spells).boxed().sorted(Comparator.comparingInt((i) => indices[i])).mapToInt((i) => i).toArray();
  }

  defaultSpellbookOrder(spellbook) {
    return IntStream.range(0, spellbook.size()).boxed().sorted((idx1, idx2) => {
      let i1 = this.client.getItemDefinition(spellbook.getIntValue(idx1));
      let i2 = this.client.getItemDefinition(spellbook.getIntValue(idx2));
      let l1 = i1.getIntValue(ParamID.SPELL_LEVELREQ);
      let l2 = i2.getIntValue(ParamID.SPELL_LEVELREQ);
      return Integer.compare(l1, l2);
}).mapToInt((i) => i).toArray();
  }

  isHidden(spellbook, spell) {
    let b = this.configManager.getConfiguration(SpellbookConfig.GROUP, ((("spell_hidden_book_" + spellbook) + "_") + spell), (boolean_).class);
    return (b == Boolean.TRUE);
  }

  setHidden(spellbook, spell, hidden) {
    if (hidden)
    {
      this.configManager.setConfiguration(SpellbookConfig.GROUP, ((("spell_hidden_book_" + spellbook) + "_") + spell), true);
    }
    else
    {
      this.configManager.unsetConfiguration(SpellbookConfig.GROUP, ((("spell_hidden_book_" + spellbook) + "_") + spell));
    }
  }

  getPosition(spellbook, spell) {
    let pos = this.configManager.getConfiguration(SpellbookConfig.GROUP, ((("spell_pos_book_" + spellbook) + "_") + spell), (int_).class);
    return ((pos == null) ? (-1) : pos);
  }

  setPosition(spellbook, spell, position) {
    this.configManager.setConfiguration(SpellbookConfig.GROUP, ((("spell_pos_book_" + spellbook) + "_") + spell), position);
  }

}

