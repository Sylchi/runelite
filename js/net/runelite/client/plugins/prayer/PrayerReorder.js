import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerConfig } from './PrayerConfig.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { GameState } from '../../../api/GameState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { ParamID } from '../../../api/ParamID.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { WidgetDrag } from '../../../api/events/WidgetDrag.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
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
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PrayerReorder {
  static __f_PRAYER_X_OFFSET_done = false;
  static get PRAYER_X_OFFSET() {
    if (!PrayerReorder.__f_PRAYER_X_OFFSET_done) { PrayerReorder.__f_PRAYER_X_OFFSET_done = true; PrayerReorder.__f_PRAYER_X_OFFSET = 37; }
    return PrayerReorder.__f_PRAYER_X_OFFSET;
  }
  static set PRAYER_X_OFFSET(v) { PrayerReorder.__f_PRAYER_X_OFFSET = v; PrayerReorder.__f_PRAYER_X_OFFSET_done = true; }
  static __f_PRAYER_Y_OFFSET_done = false;
  static get PRAYER_Y_OFFSET() {
    if (!PrayerReorder.__f_PRAYER_Y_OFFSET_done) { PrayerReorder.__f_PRAYER_Y_OFFSET_done = true; PrayerReorder.__f_PRAYER_Y_OFFSET = 37; }
    return PrayerReorder.__f_PRAYER_Y_OFFSET;
  }
  static set PRAYER_Y_OFFSET(v) { PrayerReorder.__f_PRAYER_Y_OFFSET = v; PrayerReorder.__f_PRAYER_Y_OFFSET_done = true; }
  static __f_QUICK_PRAYER_SPRITE_X_OFFSET_done = false;
  static get QUICK_PRAYER_SPRITE_X_OFFSET() {
    if (!PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET_done) { PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET_done = true; PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET = 2; }
    return PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET;
  }
  static set QUICK_PRAYER_SPRITE_X_OFFSET(v) { PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET = v; PrayerReorder.__f_QUICK_PRAYER_SPRITE_X_OFFSET_done = true; }
  static __f_QUICK_PRAYER_SPRITE_Y_OFFSET_done = false;
  static get QUICK_PRAYER_SPRITE_Y_OFFSET() {
    if (!PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET_done) { PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET_done = true; PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET = 2; }
    return PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET;
  }
  static set QUICK_PRAYER_SPRITE_Y_OFFSET(v) { PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET = v; PrayerReorder.__f_QUICK_PRAYER_SPRITE_Y_OFFSET_done = true; }
  static __f_PRAYER_COLUMN_COUNT_done = false;
  static get PRAYER_COLUMN_COUNT() {
    if (!PrayerReorder.__f_PRAYER_COLUMN_COUNT_done) { PrayerReorder.__f_PRAYER_COLUMN_COUNT_done = true; PrayerReorder.__f_PRAYER_COLUMN_COUNT = 5; }
    return PrayerReorder.__f_PRAYER_COLUMN_COUNT;
  }
  static set PRAYER_COLUMN_COUNT(v) { PrayerReorder.__f_PRAYER_COLUMN_COUNT = v; PrayerReorder.__f_PRAYER_COLUMN_COUNT_done = true; }
  static __f_LOCK_done = false;
  static get LOCK() {
    if (!PrayerReorder.__f_LOCK_done) { PrayerReorder.__f_LOCK_done = true; PrayerReorder.__f_LOCK = "Disable prayer reordering"; }
    return PrayerReorder.__f_LOCK;
  }
  static set LOCK(v) { PrayerReorder.__f_LOCK = v; PrayerReorder.__f_LOCK_done = true; }
  static __f_UNLOCK_done = false;
  static get UNLOCK() {
    if (!PrayerReorder.__f_UNLOCK_done) { PrayerReorder.__f_UNLOCK_done = true; PrayerReorder.__f_UNLOCK = "Enable prayer reordering"; }
    return PrayerReorder.__f_UNLOCK;
  }
  static set UNLOCK(v) { PrayerReorder.__f_UNLOCK = v; PrayerReorder.__f_UNLOCK_done = true; }
  static __f_FIXED_PRAYER_TAB_LOCK_done = false;
  static get FIXED_PRAYER_TAB_LOCK() {
    if (!PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK_done) { PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK_done = true; PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK = new WidgetMenuOption(PrayerReorder.LOCK, "", InterfaceID.Toplevel.STONE5); }
    return PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK;
  }
  static set FIXED_PRAYER_TAB_LOCK(v) { PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK = v; PrayerReorder.__f_FIXED_PRAYER_TAB_LOCK_done = true; }
  static __f_FIXED_PRAYER_TAB_UNLOCK_done = false;
  static get FIXED_PRAYER_TAB_UNLOCK() {
    if (!PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK_done) { PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK_done = true; PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK = new WidgetMenuOption(PrayerReorder.UNLOCK, "", InterfaceID.Toplevel.STONE5); }
    return PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK;
  }
  static set FIXED_PRAYER_TAB_UNLOCK(v) { PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK = v; PrayerReorder.__f_FIXED_PRAYER_TAB_UNLOCK_done = true; }
  static __f_RESIZABLE_PRAYER_TAB_LOCK_done = false;
  static get RESIZABLE_PRAYER_TAB_LOCK() {
    if (!PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK_done) { PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK_done = true; PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK = new WidgetMenuOption(PrayerReorder.LOCK, "", InterfaceID.ToplevelOsrsStretch.STONE5); }
    return PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK;
  }
  static set RESIZABLE_PRAYER_TAB_LOCK(v) { PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK = v; PrayerReorder.__f_RESIZABLE_PRAYER_TAB_LOCK_done = true; }
  static __f_RESIZABLE_PRAYER_TAB_UNLOCK_done = false;
  static get RESIZABLE_PRAYER_TAB_UNLOCK() {
    if (!PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK_done) { PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK_done = true; PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK = new WidgetMenuOption(PrayerReorder.UNLOCK, "", InterfaceID.ToplevelOsrsStretch.STONE5); }
    return PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK;
  }
  static set RESIZABLE_PRAYER_TAB_UNLOCK(v) { PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK = v; PrayerReorder.__f_RESIZABLE_PRAYER_TAB_UNLOCK_done = true; }
  static __f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK_done = false;
  static get RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK() {
    if (!PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK_done) { PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK_done = true; PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK = new WidgetMenuOption(PrayerReorder.LOCK, "", InterfaceID.ToplevelPreEoc.STONE5); }
    return PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK;
  }
  static set RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK(v) { PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK = v; PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK_done = true; }
  static __f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK_done = false;
  static get RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK() {
    if (!PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK_done) { PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK_done = true; PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK = new WidgetMenuOption(PrayerReorder.UNLOCK, "", InterfaceID.ToplevelPreEoc.STONE5); }
    return PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK;
  }
  static set RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK(v) { PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK = v; PrayerReorder.__f_RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK_done = true; }
  client;
  clientThread;
  configManager;
  chatMessageManager;
  menuManager;
  reordering;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (PrayerReorder.__clinitDone) return;
    PrayerReorder.__clinitDone = true;
  }

  startUp() {
    this.refreshPrayerTabOption();
    this.configManager.unsetConfiguration("reorderprayers", "unlockPrayerReordering");
    this.configManager.unsetConfiguration("reorderprayers", "prayerOrder");
    this.configManager.unsetConfiguration("runelite", "ReorderPrayersPlugin".toLowerCase());
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invokeLater(__mref(this, "redrawPrayers"));
    }
  }

  shutDown() {
    (this.reordering = false);
    this.clearPrayerTabMenus();
    this.clientThread.invokeLater(() => this.rebuildPrayers(false));
    this.clientThread.invokeLater(__mref(this, "redrawPrayers"));
  }

  reset() {
    for (const key of this.configManager.getConfigurationKeys((PrayerConfig.GROUP + ".prayer_order_book")))
    {
      let str = key.split("\\.", 2);
      if ((str.length == 2))
      {
        this.configManager.unsetConfiguration(str[0], str[1]);
      }
    }
    for (const key of this.configManager.getConfigurationKeys((PrayerConfig.GROUP + ".prayer_hidden_book")))
    {
      let str = key.split("\\.", 2);
      if ((str.length == 2))
      {
        this.configManager.unsetConfiguration(str[0], str[1]);
      }
    }
    this.clientThread.invokeLater(__mref(this, "redrawPrayers"));
  }

  getPrayerOrder(prayerbook) {
    let s = this.configManager.getConfiguration(PrayerConfig.GROUP, ("prayer_order_book_" + prayerbook));
    if ((s == null))
    {
      return null;
    }
    return Arrays.stream(s.split(",")).mapToInt(__mref(Integer, "parseInt")).toArray();
  }

  setPrayerOrder(prayerbook, prayers) {
    let s = Arrays.stream(prayers).mapToObj(__mref(Integer, "toString")).collect(Collectors.joining(","));
    this.configManager.setConfiguration(PrayerConfig.GROUP, ("prayer_order_book_" + prayerbook), s);
  }

  isHidden(prayerbook, prayer) {
    let b = this.configManager.getConfiguration(PrayerConfig.GROUP, ((("prayer_hidden_book_" + prayerbook) + "_") + prayer), (boolean_).class);
    return (b == Boolean.TRUE);
  }

  setHidden(prayerbook, prayer, hidden) {
    if (hidden)
    {
      this.configManager.setConfiguration(PrayerConfig.GROUP, ((("prayer_hidden_book_" + prayerbook) + "_") + prayer), true);
    }
    else
    {
      this.configManager.unsetConfiguration(PrayerConfig.GROUP, ((("prayer_hidden_book_" + prayerbook) + "_") + prayer));
    }
  }

  onWidgetDrag(event) {
    if ((this.client.getMouseCurrentButton() == 0))
    {
      let draggedWidget = this.client.getDraggedWidget();
      let draggedOnWidget = this.client.getDraggedOnWidget();
      if (((draggedWidget != null) && (draggedOnWidget != null)))
      {
        let draggedGroupId = WidgetUtil.componentToInterface(draggedWidget.getId());
        let draggedOnGroupId = WidgetUtil.componentToInterface(draggedOnWidget.getId());
        if (((draggedGroupId != InterfaceID.PRAYERBOOK) || (draggedOnGroupId != InterfaceID.PRAYERBOOK)))
        {
          return;
        }
        let prayerbook = this.client.getVarbitValue(VarbitID.PRAYERBOOK);
        let fromId = this.findPrayerIdFromComponent(prayerbook, draggedWidget);
        let toId = this.findPrayerIdFromComponent(prayerbook, draggedOnWidget);
        if (((fromId == (-1)) || (toId == (-1))))
        {
          return;
        }
        this.client.setDraggedOnWidget(null);
        let prayerOrder = this.getPrayerOrder(prayerbook);
        if ((prayerOrder == null))
        {
          (prayerOrder = this.defaultPrayerOrder(this.getPrayerBookEnum(prayerbook)));
        }
        let fromIdx = ArrayUtils.indexOf(prayerOrder, fromId);
        let toIdx = ArrayUtils.indexOf(prayerOrder, toId);
        PrayerReorder.log.debug("Swapping prayer {}<->{} (idx {}<->{})", fromId, toId, fromIdx, toIdx);
        let tmp = prayerOrder[toIdx];
        (prayerOrder[toIdx] = prayerOrder[fromIdx]);
        (prayerOrder[fromIdx] = tmp);
        this.setPrayerOrder(prayerbook, prayerOrder);
        this.rebuildPrayers(true);
      }
    }
  }

  onScriptPostFired(scriptPostFired) {
    let scriptId = scriptPostFired.getScriptId();
    if ((((this.reordering && (scriptId == ScriptID.PRAYER_UPDATEBUTTON)) || (scriptId == ScriptID.PRAYER_REDRAW)) || (scriptId == ScriptID.QUICKPRAYER_INIT)))
    {
      this.rebuildPrayers(this.reordering);
    }
  }

  getPrayerBookEnum(prayerbook) {
    if ((prayerbook == 1))
    {
      return this.client.getEnum(EnumID.PRAYERS_RUINOUS);
    }
    return this.client.getEnum(EnumID.PRAYERS_NORMAL);
  }

  defaultPrayerOrder(prayerEnum) {
    return Arrays.stream(prayerEnum.getKeys()).boxed().sorted(Comparator.comparing((id) => {
      let prayerObjId = prayerEnum.getIntValue(id);
      let prayerObj = this.client.getItemDefinition(prayerObjId);
      return prayerObj.getIntValue(ParamID.OC_PRAYER_LEVEL);
})).mapToInt((i) => i).toArray();
  }

  findPrayerIdFromComponent(prayerbook, component) {
    let prayers = this.getPrayerBookEnum(prayerbook);
    let keys = prayers.getKeys();
    let vals = prayers.getIntVals();
    for (let i = 0; (i < keys.length); (i++))
    {
      let prayer = this.client.getItemDefinition(vals[i]);
      if ((prayer.getIntValue(ParamID.OC_PRAYER_COMPONENT) == component.getId()))
      {
        return keys[i];
      }
    }
    return (-1);
  }

  clearPrayerTabMenus() {
    this.menuManager.removeManagedCustomMenu(PrayerReorder.FIXED_PRAYER_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(PrayerReorder.RESIZABLE_PRAYER_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(PrayerReorder.RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK);
    this.menuManager.removeManagedCustomMenu(PrayerReorder.FIXED_PRAYER_TAB_UNLOCK);
    this.menuManager.removeManagedCustomMenu(PrayerReorder.RESIZABLE_PRAYER_TAB_UNLOCK);
    this.menuManager.removeManagedCustomMenu(PrayerReorder.RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK);
  }

  reordering(state) {
    (this.reordering = state);
    let message = (this.reordering ? "Prayer book reordering is now enabled." : "Prayer book reordering is now disabled.");
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
    this.refreshPrayerTabOption();
    this.redrawPrayers();
  }

  refreshPrayerTabOption() {
    this.clearPrayerTabMenus();
    if (this.reordering)
    {
      this.menuManager.addManagedCustomMenu(PrayerReorder.FIXED_PRAYER_TAB_LOCK, (e) => this.reordering(false));
      this.menuManager.addManagedCustomMenu(PrayerReorder.RESIZABLE_PRAYER_TAB_LOCK, (e) => this.reordering(false));
      this.menuManager.addManagedCustomMenu(PrayerReorder.RESIZABLE_BOTTOM_LINE_PRAYER_TAB_LOCK, (e) => this.reordering(false));
    }
    else
    {
      this.menuManager.addManagedCustomMenu(PrayerReorder.FIXED_PRAYER_TAB_UNLOCK, (e) => this.reordering(true));
      this.menuManager.addManagedCustomMenu(PrayerReorder.RESIZABLE_PRAYER_TAB_UNLOCK, (e) => this.reordering(true));
      this.menuManager.addManagedCustomMenu(PrayerReorder.RESIZABLE_BOTTOM_LINE_PRAYER_TAB_UNLOCK, (e) => this.reordering(true));
    }
  }

  redrawPrayers() {
    let w = this.client.getWidget(InterfaceID.PRAYERBOOK, 0);
    if ((w != null))
    {
      this.client.runScript(w.getOnVarTransmitListener());
    }
  }

  rebuildPrayers(unlocked) {
    let prayerbook = this.client.getVarbitValue(VarbitID.PRAYERBOOK);
    let prayerBookEnum = this.getPrayerBookEnum(prayerbook);
    let prayerIds = MoreObjects.firstNonNull(this.getPrayerOrder(prayerbook), this.defaultPrayerOrder(prayerBookEnum));
    if (this.isInterfaceOpen(InterfaceID.PRAYERBOOK))
    {
      let index = 0;
      for (const prayerId of prayerIds)
      {
        let prayerObjId = prayerBookEnum.getIntValue(prayerId);
        let prayerObj = this.client.getItemDefinition(prayerObjId);
        let prayerWidget = this.client.getWidget(prayerObj.getIntValue(ParamID.OC_PRAYER_COMPONENT));
        (prayerWidget != null);
        let widgetConfig = prayerWidget.getClickMask();
        if (unlocked)
        {
          (widgetConfig |= (DRAG | DRAG_ON));
        }
        else
        {
          (widgetConfig &= (~(DRAG | DRAG_ON)));
        }
        prayerWidget.setClickMask(widgetConfig);
        let hidden = this.isHidden(prayerbook, prayerId);
        if ((hidden && (!unlocked)))
        {
          prayerWidget.setHidden(true);
          (index++);
          continue;
        }
        if (unlocked)
        {
          prayerWidget.setHidden(false);
          if (hidden)
          {
            prayerWidget.setAction(3, "Unhide");
            prayerWidget.getChild(1).setOpacity(200);
          }
          else
          {
            prayerWidget.setAction(3, "Hide");
          }
        }
        else
        {
          prayerWidget.setAction(3, null);
        }
        let x = (index % PrayerReorder.PRAYER_COLUMN_COUNT);
        let y = (Math.trunc(index / PrayerReorder.PRAYER_COLUMN_COUNT));
        let widgetX = (x * PrayerReorder.PRAYER_X_OFFSET);
        let widgetY = (y * PrayerReorder.PRAYER_Y_OFFSET);
        prayerWidget.setPos(widgetX, widgetY);
        prayerWidget.revalidate();
        (index++);
      }
      this.createWarning(unlocked);
    }
    if (this.isInterfaceOpen(InterfaceID.QUICKPRAYER))
    {
      let prayersContainer = this.client.getWidget(InterfaceID.Quickprayer.BUTTONS);
      if ((prayersContainer == null))
      {
        return;
      }
      let prayerWidgets = prayersContainer.getDynamicChildren();
      if (((prayerWidgets == null) || (prayerWidgets.length != (prayerBookEnum.size() * 3))))
      {
        return;
      }
      let sortedPrayers = this.defaultPrayerOrder(prayerBookEnum);
      let index = 0;
      for (const prayerId of prayerIds)
      {
        let x = (index % PrayerReorder.PRAYER_COLUMN_COUNT);
        let y = (Math.trunc(index / PrayerReorder.PRAYER_COLUMN_COUNT));
        let prayerWidget = prayerWidgets[prayerId];
        prayerWidget.setPos((x * PrayerReorder.PRAYER_X_OFFSET), (y * PrayerReorder.PRAYER_Y_OFFSET));
        prayerWidget.revalidate();
        let sortedIdx = ArrayUtils.indexOf(sortedPrayers, prayerId);
        let childId = (prayerBookEnum.size() + (2 * sortedIdx));
        let prayerSpriteWidget = prayerWidgets[childId];
        prayerSpriteWidget.setPos((PrayerReorder.QUICK_PRAYER_SPRITE_X_OFFSET + (x * PrayerReorder.PRAYER_X_OFFSET)), (PrayerReorder.QUICK_PRAYER_SPRITE_Y_OFFSET + (y * PrayerReorder.PRAYER_Y_OFFSET)));
        prayerSpriteWidget.revalidate();
        let prayerToggleWidget = prayerWidgets[(childId + 1)];
        prayerToggleWidget.setPos((x * PrayerReorder.PRAYER_X_OFFSET), (y * PrayerReorder.PRAYER_Y_OFFSET));
        prayerToggleWidget.revalidate();
        (index++);
      }
    }
  }

  createWarning(unlocked) {
    let w = this.client.getWidget(InterfaceID.Prayerbook.UNIVERSE);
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

  isInterfaceOpen(interfaceId) {
    return (this.client.getWidget(interfaceId, 0) != null);
  }

  onMenuOptionClicked(menuOptionClicked) {
    if ((((this.reordering && (menuOptionClicked.getMenuAction() == MenuAction.CC_OP)) && (menuOptionClicked.getId() == 4)) && (__eq("Hide", menuOptionClicked.getMenuOption()) || __eq("Unhide", menuOptionClicked.getMenuOption()))))
    {
      let widget = menuOptionClicked.getWidget();
      let prayerbook = this.client.getVarbitValue(VarbitID.PRAYERBOOK);
      let prayerId = this.findPrayerIdFromComponent(prayerbook, widget);
      if ((prayerId != (-1)))
      {
        (widget = widget.getChild(1));
        let hidden = this.isHidden(prayerbook, prayerId);
        if (hidden)
        {
          widget.setOpacity(0);
          this.setHidden(prayerbook, prayerId, false);
        }
        else
        {
          widget.setOpacity(200);
          this.setHidden(prayerbook, prayerId, true);
        }
      }
    }
  }

  onProfileChanged(e) {
    this.clientThread.invokeLater(__mref(this, "redrawPrayers"));
  }

}

