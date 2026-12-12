import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IdleNotifierConfig } from './IdleNotifierConfig.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Player } from '../../../api/Player.js';
import { Skill } from '../../../api/Skill.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GraphicChanged } from '../../../api/events/GraphicChanged.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class IdleNotifierPlugin extends Plugin {
  static __f_IDLE_LOGOUT_WARNING_BUFFER_done = false;
  static get IDLE_LOGOUT_WARNING_BUFFER() {
    if (!IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER_done) { IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER_done = true; IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER = (Math.trunc(20000 / Constants.CLIENT_TICK_LENGTH)); }
    return IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER;
  }
  static set IDLE_LOGOUT_WARNING_BUFFER(v) { IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER = v; IdleNotifierPlugin.__f_IDLE_LOGOUT_WARNING_BUFFER_done = true; }
  static __f_COMBAT_WARNING_MILLIS_done = false;
  static get COMBAT_WARNING_MILLIS() {
    if (!IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS_done) { IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS_done = true; IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS = ((19 * 60) * 1000); }
    return IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS;
  }
  static set COMBAT_WARNING_MILLIS(v) { IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS = v; IdleNotifierPlugin.__f_COMBAT_WARNING_MILLIS_done = true; }
  static __f_COMBAT_WARNING_CLIENT_TICKS_done = false;
  static get COMBAT_WARNING_CLIENT_TICKS() {
    if (!IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS_done) { IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS_done = true; IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS = (Math.trunc(IdleNotifierPlugin.COMBAT_WARNING_MILLIS / Constants.CLIENT_TICK_LENGTH)); }
    return IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS;
  }
  static set COMBAT_WARNING_CLIENT_TICKS(v) { IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS = v; IdleNotifierPlugin.__f_COMBAT_WARNING_CLIENT_TICKS_done = true; }
  static __f_HIGHEST_MONSTER_ATTACK_SPEED_done = false;
  static get HIGHEST_MONSTER_ATTACK_SPEED() {
    if (!IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED_done) { IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED_done = true; IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED = 8; }
    return IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED;
  }
  static set HIGHEST_MONSTER_ATTACK_SPEED(v) { IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED = v; IdleNotifierPlugin.__f_HIGHEST_MONSTER_ATTACK_SPEED_done = true; }
  static __f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION_done = false;
  static get SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION() {
    if (!IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION_done) { IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION_done = true; IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION = Duration.ofMinutes(340); }
    return IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION;
  }
  static set SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION(v) { IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION = v; IdleNotifierPlugin.__f_SIX_HOUR_LOGOUT_WARNING_AFTER_DURATION_done = true; }
  static __f_FISHING_SPOT_done = false;
  static get FISHING_SPOT() {
    if (!IdleNotifierPlugin.__f_FISHING_SPOT_done) { IdleNotifierPlugin.__f_FISHING_SPOT_done = true; IdleNotifierPlugin.__f_FISHING_SPOT = "Fishing spot"; }
    return IdleNotifierPlugin.__f_FISHING_SPOT;
  }
  static set FISHING_SPOT(v) { IdleNotifierPlugin.__f_FISHING_SPOT = v; IdleNotifierPlugin.__f_FISHING_SPOT_done = true; }
  notifier;
  client;
  config;
  configManager;
  lastAnimating;
  lastAnimation = (-1);
  lastInteracting;
  lastInteract;
  lastMoving;
  lastPosition;
  notifyPosition = false;
  notifyHitpoints = true;
  notifyPrayer = true;
  shouldNotifyLowEnergy = false;
  shouldNotifyHighEnergy = false;
  notifyOxygen = true;
  notifyIdleLogout = true;
  notify6HourLogout = true;
  lastSpecEnergy = 1000;
  lastCombatCountdown = 0;
  sixHourWarningTime;
  ready;
  lastInteractWasCombat;
  static __f_BUFF_BAR_NOT_DISPLAYED_done = false;
  static get BUFF_BAR_NOT_DISPLAYED() {
    if (!IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED_done) { IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED_done = true; IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED = (-1); }
    return IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED;
  }
  static set BUFF_BAR_NOT_DISPLAYED(v) { IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED = v; IdleNotifierPlugin.__f_BUFF_BAR_NOT_DISPLAYED_done = true; }

  static __fieldAnns = {
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "IdleNotifierConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (IdleNotifierPlugin.__clinitDone) return;
    IdleNotifierPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((IdleNotifierConfig).class);
  }

  startUp() {
    (this.sixHourWarningTime = null);
  }

  onAnimationChanged(event) {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let localPlayer = this.client.getLocalPlayer();
    if ((localPlayer != event.getActor()))
    {
      return;
    }
    let graphic = localPlayer.getGraphic();
    let animation = localPlayer.getAnimation();
    switch (animation) {
      case AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE:
      case AnimationID.HUMAN_WOODCUTTING_IRON_AXE:
      case AnimationID.HUMAN_WOODCUTTING_STEEL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_BLACK_AXE:
      case AnimationID.HUMAN_WOODCUTTING_MITHRIL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_ADAMANT_AXE:
      case AnimationID.HUMAN_WOODCUTTING_RUNE_AXE:
      case AnimationID.HUMAN_WOODCUTTING_GILDED_AXE:
      case AnimationID.HUMAN_WOODCUTTING_DRAGON_AXE:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE_NO_INFERNAL:
      case AnimationID.HUMAN_WOODCUTTING_INFERNAL_AXE:
      case AnimationID.HUMAN_WOODCUTTING_3A_AXE:
      case AnimationID.HUMAN_WOODCUTTING_CRYSTAL_AXE:
      case AnimationID.HUMAN_OPENHEAVYCHEST:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE_NO_INFERNAL:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE:
      case AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_BRONZE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_IRON:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_STEEL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_BLACK:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_MITHRIL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_ADAMANT:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_RUNE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_DRAGON:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL_INACTIVE:
      case AnimationID.FORESTRY_2H_AXE_CHOPPING_3A:
      case AnimationID.HUMAN_CANOEING_CARVE_BRONZE_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_IRON_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_STEEL_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_BLACK_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_MITHRIL_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_ADAMANT_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_RUNE_AXE:
      case AnimationID.BRUT_HUMAN_CANOEING_CARVE_GILDED_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_DRAGON_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_TRAILBLAZER_AXE_NO_INFERNAL:
      case AnimationID.HUMAN_CANOEING_CARVE_INFERNAL_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_LEAGUE_TRAILBLAZER_AXE:
      case AnimationID.BRUT_HUMAN_CANOEING_CARVE_3A_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_CRYSTAL_AXE:
      case AnimationID.BRUT_HUMAN_CANOEING_CARVE_CRYSTAL_AXE:
      case AnimationID.BRUT_HUMAN_CANOEING_CARVE_LEAGUE_TRAILBLAZER_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_BRONZE_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_IRON_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_STEEL_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_BLACK_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_MITHRIL_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_ADAMANT_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_RUNE_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_DRAGON_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_CRYSTAL_2H_AXE:
      case AnimationID.HUMAN_CANOEING_CARVE_CRYSTAL_2H_AXE_INACTIVE:
      case AnimationID.HUMAN_CANOEING_CARVE_3A_2H_AXE:
      case AnimationID.TBW_CLEANUP_PLAYER_SURPRISE_STEPBACK:
      case AnimationID.HUMAN_PICKUPTABLE_WALKMERGE_NOHELD:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ACHEY_TREE_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ACHEY_TREE_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ARCTIC_PINE_LOG:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ARCTIC_PINE_LOG_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_BLISTERWOOD_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_BLISTERWOOD_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_CAMPHOR_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_CAMPHOR_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_GENERIC:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_GENERIC_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_IRONWOOD_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_IRONWOOD_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_JATOBA_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_JATOBA_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAGIC_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAGIC_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAHOGANY_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAHOGANY_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAPLE_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_MAPLE_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_OAK_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_OAK_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_REDWOOD_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_REDWOOD_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ROSEWOOD_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_ROSEWOOD_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_TEAK_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_TEAK_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_WILLOW_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_WILLOW_LOGS_NOLOOP:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_YEW_LOGS:
      case AnimationID.FORESTRY_CAMPFIRE_BURNING_YEW_LOGS_NOLOOP:
      case AnimationID.HUMAN_FIRECOOKING:
      case AnimationID.HUMAN_COOKING:
      case AnimationID.HUMAN_MAKE_WINE:
      case AnimationID.HUMAN_CUT_FOOD:
      case AnimationID.HUMAN_OPALCUTTING:
      case AnimationID.HUMAN_JADECUTTING:
      case AnimationID.HUMAN_REDTOPAZCUTTING:
      case AnimationID.HUMAN_SAPPHIRECUTTING:
      case AnimationID.HUMAN_EMERALDCUTTING:
      case AnimationID.HUMAN_RUBYCUTTING:
      case AnimationID.HUMAN_DIAMONDCUTTING:
      case AnimationID.HUMAN_DRAGONSTONECUTTING:
      case AnimationID.HUMAN_ONYXCUTTING:
      case AnimationID.HUMAN_AMETHYSTCUTTING:
      case AnimationID.HUMAN_GLASSBLOWING:
      case AnimationID.HUMAN_SPINNINGWHEEL_60:
      case AnimationID.HUMAN_SPINNINGWHEEL_90:
      case AnimationID.FARMING_USELOOM:
      case AnimationID.HUMAN_BATTLESTAFF_CRAFTING:
      case AnimationID.HUMAN_LEATHER_CRAFTING:
      case AnimationID.HUMAN_POTTERYWHEEL:
      case AnimationID.HUMAN_CUTTING_RESTART:
      case AnimationID.HUMAN_GOLEM_CHISEL_END:
      case AnimationID.HUMAN_FLETCHING:
      case AnimationID.XBOWS_FLETCHING_WOOD_BRONZE:
      case AnimationID.XBOWS_FLETCHING_OAK_BLURITE:
      case AnimationID.XBOWS_FLETCHING_WILLOW_IRON:
      case AnimationID.XBOWS_FLETCHING_TEAK_STEEL:
      case AnimationID.XBOWS_FLETCHING_MAPLE_MITHRIL:
      case AnimationID.XBOWS_FLETCHING_MAHOGANY_ADAMANTITE:
      case AnimationID.XBOWS_FLETCHING_YEW_RUNITE:
      case AnimationID.XBOWS_FLETCHING_YEW_DRAGON:
      case AnimationID.STRINGING_SHORTBOW:
      case AnimationID.STRINGING_OAK_SHORTBOW:
      case AnimationID.STRINGING_WILLOW_SHORTBOW:
      case AnimationID.STRINGING_MAPLE_SHORTBOW:
      case AnimationID.STRINGING_YEW_SHORTBOW:
      case AnimationID.STRINGING_MAGIC_SHORTBOW:
      case AnimationID.STRINGING_LONGBOW:
      case AnimationID.STRINGING_OAK_LONGBOW:
      case AnimationID.STRINGING_WILLOW_LONGBOW:
      case AnimationID.STRINGING_MAPLE_LONGBOW:
      case AnimationID.STRINGING_YEW_LONGBOW:
      case AnimationID.STRINGING_MAGIC_LONGBOW:
      case AnimationID.HUMAN_FLETCHING_ADD_FEATHER:
      case AnimationID.HUMAN_FLETCHING_ADD_ARROW_TIPS:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_BRONZE:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_IRON:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_BLURITE:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_STEEL:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_MITHRIL:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_ADAMANT:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_RUNE:
      case AnimationID.HUMAN_FLETCHING_ADD_BOLT_TIPS_DRAGON:
      case AnimationID.HUMAN_FLETCHING_HUNTINGBOLTS:
      case AnimationID.HUMAN_SMITHING:
      case AnimationID.HUMAN_SMITHING_IMCANDO_HAMMER:
      case AnimationID.HUMAN_FURNACE:
      case AnimationID.HUMAN_PICKUPFLOOR:
      case AnimationID.INFERNALEEL_BREAK:
      case AnimationID.INFERNALEEL_BREAK_IMCANDO:
      case AnimationID.SNAKEBOSS_SLICEEEL:
      case AnimationID.HUMAN_LARGENET:
      case AnimationID.HUMAN_SMALLNET:
      case AnimationID.HUMAN_FISH_ONSPOT:
      case AnimationID.HUMAN_LOBSTER:
      case AnimationID.HUMAN_HARPOON:
      case AnimationID.HUMAN_HARPOON_BARBED:
      case AnimationID.HUMAN_HARPOON_DRAGON:
      case AnimationID.HUMAN_HARPOON_TRAILBLAZER_NO_INFERNAL:
      case AnimationID.HUMAN_HARPOON_INFERNAL:
      case AnimationID.HUMAN_HARPOON_CRYSTAL:
      case AnimationID.HUMAN_HARPOON_LEAGUE_TRAILBLAZER:
      case AnimationID.HUMAN_HARPOON_TRAILBLAZER_RELOADED_NO_INFERNAL:
      case AnimationID.HUMAN_HARPOON_TRAILBLAZER:
      case AnimationID.HUMAN_HARPOON_TRAILBLAZER_RELOADED:
      case AnimationID.HUMAN_FISHING_CASTING:
      case AnimationID.HUMAN_OCTOPUS_POT:
      case AnimationID.BRUT_PLAYER_HAND_FISHING_END_BLANK:
      case AnimationID.HUMAN_FISHING_CASTING_PEARL:
      case AnimationID.HUMAN_FISHING_CASTING_PEARL_FLY:
      case AnimationID.HUMAN_FISHING_CASTING_PEARL_BRUT:
      case AnimationID.HUMAN_FISH_ONSPOT_PEARL:
      case AnimationID.HUMAN_FISH_ONSPOT_PEARL_FLY:
      case AnimationID.HUMAN_FISH_ONSPOT_PEARL_BRUT:
      case AnimationID.HUMAN_FISHING_CASTING_PEARL_OILY:
      case AnimationID.HUMAN_FISHING_ONSPOT_BRUT:
      case AnimationID.BRUT_HUMAN_KNIFEUSE:
      case AnimationID.HUMAN_MINING_BRONZE_PICKAXE:
      case AnimationID.HUMAN_MINING_IRON_PICKAXE:
      case AnimationID.HUMAN_MINING_STEEL_PICKAXE:
      case AnimationID.HUMAN_MINING_BLACK_PICKAXE:
      case AnimationID.HUMAN_MINING_MITHRIL_PICKAXE:
      case AnimationID.HUMAN_MINING_ADAMANT_PICKAXE:
      case AnimationID.HUMAN_MINING_RUNE_PICKAXE:
      case AnimationID.HUMAN_MINING_GILDED_PICKAXE:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE_PRETTY:
      case AnimationID.HUMAN_MINING_ZALCANO_PICKAXE:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE_NO_INFERNAL:
      case AnimationID.HUMAN_MINING_INFERNAL_PICKAXE:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE:
      case AnimationID.HUMAN_MINING_3A_PICKAXE:
      case AnimationID.HUMAN_MINING_CRYSTAL_PICKAXE:
      case AnimationID.HUMAN_MINING_LEAGUE_TRAILBLAZER_PICKAXE:
      case AnimationID.HUMAN_MINING_LEAGUE_TRAILBLAZER_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_ZALCANO_LEAGUE_TRAILBLAZER_PICKAXE:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE_NO_INFERNAL:
      case AnimationID.ARCEUUS_CHISEL_ESSENCE:
      case AnimationID.ARCEUUS_CHISEL_ESSENCEBLOCK:
      case AnimationID.PICKAXE_POWER_SWING:
      case AnimationID.PICKAXE_POWER_SWING_BRONZE:
      case AnimationID.PICKAXE_POWER_SWING_IRON:
      case AnimationID.PICKAXE_POWER_SWING_STEEL:
      case AnimationID.PICKAXE_POWER_SWING_BLACK:
      case AnimationID.PICKAXE_POWER_SWING_MITHRIL:
      case AnimationID.PICKAXE_POWER_SWING_ADAMANT:
      case AnimationID.PICKAXE_POWER_SWING_RUNE:
      case AnimationID.PICKAXE_POWER_SWING_GILDED:
      case AnimationID.PICKAXE_POWER_SWING_DRAGON:
      case AnimationID.PICKAXE_POWER_SWING_PRETTY:
      case AnimationID.PICKAXE_POWER_SWING_ZALCANO:
      case AnimationID.PICKAXE_POWER_SWING_INFERNAL:
      case AnimationID.PICKAXE_POWER_SWING_3A:
      case AnimationID.PICKAXE_POWER_SWING_CRYSTAL:
      case AnimationID.PICKAXE_POWER_SWING_TRAILBLAZER:
      case AnimationID.PICKAXE_POWER_SWING_LEAGUE_TRAILBLAZER:
      case AnimationID.PICKAXE_POWER_SWING_TRAILBLAZER_NO_INFERNAL:
      case AnimationID.HUMAN_MINING_BRONZE_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_IRON_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_STEEL_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_BLACK_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_MITHRIL_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_ADAMANT_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_RUNE_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_GILDED_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE_PRETTY_WALL:
      case AnimationID.HUMAN_MINING_ZALCANO_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE_NO_INFERNAL_WALL:
      case AnimationID.HUMAN_MINING_INFERNAL_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_3A_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_CRYSTAL_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_LEAGUE_TRAILBLAZER_PICKAXE_WALL:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE_NO_INFERNAL_WALL:
      case AnimationID.HUMAN_MINING_BRONZE_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_IRON_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_STEEL_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_BLACK_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_MITHRIL_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_ADAMANT_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_RUNE_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_GILDED_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_DRAGON_PICKAXE_PRETTY_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_ZALCANO_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE_NO_INFERNAL_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE_NO_INFERNAL_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_INFERNAL_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_TRAILBLAZER_RELOADED_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_3A_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_MINING_CRYSTAL_PICKAXE_NOREACHFORWARD:
      case AnimationID.HUMAN_HERBING_GRIND:
      case AnimationID.HUMAN_HERBING_VIAL:
      case AnimationID.HUMAN_SALAMANDER_TAR_GRIND:
      case AnimationID.HUMAN_MACHINERY_ALCHEMY01_RETORT01_INTERACT01:
      case AnimationID.HUMAN_MACHINERY_ALCHEMY01_ALEMBIC01_INTERACT01:
      case AnimationID.HUMAN_MACHINERY_ALCHEMY01_AGITATOR01_INTERACT01:
      case AnimationID.HUMAN_ALCHEMY01_MILL01_INTERACT01:
      case AnimationID.HUMAN_HERBING_VIAL_RESTART:
      case AnimationID.HUMAN_CASTCHARGEORB:
      case AnimationID.DREAM_PLAYER_MAKE_PLANK_SPELL:
      case AnimationID.LUNAR_HUMAN_MAGIC_SUMMON1:
      case AnimationID.POH_CREATE_MAGIC_TABLET_WITHSTAFF:
      case AnimationID.HUMAN_CAST_ENCHANTRING:
      case AnimationID.HUMAN_ENCHANTAMULETLVL1:
      case AnimationID.HUMAN_ENCHANTAMULETLVL2:
      case AnimationID.HUMAN_ENCHANTAMULETLVL3:
      case AnimationID.HUMAN_XBOW_ENCHANT_ARROWTIP:
      case AnimationID.HUMAN_BONE_SACRIFICE:
      case AnimationID.QUEST_AHOY_HUMAN_FILLING_BUCKET:
      case AnimationID.AHOY_BONE_DUMP:
      case AnimationID.AHOY_BONE_GRIND:
      case AnimationID.AHOY_FILLBUCKET_BONEDUST:
      case AnimationID.ULTRACOMPOST_MAKE:
      case AnimationID.PICKING_MID:
      case AnimationID.PICKING_LOW:
      case AnimationID.PICKING_HIGH:
      case AnimationID.FARMING_PICK_MUSHROOM:
      case AnimationID.HUMAN_DIG:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_1X3_IDLE01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_2X5_IDLE01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_3X8_IDLE01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_1X3_INTERACT01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_1X3_RESET01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_2X5_RESET01:
      case AnimationID.SAILING_HUMAN_SALVAGE_HOOK_KANDARIN_3X8_RESET01:
      case AnimationID.PISC_REPAIR_HAMMER:
      case AnimationID.POH_CREATE_MAGIC_TABLET:
      case AnimationID.HUMAN_FILLBUCKET_SANDPIT:
      case AnimationID.MILKIT:
      case AnimationID.PLAYER_CHURNS_MILK_SHORT:
      case AnimationID.PLAYER_CHURNS_MILK_MEDIUM:
      case AnimationID.PLAYER_CHURNS_MILK_LONG:
      case AnimationID.VM_PLAYER_USE_SPECIMEN_BRUSH:
      case AnimationID.VM_PLAYER_USE_ROCKPICK:
      case AnimationID.HUMAN_PICKUPTABLE:
      case AnimationID.HUMAN_PRAY_BLESSED_BONE_SHARDS_01:
      case AnimationID.HUMAN_HERBING_GRIND_RESTART:
      case AnimationID.VARLAMORE_THIEVING_SEARCH:
      case AnimationID.LUNAR_HUMAN_MAGIC_SUMMON2:
      case (-1):
      default:
    }
  }

  onInteractingChanged(event) {
    let source = event.getSource();
    if ((source != this.client.getLocalPlayer()))
    {
      return;
    }
    let target = event.getTarget();
    if ((target != null))
    {
      (this.lastInteract = null);
    }
    else
    {
      (this.lastInteracting = Instant.now());
    }
    if ((!(target instanceof NPC)))
    {
      return;
    }
    this.checkNpcInteraction(target);
  }

  onNpcChanged(event) {
    let npc = event.getNpc();
    if ((this.client.getLocalPlayer().getInteracting() != npc))
    {
      return;
    }
    this.checkNpcInteraction(npc);
  }

  onGameStateChanged(gameStateChanged) {
    (this.lastInteracting = null);
    let state = gameStateChanged.getGameState();
    switch (state) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof CONNECTION_LOST === 'undefined' ? null : CONNECTION_LOST):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  onHitsplatApplied(event) {
    if ((event.getActor() != this.client.getLocalPlayer()))
    {
      return;
    }
    let hitsplat = event.getHitsplat();
    if (hitsplat.isMine())
    {
      (this.lastCombatCountdown = IdleNotifierPlugin.HIGHEST_MONSTER_ATTACK_SPEED);
    }
  }

  onGraphicChanged(event) {
    let actor = event.getActor();
    if ((actor != this.client.getLocalPlayer()))
    {
      return;
    }
    if ((actor.getGraphic() == SpotanimID.FAILEDSPELL_IMPACT))
    {
      (this.lastCombatCountdown = IdleNotifierPlugin.HIGHEST_MONSTER_ATTACK_SPEED);
    }
  }

  onGameTick(event) {
    let local = this.client.getLocalPlayer();
    let waitDuration = Duration.ofMillis(this.config.getIdleNotificationDelay());
    (this.lastCombatCountdown = Math.max((this.lastCombatCountdown - 1), 0));
    if ((((local == null) || ((System.currentTimeMillis() - this.client.getMouseLastPressedMillis()) < 1000)) || (this.client.getKeyboardIdleTicks() < 10)))
    {
      this.resetTimers();
      return;
    }
    if (this.checkIdleLogout())
    {
      this.notifier.notify(this.config.logoutIdle(), "You are about to log out from idling too long!");
    }
    if (this.check6hrLogout())
    {
      this.notifier.notify(this.config.sixHourLogout(), "You are about to log out from being online for 6 hours!");
    }
    if (this.checkAnimationIdle(waitDuration, local))
    {
      this.notifier.notify(this.config.animationIdle(), "You are now idle!");
    }
    if (this.checkMovementIdle(waitDuration, local))
    {
      this.notifier.notify(this.config.movementIdle(), "You have stopped moving!");
    }
    if (this.checkInteractionIdle(waitDuration, local))
    {
      if (this.lastInteractWasCombat)
      {
        this.notifier.notify(this.config.interactionIdle(), "You are now out of combat!");
      }
      else
      {
        this.notifier.notify(this.config.interactionIdle(), "You are now idle!");
      }
    }
    if (this.checkLowHitpoints())
    {
      this.notifier.notify(this.config.getHitpointsNotification(), "You have low hitpoints!");
    }
    if (this.checkLowPrayer())
    {
      this.notifier.notify(this.config.getPrayerNotification(), "You have low prayer!");
    }
    if (this.checkLowEnergy())
    {
      this.notifier.notify(this.config.getLowEnergyNotification(), "You have low run energy!");
    }
    if (this.checkHighEnergy())
    {
      this.notifier.notify(this.config.getHighEnergyNotification(), "You have restored run energy!");
    }
    if (this.checkLowOxygen())
    {
      this.notifier.notify(this.config.getOxygenNotification(), "You have low oxygen!");
    }
    if (this.checkFullSpecEnergy())
    {
      this.notifier.notify(this.config.getSpecNotification(), "You have restored spec energy!");
    }
  }

  onVarbitChanged(event) {
    if (((event.getVarpId() == VarPlayerID.GROUP_GATHERING_ACTIVE_BUFF) && (event.getValue() == IdleNotifierPlugin.BUFF_BAR_NOT_DISPLAYED)))
    {
      this.resetTimers();
      (this.lastAnimation = AnimationID.HUMAN_WOODCUTTING_RUNE_AXE);
      (this.lastAnimating = Instant.now());
    }
  }

  checkNpcInteraction(target) {
    let npcComposition = target.getComposition();
    let npcMenuActions = Arrays.asList(npcComposition.getActions());
    if (npcMenuActions.contains("Attack"))
    {
      this.resetTimers();
      (this.lastInteract = target);
      (this.lastInteracting = Instant.now());
      (this.lastInteractWasCombat = true);
    }
    else
    if (((target.getName() != null) && target.getName().contains(IdleNotifierPlugin.FISHING_SPOT)))
    {
      this.resetTimers();
      (this.lastInteract = target);
      (this.lastInteracting = Instant.now());
      (this.lastInteractWasCombat = false);
    }
  }

  checkFullSpecEnergy() {
    let currentSpecEnergy = this.client.getVarpValue(VarPlayerID.SA_ENERGY);
    let threshold = (this.config.getSpecEnergyThreshold() * 10);
    if ((threshold == 0))
    {
      (this.lastSpecEnergy = currentSpecEnergy);
      return false;
    }
    let notify = (((this.lastSpecEnergy < threshold) && (currentSpecEnergy >= threshold)) && ((currentSpecEnergy - this.lastSpecEnergy) <= 100));
    (this.lastSpecEnergy = currentSpecEnergy);
    return notify;
  }

  checkLowOxygen() {
    if ((this.config.getOxygenThreshold() == 0))
    {
      return false;
    }
    if ((this.config.getOxygenThreshold() >= (this.client.getVarbitValue(VarbitID.FOSSIL_UNDERWATER_OXYGEN) * 0.1)))
    {
      if ((!this.notifyOxygen))
      {
        (this.notifyOxygen = true);
        return true;
      }
    }
    else
    {
      (this.notifyOxygen = false);
    }
    return false;
  }

  checkLowHitpoints() {
    if ((this.config.getHitpointsThreshold() == 0))
    {
      return false;
    }
    if ((this.client.getRealSkillLevel(Skill.HITPOINTS) > this.config.getHitpointsThreshold()))
    {
      if (((this.client.getBoostedSkillLevel(Skill.HITPOINTS) + this.client.getVarbitValue(VarbitID.NZONE_ABSORB_POTION_EFFECTS)) <= this.config.getHitpointsThreshold()))
      {
        if ((!this.notifyHitpoints))
        {
          (this.notifyHitpoints = true);
          return true;
        }
      }
      else
      {
        (this.notifyHitpoints = false);
      }
    }
    return false;
  }

  checkLowPrayer() {
    if ((this.config.getPrayerThreshold() == 0))
    {
      return false;
    }
    if ((this.client.getRealSkillLevel(Skill.PRAYER) > this.config.getPrayerThreshold()))
    {
      if ((this.client.getBoostedSkillLevel(Skill.PRAYER) <= this.config.getPrayerThreshold()))
      {
        if ((!this.notifyPrayer))
        {
          (this.notifyPrayer = true);
          return true;
        }
      }
      else
      {
        (this.notifyPrayer = false);
      }
    }
    return false;
  }

  checkLowEnergy() {
    if ((this.config.getLowEnergyThreshold() >= 100))
    {
      return false;
    }
    if (((Math.trunc(this.client.getEnergy() / 100)) <= this.config.getLowEnergyThreshold()))
    {
      if (this.shouldNotifyLowEnergy)
      {
        (this.shouldNotifyLowEnergy = false);
        return true;
      }
    }
    else
    {
      (this.shouldNotifyLowEnergy = true);
    }
    return false;
  }

  checkHighEnergy() {
    if ((this.config.getHighEnergyThreshold() == 0))
    {
      return false;
    }
    if (((Math.trunc(this.client.getEnergy() / 100)) >= this.config.getHighEnergyThreshold()))
    {
      if (this.shouldNotifyHighEnergy)
      {
        (this.shouldNotifyHighEnergy = false);
        return true;
      }
    }
    else
    {
      (this.shouldNotifyHighEnergy = true);
    }
    return false;
  }

  checkInteractionIdle(waitDuration, local) {
    if ((this.lastInteract == null))
    {
      return false;
    }
    let interact = local.getInteracting();
    if ((interact == null))
    {
      if ((((this.lastInteracting != null) && (__cmp(Instant.now(), this.lastInteracting.plus(waitDuration)) >= 0)) && (this.lastCombatCountdown == 0)))
      {
        (this.lastInteract = null);
        (this.lastInteracting = null);
        (this.lastAnimation = (-1));
        (this.lastAnimating = null);
        return true;
      }
    }
    else
    {
      (this.lastInteracting = Instant.now());
    }
    return false;
  }

  checkIdleLogout() {
    let idleClientTicks = Math.min(this.client.getKeyboardIdleTicks(), this.client.getMouseIdleTicks());
    if ((idleClientTicks < (this.client.getIdleTimeout() - IdleNotifierPlugin.IDLE_LOGOUT_WARNING_BUFFER)))
    {
      (this.notifyIdleLogout = true);
      return false;
    }
    if ((this.lastCombatCountdown <= 0))
    {
      let warn = this.notifyIdleLogout;
      (this.notifyIdleLogout = false);
      return warn;
    }
    let lastInteractionAgo = (System.currentTimeMillis() - this.client.getMouseLastPressedMillis());
    if (((lastInteractionAgo < IdleNotifierPlugin.COMBAT_WARNING_MILLIS) || (this.client.getKeyboardIdleTicks() < IdleNotifierPlugin.COMBAT_WARNING_CLIENT_TICKS)))
    {
      (this.notifyIdleLogout = true);
      return false;
    }
    let warn = this.notifyIdleLogout;
    (this.notifyIdleLogout = false);
    return warn;
  }

  check6hrLogout() {
    if ((this.sixHourWarningTime == null))
    {
      return false;
    }
    if ((__cmp(Instant.now(), this.sixHourWarningTime) >= 0))
    {
      if (this.notify6HourLogout)
      {
        (this.notify6HourLogout = false);
        return true;
      }
    }
    else
    {
      (this.notify6HourLogout = true);
    }
    return false;
  }

  checkAnimationIdle(waitDuration, local) {
    if ((this.lastAnimation == (-1)))
    {
      return false;
    }
    let animation = local.getAnimation();
    if ((animation == (-1)))
    {
      if (((this.lastAnimating != null) && (__cmp(Instant.now(), this.lastAnimating.plus(waitDuration)) >= 0)))
      {
        (this.lastAnimation = (-1));
        (this.lastAnimating = null);
        (this.lastInteract = null);
        (this.lastInteracting = null);
        return true;
      }
    }
    else
    {
      (this.lastAnimating = Instant.now());
    }
    return false;
  }

  checkMovementIdle(waitDuration, local) {
    if ((this.lastPosition == null))
    {
      (this.lastPosition = local.getWorldLocation());
      return false;
    }
    let position = local.getWorldLocation();
    if (__eq(this.lastPosition, position))
    {
      if (((this.notifyPosition && (local.getAnimation() == (-1))) && (__cmp(Instant.now(), this.lastMoving.plus(waitDuration)) >= 0)))
      {
        (this.notifyPosition = false);
        return (this.lastAnimation == (-1));
      }
    }
    else
    {
      (this.notifyPosition = true);
      (this.lastPosition = position);
      (this.lastMoving = Instant.now());
    }
    return false;
  }

  resetTimers() {
    let local = this.client.getLocalPlayer();
    (this.lastAnimating = null);
    let gameState = this.client.getGameState();
    if ((((gameState == GameState.LOGIN_SCREEN) || (local == null)) || (local.getAnimation() != this.lastAnimation)))
    {
      (this.lastAnimation = (-1));
    }
    (this.lastInteracting = null);
    if ((((gameState == GameState.LOGIN_SCREEN) || (local == null)) || (local.getInteracting() != this.lastInteract)))
    {
      (this.lastInteract = null);
    }
  }

}

