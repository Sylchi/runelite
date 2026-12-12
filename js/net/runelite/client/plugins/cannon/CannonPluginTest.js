import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CannonCounter } from './CannonCounter.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Notifier } from '../../Notifier.js';
import { Notification } from '../../config/Notification.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { CannonConfig } from './CannonConfig.js';
import { CannonOverlay } from './CannonOverlay.js';
import { CannonPlugin } from './CannonPlugin.js';
import { CannonSpotOverlay } from './CannonSpotOverlay.js';

export class CannonPluginTest {
  plugin;
  config;
  cannonOverlay;
  cannonSpotOverlay;
  infoBoxManager;
  notifier;
  itemManager;
  client;
  overlayManager;
  cannonAmmoChanged = new VarbitChanged();

  static __fieldAnns = {
    plugin: { type: "CannonPlugin", anns: ["Inject"], ctor: () => CannonPlugin },
    config: { type: "CannonConfig", anns: ["Mock","Bind"], ctor: () => CannonConfig },
    cannonOverlay: { type: "CannonOverlay", anns: ["Mock","Bind"], ctor: () => CannonOverlay },
    cannonSpotOverlay: { type: "CannonSpotOverlay", anns: ["Mock","Bind"], ctor: () => CannonSpotOverlay },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CannonPluginTest.__clinitDone) return;
    CannonPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    this.cannonAmmoChanged.setVarpId(VarPlayerID.ROCKTHROWER);
  }

  testAmmoCountOnPlace() {
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.DROPCANNON);
    varbitChanged.setValue(4);
    this.plugin.onVarbitChanged(varbitChanged);
    assertTrue(this.plugin.isCannonPlaced());
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    assertEquals(0, this.plugin.getCballsLeft());
    this.cannonAmmoChanged.setValue(30);
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    assertEquals(30, this.plugin.getCballsLeft());
  }

  testCannonInfoBox() {
    when(this.config.showInfobox()).thenReturn(true);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.DROPCANNON);
    varbitChanged.setValue(4);
    this.plugin.onVarbitChanged(varbitChanged);
    assertTrue(this.plugin.isCannonPlaced());
    assertEquals(0, this.plugin.getCballsLeft());
    verify(this.infoBoxManager).addInfoBox(any((CannonCounter).class));
  }

  testThresholdNotificationShouldNotify() {
    when(this.config.showCannonNotifications()).thenReturn(Notification.ON);
    when(this.config.lowWarningThreshold()).thenReturn(10);
    this.cannonAmmoChanged.setValue(30);
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    this.cannonAmmoChanged.setValue(10);
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    verify(this.notifier, times(1)).notify(Notification.ON, "Your cannon has 10 cannon balls remaining!");
  }

  testThresholdNotificationShouldNotifyOnce() {
    when(this.config.showCannonNotifications()).thenReturn(Notification.ON);
    when(this.config.lowWarningThreshold()).thenReturn(10);
    for (let cballs = 15; (cballs >= 8); (cballs--))
    {
      this.cannonAmmoChanged.setValue(cballs);
      this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    }
    verify(this.notifier, times(1)).notify(Notification.ON, "Your cannon has 10 cannon balls remaining!");
  }

  testThresholdNotificationsShouldNotNotify() {
    when(this.config.lowWarningThreshold()).thenReturn(0);
    this.cannonAmmoChanged.setValue(30);
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    this.cannonAmmoChanged.setValue(10);
    this.plugin.onVarbitChanged(this.cannonAmmoChanged);
    verify(this.notifier, never()).notify(any((Notification).class), eq("Your cannon has 10 cannon balls remaining!"));
  }

  testCannonOutOfAmmo() {
    when(this.config.showCannonNotifications()).thenReturn(Notification.ON);
    let cannonOutOfAmmo = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "Your cannon is out of ammo!", "", 0);
    this.plugin.onChatMessage(cannonOutOfAmmo);
    verify(this.notifier, times(1)).notify(Notification.ON, "Your cannon is out of ammo!");
  }

}

