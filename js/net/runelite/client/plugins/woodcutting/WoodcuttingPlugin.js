import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TreeRespawn } from './TreeRespawn.js';
import { WoodcuttingConfig } from './WoodcuttingConfig.js';
import { WoodcuttingSession } from './WoodcuttingSession.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameObject } from '../../../api/GameObject.js';
import { NPC } from '../../../api/NPC.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Tile } from '../../../api/Tile.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { AnimationChanged } from '../../../api/events/AnimationChanged.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { ItemSpawned } from '../../../api/events/ItemSpawned.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { ClueNestTier } from './config/ClueNestTier.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { WoodcuttingOverlay } from './WoodcuttingOverlay.js';
import { WoodcuttingSceneOverlay } from './WoodcuttingSceneOverlay.js';

export class WoodcuttingPlugin extends Plugin {
  static __f_WOODCUTTING_ANIMS_done = false;
  static get WOODCUTTING_ANIMS() {
    if (!WoodcuttingPlugin.__f_WOODCUTTING_ANIMS_done) { WoodcuttingPlugin.__f_WOODCUTTING_ANIMS_done = true; WoodcuttingPlugin.__f_WOODCUTTING_ANIMS = ImmutableSet.of_(AnimationID.HUMAN_WOODCUTTING_BRONZE_AXE, AnimationID.HUMAN_WOODCUTTING_IRON_AXE, AnimationID.HUMAN_WOODCUTTING_STEEL_AXE, AnimationID.HUMAN_WOODCUTTING_BLACK_AXE, AnimationID.HUMAN_WOODCUTTING_MITHRIL_AXE, AnimationID.HUMAN_WOODCUTTING_ADAMANT_AXE, AnimationID.HUMAN_WOODCUTTING_RUNE_AXE, AnimationID.HUMAN_WOODCUTTING_GILDED_AXE, AnimationID.HUMAN_WOODCUTTING_DRAGON_AXE, AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE_NO_INFERNAL, AnimationID.HUMAN_WOODCUTTING_INFERNAL_AXE, AnimationID.HUMAN_WOODCUTTING_3A_AXE, AnimationID.HUMAN_WOODCUTTING_CRYSTAL_AXE, AnimationID.HUMAN_OPENHEAVYCHEST, AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE_NO_INFERNAL, AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_AXE, AnimationID.HUMAN_WOODCUTTING_TRAILBLAZER_RELOADED_AXE, AnimationID.FORESTRY_2H_AXE_CHOPPING_BRONZE, AnimationID.FORESTRY_2H_AXE_CHOPPING_IRON, AnimationID.FORESTRY_2H_AXE_CHOPPING_STEEL, AnimationID.FORESTRY_2H_AXE_CHOPPING_BLACK, AnimationID.FORESTRY_2H_AXE_CHOPPING_MITHRIL, AnimationID.FORESTRY_2H_AXE_CHOPPING_ADAMANT, AnimationID.FORESTRY_2H_AXE_CHOPPING_RUNE, AnimationID.FORESTRY_2H_AXE_CHOPPING_DRAGON, AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL, AnimationID.FORESTRY_2H_AXE_CHOPPING_CRYSTAL_INACTIVE, AnimationID.FORESTRY_2H_AXE_CHOPPING_3A); }
    return WoodcuttingPlugin.__f_WOODCUTTING_ANIMS;
  }
  static set WOODCUTTING_ANIMS(v) { WoodcuttingPlugin.__f_WOODCUTTING_ANIMS = v; WoodcuttingPlugin.__f_WOODCUTTING_ANIMS_done = true; }
  static __f_WOOD_CUT_PATTERN_done = false;
  static get WOOD_CUT_PATTERN() {
    if (!WoodcuttingPlugin.__f_WOOD_CUT_PATTERN_done) { WoodcuttingPlugin.__f_WOOD_CUT_PATTERN_done = true; WoodcuttingPlugin.__f_WOOD_CUT_PATTERN = Pattern.compile("You get (?:some|an)[\\w ]+(?:logs?|mushrooms)\\."); }
    return WoodcuttingPlugin.__f_WOOD_CUT_PATTERN;
  }
  static set WOOD_CUT_PATTERN(v) { WoodcuttingPlugin.__f_WOOD_CUT_PATTERN = v; WoodcuttingPlugin.__f_WOOD_CUT_PATTERN_done = true; }
  static __f_ANIMA_BARK_PATTERN_done = false;
  static get ANIMA_BARK_PATTERN() {
    if (!WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN_done) { WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN_done = true; WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN = Pattern.compile("You've been awarded <col=[0-9a-f]+>(\\d+) Anima-infused bark</col>\\."); }
    return WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN;
  }
  static set ANIMA_BARK_PATTERN(v) { WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN = v; WoodcuttingPlugin.__f_ANIMA_BARK_PATTERN_done = true; }
  notifier;
  client;
  clientThread;
  overlayManager;
  overlay;
  treesOverlay;
  config;
  infoBoxManager;
  itemManager;
  session;
  redwoods = new HashSet();
  roots = new ArrayList();
  flowers = new ArrayList();
  lastInteractFlower;
  activeFlowers = new ArrayList(2);
  saplingIngredients = new ArrayList(5);
  saplingOrder = new Array(3);
  foxTrap;
  pheasantNests = new ArrayList(4);
  endOfRainbows = new ArrayList(1);
  freakyForester;
  unfinishedBeeHive;
  circles = new ArrayList(5);
  entlings = new ArrayList(0);
  respawns = new ArrayList();
  clueTierSpawned;
  leprechaunsLuckInfoBox;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "WoodcuttingOverlay", anns: ["Inject"], ctor: () => WoodcuttingOverlay },
    treesOverlay: { type: "WoodcuttingSceneOverlay", anns: ["Inject"], ctor: () => WoodcuttingSceneOverlay },
    config: { type: "WoodcuttingConfig", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    session: { type: "WoodcuttingSession", anns: ["Getter","Nullable"], ctor: () => WoodcuttingSession },
    redwoods: { type: "Set", anns: ["Getter"] },
    roots: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    flowers: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    activeFlowers: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    saplingIngredients: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    saplingOrder: { type: "GameObject", anns: ["Getter(AccessLevel.PACKAGE)"] },
    foxTrap: { type: "NPC", anns: ["Getter(AccessLevel.PACKAGE)"] },
    pheasantNests: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    endOfRainbows: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    freakyForester: { type: "NPC", anns: ["Getter(AccessLevel.PACKAGE)"] },
    unfinishedBeeHive: { type: "NPC", anns: ["Getter(AccessLevel.PACKAGE)"] },
    respawns: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingPlugin.__clinitDone) return;
    WoodcuttingPlugin.__clinitDone = true;
  }

  resetSession() {
    (this.session = null);
    this.infoBoxManager.removeInfoBox(this.leprechaunsLuckInfoBox);
    (this.leprechaunsLuckInfoBox = null);
  }

  getConfig(configManager) {
    return configManager.getConfig((WoodcuttingConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.treesOverlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.treesOverlay);
    this.respawns.clear();
    this.redwoods.clear();
    this.roots.clear();
    this.flowers.clear();
    this.saplingIngredients.clear();
    Arrays.fill(this.saplingOrder, null);
    (this.session = null);
    (this.clueTierSpawned = null);
    this.infoBoxManager.removeInfoBox(this.leprechaunsLuckInfoBox);
    (this.leprechaunsLuckInfoBox = null);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "woodcutting"))
    {
      this.clientThread.invokeLater(__mref(this, "updateLeprechaunsLuck"));
    }
  }

  onGameTick(gameTick) {
    (this.clueTierSpawned = null);
    this.respawns.removeIf(__mref(TreeRespawn, "isExpired"));
    if (((this.session == null) || (this.session.getLastChopping() == null)))
    {
      return;
    }
    if (WoodcuttingPlugin.WOODCUTTING_ANIMS.contains(this.client.getLocalPlayer().getAnimation()))
    {
      this.session.setLastChopping();
      return;
    }
    let statTimeout = Duration.ofMinutes(this.config.statTimeout());
    let sinceCut = Duration.between(this.session.getLastChopping(), Instant.now());
    if ((__cmp(sinceCut, statTimeout) >= 0))
    {
      this.session.setActive(false);
      this.infoBoxManager.removeInfoBox(this.leprechaunsLuckInfoBox);
      (this.leprechaunsLuckInfoBox = null);
    }
  }

  onChatMessage(event) {
    if ((((event.getType() != ChatMessageType.SPAM) && (event.getType() != ChatMessageType.GAMEMESSAGE)) && (event.getType() != ChatMessageType.MESBOX)))
    {
      return;
    }
    let msg = event.getMessage();
    if (WoodcuttingPlugin.WOOD_CUT_PATTERN.matcher(msg).matches())
    {
      if ((this.session == null))
      {
        (this.session = new WoodcuttingSession());
      }
      this.session.setLastChopping();
      this.session.incrementLogsCut();
    }
    let matcher = WoodcuttingPlugin.ANIMA_BARK_PATTERN.matcher(msg);
    if (matcher.matches())
    {
      if ((this.session == null))
      {
        (this.session = new WoodcuttingSession());
      }
      this.session.setLastChopping();
      let num = Integer.parseInt(matcher.group(1));
      this.session.incrementBark(num);
    }
    if (msg.contains("A bird's nest falls out of the tree"))
    {
      if (((this.clueTierSpawned == null) || (this.clueTierSpawned.ordinal() >= this.config.clueNestNotifyTier().ordinal())))
      {
        this.notifier.notify(this.config.showNestNotification(), "A bird nest has spawned!");
      }
      (this.clueTierSpawned = null);
    }
    if (msg.startsWith("The sapling seems to love"))
    {
      let ingredientNum = (msg.contains("first") ? 1 : (msg.contains("second") ? 2 : (msg.contains("third") ? 3 : (-1))));
      if ((ingredientNum == (-1)))
      {
        WoodcuttingPlugin.log.debug("unable to find ingredient index from message: {}", msg);
        return;
      }
      let ingredientObj = this.saplingIngredients.stream().filter((obj) => msg.contains(this.client.getObjectDefinition(obj.getId()).getName().toLowerCase())).findAny().orElse(null);
      if ((ingredientObj == null))
      {
        WoodcuttingPlugin.log.debug("unable to find ingredient from message: {}", msg);
        return;
      }
      (this.saplingOrder[(ingredientNum - 1)] = ingredientObj);
    }
    if (((__eq(msg, "There are no open, unpollinated flowers on this bush yet.") || __eq(msg, "The flowers on this bush have not yet opened enough to harvest pollen.")) || __eq(msg, "@mes_hl_gre@The bush is already fruiting and won't benefit from any more pollen.</col>")))
    {
      if (this.activeFlowers.contains(this.lastInteractFlower))
      {
        WoodcuttingPlugin.log.debug("Flowers reset");
        this.activeFlowers.clear();
      }
    }
  }

  onItemSpawned(itemSpawned) {
    if ((this.clueTierSpawned == null))
    {
      (this.clueTierSpawned = ClueNestTier.getTierFromItem(itemSpawned.getItem().getId()));
    }
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    switch (gameObject.getId()) {
      case ObjectID.REDWOODTREE_L:
      case ObjectID.REDWOODTREE_R:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_2:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_4:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_6:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_8:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_2:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_4:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_6:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_8:
      case ObjectID.GATHERING_EVENT_RISING_ROOTS:
      case ObjectID.GATHERING_EVENT_RISING_ROOTS_SPECIAL:
      case ObjectID.GATHERING_EVENT_SAPLING_1X1:
      case ObjectID.GATHERING_EVENT_SAPLING_WITHERING_1X1:
      case ObjectID.GATHERING_EVENT_SAPLING_2X2:
      case ObjectID.GATHERING_EVENT_SAPLING_WITHERING_2X2:
      case ObjectID.GATHERING_EVENT_SAPLING_3X3:
      case ObjectID.GATHERING_EVENT_SAPLING_WITHERING_3X3:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4B:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4C:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5:
      case ObjectID.GATHERING_EVENT_PHEASANT_NEST01:
      case ObjectID.GATHERING_EVENT_PHEASANT_NEST02:
      case ObjectID.GATHERING_EVENT_WOODCUTTING_LEPRECHAUN_RAINBOW:
    }
  }

  onGameObjectDespawned(event) {
    let object = event.getGameObject();
    switch (object.getId()) {
      case ObjectID.REDWOODTREE_L:
      case ObjectID.REDWOODTREE_R:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_2:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_4:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_6:
      case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_8:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_2:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_4:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_6:
      case ObjectID.REDWOOD_TREE_FULLYGROWN_1_8:
      case ObjectID.GATHERING_EVENT_RISING_ROOTS:
      case ObjectID.GATHERING_EVENT_RISING_ROOTS_SPECIAL:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4B:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4C:
      case ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5:
      case ObjectID.GATHERING_EVENT_PHEASANT_NEST01:
      case ObjectID.GATHERING_EVENT_PHEASANT_NEST02:
      case ObjectID.GATHERING_EVENT_WOODCUTTING_LEPRECHAUN_RAINBOW:
    }
  }

  onScriptPreFired(scriptPreFired) {
    if ((scriptPreFired.getScriptId() == ScriptID.ADD_OVERLAYTIMER_LOC))
    {
      let args = scriptPreFired.getScriptEvent().getArguments();
      let locCoord = ((args[1]) | 0);
      let locId = ((args[2]) | 0);
      let ticks = ((args[5]) | 0);
      WoodcuttingPlugin.log.debug("Add overlay loc={} coord={} ticks={}", locId, locCoord, ticks);
      switch (locId) {
        case ObjectID.TREESTUMP:
        case ObjectID.TREESTUMP2:
        case ObjectID.TREESTUMP2_LIGHT:
        case ObjectID.TREESTUMP2_GREEN:
        case ObjectID.TREESTUMP2_SMALL:
        case ObjectID.TREESTUMP2_BIG:
        case ObjectID.DEADTREE1_LARGE_STUMP:
        case ObjectID.DEADTREE1_STUMP:
        case ObjectID.DEADTREE1_LIGHT_STUMP:
        case ObjectID.DEADTREE1_SMALL_STUMP:
        case ObjectID.DEADTREE2_STUMP:
        case ObjectID.DEADTREE2_STUMP_SWAMP:
        case ObjectID.DEADTREE2_STUMP_DARK:
        case ObjectID.DEADTREE3_STUMP:
        case ObjectID.EVERGREEN_LARGE_STUMP:
        case ObjectID.OAKTREE_STUMP:
        case ObjectID.YEWTREE_STUMP:
        case ObjectID.DEADTREE6_STUMP:
        case ObjectID.DEADTREE_BURNT_STUMP:
        case ObjectID.HOLLOW_TREE_STUMP:
        case ObjectID.JUNGLESTUMP_KHARAZI:
        case ObjectID.ACHEY_TREE_STUMP:
        case ObjectID.FAI_VARROCK_DEAD_TREE_STUMP:
        case ObjectID.REGICIDE_TREE_STUMP:
        case ObjectID.REGICIDE_TREE_STUMP_SMALL:
        case ObjectID.HOLLOW_TREE_STUMP_BIG:
        case ObjectID.VIKING_TREESTUMP:
        case ObjectID.VIKING_TREESTUMP2:
        case ObjectID.MM_BUSH_KHARAZI_JUNGLE_TREE1_STUMP:
        case ObjectID.MM_BUSH_KHARAZI_JUNGLE_TREE2_STUMP:
        case ObjectID.MM_BUSH_KHARAZI_JUNGLESTUMP:
        case ObjectID.MDAUGHTER_PASSABLE_TREE_STUMP:
        case ObjectID.DEADTREE4_STUMP:
        case ObjectID.APPLE_TREE_STUMP:
        case ObjectID.BANANA_TREE_STUMP:
        case ObjectID.CURRY_TREE_STUMP:
        case ObjectID.ORANGE_TREE_STUMP:
        case ObjectID.PALM_TREE_STUMP:
        case ObjectID.PAPAYA_TREE_STUMP:
        case ObjectID.SPIRIT_TREE_STUMP:
        case ObjectID.MAGIC_TREE_STUMP:
        case ObjectID.MAPLE_TREE_STUMP:
        case ObjectID.OAK_TREE_STUMP:
        case ObjectID.WILLOW_TREE_STUMP:
        case ObjectID.YEW_TREE_STUMP:
        case ObjectID.MAHOGANY_STUMP:
        case ObjectID.TEAK_STUMP:
        case ObjectID.WILLOW_TREE2OR3OR4_STUMP:
        case ObjectID.TREESTUMP_MODELLED:
        case ObjectID.WILLOW_TREE_STUMP_NEW:
        case ObjectID.MAPLE_TREE_STUMP_NEW:
        case ObjectID.MAGIC_TREE_STUMP_NEW:
        case ObjectID.YEW_TREE_STUMP_NEW:
        case ObjectID.MACRO_DIGGER_STUMP:
        case ObjectID.BURGH_TREE_STUMP:
        case ObjectID.WILD0_TREE_STUMP:
        case ObjectID.WILD1_TREE_STUMP:
        case ObjectID.WILD2_TREE_STUMP:
        case ObjectID.WILD3_TREE_STUMP:
        case ObjectID.WILD4_TREE_STUMP:
        case ObjectID.WILD5_TREE_STUMP:
        case ObjectID.WILD6_TREE_STUMP:
        case ObjectID.FAIRY2_PINE_TREE_STUMP:
        case ObjectID.LUNAR_DREAM_DREAM_TREE_STUMP:
        case ObjectID.ARCTIC_PINE_TREE_STUMP:
        case ObjectID.DEADTREE2_STUMP_SNOW:
        case ObjectID.DRAGON_SLAYER_QIP_WILD5_TREE_STUMP:
        case ObjectID.POH_MENAGERIE_HABITAT_FEATURE_1:
        case ObjectID.MAX_TREESTUMP:
        case ObjectID.MAHOGANY_TREE_STUMP:
        case ObjectID.TEAK_TREE_STUMP:
        case ObjectID.FOSSIL_DEADTREE_LARGE1_STUMP:
        case ObjectID.FOSSIL_DEADTREE_SMALL1_STUMP:
        case ObjectID.ARCQUEST_HUNTING_TREE_STUMP_OP:
        case ObjectID.ARCQUEST_HUNTING_TREE_STUMP_NOOP:
        case ObjectID.CELASTRUS_TREE_STUMP:
        case ObjectID.DRAGONFRUIT_TREE_STUMP:
        case ObjectID.PRIF_TREE_NORMAL_1_STUMP:
        case ObjectID.PRIF_TREE_NORMAL_2_STUMP:
        case ObjectID.PRIF_OUTSIDE_TREE_NORMAL_1_STUMP:
        case ObjectID.PRIF_OUTSIDE_TREE_NORMAL_2_STUMP:
        case ObjectID.PRIF_YEWTREE_STUMP:
        case ObjectID.PRIF_TEAK_STUMP:
        case ObjectID.PRIF_MAHOGANY_STUMP:
        case ObjectID.TREE_UPDATE_1_STUMP:
        case ObjectID.TREE_UPDATE_2_STUMP:
        case ObjectID.YEWTREE_UPDATE_STUMP:
        case ObjectID.TEAKTREE_UPDATE_STUMP:
        case ObjectID.MAHOGANYTREE_UPDATE_STUMP:
        case ObjectID.TREE_YEW_STUMP01:
        case ObjectID.TREE_NORMAL_STUMP01:
        case ObjectID.TREE_OAK_STUMP01:
        case ObjectID.SOTN_HUNTING_TREESTUMP_OP:
        case ObjectID.SOTN_HUNTING_TREESTUMP_NOOP:
        case ObjectID.XMAS18_STUMP_SNOW:
        case ObjectID.REDWOODTREE_L_CUT:
        case ObjectID.REDWOODTREE_R:
        case ObjectID.REDWOODTREE_R_CUT:
        case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_2:
        case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_4:
        case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_6:
        case ObjectID.FARMING_REDWOOD_TREE_PATCH_1_8:
        case ObjectID.JATOBA_TREE_STUMP:
        case ObjectID.CAMPHOR_TREE_UPDATE_STUMP:
        case ObjectID.IRONWOOD_TREE_UPDATE_STUMP:
        case ObjectID.ROSEWOOD_TREE_UPDATE_STUMP:
      }
    }
  }

  findObject(point) {
    let localPoint = LocalPoint.fromWorld(this.client, point);
    if ((localPoint == null))
    {
      return null;
    }
    let tile = this.client.getScene().getTiles()[point.getPlane()][localPoint.getSceneX()][localPoint.getSceneY()];
    if ((tile == null))
    {
      return null;
    }
    for (const gameObject of tile.getGameObjects())
    {
      if ((gameObject != null))
      {
        return gameObject;
      }
    }
    return null;
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOADING === 'undefined' ? null : LOADING):
    }
  }

  onVarbitChanged(event) {
    if ((event.getVarbitId() == VarbitID.GATHERING_EVENT_WOODCUTTING_LEPRECHAUN_TOTAL_RAINBOWS))
    {
      this.updateLeprechaunsLuck();
    }
  }

  updateLeprechaunsLuck() {
    let leprechaunsLuck = (Math.trunc(this.client.getVarbitValue(VarbitID.GATHERING_EVENT_WOODCUTTING_LEPRECHAUN_TOTAL_RAINBOWS) / 5));
    if (((((leprechaunsLuck < 1) || (this.session == null)) || (!this.session.isActive())) || (!this.config.showLeprechaunLuck())))
    {
      if ((this.leprechaunsLuckInfoBox != null))
      {
        this.infoBoxManager.removeInfoBox(this.leprechaunsLuckInfoBox);
        (this.leprechaunsLuckInfoBox = null);
      }
      return;
    }
    if ((this.leprechaunsLuckInfoBox == null))
    {
      (this.leprechaunsLuckInfoBox = new Counter(this.itemManager.getImage(ItemID.GATHERING_EVENT_LEPRECHAUN_INSIGNIA), this, leprechaunsLuck));
      this.infoBoxManager.addInfoBox(this.leprechaunsLuckInfoBox);
    }
    this.leprechaunsLuckInfoBox.setCount(leprechaunsLuck);
    this.leprechaunsLuckInfoBox.setTooltip(("Leprechaun's Luck: " + leprechaunsLuck));
  }

  onAnimationChanged(event) {
    let actor = event.getActor();
    if (((actor.getAnimation() == AnimationID.HUMAN_PICKUPTABLE) && this.flowers.contains(actor.getInteracting())))
    {
      let flower = actor.getInteracting();
      if ((!this.activeFlowers.contains(flower)))
      {
        if ((this.activeFlowers.size() == 2))
        {
          WoodcuttingPlugin.log.debug("Flowers reset");
          this.activeFlowers.clear();
        }
        WoodcuttingPlugin.log.debug("Tracked flower {}", flower);
        this.activeFlowers.add(flower);
      }
    }
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    let id = npc.getId();
    if (WoodcuttingPlugin.isFloweringBush(id))
    {
      if (__isEmpty(this.flowers))
      {
        this.notifier.notify(this.config.forestryFloweringTreeNotification(), "A Flowering Tree Forestry event spawned!");
      }
      this.flowers.add(npc);
    }
    else
    if ((id == NpcID.GATHERING_EVENT_WOODCUTTING_LEPRECHAUN))
    {
      this.notifier.notify(this.config.forestryLeprechaunNotification(), "A Leprechaun event spawned!");
    }
    else
    if (((id == NpcID.GATHERING_EVENT_POACHERS_FOX_OUTDOORS) || (id == NpcID.GATHERING_EVENT_POACHERS_FOX_INDOORS)))
    {
      this.notifier.notify(this.config.forestryPoachersNotification(), "A Poachers event spawned!");
    }
    else
    if ((id == NpcID.GATHERING_EVENT_POACHERS_TRAP))
    {
      (this.foxTrap = npc);
    }
    else
    if ((id == NpcID.GATHERING_EVENT_PHEASANT_FORESTER))
    {
      (this.freakyForester = npc);
      this.notifier.notify(this.config.forestryPheasantControlNotification(), "A Pheasant Control event has spawned!");
    }
    else
    if ((id == NpcID.GATHERING_EVENT_BEES_BEEBOX_4))
    {
      this.notifier.notify(this.config.forestryBeeHiveNotification(), "A Bee Hive event has spawned!");
    }
    else
    if (((id == NpcID.GATHERING_EVENT_BEES_BEEBOX_1) || (id == NpcID.GATHERING_EVENT_BEES_BEEBOX_2)))
    {
      (this.unfinishedBeeHive = npc);
    }
    else
    if (((id >= NpcID.GATHERING_EVENT_ENCHANTED_RITUAL_A_1) && (id <= NpcID.GATHERING_EVENT_ENCHANTED_RITUAL_D_4)))
    {
      this.circles.add(npc);
    }
    else
    if ((id == NpcID.GATHERING_EVENT_ENCHANTED_RITUAL_DRYAD))
    {
      this.notifier.notify(this.config.forestryEnchantmentRitualNotification(), "An Enchantment Ritual event has spawned!");
    }
    else
    if ((id == NpcID.GATHERING_EVENT_ENTLINGS_NPC_01))
    {
      this.entlings.add(npc);
      if ((this.entlings.size() == 1))
      {
        this.notifier.notify(this.config.forestryFriendlyEntNotification(), "A Friendly Ent event has spawned!");
      }
    }
  }

  onNpcDespawned(event) {
    let npc = event.getNpc();
    if (this.flowers.remove(npc))
    {
      if (this.activeFlowers.remove(npc))
      {
        this.activeFlowers.clear();
      }
      if ((npc == this.lastInteractFlower))
      {
        (this.lastInteractFlower = null);
      }
    }
    if ((this.foxTrap == npc))
    {
      (this.foxTrap = null);
    }
    if ((this.freakyForester == npc))
    {
      (this.freakyForester = null);
    }
    if ((this.unfinishedBeeHive == npc))
    {
      (this.unfinishedBeeHive = null);
    }
    this.circles.remove(npc);
    this.entlings.remove(npc);
  }

  onInteractingChanged(event) {
    if ((((event.getSource() != this.client.getLocalPlayer()) || (!(event.getTarget() instanceof NPC))) || (!WoodcuttingPlugin.isFloweringBush(event.getTarget().getId()))))
    {
      return;
    }
    (this.lastInteractFlower = event.getTarget());
  }

  static isFloweringBush(npcId) {
    WoodcuttingPlugin.__clinit();
    return ((((((((npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL01) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL02)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL03)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL04)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL05)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL06)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL07)) || (npcId == NpcID.GATHERING_EVENT_FLOWERING_TREE_BUSH_COL08));
  }

  solveCircles() {
    if ((this.circles.size() != 5))
    {
      return null;
    }
    let s = 0;
    for (const npc of this.circles)
    {
      let off = (npc.getId() - NpcID.GATHERING_EVENT_ENCHANTED_RITUAL_A_1);
      let shape = (Math.trunc(off / 4));
      let color = (off % 4);
      let id = ((16 << shape) | (1 << color));
      (s ^= id);
    }
    for (const npc of this.circles)
    {
      let off = (npc.getId() - NpcID.GATHERING_EVENT_ENCHANTED_RITUAL_A_1);
      let shape = (Math.trunc(off / 4));
      let color = (off % 4);
      let id = ((16 << shape) | (1 << color));
      if (((id & s) == id))
      {
        return npc;
      }
    }
    return null;
  }

}

