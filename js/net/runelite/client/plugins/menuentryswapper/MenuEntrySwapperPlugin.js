import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BuyMode } from './BuyMode.js';
import { FairyRingMode } from './FairyRingMode.js';
import { GEItemCollectMode } from './GEItemCollectMode.js';
import { HouseMode } from './HouseMode.js';
import { MenuEntrySwapperConfig } from './MenuEntrySwapperConfig.js';
import { SellMode } from './SellMode.js';
import { ShiftDepositMode } from './ShiftDepositMode.js';
import { ShiftWithdrawMode } from './ShiftWithdrawMode.js';
import { Swap } from './Swap.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayListMultimap } from '../../../../../../tools/runtime/com/google/common/collect/ArrayListMultimap.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { LinkedHashMultimap } from '../../../../../../tools/runtime/com/google/common/collect/LinkedHashMultimap.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EntityOps } from '../../../api/EntityOps.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { ParamID } from '../../../api/ParamID.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { MenuOpened } from '../../../api/events/MenuOpened.js';
import { PostMenuSort } from '../../../api/events/PostMenuSort.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetConfig } from '../../../api/widgets/WidgetConfig.js';
import { WidgetConfigNode } from '../../../api/widgets/WidgetConfigNode.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { NpcUtil } from '../../game/NpcUtil.js';
import { Plugin } from '../Plugin.js';
import { ArdougneCloakMode } from './MenuEntrySwapperConfig.js';
import { DesertAmuletMode } from './MenuEntrySwapperConfig.js';
import { KaramjaGlovesMode } from './MenuEntrySwapperConfig.js';
import { MorytaniaLegsMode } from './MenuEntrySwapperConfig.js';
import { RadasBlessingMode } from './MenuEntrySwapperConfig.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MenuEntrySwapperPlugin extends Plugin {
  static __f_SHIFTCLICK_CONFIG_GROUP_done = false;
  static get SHIFTCLICK_CONFIG_GROUP() {
    if (!MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP_done) { MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP_done = true; MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP = "shiftclick"; }
    return MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP;
  }
  static set SHIFTCLICK_CONFIG_GROUP(v) { MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP = v; MenuEntrySwapperPlugin.__f_SHIFTCLICK_CONFIG_GROUP_done = true; }
  static __f_ITEM_KEY_PREFIX_done = false;
  static get ITEM_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX = "item_"; }
    return MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX;
  }
  static set ITEM_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_ITEM_KEY_PREFIX_done = true; }
  static __f_OBJECT_KEY_PREFIX_done = false;
  static get OBJECT_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX = "object_"; }
    return MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX;
  }
  static set OBJECT_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_OBJECT_KEY_PREFIX_done = true; }
  static __f_OBJECT_SHIFT_KEY_PREFIX_done = false;
  static get OBJECT_SHIFT_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX = "object_shift_"; }
    return MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX;
  }
  static set OBJECT_SHIFT_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_OBJECT_SHIFT_KEY_PREFIX_done = true; }
  static __f_NPC_KEY_PREFIX_done = false;
  static get NPC_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX = "npc_"; }
    return MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX;
  }
  static set NPC_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_NPC_KEY_PREFIX_done = true; }
  static __f_NPC_SHIFT_KEY_PREFIX_done = false;
  static get NPC_SHIFT_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX = "npc_shift_"; }
    return MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX;
  }
  static set NPC_SHIFT_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_NPC_SHIFT_KEY_PREFIX_done = true; }
  static __f_WORN_ITEM_KEY_PREFIX_done = false;
  static get WORN_ITEM_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX = "wornitem_"; }
    return MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX;
  }
  static set WORN_ITEM_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_WORN_ITEM_KEY_PREFIX_done = true; }
  static __f_WORN_ITEM_SHIFT_KEY_PREFIX_done = false;
  static get WORN_ITEM_SHIFT_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX = "wornitem_shift_"; }
    return MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX;
  }
  static set WORN_ITEM_SHIFT_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_WORN_ITEM_SHIFT_KEY_PREFIX_done = true; }
  static __f_UI_KEY_PREFIX_done = false;
  static get UI_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX = "ui_"; }
    return MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX;
  }
  static set UI_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_UI_KEY_PREFIX_done = true; }
  static __f_UI_SHIFT_KEY_PREFIX_done = false;
  static get UI_SHIFT_KEY_PREFIX() {
    if (!MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX_done) { MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX_done = true; MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX = "ui_shift_"; }
    return MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX;
  }
  static set UI_SHIFT_KEY_PREFIX(v) { MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX = v; MenuEntrySwapperPlugin.__f_UI_SHIFT_KEY_PREFIX_done = true; }
  static __f_NPC_MENU_TYPES_done = false;
  static get NPC_MENU_TYPES() {
    if (!MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES_done) { MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES_done = true; MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES = ImmutableList.of_(MenuAction.NPC_FIRST_OPTION, MenuAction.NPC_SECOND_OPTION, MenuAction.NPC_THIRD_OPTION, MenuAction.NPC_FOURTH_OPTION, MenuAction.NPC_FIFTH_OPTION); }
    return MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES;
  }
  static set NPC_MENU_TYPES(v) { MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES = v; MenuEntrySwapperPlugin.__f_NPC_MENU_TYPES_done = true; }
  static __f_OBJECT_MENU_TYPES_done = false;
  static get OBJECT_MENU_TYPES() {
    if (!MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES_done) { MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES_done = true; MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES = ImmutableList.of_(MenuAction.GAME_OBJECT_FIRST_OPTION, MenuAction.GAME_OBJECT_SECOND_OPTION, MenuAction.GAME_OBJECT_THIRD_OPTION, MenuAction.GAME_OBJECT_FOURTH_OPTION, MenuAction.GAME_OBJECT_FIFTH_OPTION); }
    return MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES;
  }
  static set OBJECT_MENU_TYPES(v) { MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES = v; MenuEntrySwapperPlugin.__f_OBJECT_MENU_TYPES_done = true; }
  static __f_ESSENCE_MINE_NPCS_done = false;
  static get ESSENCE_MINE_NPCS() {
    if (!MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS_done) { MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS_done = true; MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS = ImmutableSet.of_("aubury", "archmage sedridor", "wizard distentor", "wizard cromperty", "brimstail"); }
    return MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS;
  }
  static set ESSENCE_MINE_NPCS(v) { MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS = v; MenuEntrySwapperPlugin.__f_ESSENCE_MINE_NPCS_done = true; }
  static __f_TEMPOROSS_NPCS_done = false;
  static get TEMPOROSS_NPCS() {
    if (!MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS_done) { MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS_done = true; MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS = ImmutableSet.of_("captain dudi", "captain pudi", "first mate deri", "first mate peri"); }
    return MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS;
  }
  static set TEMPOROSS_NPCS(v) { MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS = v; MenuEntrySwapperPlugin.__f_TEMPOROSS_NPCS_done = true; }
  static __f_EQUIPMENT_SUBOP_PARAMS_done = false;
  static get EQUIPMENT_SUBOP_PARAMS() {
    if (!MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS_done) { MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS_done = true; MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS = [[ParamID.OC_ITEM_OP1_SUBOP1, ParamID.OC_ITEM_OP1_SUBOP2, ParamID.OC_ITEM_OP1_SUBOP3, ParamID.OC_ITEM_OP1_SUBOP4, ParamID.OC_ITEM_OP1_SUBOP5, ParamID.OC_ITEM_OP1_SUBOP6, ParamID.OC_ITEM_OP1_SUBOP7, ParamID.OC_ITEM_OP1_SUBOP8, ParamID.OC_ITEM_OP1_SUBOP9, ParamID.OC_ITEM_OP1_SUBOP10, ParamID.OC_ITEM_OP1_SUBOP11, ParamID.OC_ITEM_OP1_SUBOP12, ParamID.OC_ITEM_OP1_SUBOP13, ParamID.OC_ITEM_OP1_SUBOP14, ParamID.OC_ITEM_OP1_SUBOP15, ParamID.OC_ITEM_OP1_SUBOP16, ParamID.OC_ITEM_OP1_SUBOP17, ParamID.OC_ITEM_OP1_SUBOP18, ParamID.OC_ITEM_OP1_SUBOP19, ParamID.OC_ITEM_OP1_SUBOP20], [ParamID.OC_ITEM_OP2_SUBOP1, ParamID.OC_ITEM_OP2_SUBOP2, ParamID.OC_ITEM_OP2_SUBOP3, ParamID.OC_ITEM_OP2_SUBOP4, ParamID.OC_ITEM_OP2_SUBOP5, ParamID.OC_ITEM_OP2_SUBOP6, ParamID.OC_ITEM_OP2_SUBOP7, ParamID.OC_ITEM_OP2_SUBOP8, ParamID.OC_ITEM_OP2_SUBOP9, ParamID.OC_ITEM_OP2_SUBOP10, ParamID.OC_ITEM_OP2_SUBOP11, ParamID.OC_ITEM_OP2_SUBOP12, ParamID.OC_ITEM_OP2_SUBOP13, ParamID.OC_ITEM_OP2_SUBOP14, ParamID.OC_ITEM_OP2_SUBOP15, ParamID.OC_ITEM_OP2_SUBOP16, ParamID.OC_ITEM_OP2_SUBOP17, ParamID.OC_ITEM_OP2_SUBOP18, ParamID.OC_ITEM_OP2_SUBOP19, ParamID.OC_ITEM_OP2_SUBOP20], [ParamID.OC_ITEM_OP3_SUBOP1, ParamID.OC_ITEM_OP3_SUBOP2, ParamID.OC_ITEM_OP3_SUBOP3, ParamID.OC_ITEM_OP3_SUBOP4, ParamID.OC_ITEM_OP3_SUBOP5, ParamID.OC_ITEM_OP3_SUBOP6, ParamID.OC_ITEM_OP3_SUBOP7, ParamID.OC_ITEM_OP3_SUBOP8, ParamID.OC_ITEM_OP3_SUBOP9, ParamID.OC_ITEM_OP3_SUBOP10, ParamID.OC_ITEM_OP3_SUBOP11, ParamID.OC_ITEM_OP3_SUBOP12, ParamID.OC_ITEM_OP3_SUBOP13, ParamID.OC_ITEM_OP3_SUBOP14, ParamID.OC_ITEM_OP3_SUBOP15, ParamID.OC_ITEM_OP3_SUBOP16, ParamID.OC_ITEM_OP3_SUBOP17, ParamID.OC_ITEM_OP3_SUBOP18, ParamID.OC_ITEM_OP3_SUBOP19, ParamID.OC_ITEM_OP3_SUBOP20], [ParamID.OC_ITEM_OP4_SUBOP1, ParamID.OC_ITEM_OP4_SUBOP2, ParamID.OC_ITEM_OP4_SUBOP3, ParamID.OC_ITEM_OP4_SUBOP4, ParamID.OC_ITEM_OP4_SUBOP5, ParamID.OC_ITEM_OP4_SUBOP6, ParamID.OC_ITEM_OP4_SUBOP7, ParamID.OC_ITEM_OP4_SUBOP8, ParamID.OC_ITEM_OP4_SUBOP9, ParamID.OC_ITEM_OP4_SUBOP10, ParamID.OC_ITEM_OP4_SUBOP11, ParamID.OC_ITEM_OP4_SUBOP12, ParamID.OC_ITEM_OP4_SUBOP13, ParamID.OC_ITEM_OP4_SUBOP14, ParamID.OC_ITEM_OP4_SUBOP15, ParamID.OC_ITEM_OP4_SUBOP16, ParamID.OC_ITEM_OP4_SUBOP17, ParamID.OC_ITEM_OP4_SUBOP18, ParamID.OC_ITEM_OP4_SUBOP19, ParamID.OC_ITEM_OP4_SUBOP20], [ParamID.OC_ITEM_OP5_SUBOP1, ParamID.OC_ITEM_OP5_SUBOP2, ParamID.OC_ITEM_OP5_SUBOP3, ParamID.OC_ITEM_OP5_SUBOP4, ParamID.OC_ITEM_OP5_SUBOP5, ParamID.OC_ITEM_OP5_SUBOP6, ParamID.OC_ITEM_OP5_SUBOP7, ParamID.OC_ITEM_OP5_SUBOP8, ParamID.OC_ITEM_OP5_SUBOP9, ParamID.OC_ITEM_OP5_SUBOP10, ParamID.OC_ITEM_OP5_SUBOP11, ParamID.OC_ITEM_OP5_SUBOP12, ParamID.OC_ITEM_OP5_SUBOP13, ParamID.OC_ITEM_OP5_SUBOP14, ParamID.OC_ITEM_OP5_SUBOP15, ParamID.OC_ITEM_OP5_SUBOP16, ParamID.OC_ITEM_OP5_SUBOP17, ParamID.OC_ITEM_OP5_SUBOP18, ParamID.OC_ITEM_OP5_SUBOP19, ParamID.OC_ITEM_OP5_SUBOP20], [ParamID.OC_ITEM_OP6_SUBOP1, ParamID.OC_ITEM_OP6_SUBOP2, ParamID.OC_ITEM_OP6_SUBOP3, ParamID.OC_ITEM_OP6_SUBOP4, ParamID.OC_ITEM_OP6_SUBOP5, ParamID.OC_ITEM_OP6_SUBOP6, ParamID.OC_ITEM_OP6_SUBOP7, ParamID.OC_ITEM_OP6_SUBOP8, ParamID.OC_ITEM_OP6_SUBOP9, ParamID.OC_ITEM_OP6_SUBOP10, ParamID.OC_ITEM_OP6_SUBOP11, ParamID.OC_ITEM_OP6_SUBOP12, ParamID.OC_ITEM_OP6_SUBOP13, ParamID.OC_ITEM_OP6_SUBOP14, ParamID.OC_ITEM_OP6_SUBOP15, ParamID.OC_ITEM_OP6_SUBOP16, ParamID.OC_ITEM_OP6_SUBOP17, ParamID.OC_ITEM_OP6_SUBOP18, ParamID.OC_ITEM_OP6_SUBOP19, ParamID.OC_ITEM_OP6_SUBOP20], [ParamID.OC_ITEM_OP7_SUBOP1, ParamID.OC_ITEM_OP7_SUBOP2, ParamID.OC_ITEM_OP7_SUBOP3, ParamID.OC_ITEM_OP7_SUBOP4, ParamID.OC_ITEM_OP7_SUBOP5, ParamID.OC_ITEM_OP7_SUBOP6, ParamID.OC_ITEM_OP7_SUBOP7, ParamID.OC_ITEM_OP7_SUBOP8, ParamID.OC_ITEM_OP7_SUBOP9, ParamID.OC_ITEM_OP7_SUBOP10, ParamID.OC_ITEM_OP7_SUBOP11, ParamID.OC_ITEM_OP7_SUBOP12, ParamID.OC_ITEM_OP7_SUBOP13, ParamID.OC_ITEM_OP7_SUBOP14, ParamID.OC_ITEM_OP7_SUBOP15, ParamID.OC_ITEM_OP7_SUBOP16, ParamID.OC_ITEM_OP7_SUBOP17, ParamID.OC_ITEM_OP7_SUBOP18, ParamID.OC_ITEM_OP7_SUBOP19, ParamID.OC_ITEM_OP7_SUBOP20], [ParamID.OC_ITEM_OP8_SUBOP1, ParamID.OC_ITEM_OP8_SUBOP2, ParamID.OC_ITEM_OP8_SUBOP3, ParamID.OC_ITEM_OP8_SUBOP4, ParamID.OC_ITEM_OP8_SUBOP5, ParamID.OC_ITEM_OP8_SUBOP6, ParamID.OC_ITEM_OP8_SUBOP7, ParamID.OC_ITEM_OP8_SUBOP8, ParamID.OC_ITEM_OP8_SUBOP9, ParamID.OC_ITEM_OP8_SUBOP10, ParamID.OC_ITEM_OP8_SUBOP11, ParamID.OC_ITEM_OP8_SUBOP12, ParamID.OC_ITEM_OP8_SUBOP13, ParamID.OC_ITEM_OP8_SUBOP14, ParamID.OC_ITEM_OP8_SUBOP15, ParamID.OC_ITEM_OP8_SUBOP16, ParamID.OC_ITEM_OP8_SUBOP17, ParamID.OC_ITEM_OP8_SUBOP18, ParamID.OC_ITEM_OP8_SUBOP19, ParamID.OC_ITEM_OP8_SUBOP20]]; }
    return MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS;
  }
  static set EQUIPMENT_SUBOP_PARAMS(v) { MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS = v; MenuEntrySwapperPlugin.__f_EQUIPMENT_SUBOP_PARAMS_done = true; }
  client;
  clientThread;
  config;
  configManager;
  itemManager;
  chatMessageManager;
  npcUtil;
  swaps = LinkedHashMultimap.create();
  cacheOptionIndexes = ArrayListMultimap.create();
  cacheOptionMenu;
  lastShift;
  lastShift;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "MenuEntrySwapperConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    npcUtil: { type: "NpcUtil", anns: ["Inject"], ctor: () => NpcUtil },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuEntrySwapperPlugin.__clinitDone) return;
    MenuEntrySwapperPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((MenuEntrySwapperConfig).class);
  }

  startUp() {
    this.setupSwaps();
    this.removeOldSwaps();
  }

  shutDown() {
    this.swaps.clear();
  }

  setupSwaps() {
    this.swap("talk-to", "mage of zamorak", "teleport", __mref(this.config, "swapAbyssTeleport"));
    this.swap("talk-to", "bank", __mref(this.config, "swapBank"));
    this.swap("talk-to", "exchange", __mref(this.config, "swapExchange"));
    this.swap("talk-to", "help", __mref(this.config, "swapHelp"));
    this.swap("talk-to", "assignment", __mref(this.config, "swapAssignment"));
    this.swap("talk-to", "pay", __mref(this.config, "swapPay"));
    this.swapContains("talk-to", alwaysTrue(), "pay (", __mref(this.config, "swapPay"));
    this.swap("talk-to", "trade", __mref(this.config, "swapTrade"));
    this.swap("talk-to", "trade-with", __mref(this.config, "swapTrade"));
    this.swap("talk-to", "shop", __mref(this.config, "swapTrade"));
    this.swap("talk-to", "travel", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "pay-fare", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "charter", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "take-boat", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "fly", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "jatizso", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "neitiznot", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "rellekka", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "ungael", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "pirate's cove", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "waterbirth island", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "island of stone", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "miscellania", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "follow", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "transport", __mref(this.config, "swapTravel"));
    this.swap("talk-to", "quick-travel", __mref(this.config, "swapQuick"));
    this.swap("talk-to", __mref(MenuEntrySwapperPlugin.ESSENCE_MINE_NPCS, "contains"), "teleport", __mref(this.config, "swapEssenceMineTeleport"));
    this.swap("talk-to", "deposit-items", __mref(this.config, "swapDepositItems"));
    this.swap("talk-to", __mref(MenuEntrySwapperPlugin.TEMPOROSS_NPCS, "contains"), "leave", __mref(this.config, "swapTemporossLeave"));
    this.swap("pass", "energy barrier", "pay-toll(2-ecto)", __mref(this.config, "swapTravel"));
    this.swap("open", "gate", "pay-toll(10gp)", __mref(this.config, "swapTravel"));
    this.swap("inspect", "trapdoor", "travel", __mref(this.config, "swapTravel"));
    this.swap("board", "travel cart", "pay-fare", __mref(this.config, "swapTravel"));
    this.swap("board", "sacrificial boat", "quick-board", __mref(this.config, "swapQuick"));
    this.swap("cage", "harpoon", __mref(this.config, "swapHarpoon"));
    this.swap("big net", "harpoon", __mref(this.config, "swapHarpoon"));
    this.swap("net", "harpoon", __mref(this.config, "swapHarpoon"));
    this.swap("lure", "bait", __mref(this.config, "swapBait"));
    this.swap("net", "bait", __mref(this.config, "swapBait"));
    this.swap("small net", "bait", __mref(this.config, "swapBait"));
    this.swap("enter", "portal", "home", () => (this.config.swapHomePortal() == HouseMode.HOME));
    this.swap("enter", "portal", "build mode", () => (this.config.swapHomePortal() == HouseMode.BUILD_MODE));
    this.swap("enter", "portal", "friend's house", () => (this.config.swapHomePortal() == HouseMode.FRIENDS_HOUSE));
    for (const option of ["zanaris", "tree"])
    {
      this.swapContains(option, alwaysTrue(), "last-destination", () => (this.config.swapFairyRing() == FairyRingMode.LAST_DESTINATION));
      this.swapContains(option, alwaysTrue(), "configure", () => (this.config.swapFairyRing() == FairyRingMode.CONFIGURE));
    }
    this.swapContains("configure", alwaysTrue(), "last-destination", () => ((this.config.swapFairyRing() == FairyRingMode.LAST_DESTINATION) || (this.config.swapFairyRing() == FairyRingMode.ZANARIS)));
    this.swapContains("tree", alwaysTrue(), "zanaris", () => (this.config.swapFairyRing() == FairyRingMode.ZANARIS));
    this.swap("check", "reset", __mref(this.config, "swapBoxTrap"));
    this.swap("dismantle", "reset", __mref(this.config, "swapBoxTrap"));
    this.swap("take", "lay", __mref(this.config, "swapBoxTrap"));
    this.swap("pick-up", "chase", __mref(this.config, "swapChase"));
    this.swap("interact", (target) => target.endsWith("birdhouse"), "empty", __mref(this.config, "swapBirdhouseEmpty"));
    this.swap("enter", "quick-enter", __mref(this.config, "swapQuick"));
    this.swap("enter-crypt", "quick-enter", __mref(this.config, "swapQuick"));
    this.swap("ring", "quick-start", __mref(this.config, "swapQuick"));
    this.swap("pass", "quick-pass", __mref(this.config, "swapQuick"));
    this.swap("pass", "quick pass", __mref(this.config, "swapQuick"));
    this.swap("open", "quick-open", __mref(this.config, "swapQuick"));
    this.swap("climb-down", "quick-start", __mref(this.config, "swapQuick"));
    this.swap("climb-down", "pay", __mref(this.config, "swapQuick"));
    this.swap("admire", "teleport", __mref(this.config, "swapAdmire"));
    this.swap("admire", "spellbook", __mref(this.config, "swapAdmire"));
    this.swap("admire", "perks", __mref(this.config, "swapAdmire"));
    this.swap("teleport menu", "emir's arena", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "castle wars", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "ferox enclave", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "fortis colosseum", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "burthorpe", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "barbarian outpost", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "corporeal beast", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "tears of guthix", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "wintertodt camp", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "warriors' guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "champions' guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "monastery", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "ranging guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "fishing guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "mining guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "crafting guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "cooking guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "woodcutting guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "farming guild", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "miscellania", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "grand exchange", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "falador park", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "dondakan's rock", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "edgeville", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "karamja", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "draynor village", __mref(this.config, "swapJewelleryBox"));
    this.swap("teleport menu", "al kharid", __mref(this.config, "swapJewelleryBox"));
    Arrays.asList("annakarl", "ape atoll dungeon", "ardougne", "barrows", "battlefront", "camelot", "carrallanger", "catherby", "cemetery", "draynor manor", "falador", "fenkenstrain's castle", "fishing guild", "ghorrock", "grand exchange", "great kourend", "harmony island", "kharyrll", "lumbridge", "arceuus library", "lunar isle", "marim", "mind altar", "salve graveyard", "seers' village", "senntisten", "troll stronghold", "varrock", "watchtower", "waterbirth island", "weiss", "west ardougne", "yanille").forEach((location) => this.swap(location, "portal nexus", "teleport menu", __mref(this.config, "swapPortalNexus")));
    this.swap("shared", "private", __mref(this.config, "swapPrivate"));
    this.swap("pick", "pick-lots", __mref(this.config, "swapPick"));
    this.swap("view offer", "abort offer", () => (this.shiftModifier() && this.config.swapGEAbort()));
    this.swap("value", "buy 1", () => (this.shiftModifier() && (this.config.shopBuy() == BuyMode.BUY_1)));
    this.swap("value", "buy 5", () => (this.shiftModifier() && (this.config.shopBuy() == BuyMode.BUY_5)));
    this.swap("value", "buy 10", () => (this.shiftModifier() && (this.config.shopBuy() == BuyMode.BUY_10)));
    this.swap("value", "buy 50", () => (this.shiftModifier() && (this.config.shopBuy() == BuyMode.BUY_50)));
    this.swap("value", "sell 1", () => (this.shiftModifier() && (this.config.shopSell() == SellMode.SELL_1)));
    this.swap("value", "sell 5", () => (this.shiftModifier() && (this.config.shopSell() == SellMode.SELL_5)));
    this.swap("value", "sell 10", () => (this.shiftModifier() && (this.config.shopSell() == SellMode.SELL_10)));
    this.swap("value", "sell 50", () => (this.shiftModifier() && (this.config.shopSell() == SellMode.SELL_50)));
    this.swap("wear", "tele to poh", __mref(this.config, "swapTeleToPoh"));
    this.swap("wear", "rub", __mref(this.config, "swapTeleportItem"));
    this.swap("wear", "teleport", __mref(this.config, "swapTeleportItem"));
    this.swap("wield", "teleport", __mref(this.config, "swapTeleportItem"));
    this.swap("wield", "invoke", __mref(this.config, "swapTeleportItem"));
    this.swap("wear", "teleports", __mref(this.config, "swapTeleportItem"));
    this.swap("wear", "farm teleport", () => (this.config.swapArdougneCloakMode() == ArdougneCloakMode.FARM));
    this.swap("wear", "monastery teleport", () => (this.config.swapArdougneCloakMode() == ArdougneCloakMode.MONASTERY));
    this.swap("wear", "gem mine", () => (this.config.swapKaramjaGlovesMode() == KaramjaGlovesMode.GEM_MINE));
    this.swap("wear", "slayer master", () => (this.config.swapKaramjaGlovesMode() == KaramjaGlovesMode.SLAYER_MASTER));
    this.swap("equip", "kourend woodland", () => (this.config.swapRadasBlessingMode() == RadasBlessingMode.KOUREND_WOODLAND));
    this.swap("equip", "mount karuulm", () => (this.config.swapRadasBlessingMode() == RadasBlessingMode.MOUNT_KARUULM));
    this.swap("wear", "ecto teleport", () => (this.config.swapMorytaniaLegsMode() == MorytaniaLegsMode.ECTOFUNTUS));
    this.swap("wear", "burgh teleport", () => (this.config.swapMorytaniaLegsMode() == MorytaniaLegsMode.BURGH_DE_ROTT));
    this.swap("wear", "nardah", () => (this.config.swapDesertAmuletMode() == DesertAmuletMode.NARDAH));
    this.swap("wear", "kalphite cave", () => (this.config.swapDesertAmuletMode() == DesertAmuletMode.KALPHITE_CAVE));
    this.swap("bury", "use", __mref(this.config, "swapBones"));
    this.swap("clean", "use", __mref(this.config, "swapHerbs"));
    this.swap("collect-note", "collect-item", () => (this.config.swapGEItemCollect() == GEItemCollectMode.ITEMS));
    this.swap("collect-notes", "collect-items", () => (this.config.swapGEItemCollect() == GEItemCollectMode.ITEMS));
    this.swap("collect-item", "collect-note", () => (this.config.swapGEItemCollect() == GEItemCollectMode.NOTES));
    this.swap("collect-items", "collect-notes", () => (this.config.swapGEItemCollect() == GEItemCollectMode.NOTES));
    this.swap("collect to inventory", "collect to bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("collect", "bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("collect-note", "bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("collect-notes", "bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("collect-item", "bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("collect-items", "bank", () => (this.config.swapGEItemCollect() == GEItemCollectMode.BANK));
    this.swap("tan 1", "tan all", __mref(this.config, "swapTan"));
    this.swap("climb", "climb-up", () => ((this.shiftModifier() ? this.config.swapStairsShiftClick() : this.config.swapStairsLeftClick()) == MenuEntrySwapperConfig.StairsMode.CLIMB_UP));
    this.swap("climb", "climb-down", () => ((this.shiftModifier() ? this.config.swapStairsShiftClick() : this.config.swapStairsLeftClick()) == MenuEntrySwapperConfig.StairsMode.CLIMB_DOWN));
  }

  removeOldSwaps() {
    let keys = ["swapBattlestaves", "swapPrayerBook", "swapContract", "claimSlime", "swapDarkMage", "swapCaptainKhaled", "swapDecant", "swapHardWoodGrove", "swapHardWoodGroveParcel", "swapHouseAdvertisement", "swapEnchant", "swapHouseTeleportSpell", "swapTeleportSpell", "swapStartMinigame", "swapQuickleave", "swapNpcContact", "swapNets", "swapGauntlet", "swapCollectMiscellania", "swapRockCake", "swapRowboatDive"];
    for (const key of keys)
    {
      this.configManager.unsetConfiguration(MenuEntrySwapperConfig.GROUP, key);
    }
  }

  swap(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.swap$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.swap$4(...__args);
      if (typeof __args[0] === 'string' && typeof __args[2] === 'string') return this.swap$4(...__args);
      if (typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.swap$4(...__args);
    }
    if (__args.length === 6) {
      if (typeof __args[2] === 'string' && typeof __args[3] === 'string' && typeof __args[4] === 'number' && typeof __args[5] === 'boolean') return this.swap$6(...__args);
    }
  }

  swap$3(option, swappedOption, enabled) {
    this.swap(option, alwaysTrue(), swappedOption, enabled);
  }

  swap$4(option, target, swappedOption, enabled) {
    this.swap(option, equalTo(target), swappedOption, enabled);
  }

  swap$4(option, targetPredicate, swappedOption, enabled) {
    this.swaps.put(option, new Swap(alwaysTrue(), targetPredicate, swappedOption, enabled, true));
  }

  swap$6(menu, menuEntries, option, target, index, strict) {
    let optionIdx = this.findIndex(menu, menuEntries, index, option, target, strict);
    if ((optionIdx >= 0))
    {
      this.swap(menu, menuEntries, optionIdx, index);
      return true;
    }
    return false;
  }

  swap$4(menu, entries, index1, index2) {
    if ((index1 == index2))
    {
      return;
    }
    let entry1 = entries[index1];
    let entry2 = entries[index2];
    (entries[index1] = entry2);
    (entries[index2] = entry1);
    if ((entry1.getType() == MenuAction.CC_OP_LOW_PRIORITY))
    {
      entry1.setType(MenuAction.CC_OP);
    }
    if ((entry2.getType() == MenuAction.CC_OP_LOW_PRIORITY))
    {
      entry2.setType(MenuAction.CC_OP);
    }
    menu.setMenuEntries(entries);
    if ((this.cacheOptionMenu == menu))
    {
      let option1 = Text.removeTags(entry1.getOption()).toLowerCase();
      let option2 = Text.removeTags(entry2.getOption()).toLowerCase();
      let list1 = this.cacheOptionIndexes.get_(option1);
      let list2 = this.cacheOptionIndexes.get_(option2);
      list1.remove(index1);
      list2.remove(index2);
      MenuEntrySwapperPlugin.sortedInsert(list1, index2);
      MenuEntrySwapperPlugin.sortedInsert(list2, index1);
      MenuEntrySwapperPlugin.log.trace("Swapped option index {} <-> {}", index1, index2);
    }
  }

  swapContains(option, targetPredicate, swappedOption, enabled) {
    this.swaps.put(option, new Swap(alwaysTrue(), targetPredicate, swappedOption, enabled, false));
  }

  getItemSwapConfig(shift, itemId) {
    (itemId = ItemVariationMapping.map(itemId));
    let config = this.configManager.getConfiguration((shift ? MenuEntrySwapperPlugin.SHIFTCLICK_CONFIG_GROUP : MenuEntrySwapperConfig.GROUP), (MenuEntrySwapperPlugin.ITEM_KEY_PREFIX + itemId));
    if (((config == null) || __isEmpty(config)))
    {
      return null;
    }
    return Integer.parseInt(config);
  }

  setItemSwapConfig(shift, itemId, index) {
    (itemId = ItemVariationMapping.map(itemId));
    this.configManager.setConfiguration((shift ? MenuEntrySwapperPlugin.SHIFTCLICK_CONFIG_GROUP : MenuEntrySwapperConfig.GROUP), (MenuEntrySwapperPlugin.ITEM_KEY_PREFIX + itemId), index);
  }

  unsetItemSwapConfig(shift, itemId) {
    (itemId = ItemVariationMapping.map(itemId));
    this.configManager.unsetConfiguration((shift ? MenuEntrySwapperPlugin.SHIFTCLICK_CONFIG_GROUP : MenuEntrySwapperConfig.GROUP), (MenuEntrySwapperPlugin.ITEM_KEY_PREFIX + itemId));
  }

  getWornItemSwapConfig(shift, itemId) {
    (itemId = ItemVariationMapping.map(itemId));
    let config = this.configManager.getConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.WORN_ITEM_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.WORN_ITEM_KEY_PREFIX) + itemId));
    if (((config == null) || __isEmpty(config)))
    {
      return null;
    }
    return Integer.parseInt(config);
  }

  setWornItemSwapConfig(shift, itemId, index) {
    (itemId = ItemVariationMapping.map(itemId));
    this.configManager.setConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.WORN_ITEM_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.WORN_ITEM_KEY_PREFIX) + itemId), index);
  }

  unsetWornItemSwapConfig(shift, itemId) {
    (itemId = ItemVariationMapping.map(itemId));
    this.configManager.unsetConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.WORN_ITEM_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.WORN_ITEM_KEY_PREFIX) + itemId));
  }

  onMenuOpened(event) {
    this.configureObjectClick(event);
    this.configureNpcClick(event);
    this.configureWornItems(event);
    this.configureItems(event);
    this.configureUiSwap(event);
  }

  packSubID(opIdx, subID) {
    return (((subID + 1) << 8) | opIdx);
  }

  configureObjectClick(event) {
    if (((!this.shiftModifier()) || (!this.config.objectCustomization())))
    {
      return;
    }
    let entries = event.getMenuEntries();
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      if ((entry.getType() == MenuAction.EXAMINE_OBJECT))
      {
        let composition = this.client.getObjectDefinition(entry.getIdentifier());
        let ops = composition.getOps();
        let swapConfig = this.getObjectSwapConfig(false, composition.getId());
        let shiftSwapConfig = this.getObjectSwapConfig(true, composition.getId());
        let swapLeftClick = this.client.createMenuEntry(idx).setOption("Swap left-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let swapShiftClick = this.client.createMenuEntry(idx).setOption("Swap shift-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let subLeft = swapLeftClick.createSubMenu();
        let subShift = swapShiftClick.createSubMenu();
        for (let opIdx = 0; (opIdx < EntityOps.MAX_OPS); (opIdx++))
        {
          let op = ops.getOp(opIdx);
          if (Strings.isNullOrEmpty(op))
          {
            continue;
          }
          subLeft.createMenuEntry(0).setOption(op).setType(MenuAction.RUNELITE).onClick(this.objectConsumer(composition, op, opIdx, false));
          subShift.createMenuEntry(0).setOption(op).setType(MenuAction.RUNELITE).onClick(this.objectConsumer(composition, op, opIdx, true));
          let subops = ops.getSubOps(opIdx);
          if ((subops != null))
          {
            let numSubOps = subops.getNumOps();
            for (let subIdx = 0; (subIdx < numSubOps); (subIdx++))
            {
              let subOp = subops.getOp(subIdx);
              if ((subOp != null))
              {
                subLeft.createMenuEntry(0).setOption(subOp).setType(MenuAction.RUNELITE).onClick(this.objectConsumer(composition, subOp, this.packSubID(opIdx, subIdx), false));
                subShift.createMenuEntry(0).setOption(subOp).setType(MenuAction.RUNELITE).onClick(this.objectConsumer(composition, subOp, this.packSubID(opIdx, subIdx), true));
              }
            }
          }
        }
        subLeft.createMenuEntry(0).setOption("Walk here").setType(MenuAction.RUNELITE).onClick(this.walkHereConsumer(false, composition));
        subShift.createMenuEntry(0).setOption("Walk here").setType(MenuAction.RUNELITE).onClick(this.walkHereConsumer(true, composition));
        if ((swapConfig != null))
        {
          subLeft.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick(this.objectResetConsumer(composition, false));
        }
        if ((shiftSwapConfig != null))
        {
          subShift.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick(this.objectResetConsumer(composition, true));
        }
      }
    }
  }

  objectConsumer(composition, text, menuIdx, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been set to '").append(text).append("'.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set object swap for {} to {}", composition.getId(), menuIdx);
      this.setObjectSwapConfig(shift, composition.getId(), menuIdx);
};
  }

  objectResetConsumer(composition, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been reset.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Unset object {} swap for {}", (shift ? "shift" : "left"), composition.getId());
      this.unsetObjectSwapConfig(shift, composition.getId());
};
  }

  walkHereConsumer(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'boolean') return this.walkHereConsumer$2(...__args);
      if (typeof __args[0] === 'boolean') return this.walkHereConsumer$2(...__args);
    }
  }

  walkHereConsumer$2(shift, composition) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been set to Walk here.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set object {} click swap for {} to Walk here", (shift ? "shift" : "left"), composition.getId());
      this.setObjectSwapConfig(shift, composition.getId(), (-1));
};
  }

  walkHereConsumer$2(shift, composition) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been set to Walk here.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set npc {} click swap for {} to Walk here", (shift ? "shift" : "left"), composition.getId());
      this.setNpcSwapConfig(shift, composition.getId(), (-1));
};
  }

  configureNpcClick(event) {
    if (((!this.shiftModifier()) || (!this.config.npcCustomization())))
    {
      return;
    }
    let entries = event.getMenuEntries();
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      let type = entry.getType();
      if ((type == MenuAction.EXAMINE_NPC))
      {
        let npc = entry.getNpc();
        (npc != null);
        let composition = npc.getTransformedComposition();
        (composition != null);
        let actions = composition.getActions();
        let swapConfig = this.getNpcSwapConfig(false, composition.getId());
        let shiftSwapConfig = this.getNpcSwapConfig(true, composition.getId());
        let hasAttack = Arrays.stream(composition.getActions()).anyMatch(__mref("Attack", "equalsIgnoreCase"));
        let currentAction = ((swapConfig == null) ? (hasAttack ? null : MenuEntrySwapperPlugin.defaultAction(composition)) : ((swapConfig == (-1)) ? MenuAction.WALK : MenuEntrySwapperPlugin.NPC_MENU_TYPES.get_(swapConfig)));
        let currentShiftAction = ((shiftSwapConfig == null) ? (hasAttack ? null : MenuEntrySwapperPlugin.defaultAction(composition)) : ((shiftSwapConfig == (-1)) ? MenuAction.WALK : MenuEntrySwapperPlugin.NPC_MENU_TYPES.get_(shiftSwapConfig)));
        let swapLeftClick = this.client.createMenuEntry(idx).setOption("Swap left-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let swapShiftClick = this.client.createMenuEntry(idx).setOption("Swap shift-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let subLeft = swapLeftClick.createSubMenu();
        let subShift = swapShiftClick.createSubMenu();
        for (let actionIdx = 0; (actionIdx < actions.length); (actionIdx++))
        {
          if ((Strings.isNullOrEmpty(actions[actionIdx]) || __eqIgnoreCase("Attack", actions[actionIdx])))
          {
            continue;
          }
          let menuAction = MenuEntrySwapperPlugin.NPC_MENU_TYPES.get_(actionIdx);
          if ((menuAction != currentAction))
          {
            subLeft.createMenuEntry(0).setOption(actions[actionIdx]).setType(MenuAction.RUNELITE).onClick(this.npcConsumer(composition, actions, actionIdx, menuAction, false));
          }
          if ((menuAction != currentShiftAction))
          {
            subShift.createMenuEntry(0).setOption(actions[actionIdx]).setType(MenuAction.RUNELITE).onClick(this.npcConsumer(composition, actions, actionIdx, menuAction, true));
          }
        }
        subLeft.createMenuEntry(0).setOption("Walk here").setType(MenuAction.RUNELITE).onClick(this.walkHereConsumer(false, composition));
        subShift.createMenuEntry(0).setOption("Walk here").setType(MenuAction.RUNELITE).onClick(this.walkHereConsumer(true, composition));
        if ((this.getNpcSwapConfig(false, composition.getId()) != null))
        {
          subLeft.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick(this.npcResetConsumer(composition, false));
        }
        if ((this.getNpcSwapConfig(true, composition.getId()) != null))
        {
          subShift.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick(this.npcResetConsumer(composition, true));
        }
      }
    }
  }

  npcConsumer(composition, actions, menuIdx, menuAction, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been set to '").append(actions[menuIdx]).append("'.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set npc {} swap for {} to {}", (shift ? "shift" : "left"), composition.getId(), menuAction);
      this.setNpcSwapConfig(shift, composition.getId(), menuIdx);
};
  }

  npcResetConsumer(composition, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(composition.getName())).append("' ").append("has been reset.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Unset npc {} swap for {}", (shift ? "shift" : "left"), composition.getId());
      this.unsetNpcSwapConfig(shift, composition.getId());
};
  }

  configureWornItems(event) {
    if ((!this.shiftModifier()))
    {
      return;
    }
    let entries = event.getMenuEntries();
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      let w = entry.getWidget();
      if (((((w != null) && (WidgetUtil.componentToInterface(w.getId()) == InterfaceID.WORNITEMS)) && __eq("Examine", entry.getOption())) && (entry.getIdentifier() == 10)))
      {
        (w = w.getChild(1));
        if (((w != null) && (w.getItemId() > (-1))))
        {
          let itemComposition = this.itemManager.getItemComposition(w.getItemId());
          let leftClickOp = this.getWornItemSwapConfig(false, itemComposition.getId());
          let shiftClickOp = this.getWornItemSwapConfig(true, itemComposition.getId());
          let swapLeftClick = this.client.createMenuEntry(idx).setOption("Swap left-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
          let swapShiftClick = this.client.createMenuEntry(idx).setOption("Swap shift-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
          let subLeft = swapLeftClick.createSubMenu();
          let subShift = swapShiftClick.createSubMenu();
          for (let paramId = ParamID.OC_ITEM_OP1, componentOpId = 2, itemOpId = 1; (paramId <= ParamID.OC_ITEM_OP8); (paramId++), (componentOpId++), (itemOpId++))
          {
            let opName = itemComposition.getStringValue(paramId);
            if (Strings.isNullOrEmpty(opName))
            {
              continue;
            }
            if (((leftClickOp == null) || (leftClickOp != componentOpId)))
            {
              subLeft.createMenuEntry(0).setOption(opName).setType(MenuAction.RUNELITE).onClick(this.wornItemConsumer(itemComposition, opName, componentOpId, false));
            }
            if (((shiftClickOp == null) || (shiftClickOp != componentOpId)))
            {
              subShift.createMenuEntry(0).setOption(opName).setType(MenuAction.RUNELITE).onClick(this.wornItemConsumer(itemComposition, opName, componentOpId, true));
            }
            let subopParams = MenuEntrySwapperPlugin.EQUIPMENT_SUBOP_PARAMS[(itemOpId - 1)];
            for (const subopParam of subopParams)
            {
              let subop = itemComposition.getStringValue(subopParam);
              if (Strings.isNullOrEmpty(subop))
              {
                continue;
              }
              if (((leftClickOp == null) || (leftClickOp != __hash(subop))))
              {
                subLeft.createMenuEntry(0).setOption(subop).setType(MenuAction.RUNELITE).onClick(this.wornItemConsumer(itemComposition, subop, __hash(subop), false));
              }
              if (((shiftClickOp == null) || (shiftClickOp != __hash(subop))))
              {
                subShift.createMenuEntry(0).setOption(subop).setType(MenuAction.RUNELITE).onClick(this.wornItemConsumer(itemComposition, subop, __hash(subop), true));
              }
            }
          }
          if ((leftClickOp != null))
          {
            subLeft.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
              let message = new ChatMessageBuilder().append("The default worn left-click option for '").append(itemComposition.getMembersName()).append("' ").append("has been reset.").build();
              this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
              MenuEntrySwapperPlugin.log.debug("Unset worn item left swap for {}", itemComposition.getMembersName());
              this.unsetWornItemSwapConfig(false, itemComposition.getId());
});
          }
          if ((shiftClickOp != null))
          {
            subShift.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
              let message = new ChatMessageBuilder().append("The default worn shift-click option for '").append(itemComposition.getMembersName()).append("' ").append("has been reset.").build();
              this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
              MenuEntrySwapperPlugin.log.debug("Unset worn item shift swap for {}", itemComposition.getMembersName());
              this.unsetWornItemSwapConfig(true, itemComposition.getId());
});
          }
        }
        break;
      }
    }
  }

  wornItemConsumer(itemComposition, opName, opIdx, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default worn ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(itemComposition.getMembersName())).append("' ").append("has been set to '").append(opName).append("'.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set worn item {} swap for {} to {}", (shift ? "shift" : "left"), itemComposition.getMembersName(), opIdx);
      this.setWornItemSwapConfig(shift, itemComposition.getId(), opIdx);
};
  }

  configureItems(event) {
    if ((!this.shiftModifier()))
    {
      return;
    }
    let entries = event.getMenuEntries();
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      let w = entry.getWidget();
      if (((((w != null) && (WidgetUtil.componentToInterface(w.getId()) == InterfaceID.INVENTORY)) && __eq("Examine", entry.getOption())) && (entry.getIdentifier() == 10)))
      {
        let itemComposition = this.itemManager.getItemComposition(entry.getItemId());
        let actions = itemComposition.getInventoryActions();
        let subops = itemComposition.getSubops();
        let leftClickOp = this.getItemSwapConfig(false, itemComposition.getId());
        let shiftClickOp = this.getItemSwapConfig(true, itemComposition.getId());
        let defaultLeftClickOp = this.defaultOp(itemComposition, false);
        let defaultShiftClickOp = this.defaultOp(itemComposition, true);
        let swapLeftClick = this.client.createMenuEntry(idx).setOption("Swap left-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let swapShiftClick = this.client.createMenuEntry(idx).setOption("Swap shift-click").setTarget(entry.getTarget()).setType(MenuAction.RUNELITE);
        let subLeft = swapLeftClick.createSubMenu();
        let subShift = swapShiftClick.createSubMenu();
        for (let actionIdx = 0; (actionIdx < actions.length); (actionIdx++))
        {
          let opName = actions[actionIdx];
          if ((!Strings.isNullOrEmpty(opName)))
          {
            if (this.config.leftClickCustomization())
            {
              if (((defaultLeftClickOp != actionIdx) && ((leftClickOp == null) || (leftClickOp != actionIdx))))
              {
                subLeft.createMenuEntry(0).setOption(opName).setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, opName, actionIdx, false));
              }
            }
            if (this.config.shiftClickCustomization())
            {
              if (((defaultShiftClickOp != actionIdx) && ((shiftClickOp == null) || (shiftClickOp != actionIdx))))
              {
                subShift.createMenuEntry(0).setOption(opName).setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, opName, actionIdx, true));
              }
            }
          }
          if (((subops != null) && (subops[actionIdx] != null)))
          {
            for (const subop of subops[actionIdx])
            {
              if ((subop == null))
              {
                continue;
              }
              if (((leftClickOp == null) || (leftClickOp != __hash(subop))))
              {
                subLeft.createMenuEntry(0).setOption(subop).setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, subop, __hash(subop), false));
              }
              if (((shiftClickOp == null) || (shiftClickOp != __hash(subop))))
              {
                subShift.createMenuEntry(0).setOption(subop).setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, subop, __hash(subop), true));
              }
            }
          }
          if (((actionIdx + 1) == 4))
          {
            if (((defaultLeftClickOp != (-1)) && this.config.leftClickCustomization()))
            {
              subLeft.createMenuEntry(0).setOption("Use").setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, "Use", (-1), false));
            }
            if (((defaultShiftClickOp != (-1)) && this.config.shiftClickCustomization()))
            {
              subShift.createMenuEntry(0).setOption("Use").setType(MenuAction.RUNELITE).onClick(this.heldItemConsumer(itemComposition, "Use", (-1), true));
            }
          }
        }
        if (((leftClickOp != null) && this.config.leftClickCustomization()))
        {
          subLeft.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
            let message = new ChatMessageBuilder().append("The default held left-click option for '").append(itemComposition.getMembersName()).append("' ").append("has been reset.").build();
            this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
            MenuEntrySwapperPlugin.log.debug("Unset held item left swap for {}", itemComposition.getMembersName());
            this.unsetItemSwapConfig(false, itemComposition.getId());
});
        }
        if (((shiftClickOp != null) && this.config.shiftClickCustomization()))
        {
          subShift.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => {
            let message = new ChatMessageBuilder().append("The default held shift-click option for '").append(itemComposition.getMembersName()).append("' ").append("has been reset.").build();
            this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
            MenuEntrySwapperPlugin.log.debug("Unset held item shift swap for {}", itemComposition.getMembersName());
            this.unsetItemSwapConfig(true, itemComposition.getId());
});
        }
        break;
      }
    }
  }

  heldItemConsumer(itemComposition, opName, opIdx, shift) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default held ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(itemComposition.getMembersName())).append("' ").append("has been set to '").append(opName).append("'.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set held item {} swap for {} to {}", (shift ? "shift" : "left"), itemComposition.getMembersName(), opIdx);
      this.setItemSwapConfig(shift, itemComposition.getId(), opIdx);
};
  }

  configureUiSwap(event) {
    if ((!this.shiftModifier()))
    {
      return;
    }
    let entries = event.getMenuEntries();
    let swapLeftClick = null;
    let swapShiftClick = null;
    let subLeft = null;
    let subShift = null;
    let initialized = false;
    for (let idx = (entries.length - 1); (idx >= 0); (idx--))
    {
      let entry = entries[idx];
      if ((((entry.getType() == MenuAction.CC_OP) || (entry.getType() == MenuAction.CC_OP_LOW_PRIORITY)) || (entry.getType() == MenuAction.WIDGET_TARGET)))
      {
        let w = entry.getWidget();
        if (((w == null) || (w.getActions() == null)))
        {
          continue;
        }
        let interId = WidgetUtil.componentToInterface(w.getId());
        if (((interId == InterfaceID.INVENTORY) || ((interId == InterfaceID.WORNITEMS) && (w.getId() != InterfaceID.Wornitems.EXTRA_QUIVER_AMMO))))
        {
          continue;
        }
        if (((w.getIndex() == (-1)) || (w.getItemId() != (-1))))
        {
          let componentId = w.getId();
          let itemId = ((w.getIndex() == (-1)) ? (-1) : ItemVariationMapping.map(w.getItemId()));
          let identifier = entry.getIdentifier();
          let leftClick = this.getUiSwapConfig(false, componentId, itemId);
          let shiftClick = this.getUiSwapConfig(true, componentId, itemId);
          let lowestOp = this.findLowestOp(w);
          let highestOp = 10;
          for (let i = idx; (i >= 0); (i--))
          {
            let opEntry = entries[i];
            if ((opEntry.getWidget() != w))
            {
              continue;
            }
            (highestOp = opEntry.getIdentifier());
          }
          if ((!initialized))
          {
            (initialized = true);
            (swapLeftClick = this.client.createMenuEntry(2).setOption("Swap left-click").setType(MenuAction.RUNELITE));
            (swapShiftClick = this.client.createMenuEntry(2).setOption("Swap shift-click").setType(MenuAction.RUNELITE));
            (subLeft = swapLeftClick.createSubMenu());
            (subShift = swapShiftClick.createSubMenu());
          }
          if (((identifier != lowestOp) && ((leftClick == null) || (leftClick != identifier))))
          {
            subLeft.createMenuEntry(0).setOption(entry.getOption()).setType(MenuAction.RUNELITE).onClick(this.uiConsumer(entry.getOption(), entry.getTarget(), false, componentId, itemId, identifier));
          }
          if (((identifier != lowestOp) && ((shiftClick == null) || (shiftClick != identifier))))
          {
            subShift.createMenuEntry(0).setOption(entry.getOption()).setType(MenuAction.RUNELITE).onClick(this.uiConsumer(entry.getOption(), entry.getTarget(), true, componentId, itemId, identifier));
          }
          if ((identifier == highestOp))
          {
            if ((leftClick != null))
            {
              subLeft.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((menuEntry) => {
                let message = new ChatMessageBuilder().append("The default left-click option for '").append(Text.removeTags(entry.getTarget())).append("' ").append("has been reset.").build();
                this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
                MenuEntrySwapperPlugin.log.debug("Unset ui left swap for {}/{}", componentId, menuEntry.getTarget());
                this.unsetUiSwapConfig(false, componentId, itemId);
});
            }
            if ((shiftClick != null))
            {
              subShift.createMenuEntry(0).setOption("Reset").setType(MenuAction.RUNELITE).onClick((menuEntry) => {
                let message = new ChatMessageBuilder().append("The default shift-click option for '").append(Text.removeTags(entry.getTarget())).append("' ").append("has been reset.").build();
                this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
                MenuEntrySwapperPlugin.log.debug("Unset ui shift swap for {}/{}", componentId, menuEntry.getTarget());
                this.unsetUiSwapConfig(true, componentId, itemId);
});
            }
            swapLeftClick.setTarget(entry.getTarget());
            swapShiftClick.setTarget(entry.getTarget());
          }
        }
      }
    }
  }

  findLowestOp(w) {
    for (let i = 0; (i <= 9); (i++))
    {
      if ((i == 5))
      {
        if ((this.isOpTarget(w) && (!Strings.isNullOrEmpty(w.getTargetVerb()))))
        {
          return 0;
        }
      }
      if (((this.testOpMask(w, i) || (w.getOnOpListener() != null)) && (!Strings.isNullOrEmpty(w.getActions()[i]))))
      {
        return (i + 1);
      }
    }
    return (-1);
  }

  testOpMask(w, op) {
    let n = this.client.getWidgetConfig(w);
    let mask = ((n != null) ? n.getClickMask() : w.getClickMask());
    return (((mask >> (op + 1)) & 1) != 0);
  }

  isOpTarget(w) {
    let n = this.client.getWidgetConfig(w);
    let mask = ((n != null) ? n.getClickMask() : w.getClickMask());
    return ((mask & (((((WidgetConfig.USE_GROUND_ITEM | WidgetConfig.USE_NPC) | WidgetConfig.USE_OBJECT) | WidgetConfig.USE_PLAYER) | WidgetConfig.USE_ITEM) | WidgetConfig.USE_WIDGET)) != 0);
  }

  uiConsumer(option, target, shift, componentId, itemId, opId) {
    return (e) => {
      let message = new ChatMessageBuilder().append("The default ").append((shift ? "shift" : "left")).append(" click option for '").append(Text.removeTags(target)).append("' ").append("has been set to '").append(Text.removeTags(option)).append("'.").build();
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      MenuEntrySwapperPlugin.log.debug("Set ui {} swap for {}/{} to {}", (shift ? "shift" : "left"), componentId, itemId, opId);
      this.setUiSwapConfig(shift, componentId, itemId, opId);
};
  }

  swapBank(menu, menuEntry, type) {
    if (((type != MenuAction.CC_OP) && (type != MenuAction.CC_OP_LOW_PRIORITY)))
    {
      return false;
    }
    let widgetGroupId = WidgetUtil.componentToInterface(menuEntry.getParam1());
    let isDepositBoxPlayerInventory = (widgetGroupId == InterfaceID.BANK_DEPOSITBOX);
    let isChambersOfXericStorageUnitPlayerInventory = (widgetGroupId == InterfaceID.RAIDS_STORAGE_SIDE);
    let isGroupStoragePlayerInventory = (widgetGroupId == InterfaceID.SHARED_BANK_SIDE);
    if (((((this.shiftModifier() && (this.config.bankDepositShiftClick() != ShiftDepositMode.OFF)) && (type == MenuAction.CC_OP)) && (menuEntry.getIdentifier() == ((isGroupStoragePlayerInventory || isChambersOfXericStorageUnitPlayerInventory) ? 1 : 2))) && ((menuEntry.getOption().startsWith("Deposit-") || menuEntry.getOption().startsWith("Store")) || menuEntry.getOption().startsWith("Donate"))))
    {
      let shiftDepositMode = this.config.bankDepositShiftClick();
      let opId = (isDepositBoxPlayerInventory ? shiftDepositMode.getIdentifierDepositBox() : (isChambersOfXericStorageUnitPlayerInventory ? shiftDepositMode.getIdentifierChambersStorageUnit() : (isGroupStoragePlayerInventory ? shiftDepositMode.getIdentifierGroupStorage() : shiftDepositMode.getIdentifier())));
      let action = ((opId >= 6) ? MenuAction.CC_OP_LOW_PRIORITY : MenuAction.CC_OP);
      this.bankModeSwap(menu, action, opId);
      return true;
    }
    if (((((this.shiftModifier() && (this.config.bankWithdrawShiftClick() != ShiftWithdrawMode.OFF)) && (type == MenuAction.CC_OP)) && (menuEntry.getIdentifier() == 1)) && menuEntry.getOption().startsWith("Withdraw")))
    {
      let shiftWithdrawMode = this.config.bankWithdrawShiftClick();
      let action;
      let opId;
      if (((widgetGroupId == InterfaceID.RAIDS_STORAGE_PRIVATE) || (widgetGroupId == InterfaceID.RAIDS_STORAGE_SHARED)))
      {
        (action = MenuAction.CC_OP);
        (opId = shiftWithdrawMode.getIdentifierChambersStorageUnit());
      }
      else
      {
        (action = shiftWithdrawMode.getMenuAction());
        (opId = shiftWithdrawMode.getIdentifier());
      }
      this.bankModeSwap(menu, action, opId);
      return true;
    }
    return false;
  }

  bankModeSwap(menu, entryType, entryIdentifier) {
    let menuEntries = menu.getMenuEntries();
    for (let i = (menuEntries.length - 1); (i >= 0); (i--))
    {
      let entry = menuEntries[i];
      if (((entry.getType() == entryType) && (entry.getIdentifier() == entryIdentifier)))
      {
        entry.setType(MenuAction.CC_OP);
        (menuEntries[i] = menuEntries[(menuEntries.length - 1)]);
        (menuEntries[(menuEntries.length - 1)] = entry);
        menu.setMenuEntries(menuEntries);
        break;
      }
    }
  }

  swapMenuEntry(parent, menu, menuEntries, index, menuEntry) {
    let sub = menuEntry.getSubMenu();
    if ((sub != null))
    {
      let subidx = 0;
      let subEntries = sub.getMenuEntries();
      for (const subEntry of subEntries)
      {
        this.swapMenuEntry(menuEntry, sub, subEntries, (subidx++), subEntry);
      }
    }
    let eventId = menuEntry.getIdentifier();
    let menuAction = menuEntry.getType();
    let option = Text.removeTags(menuEntry.getOption()).toLowerCase();
    let target = Text.removeTags(menuEntry.getTarget()).toLowerCase();
    let w = ((parent != null) ? parent.getWidget() : menuEntry.getWidget());
    if ((((w != null) && (WidgetUtil.componentToInterface(w.getId()) == InterfaceID.INVENTORY)) && (this.lastShift ? this.config.shiftClickCustomization() : this.config.leftClickCustomization())))
    {
      let swapIndex = this.getItemSwapConfig(this.lastShift, w.getItemId());
      if ((swapIndex != null))
      {
        if ((swapIndex == (-1)))
        {
          swap(menu, menuEntries, "use", target, index, true);
        }
        else
        if (((swapIndex + 1) == menuEntry.getItemOp()))
        {
          swap(menu, menuEntries, index, (menuEntries.length - 1));
        }
        else
        if (((parent != null) && (__hash(menuEntry.getOption()) == swapIndex)))
        {
          this.clone(menuEntry);
        }
        return;
      }
    }
    if (((w != null) && (WidgetUtil.componentToInterface(w.getId()) == InterfaceID.WORNITEMS)))
    {
      let child = w.getChild(1);
      if (((child != null) && (child.getItemId() > (-1))))
      {
        let wornItemSwapConfig = this.getWornItemSwapConfig(this.shiftModifier(), child.getItemId());
        if ((wornItemSwapConfig != null))
        {
          if ((wornItemSwapConfig == menuEntry.getIdentifier()))
          {
            swap(menu, menuEntries, index, (menuEntries.length - 1));
          }
          else
          if (((parent != null) && (__hash(menuEntry.getOption()) == wornItemSwapConfig)))
          {
            this.clone(menuEntry);
          }
          return;
        }
      }
    }
    let objMenuIdx = MenuEntrySwapperPlugin.OBJECT_MENU_TYPES.indexOf(menuAction);
    if ((objMenuIdx != (-1)))
    {
      let objectId = (eventId & 65535);
      let objectComposition = this.client.getObjectDefinition(objectId);
      if ((objectComposition.getImpostorIds() != null))
      {
        (objectComposition = objectComposition.getImpostor());
        (objectId = objectComposition.getId());
      }
      let customOption = this.getObjectSwapConfig(this.shiftModifier(), objectId);
      if (((customOption != null) && (customOption >= 0)))
      {
        if ((customOption == objMenuIdx))
        {
          swap(menu, menuEntries, index, (menuEntries.length - 1));
        }
        else
        if (((parent != null) && (customOption == this.packSubID(objMenuIdx, (menuEntry.getIdentifier() >> 24)))))
        {
          this.clone(menuEntry);
        }
        return;
      }
    }
    if (MenuEntrySwapperPlugin.NPC_MENU_TYPES.contains(menuAction))
    {
      let npc = menuEntry.getNpc();
      (npc != null);
      let composition = npc.getTransformedComposition();
      (composition != null);
      let customOption = this.getNpcSwapConfig(this.shiftModifier(), composition.getId());
      if (((customOption != null) && (customOption >= 0)))
      {
        let swapAction = MenuEntrySwapperPlugin.NPC_MENU_TYPES.get_(customOption);
        if ((swapAction == menuAction))
        {
          let i = index;
          while (((i < (menuEntries.length - 1)) && MenuEntrySwapperPlugin.NPC_MENU_TYPES.contains(menuEntries[(i + 1)].getType())))
          {
            (i++);
          }
          swap(menu, menuEntries, index, i);
          return;
        }
      }
    }
    if (((((((((menuAction == MenuAction.CC_OP) || (menuAction == MenuAction.CC_OP_LOW_PRIORITY)) || (menuAction == MenuAction.WIDGET_TARGET)) && (w != null)) && ((w.getIndex() == (-1)) || (w.getItemId() != (-1)))) && (w.getActions() != null)) && (WidgetUtil.componentToInterface(w.getId()) != InterfaceID.INVENTORY)) && ((WidgetUtil.componentToInterface(w.getId()) != InterfaceID.WORNITEMS) || (w.getId() == InterfaceID.Wornitems.EXTRA_QUIVER_AMMO))))
    {
      if ((((index > 0) && (menuEntries[(index - 1)].getWidget() == w)) || (((index + 1) < menuEntries.length) && (menuEntries[(index + 1)].getWidget() == w))))
      {
        let componentId = w.getId();
        let itemId = ((w.getIndex() == (-1)) ? (-1) : ItemVariationMapping.map(w.getItemId()));
        let op = this.getMigratedUiSwapConfig(this.shiftModifier(), componentId, itemId);
        if (((op != null) && (op == menuEntry.getIdentifier())))
        {
          swap(menu, menuEntries, index, (menuEntries.length - 1));
          return;
        }
      }
    }
    if (this.swapBank(menu, menuEntry, menuAction))
    {
      return;
    }
    let hintArrowNpc = this.client.getHintArrowNpc();
    if ((((hintArrowNpc != null) && (hintArrowNpc.getIndex() == eventId)) && MenuEntrySwapperPlugin.NPC_MENU_TYPES.contains(menuAction)))
    {
      return;
    }
    let swaps = this.swaps.get_(option);
    for (const swap of swaps)
    {
      if ((swap.getTargetPredicate().test(target) && swap.getEnabled().get_()))
      {
        if (swap(menu, menuEntries, swap.getSwappedOption(), target, index, swap.isStrict()))
        {
          break;
        }
      }
    }
  }

  onClientTick(clientTick) {
    (this.lastShift = curShift);
    (curShift = this.shiftModifier());
    if (this.client.isMenuOpen())
    {
      return;
    }
    for (const menuEntry of this.client.getMenuEntries())
    {
      let type = menuEntry.getType();
      if (MenuEntrySwapperPlugin.OBJECT_MENU_TYPES.contains(type))
      {
        let objectId = menuEntry.getIdentifier();
        let objectComposition = this.client.getObjectDefinition(objectId);
        if ((objectComposition.getImpostorIds() != null))
        {
          (objectComposition = objectComposition.getImpostor());
          (objectId = objectComposition.getId());
        }
        let shift = this.shiftModifier();
        let customOption = this.getObjectSwapConfig(shift, objectId);
        if (((((customOption == null) && shift) && this.config.objectShiftClickWalkHere()) || ((customOption != null) && (customOption == (-1)))))
        {
          menuEntry.setDeprioritized(true);
        }
      }
      else
      if (MenuEntrySwapperPlugin.NPC_MENU_TYPES.contains(type))
      {
        let npc = menuEntry.getNpc();
        (npc != null);
        let composition = npc.getTransformedComposition();
        (composition != null);
        let shift = this.shiftModifier();
        let customOption = this.getNpcSwapConfig(shift, composition.getId());
        if (((((customOption == null) && shift) && this.config.npcShiftClickWalkHere()) || ((customOption != null) && (customOption == (-1)))))
        {
          menuEntry.setDeprioritized(true);
        }
      }
      else
      if ((((((type == MenuAction.GROUND_ITEM_FIRST_OPTION) || (type == MenuAction.GROUND_ITEM_SECOND_OPTION)) || (type == MenuAction.GROUND_ITEM_THIRD_OPTION)) || (type == MenuAction.GROUND_ITEM_FOURTH_OPTION)) || (type == MenuAction.GROUND_ITEM_FIFTH_OPTION)))
      {
        if ((this.shiftModifier() && this.config.groundItemShiftClickWalkHere()))
        {
          menuEntry.setDeprioritized(true);
        }
      }
    }
  }

  onPostMenuSort(postMenuSort) {
    if (this.client.isMenuOpen())
    {
      return;
    }
    let root = this.client.getMenu();
    let menuEntries = root.getMenuEntries();
    let idx = 0;
    for (const entry of menuEntries)
    {
      this.swapMenuEntry(null, root, menuEntries, (idx++), entry);
    }
    if (this.config.removeDeadNpcMenus())
    {
      this.removeDeadNpcs();
    }
    this.cacheOptionIndexes.clear();
    (this.cacheOptionMenu = null);
  }

  removeDeadNpcs() {
    let oldEntries = this.client.getMenuEntries();
    let newEntries = Arrays.stream(oldEntries).filter((e) => {
      let npc = e.getNpc();
      return ((npc == null) || (!this.npcUtil.isDying(npc)));
}).toArray(__mref(MenuEntry, "new"));
    if ((oldEntries.length != newEntries.length))
    {
      this.client.setMenuEntries(newEntries);
    }
  }

  findIndex(menu, entries, limit, option, target, strict) {
    if (strict)
    {
      let indexes = this.findOptionIndex(menu, option);
      for (let i = (indexes.size() - 1); (i >= 0); (i--))
      {
        let idx = indexes.get_(i);
        let entry = entries[idx];
        let entryTarget = Text.removeTags(entry.getTarget()).toLowerCase();
        if (((idx < limit) && __eq(entryTarget, target)))
        {
          return idx;
        }
      }
    }
    else
    {
      for (let i = (limit - 1); (i >= 0); (i--))
      {
        let entry = entries[i];
        let entryOption = Text.removeTags(entry.getOption()).toLowerCase();
        let entryTarget = Text.removeTags(entry.getTarget()).toLowerCase();
        if ((entryOption.contains(option.toLowerCase()) && __eq(entryTarget, target)))
        {
          return i;
        }
      }
    }
    return (-1);
  }

  findOptionIndex(menu, option) {
    if (((this.cacheOptionMenu != menu) || __isEmpty(this.cacheOptionIndexes)))
    {
      let idx = 0;
      (this.cacheOptionMenu = menu);
      this.cacheOptionIndexes.clear();
      for (const entry of menu.getMenuEntries())
      {
        let opt = Text.removeTags(entry.getOption()).toLowerCase();
        this.cacheOptionIndexes.put(opt, (idx++));
      }
      MenuEntrySwapperPlugin.log.trace("[{}] Rebuilt option index cache with {} entries", this.client.getGameCycle(), idx);
    }
    return this.cacheOptionIndexes.get_(option);
  }

  clone(menuEntry) {
    return this.client.createMenuEntry((-1)).setOption(menuEntry.getOption()).setTarget(menuEntry.getTarget()).setIdentifier(menuEntry.getIdentifier()).setType(((menuEntry.getType() == MenuAction.CC_OP_LOW_PRIORITY) ? MenuAction.CC_OP : menuEntry.getType())).setItemId(menuEntry.getItemId()).setParam0(menuEntry.getParam0()).setParam1(menuEntry.getParam1()).onClick(menuEntry.onClick());
  }

  static sortedInsert(list, value_) {
    MenuEntrySwapperPlugin.__clinit();
    let idx = Collections.binarySearch(list, value_);
    list.add(((idx < 0) ? ((-idx) - 1) : idx), value_);
  }

  shiftModifier() {
    return this.client.isKeyPressed(KeyCode.KC_SHIFT);
  }

  getObjectSwapConfig(shift, objectId) {
    let config = this.configManager.getConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.OBJECT_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.OBJECT_KEY_PREFIX) + objectId));
    if (((config == null) || __isEmpty(config)))
    {
      return null;
    }
    return Integer.parseInt(config);
  }

  setObjectSwapConfig(shift, objectId, index) {
    this.configManager.setConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.OBJECT_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.OBJECT_KEY_PREFIX) + objectId), index);
  }

  unsetObjectSwapConfig(shift, objectId) {
    this.configManager.unsetConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.OBJECT_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.OBJECT_KEY_PREFIX) + objectId));
  }

  getNpcSwapConfig(shift, npcId) {
    let config = this.configManager.getConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.NPC_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.NPC_KEY_PREFIX) + npcId));
    if (((config == null) || __isEmpty(config)))
    {
      return null;
    }
    return Integer.parseInt(config);
  }

  setNpcSwapConfig(shift, npcId, index) {
    this.configManager.setConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.NPC_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.NPC_KEY_PREFIX) + npcId), index);
  }

  unsetNpcSwapConfig(shift, npcId) {
    this.configManager.unsetConfiguration(MenuEntrySwapperConfig.GROUP, ((shift ? MenuEntrySwapperPlugin.NPC_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.NPC_KEY_PREFIX) + npcId));
  }

  static defaultAction(composition) {
    MenuEntrySwapperPlugin.__clinit();
    let actions = composition.getActions();
    for (let i = 0; ((i < actions.length) && (i < MenuEntrySwapperPlugin.NPC_MENU_TYPES.size())); (i++))
    {
      if (((!Strings.isNullOrEmpty(actions[i])) && (!__eqIgnoreCase(actions[i], "Attack"))))
      {
        return MenuEntrySwapperPlugin.NPC_MENU_TYPES.get_(i);
      }
    }
    return null;
  }

  defaultOp(itemComposition, shift) {
    if (shift)
    {
      let shiftClickActionIndex = itemComposition.getShiftClickActionIndex();
      if ((shiftClickActionIndex >= 0))
      {
        return shiftClickActionIndex;
      }
    }
    let actions = itemComposition.getInventoryActions();
    for (let actionIdx = 0; (actionIdx < 3); (actionIdx++))
    {
      if ((!Strings.isNullOrEmpty(actions[actionIdx])))
      {
        return actionIdx;
      }
    }
    return (-1);
  }

  getMigratedUiSwapConfig(shift, componentId, itemId) {
    let swap = this.getUiSwapConfig(shift, componentId, itemId);
    if ((componentId == InterfaceID.Bankmain.ITEMS))
    {
      if ((swap == null))
      {
        (swap = this.getUiSwapConfig(shift, InterfaceID.Bankmain.SCROLLBAR, itemId));
        if ((swap != null))
        {
          this.unsetUiSwapConfig(shift, InterfaceID.Bankmain.SCROLLBAR, itemId);
          this.setUiSwapConfig(shift, InterfaceID.Bankmain.ITEMS, itemId, swap);
          MenuEntrySwapperPlugin.log.debug("Migrated swap {} for {} from scrollbar to items", swap, itemId);
        }
      }
      else
      {
        this.unsetUiSwapConfig(shift, InterfaceID.Bankmain.SCROLLBAR, itemId);
      }
    }
    return swap;
  }

  getUiSwapConfig(shift, componentId, itemId) {
    let config = this.configManager.getConfiguration(MenuEntrySwapperConfig.GROUP, (((shift ? MenuEntrySwapperPlugin.UI_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.UI_KEY_PREFIX) + componentId) + ((itemId != (-1)) ? ("_" + itemId) : "")));
    if (((config == null) || __isEmpty(config)))
    {
      return null;
    }
    return Integer.parseInt(config);
  }

  setUiSwapConfig(shift, componentId, itemId, op) {
    this.configManager.setConfiguration(MenuEntrySwapperConfig.GROUP, (((shift ? MenuEntrySwapperPlugin.UI_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.UI_KEY_PREFIX) + componentId) + ((itemId != (-1)) ? ("_" + itemId) : "")), op);
  }

  unsetUiSwapConfig(shift, componentId, itemId) {
    this.configManager.unsetConfiguration(MenuEntrySwapperConfig.GROUP, (((shift ? MenuEntrySwapperPlugin.UI_SHIFT_KEY_PREFIX : MenuEntrySwapperPlugin.UI_KEY_PREFIX) + componentId) + ((itemId != (-1)) ? ("_" + itemId) : "")));
  }

}

