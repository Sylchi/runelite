import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DiscordConfig } from './DiscordConfig.js';
import { DiscordGameEventType } from './DiscordGameEventType.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { DiscordPresence } from '../../discord/DiscordPresence.js';
import { DiscordService } from '../../discord/DiscordService.js';
import { PartyService } from '../../party/PartyService.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verifyNoMoreInteractions } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DiscordState } from './DiscordState.js';

export class DiscordStateTest {
  discordState;
  discordConfig;
  discordService;
  client;
  partyService;
  runeliteTitle = "RuneLite";
  runeliteVersion = "version";
  safeMode = false;

  static __fieldAnns = {
    discordState: { type: "DiscordState", anns: ["Inject"], ctor: () => DiscordState },
    discordConfig: { type: "DiscordConfig", anns: ["Mock","Bind"] },
    discordService: { type: "DiscordService", anns: ["Mock","Bind"], ctor: () => DiscordService },
    client: { type: "Client", anns: ["Mock","Bind"] },
    partyService: { type: "PartyService", anns: ["Mock","Bind"], ctor: () => PartyService },
    runeliteTitle: { type: "String", anns: ["Bind","Named(runelite.title)"], ctor: () => String },
    runeliteVersion: { type: "String", anns: ["Bind","Named(runelite.version)"], ctor: () => String },
    safeMode: { type: "boolean", anns: ["Bind","Named(safeMode)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (DiscordStateTest.__clinitDone) return;
    DiscordStateTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testStatusReset() {
    when(this.discordConfig.actionTimeout()).thenReturn((-1));
    when(this.discordConfig.elapsedTimeType()).thenReturn(DiscordConfig.ElapsedTimeType.ACTIVITY);
    this.discordState.triggerEvent(DiscordGameEventType.IN_MENU);
    verify(this.discordService).updatePresence(any((DiscordPresence).class));
    this.discordState.checkForTimeout();
    verifyNoMoreInteractions(this.discordService);
  }

  testStatusTimeout() {
    when(this.discordConfig.actionTimeout()).thenReturn((-1));
    when(this.discordConfig.elapsedTimeType()).thenReturn(DiscordConfig.ElapsedTimeType.ACTIVITY);
    this.discordState.triggerEvent(DiscordGameEventType.TRAINING_AGILITY);
    verify(this.discordService).updatePresence(any((DiscordPresence).class));
    this.discordState.checkForTimeout();
    verify(this.discordService, times(1)).clearPresence();
  }

  testAreaChange() {
    when(this.discordConfig.elapsedTimeType()).thenReturn(DiscordConfig.ElapsedTimeType.TOTAL);
    let captor = ArgumentCaptor.forClass((DiscordPresence).class);
    this.discordState.triggerEvent(DiscordGameEventType.IN_GAME);
    verify(this.discordService, times(1)).updatePresence(captor.capture());
    assertEquals(DiscordGameEventType.IN_GAME.getState(), captor.getValue().getState());
    this.discordState.triggerEvent(DiscordGameEventType.CITY_VARROCK);
    verify(this.discordService, times(2)).updatePresence(captor.capture());
    assertEquals(DiscordGameEventType.CITY_VARROCK.getState(), captor.getValue().getState());
    this.discordState.triggerEvent(DiscordGameEventType.IN_GAME);
    verify(this.discordService, times(3)).updatePresence(captor.capture());
    assertEquals(DiscordGameEventType.IN_GAME.getState(), captor.getValue().getState());
  }

}

