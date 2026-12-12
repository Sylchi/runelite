import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { CameraConfig } from './CameraConfig.js';
import { CameraPlugin } from './CameraPlugin.js';

export class CameraPluginTest {
  cameraPlugin;
  client;
  cameraConfig;
  mouseManager;
  keyManager;

  static __fieldAnns = {
    cameraPlugin: { type: "CameraPlugin", anns: ["Inject"], ctor: () => CameraPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    cameraConfig: { type: "CameraConfig", anns: ["Mock","Bind"], ctor: () => CameraConfig },
    mouseManager: { type: "MouseManager", anns: ["Mock","Bind"], ctor: () => MouseManager },
    keyManager: { type: "KeyManager", anns: ["Mock","Bind"], ctor: () => KeyManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CameraPluginTest.__clinitDone) return;
    CameraPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testHasMenuEntries() {
    this.test(true, true, true, true, false);
    this.test(true, true, true, false, false);
    this.test(true, true, false, true, false);
    this.test(true, true, false, false, true);
    this.test(false, true, true, true, false);
    this.test(false, true, true, false, false);
    this.test(false, true, false, true, true);
    this.test(false, true, false, false, true);
  }

  test(hasOp, hasExamine, rightClickExamine, rightClickObject, movesCamera) {
    (!(hasOp && (!hasExamine)));
    let menus = new ArrayList();
    if (hasOp)
    {
      let entry = mock((MenuEntry).class);
      when(entry.getType()).thenReturn(MenuAction.GAME_OBJECT_FIRST_OPTION);
      menus.add(entry);
    }
    if (hasExamine)
    {
      let entry = mock((MenuEntry).class);
      when(entry.getType()).thenReturn(MenuAction.EXAMINE_OBJECT);
      menus.add(entry);
    }
    when(this.cameraConfig.rightClickObjects()).thenReturn(rightClickObject);
    when(this.cameraConfig.rightClickExamine()).thenReturn(rightClickExamine);
    assertEquals((!movesCamera), this.cameraPlugin.hasMenuEntries(menus.toArray(new Array(0))));
  }

}

