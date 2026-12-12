import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Preconditions } from '../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { LinkedHashMultimap } from '../../../../../tools/runtime/com/google/common/collect/LinkedHashMultimap.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../api/Client.js';
import { MenuAction } from '../../api/MenuAction.js';
import { MenuEntry } from '../../api/MenuEntry.js';
import { MenuEntryAdded } from '../../api/events/MenuEntryAdded.js';
import { PlayerMenuOptionsChanged } from '../../api/events/PlayerMenuOptionsChanged.js';
import { EventBus } from '../eventbus/EventBus.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { WidgetMenuOption } from './WidgetMenuOption.js';

export class MenuManager {
  static __f_IDX_LOWER_done = false;
  static get IDX_LOWER() {
    if (!MenuManager.__f_IDX_LOWER_done) { MenuManager.__f_IDX_LOWER_done = true; MenuManager.__f_IDX_LOWER = 4; }
    return MenuManager.__f_IDX_LOWER;
  }
  static set IDX_LOWER(v) { MenuManager.__f_IDX_LOWER = v; MenuManager.__f_IDX_LOWER_done = true; }
  static __f_IDX_UPPER_done = false;
  static get IDX_UPPER() {
    if (!MenuManager.__f_IDX_UPPER_done) { MenuManager.__f_IDX_UPPER_done = true; MenuManager.__f_IDX_UPPER = 8; }
    return MenuManager.__f_IDX_UPPER;
  }
  static set IDX_UPPER(v) { MenuManager.__f_IDX_UPPER = v; MenuManager.__f_IDX_UPPER_done = true; }
  client;
  playerMenuIndexMap = new HashMap();
  managedMenuOptions = LinkedHashMultimap.create();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, eventBus) {
    (this.client = client);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuManager.__clinitDone) return;
    MenuManager.__clinitDone = true;
  }

  addManagedCustomMenu(customMenuOption, callback) {
    for (const id of customMenuOption.getWidgetIds())
    {
      this.managedMenuOptions.put(id, customMenuOption);
    }
    (customMenuOption.callback = callback);
  }

  removeManagedCustomMenu(customMenuOption) {
    for (const id of customMenuOption.getWidgetIds())
    {
      this.managedMenuOptions.remove(id, customMenuOption);
    }
  }

  static menuContainsCustomMenu(menuEntries, customMenuOption) {
    MenuManager.__clinit();
    for (const menuEntry of menuEntries)
    {
      let option = menuEntry.getOption();
      let target = menuEntry.getTarget();
      if ((__eq(option, customMenuOption.getMenuOption()) && __eq(target, customMenuOption.getMenuTarget())))
      {
        return true;
      }
    }
    return false;
  }

  onMenuEntryAdded(event) {
    if ((this.client.isWidgetSelected() || (event.getType() != MenuAction.CC_OP.getId())))
    {
      return;
    }
    let widgetId = event.getActionParam1();
    let options = this.managedMenuOptions.get_(widgetId);
    if (__isEmpty(options))
    {
      return;
    }
    let menuEntries = this.client.getMenuEntries();
    let insertIdx = (-1);
    for (const currentMenu of options)
    {
      if (MenuManager.menuContainsCustomMenu(menuEntries, currentMenu))
      {
        return;
      }
      this.client.createMenuEntry((insertIdx--)).setOption(currentMenu.getMenuOption()).setTarget(currentMenu.getMenuTarget()).setType(MenuAction.RUNELITE).setParam1(widgetId).onClick(currentMenu.callback);
    }
  }

  addPlayerMenuItem(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.addPlayerMenuItem$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string') return this.addPlayerMenuItem$2(...__args);
    }
  }

  addPlayerMenuItem$1(menuText) {
    Preconditions.checkNotNull(menuText);
    let playerMenuIndex = this.findEmptyPlayerMenuIndex();
    if ((playerMenuIndex == MenuManager.IDX_UPPER))
    {
      return;
    }
    this.addPlayerMenuItem(playerMenuIndex, menuText);
  }

  addPlayerMenuItem$2(playerOptionIndex, menuText) {
    (this.client.getPlayerOptions()[playerOptionIndex] = menuText);
    (this.client.getPlayerOptionsPriorities()[playerOptionIndex] = true);
    (this.client.getPlayerMenuTypes()[playerOptionIndex] = MenuAction.RUNELITE_PLAYER.getId());
    this.playerMenuIndexMap.put(playerOptionIndex, menuText);
  }

  removePlayerMenuItem(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.removePlayerMenuItem$1(...__args);
      if (typeof __args[0] === 'number') return this.removePlayerMenuItem$1(...__args);
    }
  }

  removePlayerMenuItem$1(menuText) {
    Preconditions.checkNotNull(menuText);
    for (const entry of this.playerMenuIndexMap.entrySet())
    {
      if (__eqIgnoreCase(entry.getValue(), menuText))
      {
        this.removePlayerMenuItem(entry.getKey());
        break;
      }
    }
  }

  removePlayerMenuItem$1(playerOptionIndex) {
    (this.client.getPlayerOptions()[playerOptionIndex] = null);
    this.playerMenuIndexMap.remove(playerOptionIndex);
  }

  onPlayerMenuOptionsChanged(event) {
    let idx = event.getIndex();
    let menuText = this.playerMenuIndexMap.get_(idx);
    if ((menuText == null))
    {
      return;
    }
    let newIdx = this.findEmptyPlayerMenuIndex();
    if ((newIdx == MenuManager.IDX_UPPER))
    {
      MenuManager.log.debug("Client has updated player menu index {} where option {} was, and there are no more free slots available", idx, menuText);
      return;
    }
    MenuManager.log.debug("Client has updated player menu index {} where option {} was, moving to index {}", idx, menuText, newIdx);
    this.playerMenuIndexMap.remove(idx);
    this.addPlayerMenuItem(newIdx, menuText);
  }

  findEmptyPlayerMenuIndex() {
    let index = MenuManager.IDX_LOWER;
    let playerOptions = this.client.getPlayerOptions();
    while (((index < MenuManager.IDX_UPPER) && (playerOptions[index] != null)))
    {
      (index++);
    }
    return index;
  }

}

