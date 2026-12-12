import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityHiderConfig } from './EntityHiderConfig.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { NameableContainer } from '../../../api/NameableContainer.js';
import { Player } from '../../../api/Player.js';
import { Hooks } from '../../callback/Hooks.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { PartyMember } from '../../party/PartyMember.js';
import { PartyService } from '../../party/PartyService.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { EntityHiderPlugin } from './EntityHiderPlugin.js';

export class EntityHiderPluginTest {
  plugin;
  client;
  config;
  hooks;
  partyService;
  ignoreNameableContainer;

  static __fieldAnns = {
    plugin: { type: "EntityHiderPlugin", anns: ["Inject"], ctor: () => EntityHiderPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "EntityHiderConfig", anns: ["Mock","Bind"] },
    hooks: { type: "Hooks", anns: ["Mock","Bind"], ctor: () => Hooks },
    partyService: { type: "PartyService", anns: ["Mock","Bind"], ctor: () => PartyService },
    ignoreNameableContainer: { type: "NameableContainer", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (EntityHiderPluginTest.__clinitDone) return;
    EntityHiderPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getIgnoreContainer()).thenReturn(this.ignoreNameableContainer);
  }

  testHideFriendsPositive() {
    when(this.config.hideOthers()).thenReturn(true);
    when(this.config.hideFriends()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Adam");
    when(player.isFriend()).thenReturn(true);
    assertFalse(this.plugin.shouldDraw(player, false));
    (player = mock((Player).class));
    when(player.getName()).thenReturn("Adam");
    when(player.isFriend()).thenReturn(false);
    assertFalse(this.plugin.shouldDraw(player, false));
  }

  testHideFriendsNegative() {
    when(this.config.hideOthers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Adam");
    when(player.isFriend()).thenReturn(false);
    assertFalse(this.plugin.shouldDraw(player, false));
    (player = mock((Player).class));
    when(player.getName()).thenReturn("Adam");
    when(player.isFriend()).thenReturn(true);
    assertTrue(this.plugin.shouldDraw(player, false));
  }

  testHideClansPositivie() {
    when(this.config.hideOthers()).thenReturn(true);
    when(this.config.hideFriendsChatMembers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Adam");
    when(player.isFriendsChatMember()).thenReturn(true);
    assertFalse(this.plugin.shouldDraw(player, false));
    (player = mock((Player).class));
    when(player.getName()).thenReturn("Adam");
    when(player.isFriendsChatMember()).thenReturn(false);
    assertFalse(this.plugin.shouldDraw(player, false));
  }

  testHideClansNegative() {
    when(this.config.hideOthers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Adam");
    when(player.isFriendsChatMember()).thenReturn(false);
    assertFalse(this.plugin.shouldDraw(player, false));
    (player = mock((Player).class));
    when(player.getName()).thenReturn("Adam");
    when(player.isFriendsChatMember()).thenReturn(true);
    assertTrue(this.plugin.shouldDraw(player, false));
  }

  testHideAndAttacker() {
    when(this.config.hideNPCs2D()).thenReturn(true);
    when(this.config.hideAttackers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let composition = mock((NPCComposition).class);
    let npc = mock((NPC).class);
    when(npc.getComposition()).thenReturn(composition);
    let player = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(npc.getInteracting()).thenReturn(player);
    assertFalse(this.plugin.shouldDraw(npc, true));
    assertTrue(this.plugin.shouldDraw(npc, false));
  }

  testHideAndNoAttacker() {
    when(this.config.hideNPCs2D()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let composition = mock((NPCComposition).class);
    let npc = mock((NPC).class);
    when(npc.getComposition()).thenReturn(composition);
    let player = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(npc.getInteracting()).thenReturn(player);
    assertTrue(this.plugin.shouldDraw(npc, true));
    assertTrue(this.plugin.shouldDraw(npc, false));
  }

  testHideAttacker() {
    when(this.config.hideAttackers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let composition = mock((NPCComposition).class);
    let npc = mock((NPC).class);
    when(npc.getComposition()).thenReturn(composition);
    let player = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(npc.getInteracting()).thenReturn(player);
    assertFalse(this.plugin.shouldDraw(npc, true));
    assertFalse(this.plugin.shouldDraw(npc, false));
  }

  testHidePartyMembersPositive() {
    when(this.config.hidePartyMembers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("test player");
    let partyMember = mock((PartyMember).class);
    when(this.partyService.isInParty()).thenReturn(true);
    when(this.partyService.getMemberByDisplayName(eq("test player"))).thenReturn(partyMember);
    assertFalse(this.plugin.shouldDraw(player, true));
    assertFalse(this.plugin.shouldDraw(player, false));
  }

  testHidePartyMembersNegative() {
    when(this.config.hidePartyMembers()).thenReturn(true);
    let configChanged = new ConfigChanged();
    configChanged.setGroup(EntityHiderConfig.GROUP);
    this.plugin.onConfigChanged(configChanged);
    let player = mock((Player).class);
    when(player.getName()).thenReturn("test player");
    when(this.partyService.isInParty()).thenReturn(true);
    when(this.partyService.getMemberByDisplayName("test player")).thenReturn(null);
    assertTrue(this.plugin.shouldDraw(player, true));
    assertTrue(this.plugin.shouldDraw(player, false));
  }

}

