import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WidgetMenuOption } from './WidgetMenuOption.js';
import { TestMenuEntry } from './TestMenuEntry.js';
import { Guice } from '../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../api/Client.js';
import { MenuAction } from '../../api/MenuAction.js';
import { RUNELITE } from '../../api/MenuAction.js';
import { MenuEntry } from '../../api/MenuEntry.js';
import { MenuEntryAdded } from '../../api/events/MenuEntryAdded.js';
import { InterfaceID } from '../../api/gameval/InterfaceID.js';
import { Text } from '../util/Text.js';
import { assertArrayEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { anyInt } from '../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { times } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { MenuManager } from './MenuManager.js';

export class MenuManagerTest {
  menuManager;
  client;
  CANCEL = MenuManagerTest.createMenuEntry("Cancel", "", MenuAction.CANCEL, InterfaceID.Orbs.WORLDMAP);
  createdMenuEntries = new ArrayList();

  static __fieldAnns = {
    menuManager: { type: "MenuManager", anns: ["Inject"], ctor: () => MenuManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MenuManagerTest.__clinitDone) return;
    MenuManagerTest.__clinitDone = true;
  }

  static createMenuEntry(option, target, type, param1) {
    MenuManagerTest.__clinit();
    let menuEntry = new TestMenuEntry();
    menuEntry.setOption(option);
    menuEntry.setTarget(target);
    menuEntry.setType(type);
    menuEntry.setParam1(param1);
    return menuEntry;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.createMenuEntry(anyInt())).thenAnswer((a) => {
      let e = new TestMenuEntry();
      this.createdMenuEntries.add(e);
      return e;
});
    when(this.client.getMenuEntries()).thenReturn([this.CANCEL]);
  }

  testManagedMenuOrder() {
    let first = MenuManagerTest.createMenuEntry("Test", "First Entry", RUNELITE, InterfaceID.Orbs.WORLDMAP);
    let second = MenuManagerTest.createMenuEntry("Test", "Second Entry", RUNELITE, InterfaceID.Orbs.WORLDMAP);
    let third = MenuManagerTest.createMenuEntry("Test", "Third Entry", RUNELITE, InterfaceID.Orbs.WORLDMAP);
    this.menuManager.addManagedCustomMenu(new WidgetMenuOption(first.getOption(), first.getTarget(), InterfaceID.Orbs.WORLDMAP), null);
    this.menuManager.addManagedCustomMenu(new WidgetMenuOption(second.getOption(), second.getTarget(), InterfaceID.Orbs.WORLDMAP), null);
    this.menuManager.addManagedCustomMenu(new WidgetMenuOption(third.getOption(), third.getTarget(), InterfaceID.Orbs.WORLDMAP), null);
    this.menuManager.onMenuEntryAdded(new MenuEntryAdded(MenuManagerTest.createMenuEntry("Cancel", "", MenuAction.CC_OP, InterfaceID.Orbs.WORLDMAP)));
    verify(this.client, times(3)).createMenuEntry(anyInt());
    for (const resultEntry of this.createdMenuEntries)
    {
      let resultTarget = resultEntry.getTarget();
      if ((resultTarget != null))
      {
        resultEntry.setTarget(Text.removeTags(resultEntry.getTarget()));
      }
    }
    assertArrayEquals([third, second, first], Lists.reverse(this.createdMenuEntries).toArray(new Array(0)));
  }

}

