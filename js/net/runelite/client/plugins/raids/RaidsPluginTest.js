import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Raid } from './Raid.js';
import { RaidRoom } from './RaidRoom.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { Notifier } from '../../Notifier.js';
import { ChatClient } from '../../chat/ChatClient.js';
import { ChatColorConfig } from '../../config/ChatColorConfig.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ImageCapture } from '../../util/ImageCapture.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { RaidsConfig } from './RaidsConfig.js';
import { RaidsOverlay } from './RaidsOverlay.js';
import { RaidsPlugin } from './RaidsPlugin.js';

export class RaidsPluginTest {
  client;
  executor;
  chatColorConfig;
  runeliteConfig;
  imageCapture;
  notifier;
  chatClient;
  infoBoxManager;
  overlayManager;
  raidsConfig;
  raidsOverlay;
  raidsPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    executor: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    chatColorConfig: { type: "ChatColorConfig", anns: ["Mock","Bind"] },
    runeliteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    imageCapture: { type: "ImageCapture", anns: ["Mock","Bind"], ctor: () => ImageCapture },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    chatClient: { type: "ChatClient", anns: ["Mock","Bind"], ctor: () => ChatClient },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    raidsConfig: { type: "RaidsConfig", anns: ["Mock","Bind"], ctor: () => RaidsConfig },
    raidsOverlay: { type: "RaidsOverlay", anns: ["Mock","Bind"], ctor: () => RaidsOverlay },
    raidsPlugin: { type: "RaidsPlugin", anns: ["Inject"], ctor: () => RaidsPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RaidsPluginTest.__clinitDone) return;
    RaidsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.raidsConfig.whitelistedRooms()).thenReturn("");
    when(this.raidsConfig.blacklistedRooms()).thenReturn("");
    when(this.raidsConfig.whitelistedRotations()).thenReturn("");
    when(this.raidsConfig.whitelistedLayouts()).thenReturn("");
  }

  testRotationWhitelist() {
    when(this.raidsConfig.whitelistedRotations()).thenReturn("Muttadiles, Tekton, Mystics");
    this.raidsPlugin.updateLists();
    let raidRooms = [RaidRoom.MUTTADILES, RaidRoom.TEKTON, RaidRoom.MYSTICS];
    let raid = mock((Raid).class);
    when(raid.getCombatRooms()).thenReturn(raidRooms);
    this.raidsPlugin.setRaid(raid);
    assertTrue(this.raidsPlugin.getRotationMatches());
  }

  testRotationWhitelistMultiple() {
    when(this.raidsConfig.whitelistedRotations()).thenReturn("Vanguards, Vespula, Vasa \nMuttadiles, Tekton, Mystics");
    this.raidsPlugin.updateLists();
    let raidRooms = [RaidRoom.MUTTADILES, RaidRoom.TEKTON, RaidRoom.MYSTICS];
    let raid = mock((Raid).class);
    when(raid.getCombatRooms()).thenReturn(raidRooms);
    this.raidsPlugin.setRaid(raid);
    assertTrue(this.raidsPlugin.getRotationMatches());
  }

  testRotationWhitelistBackwards() {
    when(this.raidsConfig.whitelistedRotations()).thenReturn("muttadiles, tekton, mystics");
    this.raidsPlugin.updateLists();
    let raidRooms = [RaidRoom.MYSTICS, RaidRoom.TEKTON, RaidRoom.MUTTADILES];
    let raid = mock((Raid).class);
    when(raid.getCombatRooms()).thenReturn(raidRooms);
    this.raidsPlugin.setRaid(raid);
    assertFalse(this.raidsPlugin.getRotationMatches());
  }

}

