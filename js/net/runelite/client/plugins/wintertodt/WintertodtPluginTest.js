import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { WintertodtConfig } from './WintertodtConfig.js';
import { WintertodtOverlay } from './WintertodtOverlay.js';
import { WintertodtPlugin } from './WintertodtPlugin.js';

export class WintertodtPluginTest {
  wintertodtPlugin;
  config;
  wintertodtOverlay;
  overlayManager;
  notifier;
  client;

  static __fieldAnns = {
    wintertodtPlugin: { type: "WintertodtPlugin", anns: ["Inject"], ctor: () => WintertodtPlugin },
    config: { type: "WintertodtConfig", anns: ["Mock","Bind"], ctor: () => WintertodtConfig },
    wintertodtOverlay: { type: "WintertodtOverlay", anns: ["Mock","Bind"], ctor: () => WintertodtOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Mock","Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtPluginTest.__clinitDone) return;
    WintertodtPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    let local = mock((Player).class);
    when(local.getWorldLocation()).thenReturn(new WorldPoint(1600, 3968, 0));
    when(this.client.getLocalPlayer()).thenReturn(local);
    this.wintertodtPlugin.onGameTick(new GameTick());
  }

  matchStartingNotification_shouldNotify_when15SecondsOptionSelected() {
    when(this.config.roundNotification()).thenReturn(15);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.WINT_TRANSMIT_RESPAWNDELAY);
    varbitChanged.setValue(35);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(25);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    verify(this.notifier, times(1)).notify("Wintertodt round is about to start");
  }

  matchStartingNotification_shouldNotify_when10SecondsOptionSelected() {
    when(this.config.roundNotification()).thenReturn(10);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.WINT_TRANSMIT_RESPAWNDELAY);
    varbitChanged.setValue(20);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(16);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    verify(this.notifier, times(1)).notify("Wintertodt round is about to start");
  }

  matchStartingNotification_shouldNotify_when5SecondsOptionSelected() {
    when(this.config.roundNotification()).thenReturn(5);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.WINT_TRANSMIT_RESPAWNDELAY);
    varbitChanged.setValue(10);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(8);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    verify(this.notifier, times(1)).notify("Wintertodt round is about to start");
  }

  matchStartingNotification_shouldNotifyOnce() {
    when(this.config.roundNotification()).thenReturn(5);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.WINT_TRANSMIT_RESPAWNDELAY);
    varbitChanged.setValue(0);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(10);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(8);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(6);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(5);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    varbitChanged.setValue(4);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    verify(this.notifier, times(1)).notify("Wintertodt round is about to start");
  }

  matchStartingNotification_shouldNotNotify_whenNoneOptionSelected() {
    when(this.config.roundNotification()).thenReturn(5);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.WINT_TRANSMIT_RESPAWNDELAY);
    this.wintertodtPlugin.onVarbitChanged(varbitChanged);
    verify(this.notifier, times(0)).notify("Wintertodt round is about to start");
  }

}

