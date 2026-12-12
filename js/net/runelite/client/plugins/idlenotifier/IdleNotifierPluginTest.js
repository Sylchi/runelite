import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { IdleNotifierConfig } from './IdleNotifierConfig.js';
import { IdleNotifierPlugin } from './IdleNotifierPlugin.js';

export class IdleNotifierPluginTest {
  static __f_UNKNOWN_ANIMATION_done = false;
  static get UNKNOWN_ANIMATION() {
    if (!IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION_done) { IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION_done = true; IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION = (-2); }
    return IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION;
  }
  static set UNKNOWN_ANIMATION(v) { IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION = v; IdleNotifierPluginTest.__f_UNKNOWN_ANIMATION_done = true; }
  client;
  config;
  notifier;
  configManager;
  plugin;
  monster;
  randomEvent;
  fishingSpot;
  player;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "IdleNotifierConfig", anns: ["Mock","Bind"], ctor: () => IdleNotifierConfig },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    plugin: { type: "IdleNotifierPlugin", anns: ["Inject"], ctor: () => IdleNotifierPlugin },
    monster: { type: "NPC", anns: ["Mock"] },
    randomEvent: { type: "NPC", anns: ["Mock"] },
    fishingSpot: { type: "NPC", anns: ["Mock"] },
    player: { type: "Player", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (IdleNotifierPluginTest.__clinitDone) return;
    IdleNotifierPluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    let monsterActions = ["Attack", "Examine"];
    let monsterComp = mock((NPCComposition).class);
    when(monsterComp.getActions()).thenReturn(monsterActions);
    when(this.monster.getComposition()).thenReturn(monsterComp);
    let randomEventActions = ["Talk-to", "Dismiss", "Examine"];
    let randomEventComp = mock((NPCComposition).class);
    when(randomEventComp.getActions()).thenReturn(randomEventActions);
    when(this.randomEvent.getComposition()).thenReturn(randomEventComp);
    let fishingSpotActions = ["Use-rod", "Examine"];
    let fishingSpotComp = mock((NPCComposition).class);
    when(fishingSpotComp.getActions()).thenReturn(fishingSpotActions);
    when(this.fishingSpot.getComposition()).thenReturn(fishingSpotComp);
    when(this.fishingSpot.getName()).thenReturn("Fishing spot");
    when(this.player.getAnimation()).thenReturn((-1));
    when(this.client.getLocalPlayer()).thenReturn(this.player);
    when(this.config.logoutIdle()).thenReturn(Notification.ON);
    when(this.config.animationIdle()).thenReturn(Notification.ON);
    when(this.config.interactionIdle()).thenReturn(Notification.ON);
    when(this.config.getIdleNotificationDelay()).thenReturn(0);
    when(this.config.getHitpointsThreshold()).thenReturn(42);
    when(this.config.getPrayerThreshold()).thenReturn(42);
    when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    when(this.client.getKeyboardIdleTicks()).thenReturn(42);
    when(this.client.getMouseLastPressedMillis()).thenReturn((System.currentTimeMillis() - 100000));
    when(this.client.getIdleTimeout()).thenReturn((Math.trunc(((Duration.ofMinutes(5).toMillis()) | 0) / Constants.CLIENT_TICK_LENGTH)));
  }

  checkAnimationIdle() {
    when(this.player.getAnimation()).thenReturn(AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE);
    let animationChanged = new AnimationChanged();
    animationChanged.setActor(this.player);
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    when(this.player.getAnimation()).thenReturn((-1));
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "You are now idle!");
  }

  checkAnimationReset() {
    when(this.player.getAnimation()).thenReturn(AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE);
    let animationChanged = new AnimationChanged();
    animationChanged.setActor(this.player);
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    when(this.player.getAnimation()).thenReturn(IdleNotifierPluginTest.UNKNOWN_ANIMATION);
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    when(this.player.getAnimation()).thenReturn((-1));
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

  checkAnimationLogout() {
    when(this.player.getAnimation()).thenReturn(AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE);
    let animationChanged = new AnimationChanged();
    animationChanged.setActor(this.player);
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    when(this.client.getGameState()).thenReturn(GameState.LOGIN_SCREEN);
    let gameStateChanged = new GameStateChanged();
    gameStateChanged.setGameState(GameState.LOGIN_SCREEN);
    this.plugin.onGameStateChanged(gameStateChanged);
    when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    gameStateChanged.setGameState(GameState.LOGGED_IN);
    this.plugin.onGameStateChanged(gameStateChanged);
    when(this.player.getAnimation()).thenReturn((-1));
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

  checkCombatIdle() {
    when(this.player.getInteracting()).thenReturn(this.monster);
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, this.monster));
    this.plugin.onGameTick(new GameTick());
    when(this.player.getInteracting()).thenReturn(null);
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, null));
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "You are now out of combat!");
  }

  checkCombatReset() {
    when(this.player.getInteracting()).thenReturn(mock((Actor).class));
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, this.monster));
    this.plugin.onGameTick(new GameTick());
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, this.randomEvent));
    this.plugin.onGameTick(new GameTick());
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, null));
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

  checkCombatLogout() {
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, this.monster));
    when(this.player.getInteracting()).thenReturn(mock((Actor).class));
    this.plugin.onGameTick(new GameTick());
    when(this.client.getGameState()).thenReturn(GameState.LOGIN_SCREEN);
    let gameStateChanged = new GameStateChanged();
    gameStateChanged.setGameState(GameState.LOGIN_SCREEN);
    this.plugin.onGameStateChanged(gameStateChanged);
    lenient().when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    gameStateChanged.setGameState(GameState.LOGGED_IN);
    this.plugin.onGameStateChanged(gameStateChanged);
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, null));
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

  checkCombatLogoutIdle() {
    when(this.client.getMouseIdleTicks()).thenReturn(80000);
    let hitsplatApplied = new HitsplatApplied();
    hitsplatApplied.setActor(this.player);
    let hitsplat = mock((Hitsplat).class);
    hitsplatApplied.setHitsplat(hitsplat);
    this.plugin.onHitsplatApplied(hitsplatApplied);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

  doubleNotifyOnMouseReset() {
    when(this.client.getKeyboardIdleTicks()).thenReturn(80000);
    when(this.client.getMouseIdleTicks()).thenReturn(14500);
    this.plugin.onGameTick(new GameTick());
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, times(1)).notify(any((Notification).class), any());
  }

  testSendOneNotificationForAnimationAndInteract() {
    when(this.player.getInteracting()).thenReturn(this.fishingSpot);
    when(this.player.getAnimation()).thenReturn(AnimationID.HUMAN_FISH_ONSPOT);
    let animationChanged = new AnimationChanged();
    animationChanged.setActor(this.player);
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, this.fishingSpot));
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(anyString());
    when(this.player.getAnimation()).thenReturn((-1));
    lenient().when(this.player.getInteracting()).thenReturn(null);
    this.plugin.onAnimationChanged(animationChanged);
    this.plugin.onInteractingChanged(new InteractingChanged(this.player, null));
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "You are now idle!");
  }

  testSpecRegen() {
    when(this.config.getSpecNotification()).thenReturn(Notification.ON);
    when(this.config.getSpecEnergyThreshold()).thenReturn(50);
    when(this.client.getVarpValue(eq(VarPlayerID.SA_ENERGY))).thenReturn(400);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
    when(this.client.getVarpValue(eq(VarPlayerID.SA_ENERGY))).thenReturn(500);
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "You have restored spec energy!");
  }

  testMovementIdle() {
    when(this.config.movementIdle()).thenReturn(Notification.ON);
    when(this.player.getWorldLocation()).thenReturn(new WorldPoint(0, 0, 0));
    this.plugin.onGameTick(new GameTick());
    when(this.player.getWorldLocation()).thenReturn(new WorldPoint(1, 0, 0));
    this.plugin.onGameTick(new GameTick());
    this.plugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "You have stopped moving!");
  }

}

