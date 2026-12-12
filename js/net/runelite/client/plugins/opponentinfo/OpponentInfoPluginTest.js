import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertSame } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { OpponentInfoConfig } from './OpponentInfoConfig.js';
import { OpponentInfoOverlay } from './OpponentInfoOverlay.js';
import { OpponentInfoPlugin } from './OpponentInfoPlugin.js';
import { PlayerComparisonOverlay } from './PlayerComparisonOverlay.js';

export class OpponentInfoPluginTest {
  client;
  overlayManager;
  config;
  opponentInfoOverlay;
  playerComparisonOverlay;
  plugin;
  localPlayer = mock((Player).class);

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    config: { type: "OpponentInfoConfig", anns: ["Mock","Bind"], ctor: () => OpponentInfoConfig },
    opponentInfoOverlay: { type: "OpponentInfoOverlay", anns: ["Mock","Bind"], ctor: () => OpponentInfoOverlay },
    playerComparisonOverlay: { type: "PlayerComparisonOverlay", anns: ["Mock","Bind"], ctor: () => PlayerComparisonOverlay },
    plugin: { type: "OpponentInfoPlugin", anns: ["Inject"], ctor: () => OpponentInfoPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (OpponentInfoPluginTest.__clinitDone) return;
    OpponentInfoPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getLocalPlayer()).thenReturn(this.localPlayer);
  }

  testNpcInteractions() {
    let npc = mock((NPC).class);
    this.interactingChanged(npc, this.localPlayer);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(npc, null);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(this.localPlayer, npc);
    assertSame(npc, this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(npc, this.localPlayer);
    assertSame(npc, this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(this.localPlayer, null);
    assertSame(npc, this.plugin.getLastOpponent());
    assertNotNull(this.plugin.getLastTime());
  }

  testOtherPlayerInteractions() {
    let otherPlayer = mock((Player).class);
    this.interactingChanged(otherPlayer, this.localPlayer);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(otherPlayer, null);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(this.localPlayer, otherPlayer);
    assertSame(otherPlayer, this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(otherPlayer, this.localPlayer);
    assertSame(otherPlayer, this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(this.localPlayer, null);
    assertSame(otherPlayer, this.plugin.getLastOpponent());
    assertNotNull(this.plugin.getLastTime());
  }

  testNonLocalPlayerInteractions() {
    let otherPlayer = mock((Player).class);
    let npc = mock((NPC).class);
    this.interactingChanged(otherPlayer, npc);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(npc, otherPlayer);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(otherPlayer, null);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
    this.interactingChanged(npc, null);
    assertNull(this.plugin.getLastOpponent());
    assertNull(this.plugin.getLastTime());
  }

  interactingChanged(source, target) {
    when(source.getInteracting()).thenReturn(target);
    this.plugin.onInteractingChanged(new InteractingChanged(source, target));
  }

}

