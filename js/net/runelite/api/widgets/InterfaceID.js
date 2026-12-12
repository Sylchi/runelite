import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class InterfaceID {
  static __f_ACHIEVEMENT_DIARY_SCROLL_done = false;
  static get ACHIEVEMENT_DIARY_SCROLL() {
    if (!InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL_done) { InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL_done = true; InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL = net.runelite.api.gameval.InterfaceID.JOURNALSCROLL; }
    return InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL;
  }
  static set ACHIEVEMENT_DIARY_SCROLL(v) { InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL = v; InterfaceID.__f_ACHIEVEMENT_DIARY_SCROLL_done = true; }
  static __f_ACHIEVEMENT_DIARY_done = false;
  static get ACHIEVEMENT_DIARY() {
    if (!InterfaceID.__f_ACHIEVEMENT_DIARY_done) { InterfaceID.__f_ACHIEVEMENT_DIARY_done = true; InterfaceID.__f_ACHIEVEMENT_DIARY = net.runelite.api.gameval.InterfaceID.AREA_TASK; }
    return InterfaceID.__f_ACHIEVEMENT_DIARY;
  }
  static set ACHIEVEMENT_DIARY(v) { InterfaceID.__f_ACHIEVEMENT_DIARY = v; InterfaceID.__f_ACHIEVEMENT_DIARY_done = true; }
  static __f_ADVENTURE_LOG_done = false;
  static get ADVENTURE_LOG() {
    if (!InterfaceID.__f_ADVENTURE_LOG_done) { InterfaceID.__f_ADVENTURE_LOG_done = true; InterfaceID.__f_ADVENTURE_LOG = net.runelite.api.gameval.InterfaceID.MENU; }
    return InterfaceID.__f_ADVENTURE_LOG;
  }
  static set ADVENTURE_LOG(v) { InterfaceID.__f_ADVENTURE_LOG = v; InterfaceID.__f_ADVENTURE_LOG_done = true; }
  static __f_BA_ATTACKER_done = false;
  static get BA_ATTACKER() {
    if (!InterfaceID.__f_BA_ATTACKER_done) { InterfaceID.__f_BA_ATTACKER_done = true; InterfaceID.__f_BA_ATTACKER = net.runelite.api.gameval.InterfaceID.BARBASSAULT_OVER_ATT; }
    return InterfaceID.__f_BA_ATTACKER;
  }
  static set BA_ATTACKER(v) { InterfaceID.__f_BA_ATTACKER = v; InterfaceID.__f_BA_ATTACKER_done = true; }
  static __f_BA_COLLECTOR_done = false;
  static get BA_COLLECTOR() {
    if (!InterfaceID.__f_BA_COLLECTOR_done) { InterfaceID.__f_BA_COLLECTOR_done = true; InterfaceID.__f_BA_COLLECTOR = net.runelite.api.gameval.InterfaceID.BARBASSAULT_OVER_COL; }
    return InterfaceID.__f_BA_COLLECTOR;
  }
  static set BA_COLLECTOR(v) { InterfaceID.__f_BA_COLLECTOR = v; InterfaceID.__f_BA_COLLECTOR_done = true; }
  static __f_BA_DEFENDER_done = false;
  static get BA_DEFENDER() {
    if (!InterfaceID.__f_BA_DEFENDER_done) { InterfaceID.__f_BA_DEFENDER_done = true; InterfaceID.__f_BA_DEFENDER = net.runelite.api.gameval.InterfaceID.BARBASSAULT_OVER_DEF; }
    return InterfaceID.__f_BA_DEFENDER;
  }
  static set BA_DEFENDER(v) { InterfaceID.__f_BA_DEFENDER = v; InterfaceID.__f_BA_DEFENDER_done = true; }
  static __f_BA_HEALER_done = false;
  static get BA_HEALER() {
    if (!InterfaceID.__f_BA_HEALER_done) { InterfaceID.__f_BA_HEALER_done = true; InterfaceID.__f_BA_HEALER = net.runelite.api.gameval.InterfaceID.BARBASSAULT_OVER_HEAL; }
    return InterfaceID.__f_BA_HEALER;
  }
  static set BA_HEALER(v) { InterfaceID.__f_BA_HEALER = v; InterfaceID.__f_BA_HEALER_done = true; }
  static __f_BA_REWARD_done = false;
  static get BA_REWARD() {
    if (!InterfaceID.__f_BA_REWARD_done) { InterfaceID.__f_BA_REWARD_done = true; InterfaceID.__f_BA_REWARD = net.runelite.api.gameval.InterfaceID.BARBASSAULT_WAVECOMPLETE; }
    return InterfaceID.__f_BA_REWARD;
  }
  static set BA_REWARD(v) { InterfaceID.__f_BA_REWARD = v; InterfaceID.__f_BA_REWARD_done = true; }
  static __f_BA_TEAM_done = false;
  static get BA_TEAM() {
    if (!InterfaceID.__f_BA_TEAM_done) { InterfaceID.__f_BA_TEAM_done = true; InterfaceID.__f_BA_TEAM = net.runelite.api.gameval.InterfaceID.BARBASSAULT_OVER_RECRUIT_PLAYER_NAMES; }
    return InterfaceID.__f_BA_TEAM;
  }
  static set BA_TEAM(v) { InterfaceID.__f_BA_TEAM = v; InterfaceID.__f_BA_TEAM_done = true; }
  static __f_BANK_INVENTORY_done = false;
  static get BANK_INVENTORY() {
    if (!InterfaceID.__f_BANK_INVENTORY_done) { InterfaceID.__f_BANK_INVENTORY_done = true; InterfaceID.__f_BANK_INVENTORY = net.runelite.api.gameval.InterfaceID.BANKSIDE; }
    return InterfaceID.__f_BANK_INVENTORY;
  }
  static set BANK_INVENTORY(v) { InterfaceID.__f_BANK_INVENTORY = v; InterfaceID.__f_BANK_INVENTORY_done = true; }
  static __f_BANK_PIN_done = false;
  static get BANK_PIN() {
    if (!InterfaceID.__f_BANK_PIN_done) { InterfaceID.__f_BANK_PIN_done = true; InterfaceID.__f_BANK_PIN = net.runelite.api.gameval.InterfaceID.BANKPIN_KEYPAD; }
    return InterfaceID.__f_BANK_PIN;
  }
  static set BANK_PIN(v) { InterfaceID.__f_BANK_PIN = v; InterfaceID.__f_BANK_PIN_done = true; }
  static __f_BANK_done = false;
  static get BANK() {
    if (!InterfaceID.__f_BANK_done) { InterfaceID.__f_BANK_done = true; InterfaceID.__f_BANK = net.runelite.api.gameval.InterfaceID.BANKMAIN; }
    return InterfaceID.__f_BANK;
  }
  static set BANK(v) { InterfaceID.__f_BANK = v; InterfaceID.__f_BANK_done = true; }
  static __f_BARROWS_PUZZLE_done = false;
  static get BARROWS_PUZZLE() {
    if (!InterfaceID.__f_BARROWS_PUZZLE_done) { InterfaceID.__f_BARROWS_PUZZLE_done = true; InterfaceID.__f_BARROWS_PUZZLE = net.runelite.api.gameval.InterfaceID.BARROWS_PUZZLE; }
    return InterfaceID.__f_BARROWS_PUZZLE;
  }
  static set BARROWS_PUZZLE(v) { InterfaceID.__f_BARROWS_PUZZLE = v; InterfaceID.__f_BARROWS_PUZZLE_done = true; }
  static __f_BARROWS_REWARD_done = false;
  static get BARROWS_REWARD() {
    if (!InterfaceID.__f_BARROWS_REWARD_done) { InterfaceID.__f_BARROWS_REWARD_done = true; InterfaceID.__f_BARROWS_REWARD = net.runelite.api.gameval.InterfaceID.BARROWS_REWARD; }
    return InterfaceID.__f_BARROWS_REWARD;
  }
  static set BARROWS_REWARD(v) { InterfaceID.__f_BARROWS_REWARD = v; InterfaceID.__f_BARROWS_REWARD_done = true; }
  static __f_CHAMBERS_OF_XERIC_INVENTORY_done = false;
  static get CHAMBERS_OF_XERIC_INVENTORY() {
    if (!InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY_done) { InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY_done = true; InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY = net.runelite.api.gameval.InterfaceID.RAIDS_STORAGE_SIDE; }
    return InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY;
  }
  static set CHAMBERS_OF_XERIC_INVENTORY(v) { InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY = v; InterfaceID.__f_CHAMBERS_OF_XERIC_INVENTORY_done = true; }
  static __f_CHAMBERS_OF_XERIC_REWARD_done = false;
  static get CHAMBERS_OF_XERIC_REWARD() {
    if (!InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD_done) { InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD_done = true; InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD = net.runelite.api.gameval.InterfaceID.RAIDS_REWARDS; }
    return InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD;
  }
  static set CHAMBERS_OF_XERIC_REWARD(v) { InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD = v; InterfaceID.__f_CHAMBERS_OF_XERIC_REWARD_done = true; }
  static __f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_done = false;
  static get CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE() {
    if (!InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_done) { InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_done = true; InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE = net.runelite.api.gameval.InterfaceID.RAIDS_STORAGE_PRIVATE; }
    return InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE;
  }
  static set CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE(v) { InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE = v; InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_done = true; }
  static __f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED_done = false;
  static get CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED() {
    if (!InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED_done) { InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED_done = true; InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED = net.runelite.api.gameval.InterfaceID.RAIDS_STORAGE_SHARED; }
    return InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED;
  }
  static set CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED(v) { InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED = v; InterfaceID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_SHARED_done = true; }
  static __f_CHATBOX_done = false;
  static get CHATBOX() {
    if (!InterfaceID.__f_CHATBOX_done) { InterfaceID.__f_CHATBOX_done = true; InterfaceID.__f_CHATBOX = net.runelite.api.gameval.InterfaceID.CHATBOX; }
    return InterfaceID.__f_CHATBOX;
  }
  static set CHATBOX(v) { InterfaceID.__f_CHATBOX = v; InterfaceID.__f_CHATBOX_done = true; }
  static __f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD_done = false;
  static get CLUE_BEGINNER_MAP_CHAMPIONS_GUILD() {
    if (!InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD_done) { InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD_done = true; InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD = net.runelite.api.gameval.InterfaceID.TRAIL_MAP01; }
    return InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD;
  }
  static set CLUE_BEGINNER_MAP_CHAMPIONS_GUILD(v) { InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD = v; InterfaceID.__f_CLUE_BEGINNER_MAP_CHAMPIONS_GUILD_done = true; }
  static __f_CLUE_BEGINNER_MAP_DYANOR_done = false;
  static get CLUE_BEGINNER_MAP_DYANOR() {
    if (!InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR_done) { InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR_done = true; InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR = net.runelite.api.gameval.InterfaceID.TRAIL_MAP03; }
    return InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR;
  }
  static set CLUE_BEGINNER_MAP_DYANOR(v) { InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR = v; InterfaceID.__f_CLUE_BEGINNER_MAP_DYANOR_done = true; }
  static __f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR_done = false;
  static get CLUE_BEGINNER_MAP_NORTH_OF_FALADOR() {
    if (!InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR_done) { InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR_done = true; InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR = net.runelite.api.gameval.InterfaceID.TRAIL_MAP06; }
    return InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR;
  }
  static set CLUE_BEGINNER_MAP_NORTH_OF_FALADOR(v) { InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR = v; InterfaceID.__f_CLUE_BEGINNER_MAP_NORTH_OF_FALADOR_done = true; }
  static __f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE_done = false;
  static get CLUE_BEGINNER_MAP_VARROCK_EAST_MINE() {
    if (!InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE_done) { InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE_done = true; InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE = net.runelite.api.gameval.InterfaceID.TRAIL_MAP02; }
    return InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE;
  }
  static set CLUE_BEGINNER_MAP_VARROCK_EAST_MINE(v) { InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE = v; InterfaceID.__f_CLUE_BEGINNER_MAP_VARROCK_EAST_MINE_done = true; }
  static __f_CLUE_BEGINNER_MAP_WIZARDS_TOWER_done = false;
  static get CLUE_BEGINNER_MAP_WIZARDS_TOWER() {
    if (!InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER_done) { InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER_done = true; InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER = net.runelite.api.gameval.InterfaceID.TRAIL_MAP11; }
    return InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER;
  }
  static set CLUE_BEGINNER_MAP_WIZARDS_TOWER(v) { InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER = v; InterfaceID.__f_CLUE_BEGINNER_MAP_WIZARDS_TOWER_done = true; }
  static __f_CLUESCROLL_REWARD_done = false;
  static get CLUESCROLL_REWARD() {
    if (!InterfaceID.__f_CLUESCROLL_REWARD_done) { InterfaceID.__f_CLUESCROLL_REWARD_done = true; InterfaceID.__f_CLUESCROLL_REWARD = net.runelite.api.gameval.InterfaceID.TRAIL_REWARDSCREEN; }
    return InterfaceID.__f_CLUESCROLL_REWARD;
  }
  static set CLUESCROLL_REWARD(v) { InterfaceID.__f_CLUESCROLL_REWARD = v; InterfaceID.__f_CLUESCROLL_REWARD_done = true; }
  static __f_CLUESCROLL_done = false;
  static get CLUESCROLL() {
    if (!InterfaceID.__f_CLUESCROLL_done) { InterfaceID.__f_CLUESCROLL_done = true; InterfaceID.__f_CLUESCROLL = net.runelite.api.gameval.InterfaceID.TRAIL_CLUETEXT; }
    return InterfaceID.__f_CLUESCROLL;
  }
  static set CLUESCROLL(v) { InterfaceID.__f_CLUESCROLL = v; InterfaceID.__f_CLUESCROLL_done = true; }
  static __f_COLLECTION_LOG_done = false;
  static get COLLECTION_LOG() {
    if (!InterfaceID.__f_COLLECTION_LOG_done) { InterfaceID.__f_COLLECTION_LOG_done = true; InterfaceID.__f_COLLECTION_LOG = net.runelite.api.gameval.InterfaceID.COLLECTION; }
    return InterfaceID.__f_COLLECTION_LOG;
  }
  static set COLLECTION_LOG(v) { InterfaceID.__f_COLLECTION_LOG = v; InterfaceID.__f_COLLECTION_LOG_done = true; }
  static __f_DEPOSIT_BOX_done = false;
  static get DEPOSIT_BOX() {
    if (!InterfaceID.__f_DEPOSIT_BOX_done) { InterfaceID.__f_DEPOSIT_BOX_done = true; InterfaceID.__f_DEPOSIT_BOX = net.runelite.api.gameval.InterfaceID.BANK_DEPOSITBOX; }
    return InterfaceID.__f_DEPOSIT_BOX;
  }
  static set DEPOSIT_BOX(v) { InterfaceID.__f_DEPOSIT_BOX = v; InterfaceID.__f_DEPOSIT_BOX_done = true; }
  static __f_DESTROY_ITEM_done = false;
  static get DESTROY_ITEM() {
    if (!InterfaceID.__f_DESTROY_ITEM_done) { InterfaceID.__f_DESTROY_ITEM_done = true; InterfaceID.__f_DESTROY_ITEM = net.runelite.api.gameval.InterfaceID.CONFIRMDESTROY; }
    return InterfaceID.__f_DESTROY_ITEM;
  }
  static set DESTROY_ITEM(v) { InterfaceID.__f_DESTROY_ITEM = v; InterfaceID.__f_DESTROY_ITEM_done = true; }
  static __f_DIALOG_NPC_done = false;
  static get DIALOG_NPC() {
    if (!InterfaceID.__f_DIALOG_NPC_done) { InterfaceID.__f_DIALOG_NPC_done = true; InterfaceID.__f_DIALOG_NPC = net.runelite.api.gameval.InterfaceID.CHAT_LEFT; }
    return InterfaceID.__f_DIALOG_NPC;
  }
  static set DIALOG_NPC(v) { InterfaceID.__f_DIALOG_NPC = v; InterfaceID.__f_DIALOG_NPC_done = true; }
  static __f_DIALOG_OPTION_done = false;
  static get DIALOG_OPTION() {
    if (!InterfaceID.__f_DIALOG_OPTION_done) { InterfaceID.__f_DIALOG_OPTION_done = true; InterfaceID.__f_DIALOG_OPTION = net.runelite.api.gameval.InterfaceID.CHATMENU; }
    return InterfaceID.__f_DIALOG_OPTION;
  }
  static set DIALOG_OPTION(v) { InterfaceID.__f_DIALOG_OPTION = v; InterfaceID.__f_DIALOG_OPTION_done = true; }
  static __f_DIALOG_PLAYER_done = false;
  static get DIALOG_PLAYER() {
    if (!InterfaceID.__f_DIALOG_PLAYER_done) { InterfaceID.__f_DIALOG_PLAYER_done = true; InterfaceID.__f_DIALOG_PLAYER = net.runelite.api.gameval.InterfaceID.CHAT_RIGHT; }
    return InterfaceID.__f_DIALOG_PLAYER;
  }
  static set DIALOG_PLAYER(v) { InterfaceID.__f_DIALOG_PLAYER = v; InterfaceID.__f_DIALOG_PLAYER_done = true; }
  static __f_DIALOG_SPRITE_done = false;
  static get DIALOG_SPRITE() {
    if (!InterfaceID.__f_DIALOG_SPRITE_done) { InterfaceID.__f_DIALOG_SPRITE_done = true; InterfaceID.__f_DIALOG_SPRITE = net.runelite.api.gameval.InterfaceID.OBJECTBOX; }
    return InterfaceID.__f_DIALOG_SPRITE;
  }
  static set DIALOG_SPRITE(v) { InterfaceID.__f_DIALOG_SPRITE = v; InterfaceID.__f_DIALOG_SPRITE_done = true; }
  static __f_DIARY_done = false;
  static get DIARY() {
    if (!InterfaceID.__f_DIARY_done) { InterfaceID.__f_DIARY_done = true; InterfaceID.__f_DIARY = net.runelite.api.gameval.InterfaceID.QUESTJOURNAL; }
    return InterfaceID.__f_DIARY;
  }
  static set DIARY(v) { InterfaceID.__f_DIARY = v; InterfaceID.__f_DIARY_done = true; }
  static __f_DUEL_INVENTORY_done = false;
  static get DUEL_INVENTORY() {
    if (!InterfaceID.__f_DUEL_INVENTORY_done) { InterfaceID.__f_DUEL_INVENTORY_done = true; InterfaceID.__f_DUEL_INVENTORY = net.runelite.api.gameval.InterfaceID.PVP_ARENA_STAGINGAREA_SHARELOADOUT; }
    return InterfaceID.__f_DUEL_INVENTORY;
  }
  static set DUEL_INVENTORY(v) { InterfaceID.__f_DUEL_INVENTORY = v; InterfaceID.__f_DUEL_INVENTORY_done = true; }
  static __f_EMOTES_done = false;
  static get EMOTES() {
    if (!InterfaceID.__f_EMOTES_done) { InterfaceID.__f_EMOTES_done = true; InterfaceID.__f_EMOTES = net.runelite.api.gameval.InterfaceID.EMOTE; }
    return InterfaceID.__f_EMOTES;
  }
  static set EMOTES(v) { InterfaceID.__f_EMOTES = v; InterfaceID.__f_EMOTES_done = true; }
  static __f_EQUIPMENT_INVENTORY_done = false;
  static get EQUIPMENT_INVENTORY() {
    if (!InterfaceID.__f_EQUIPMENT_INVENTORY_done) { InterfaceID.__f_EQUIPMENT_INVENTORY_done = true; InterfaceID.__f_EQUIPMENT_INVENTORY = net.runelite.api.gameval.InterfaceID.EQUIPMENT_SIDE; }
    return InterfaceID.__f_EQUIPMENT_INVENTORY;
  }
  static set EQUIPMENT_INVENTORY(v) { InterfaceID.__f_EQUIPMENT_INVENTORY = v; InterfaceID.__f_EQUIPMENT_INVENTORY_done = true; }
  static __f_EQUIPMENT_done = false;
  static get EQUIPMENT() {
    if (!InterfaceID.__f_EQUIPMENT_done) { InterfaceID.__f_EQUIPMENT_done = true; InterfaceID.__f_EQUIPMENT = net.runelite.api.gameval.InterfaceID.WORNITEMS; }
    return InterfaceID.__f_EQUIPMENT;
  }
  static set EQUIPMENT(v) { InterfaceID.__f_EQUIPMENT = v; InterfaceID.__f_EQUIPMENT_done = true; }
  static __f_EXPLORERS_RING_done = false;
  static get EXPLORERS_RING() {
    if (!InterfaceID.__f_EXPLORERS_RING_done) { InterfaceID.__f_EXPLORERS_RING_done = true; InterfaceID.__f_EXPLORERS_RING = net.runelite.api.gameval.InterfaceID.LUMBRIDGE_ALCHEMY; }
    return InterfaceID.__f_EXPLORERS_RING;
  }
  static set EXPLORERS_RING(v) { InterfaceID.__f_EXPLORERS_RING = v; InterfaceID.__f_EXPLORERS_RING_done = true; }
  static __f_FAIRY_RING_PANEL_done = false;
  static get FAIRY_RING_PANEL() {
    if (!InterfaceID.__f_FAIRY_RING_PANEL_done) { InterfaceID.__f_FAIRY_RING_PANEL_done = true; InterfaceID.__f_FAIRY_RING_PANEL = net.runelite.api.gameval.InterfaceID.FAIRYRINGS_LOG; }
    return InterfaceID.__f_FAIRY_RING_PANEL;
  }
  static set FAIRY_RING_PANEL(v) { InterfaceID.__f_FAIRY_RING_PANEL = v; InterfaceID.__f_FAIRY_RING_PANEL_done = true; }
  static __f_FAIRY_RING_done = false;
  static get FAIRY_RING() {
    if (!InterfaceID.__f_FAIRY_RING_done) { InterfaceID.__f_FAIRY_RING_done = true; InterfaceID.__f_FAIRY_RING = net.runelite.api.gameval.InterfaceID.FAIRYRINGS; }
    return InterfaceID.__f_FAIRY_RING;
  }
  static set FAIRY_RING(v) { InterfaceID.__f_FAIRY_RING = v; InterfaceID.__f_FAIRY_RING_done = true; }
  static __f_FIXED_VIEWPORT_done = false;
  static get FIXED_VIEWPORT() {
    if (!InterfaceID.__f_FIXED_VIEWPORT_done) { InterfaceID.__f_FIXED_VIEWPORT_done = true; InterfaceID.__f_FIXED_VIEWPORT = net.runelite.api.gameval.InterfaceID.TOPLEVEL; }
    return InterfaceID.__f_FIXED_VIEWPORT;
  }
  static set FIXED_VIEWPORT(v) { InterfaceID.__f_FIXED_VIEWPORT = v; InterfaceID.__f_FIXED_VIEWPORT_done = true; }
  static __f_FRIEND_LIST_done = false;
  static get FRIEND_LIST() {
    if (!InterfaceID.__f_FRIEND_LIST_done) { InterfaceID.__f_FRIEND_LIST_done = true; InterfaceID.__f_FRIEND_LIST = net.runelite.api.gameval.InterfaceID.FRIENDS; }
    return InterfaceID.__f_FRIEND_LIST;
  }
  static set FRIEND_LIST(v) { InterfaceID.__f_FRIEND_LIST = v; InterfaceID.__f_FRIEND_LIST_done = true; }
  static __f_FRIENDS_CHAT_done = false;
  static get FRIENDS_CHAT() {
    if (!InterfaceID.__f_FRIENDS_CHAT_done) { InterfaceID.__f_FRIENDS_CHAT_done = true; InterfaceID.__f_FRIENDS_CHAT = net.runelite.api.gameval.InterfaceID.CHATCHANNEL_CURRENT; }
    return InterfaceID.__f_FRIENDS_CHAT;
  }
  static set FRIENDS_CHAT(v) { InterfaceID.__f_FRIENDS_CHAT = v; InterfaceID.__f_FRIENDS_CHAT_done = true; }
  static __f_FULLSCREEN_CONTAINER_TLI_done = false;
  static get FULLSCREEN_CONTAINER_TLI() {
    if (!InterfaceID.__f_FULLSCREEN_CONTAINER_TLI_done) { InterfaceID.__f_FULLSCREEN_CONTAINER_TLI_done = true; InterfaceID.__f_FULLSCREEN_CONTAINER_TLI = net.runelite.api.gameval.InterfaceID.TOPLEVEL_DISPLAY; }
    return InterfaceID.__f_FULLSCREEN_CONTAINER_TLI;
  }
  static set FULLSCREEN_CONTAINER_TLI(v) { InterfaceID.__f_FULLSCREEN_CONTAINER_TLI = v; InterfaceID.__f_FULLSCREEN_CONTAINER_TLI_done = true; }
  static __f_GAUNTLET_TIMER_done = false;
  static get GAUNTLET_TIMER() {
    if (!InterfaceID.__f_GAUNTLET_TIMER_done) { InterfaceID.__f_GAUNTLET_TIMER_done = true; InterfaceID.__f_GAUNTLET_TIMER = net.runelite.api.gameval.InterfaceID.GAUNTLET_OVERLAY; }
    return InterfaceID.__f_GAUNTLET_TIMER;
  }
  static set GAUNTLET_TIMER(v) { InterfaceID.__f_GAUNTLET_TIMER = v; InterfaceID.__f_GAUNTLET_TIMER_done = true; }
  static __f_GENERIC_SCROLL_done = false;
  static get GENERIC_SCROLL() {
    if (!InterfaceID.__f_GENERIC_SCROLL_done) { InterfaceID.__f_GENERIC_SCROLL_done = true; InterfaceID.__f_GENERIC_SCROLL = net.runelite.api.gameval.InterfaceID.LONGSCROLL; }
    return InterfaceID.__f_GENERIC_SCROLL;
  }
  static set GENERIC_SCROLL(v) { InterfaceID.__f_GENERIC_SCROLL = v; InterfaceID.__f_GENERIC_SCROLL_done = true; }
  static __f_GOTR_done = false;
  static get GOTR() {
    if (!InterfaceID.__f_GOTR_done) { InterfaceID.__f_GOTR_done = true; InterfaceID.__f_GOTR = net.runelite.api.gameval.InterfaceID.GOTR_HUD; }
    return InterfaceID.__f_GOTR;
  }
  static set GOTR(v) { InterfaceID.__f_GOTR = v; InterfaceID.__f_GOTR_done = true; }
  static __f_GRAND_EXCHANGE_INVENTORY_done = false;
  static get GRAND_EXCHANGE_INVENTORY() {
    if (!InterfaceID.__f_GRAND_EXCHANGE_INVENTORY_done) { InterfaceID.__f_GRAND_EXCHANGE_INVENTORY_done = true; InterfaceID.__f_GRAND_EXCHANGE_INVENTORY = net.runelite.api.gameval.InterfaceID.GE_OFFERS_SIDE; }
    return InterfaceID.__f_GRAND_EXCHANGE_INVENTORY;
  }
  static set GRAND_EXCHANGE_INVENTORY(v) { InterfaceID.__f_GRAND_EXCHANGE_INVENTORY = v; InterfaceID.__f_GRAND_EXCHANGE_INVENTORY_done = true; }
  static __f_GRAND_EXCHANGE_done = false;
  static get GRAND_EXCHANGE() {
    if (!InterfaceID.__f_GRAND_EXCHANGE_done) { InterfaceID.__f_GRAND_EXCHANGE_done = true; InterfaceID.__f_GRAND_EXCHANGE = net.runelite.api.gameval.InterfaceID.GE_OFFERS; }
    return InterfaceID.__f_GRAND_EXCHANGE;
  }
  static set GRAND_EXCHANGE(v) { InterfaceID.__f_GRAND_EXCHANGE = v; InterfaceID.__f_GRAND_EXCHANGE_done = true; }
  static __f_GRAVESTONE_done = false;
  static get GRAVESTONE() {
    if (!InterfaceID.__f_GRAVESTONE_done) { InterfaceID.__f_GRAVESTONE_done = true; InterfaceID.__f_GRAVESTONE = net.runelite.api.gameval.InterfaceID.GRAVESTONE_GENERIC; }
    return InterfaceID.__f_GRAVESTONE;
  }
  static set GRAVESTONE(v) { InterfaceID.__f_GRAVESTONE = v; InterfaceID.__f_GRAVESTONE_done = true; }
  static __f_GROUP_IRON_done = false;
  static get GROUP_IRON() {
    if (!InterfaceID.__f_GROUP_IRON_done) { InterfaceID.__f_GROUP_IRON_done = true; InterfaceID.__f_GROUP_IRON = net.runelite.api.gameval.InterfaceID.GIM_SIDEPANEL; }
    return InterfaceID.__f_GROUP_IRON;
  }
  static set GROUP_IRON(v) { InterfaceID.__f_GROUP_IRON = v; InterfaceID.__f_GROUP_IRON_done = true; }
  static __f_GROUP_STORAGE_INVENTORY_done = false;
  static get GROUP_STORAGE_INVENTORY() {
    if (!InterfaceID.__f_GROUP_STORAGE_INVENTORY_done) { InterfaceID.__f_GROUP_STORAGE_INVENTORY_done = true; InterfaceID.__f_GROUP_STORAGE_INVENTORY = net.runelite.api.gameval.InterfaceID.SHARED_BANK_SIDE; }
    return InterfaceID.__f_GROUP_STORAGE_INVENTORY;
  }
  static set GROUP_STORAGE_INVENTORY(v) { InterfaceID.__f_GROUP_STORAGE_INVENTORY = v; InterfaceID.__f_GROUP_STORAGE_INVENTORY_done = true; }
  static __f_GROUP_STORAGE_done = false;
  static get GROUP_STORAGE() {
    if (!InterfaceID.__f_GROUP_STORAGE_done) { InterfaceID.__f_GROUP_STORAGE_done = true; InterfaceID.__f_GROUP_STORAGE = net.runelite.api.gameval.InterfaceID.SHARED_BANK; }
    return InterfaceID.__f_GROUP_STORAGE;
  }
  static set GROUP_STORAGE(v) { InterfaceID.__f_GROUP_STORAGE = v; InterfaceID.__f_GROUP_STORAGE_done = true; }
  static __f_GUIDE_PRICES_INVENTORY_done = false;
  static get GUIDE_PRICES_INVENTORY() {
    if (!InterfaceID.__f_GUIDE_PRICES_INVENTORY_done) { InterfaceID.__f_GUIDE_PRICES_INVENTORY_done = true; InterfaceID.__f_GUIDE_PRICES_INVENTORY = net.runelite.api.gameval.InterfaceID.GE_PRICECHECKER_SIDE; }
    return InterfaceID.__f_GUIDE_PRICES_INVENTORY;
  }
  static set GUIDE_PRICES_INVENTORY(v) { InterfaceID.__f_GUIDE_PRICES_INVENTORY = v; InterfaceID.__f_GUIDE_PRICES_INVENTORY_done = true; }
  static __f_GUIDE_PRICES_done = false;
  static get GUIDE_PRICES() {
    if (!InterfaceID.__f_GUIDE_PRICES_done) { InterfaceID.__f_GUIDE_PRICES_done = true; InterfaceID.__f_GUIDE_PRICES = net.runelite.api.gameval.InterfaceID.GE_PRICECHECKER; }
    return InterfaceID.__f_GUIDE_PRICES;
  }
  static set GUIDE_PRICES(v) { InterfaceID.__f_GUIDE_PRICES = v; InterfaceID.__f_GUIDE_PRICES_done = true; }
  static __f_IGNORE_LIST_done = false;
  static get IGNORE_LIST() {
    if (!InterfaceID.__f_IGNORE_LIST_done) { InterfaceID.__f_IGNORE_LIST_done = true; InterfaceID.__f_IGNORE_LIST = net.runelite.api.gameval.InterfaceID.IGNORE; }
    return InterfaceID.__f_IGNORE_LIST;
  }
  static set IGNORE_LIST(v) { InterfaceID.__f_IGNORE_LIST = v; InterfaceID.__f_IGNORE_LIST_done = true; }
  static __f_INVENTORY_done = false;
  static get INVENTORY() {
    if (!InterfaceID.__f_INVENTORY_done) { InterfaceID.__f_INVENTORY_done = true; InterfaceID.__f_INVENTORY = net.runelite.api.gameval.InterfaceID.INVENTORY; }
    return InterfaceID.__f_INVENTORY;
  }
  static set INVENTORY(v) { InterfaceID.__f_INVENTORY = v; InterfaceID.__f_INVENTORY_done = true; }
  static __f_KEPT_ON_DEATH_done = false;
  static get KEPT_ON_DEATH() {
    if (!InterfaceID.__f_KEPT_ON_DEATH_done) { InterfaceID.__f_KEPT_ON_DEATH_done = true; InterfaceID.__f_KEPT_ON_DEATH = net.runelite.api.gameval.InterfaceID.DEATHKEEP; }
    return InterfaceID.__f_KEPT_ON_DEATH;
  }
  static set KEPT_ON_DEATH(v) { InterfaceID.__f_KEPT_ON_DEATH = v; InterfaceID.__f_KEPT_ON_DEATH_done = true; }
  static __f_KILL_LOG_done = false;
  static get KILL_LOG() {
    if (!InterfaceID.__f_KILL_LOG_done) { InterfaceID.__f_KILL_LOG_done = true; InterfaceID.__f_KILL_LOG = net.runelite.api.gameval.InterfaceID.KILL_LOG; }
    return InterfaceID.__f_KILL_LOG;
  }
  static set KILL_LOG(v) { InterfaceID.__f_KILL_LOG = v; InterfaceID.__f_KILL_LOG_done = true; }
  static __f_KINGDOM_done = false;
  static get KINGDOM() {
    if (!InterfaceID.__f_KINGDOM_done) { InterfaceID.__f_KINGDOM_done = true; InterfaceID.__f_KINGDOM = net.runelite.api.gameval.InterfaceID.MISC_COLLECTION; }
    return InterfaceID.__f_KINGDOM;
  }
  static set KINGDOM(v) { InterfaceID.__f_KINGDOM = v; InterfaceID.__f_KINGDOM_done = true; }
  static __f_LEVEL_UP_done = false;
  static get LEVEL_UP() {
    if (!InterfaceID.__f_LEVEL_UP_done) { InterfaceID.__f_LEVEL_UP_done = true; InterfaceID.__f_LEVEL_UP = net.runelite.api.gameval.InterfaceID.LEVELUP_DISPLAY; }
    return InterfaceID.__f_LEVEL_UP;
  }
  static set LEVEL_UP(v) { InterfaceID.__f_LEVEL_UP = v; InterfaceID.__f_LEVEL_UP_done = true; }
  static __f_LMS_INGAME_done = false;
  static get LMS_INGAME() {
    if (!InterfaceID.__f_LMS_INGAME_done) { InterfaceID.__f_LMS_INGAME_done = true; InterfaceID.__f_LMS_INGAME = net.runelite.api.gameval.InterfaceID.BR_OVERLAY; }
    return InterfaceID.__f_LMS_INGAME;
  }
  static set LMS_INGAME(v) { InterfaceID.__f_LMS_INGAME = v; InterfaceID.__f_LMS_INGAME_done = true; }
  static __f_LOOTING_BAG_done = false;
  static get LOOTING_BAG() {
    if (!InterfaceID.__f_LOOTING_BAG_done) { InterfaceID.__f_LOOTING_BAG_done = true; InterfaceID.__f_LOOTING_BAG = net.runelite.api.gameval.InterfaceID.WILDERNESS_LOOTINGBAG; }
    return InterfaceID.__f_LOOTING_BAG;
  }
  static set LOOTING_BAG(v) { InterfaceID.__f_LOOTING_BAG = v; InterfaceID.__f_LOOTING_BAG_done = true; }
  static __f_LUNAR_CHEST_done = false;
  static get LUNAR_CHEST() {
    if (!InterfaceID.__f_LUNAR_CHEST_done) { InterfaceID.__f_LUNAR_CHEST_done = true; InterfaceID.__f_LUNAR_CHEST = net.runelite.api.gameval.InterfaceID.PMOON_REWARD; }
    return InterfaceID.__f_LUNAR_CHEST;
  }
  static set LUNAR_CHEST(v) { InterfaceID.__f_LUNAR_CHEST = v; InterfaceID.__f_LUNAR_CHEST_done = true; }
  static __f_MINIMAP_done = false;
  static get MINIMAP() {
    if (!InterfaceID.__f_MINIMAP_done) { InterfaceID.__f_MINIMAP_done = true; InterfaceID.__f_MINIMAP = net.runelite.api.gameval.InterfaceID.ORBS; }
    return InterfaceID.__f_MINIMAP;
  }
  static set MINIMAP(v) { InterfaceID.__f_MINIMAP = v; InterfaceID.__f_MINIMAP_done = true; }
  static __f_POH_TREASURE_CHEST_INV_done = false;
  static get POH_TREASURE_CHEST_INV() {
    if (!InterfaceID.__f_POH_TREASURE_CHEST_INV_done) { InterfaceID.__f_POH_TREASURE_CHEST_INV_done = true; InterfaceID.__f_POH_TREASURE_CHEST_INV = net.runelite.api.gameval.InterfaceID.POH_COSTUMES_SIDE; }
    return InterfaceID.__f_POH_TREASURE_CHEST_INV;
  }
  static set POH_TREASURE_CHEST_INV(v) { InterfaceID.__f_POH_TREASURE_CHEST_INV = v; InterfaceID.__f_POH_TREASURE_CHEST_INV_done = true; }
  static __f_PRIVATE_CHAT_done = false;
  static get PRIVATE_CHAT() {
    if (!InterfaceID.__f_PRIVATE_CHAT_done) { InterfaceID.__f_PRIVATE_CHAT_done = true; InterfaceID.__f_PRIVATE_CHAT = net.runelite.api.gameval.InterfaceID.PM_CHAT; }
    return InterfaceID.__f_PRIVATE_CHAT;
  }
  static set PRIVATE_CHAT(v) { InterfaceID.__f_PRIVATE_CHAT = v; InterfaceID.__f_PRIVATE_CHAT_done = true; }
  static __f_QUEST_COMPLETED_done = false;
  static get QUEST_COMPLETED() {
    if (!InterfaceID.__f_QUEST_COMPLETED_done) { InterfaceID.__f_QUEST_COMPLETED_done = true; InterfaceID.__f_QUEST_COMPLETED = net.runelite.api.gameval.InterfaceID.QUESTSCROLL; }
    return InterfaceID.__f_QUEST_COMPLETED;
  }
  static set QUEST_COMPLETED(v) { InterfaceID.__f_QUEST_COMPLETED = v; InterfaceID.__f_QUEST_COMPLETED_done = true; }
  static __f_QUEST_LIST_done = false;
  static get QUEST_LIST() {
    if (!InterfaceID.__f_QUEST_LIST_done) { InterfaceID.__f_QUEST_LIST_done = true; InterfaceID.__f_QUEST_LIST = net.runelite.api.gameval.InterfaceID.QUESTLIST; }
    return InterfaceID.__f_QUEST_LIST;
  }
  static set QUEST_LIST(v) { InterfaceID.__f_QUEST_LIST = v; InterfaceID.__f_QUEST_LIST_done = true; }
  static __f_RAIDING_PARTY_done = false;
  static get RAIDING_PARTY() {
    if (!InterfaceID.__f_RAIDING_PARTY_done) { InterfaceID.__f_RAIDING_PARTY_done = true; InterfaceID.__f_RAIDING_PARTY = net.runelite.api.gameval.InterfaceID.RAIDS_SIDEPANEL; }
    return InterfaceID.__f_RAIDING_PARTY;
  }
  static set RAIDING_PARTY(v) { InterfaceID.__f_RAIDING_PARTY = v; InterfaceID.__f_RAIDING_PARTY_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE() {
    if (!InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_done) { InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = true; InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE = net.runelite.api.gameval.InterfaceID.TOPLEVEL_PRE_EOC; }
    return InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE(v) { InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE = v; InterfaceID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = true; }
  static __f_RESIZABLE_VIEWPORT_done = false;
  static get RESIZABLE_VIEWPORT() {
    if (!InterfaceID.__f_RESIZABLE_VIEWPORT_done) { InterfaceID.__f_RESIZABLE_VIEWPORT_done = true; InterfaceID.__f_RESIZABLE_VIEWPORT = net.runelite.api.gameval.InterfaceID.TOPLEVEL_OSRS_STRETCH; }
    return InterfaceID.__f_RESIZABLE_VIEWPORT;
  }
  static set RESIZABLE_VIEWPORT(v) { InterfaceID.__f_RESIZABLE_VIEWPORT = v; InterfaceID.__f_RESIZABLE_VIEWPORT_done = true; }
  static __f_RUNE_POUCH_done = false;
  static get RUNE_POUCH() {
    if (!InterfaceID.__f_RUNE_POUCH_done) { InterfaceID.__f_RUNE_POUCH_done = true; InterfaceID.__f_RUNE_POUCH = net.runelite.api.gameval.InterfaceID.RUNE_POUCH; }
    return InterfaceID.__f_RUNE_POUCH;
  }
  static set RUNE_POUCH(v) { InterfaceID.__f_RUNE_POUCH = v; InterfaceID.__f_RUNE_POUCH_done = true; }
  static __f_SEED_BOX_done = false;
  static get SEED_BOX() {
    if (!InterfaceID.__f_SEED_BOX_done) { InterfaceID.__f_SEED_BOX_done = true; InterfaceID.__f_SEED_BOX = net.runelite.api.gameval.InterfaceID.HOSIDIUS_SEEDBOX; }
    return InterfaceID.__f_SEED_BOX;
  }
  static set SEED_BOX(v) { InterfaceID.__f_SEED_BOX = v; InterfaceID.__f_SEED_BOX_done = true; }
  static __f_SEED_VAULT_INVENTORY_done = false;
  static get SEED_VAULT_INVENTORY() {
    if (!InterfaceID.__f_SEED_VAULT_INVENTORY_done) { InterfaceID.__f_SEED_VAULT_INVENTORY_done = true; InterfaceID.__f_SEED_VAULT_INVENTORY = net.runelite.api.gameval.InterfaceID.SEED_VAULT_DEPOSIT; }
    return InterfaceID.__f_SEED_VAULT_INVENTORY;
  }
  static set SEED_VAULT_INVENTORY(v) { InterfaceID.__f_SEED_VAULT_INVENTORY = v; InterfaceID.__f_SEED_VAULT_INVENTORY_done = true; }
  static __f_SEED_VAULT_done = false;
  static get SEED_VAULT() {
    if (!InterfaceID.__f_SEED_VAULT_done) { InterfaceID.__f_SEED_VAULT_done = true; InterfaceID.__f_SEED_VAULT = net.runelite.api.gameval.InterfaceID.SEED_VAULT; }
    return InterfaceID.__f_SEED_VAULT;
  }
  static set SEED_VAULT(v) { InterfaceID.__f_SEED_VAULT = v; InterfaceID.__f_SEED_VAULT_done = true; }
  static __f_SETTINGS_SIDE_done = false;
  static get SETTINGS_SIDE() {
    if (!InterfaceID.__f_SETTINGS_SIDE_done) { InterfaceID.__f_SETTINGS_SIDE_done = true; InterfaceID.__f_SETTINGS_SIDE = net.runelite.api.gameval.InterfaceID.SETTINGS_SIDE; }
    return InterfaceID.__f_SETTINGS_SIDE;
  }
  static set SETTINGS_SIDE(v) { InterfaceID.__f_SETTINGS_SIDE = v; InterfaceID.__f_SETTINGS_SIDE_done = true; }
  static __f_SHOP_INVENTORY_done = false;
  static get SHOP_INVENTORY() {
    if (!InterfaceID.__f_SHOP_INVENTORY_done) { InterfaceID.__f_SHOP_INVENTORY_done = true; InterfaceID.__f_SHOP_INVENTORY = net.runelite.api.gameval.InterfaceID.SHOPSIDE; }
    return InterfaceID.__f_SHOP_INVENTORY;
  }
  static set SHOP_INVENTORY(v) { InterfaceID.__f_SHOP_INVENTORY = v; InterfaceID.__f_SHOP_INVENTORY_done = true; }
  static __f_SHOP_done = false;
  static get SHOP() {
    if (!InterfaceID.__f_SHOP_done) { InterfaceID.__f_SHOP_done = true; InterfaceID.__f_SHOP = net.runelite.api.gameval.InterfaceID.SHOPMAIN; }
    return InterfaceID.__f_SHOP;
  }
  static set SHOP(v) { InterfaceID.__f_SHOP = v; InterfaceID.__f_SHOP_done = true; }
  static __f_SLAYER_REWARDS_done = false;
  static get SLAYER_REWARDS() {
    if (!InterfaceID.__f_SLAYER_REWARDS_done) { InterfaceID.__f_SLAYER_REWARDS_done = true; InterfaceID.__f_SLAYER_REWARDS = net.runelite.api.gameval.InterfaceID.SLAYER_REWARDS; }
    return InterfaceID.__f_SLAYER_REWARDS;
  }
  static set SLAYER_REWARDS(v) { InterfaceID.__f_SLAYER_REWARDS = v; InterfaceID.__f_SLAYER_REWARDS_done = true; }
  static __f_SMITHING_done = false;
  static get SMITHING() {
    if (!InterfaceID.__f_SMITHING_done) { InterfaceID.__f_SMITHING_done = true; InterfaceID.__f_SMITHING = net.runelite.api.gameval.InterfaceID.SMITHING; }
    return InterfaceID.__f_SMITHING;
  }
  static set SMITHING(v) { InterfaceID.__f_SMITHING = v; InterfaceID.__f_SMITHING_done = true; }
  static __f_SPELLBOOK_done = false;
  static get SPELLBOOK() {
    if (!InterfaceID.__f_SPELLBOOK_done) { InterfaceID.__f_SPELLBOOK_done = true; InterfaceID.__f_SPELLBOOK = net.runelite.api.gameval.InterfaceID.MAGIC_SPELLBOOK; }
    return InterfaceID.__f_SPELLBOOK;
  }
  static set SPELLBOOK(v) { InterfaceID.__f_SPELLBOOK = v; InterfaceID.__f_SPELLBOOK_done = true; }
  static __f_TOA_PARTY_done = false;
  static get TOA_PARTY() {
    if (!InterfaceID.__f_TOA_PARTY_done) { InterfaceID.__f_TOA_PARTY_done = true; InterfaceID.__f_TOA_PARTY = net.runelite.api.gameval.InterfaceID.TOA_LOBBY; }
    return InterfaceID.__f_TOA_PARTY;
  }
  static set TOA_PARTY(v) { InterfaceID.__f_TOA_PARTY = v; InterfaceID.__f_TOA_PARTY_done = true; }
  static __f_TOA_RAID_done = false;
  static get TOA_RAID() {
    if (!InterfaceID.__f_TOA_RAID_done) { InterfaceID.__f_TOA_RAID_done = true; InterfaceID.__f_TOA_RAID = net.runelite.api.gameval.InterfaceID.TOA_HUD; }
    return InterfaceID.__f_TOA_RAID;
  }
  static set TOA_RAID(v) { InterfaceID.__f_TOA_RAID = v; InterfaceID.__f_TOA_RAID_done = true; }
  static __f_TOA_REWARD_done = false;
  static get TOA_REWARD() {
    if (!InterfaceID.__f_TOA_REWARD_done) { InterfaceID.__f_TOA_REWARD_done = true; InterfaceID.__f_TOA_REWARD = net.runelite.api.gameval.InterfaceID.TOA_CHESTS; }
    return InterfaceID.__f_TOA_REWARD;
  }
  static set TOA_REWARD(v) { InterfaceID.__f_TOA_REWARD = v; InterfaceID.__f_TOA_REWARD_done = true; }
  static __f_TOB_REWARD_done = false;
  static get TOB_REWARD() {
    if (!InterfaceID.__f_TOB_REWARD_done) { InterfaceID.__f_TOB_REWARD_done = true; InterfaceID.__f_TOB_REWARD = net.runelite.api.gameval.InterfaceID.TOB_CHESTS; }
    return InterfaceID.__f_TOB_REWARD;
  }
  static set TOB_REWARD(v) { InterfaceID.__f_TOB_REWARD = v; InterfaceID.__f_TOB_REWARD_done = true; }
  static __f_TOB_done = false;
  static get TOB() {
    if (!InterfaceID.__f_TOB_done) { InterfaceID.__f_TOB_done = true; InterfaceID.__f_TOB = net.runelite.api.gameval.InterfaceID.TOB_HUD; }
    return InterfaceID.__f_TOB;
  }
  static set TOB(v) { InterfaceID.__f_TOB = v; InterfaceID.__f_TOB_done = true; }
  static __f_TRADE_INVENTORY_done = false;
  static get TRADE_INVENTORY() {
    if (!InterfaceID.__f_TRADE_INVENTORY_done) { InterfaceID.__f_TRADE_INVENTORY_done = true; InterfaceID.__f_TRADE_INVENTORY = net.runelite.api.gameval.InterfaceID.TRADESIDE; }
    return InterfaceID.__f_TRADE_INVENTORY;
  }
  static set TRADE_INVENTORY(v) { InterfaceID.__f_TRADE_INVENTORY = v; InterfaceID.__f_TRADE_INVENTORY_done = true; }
  static __f_TRAWLER_REWARD_done = false;
  static get TRAWLER_REWARD() {
    if (!InterfaceID.__f_TRAWLER_REWARD_done) { InterfaceID.__f_TRAWLER_REWARD_done = true; InterfaceID.__f_TRAWLER_REWARD = net.runelite.api.gameval.InterfaceID.TRAWLER_REWARD; }
    return InterfaceID.__f_TRAWLER_REWARD;
  }
  static set TRAWLER_REWARD(v) { InterfaceID.__f_TRAWLER_REWARD = v; InterfaceID.__f_TRAWLER_REWARD_done = true; }
  static __f_VOLCANIC_MINE_done = false;
  static get VOLCANIC_MINE() {
    if (!InterfaceID.__f_VOLCANIC_MINE_done) { InterfaceID.__f_VOLCANIC_MINE_done = true; InterfaceID.__f_VOLCANIC_MINE = net.runelite.api.gameval.InterfaceID.FOSSIL_VOLCANIC_MINE; }
    return InterfaceID.__f_VOLCANIC_MINE;
  }
  static set VOLCANIC_MINE(v) { InterfaceID.__f_VOLCANIC_MINE = v; InterfaceID.__f_VOLCANIC_MINE_done = true; }
  static __f_WORLD_MAP_done = false;
  static get WORLD_MAP() {
    if (!InterfaceID.__f_WORLD_MAP_done) { InterfaceID.__f_WORLD_MAP_done = true; InterfaceID.__f_WORLD_MAP = net.runelite.api.gameval.InterfaceID.WORLDMAP; }
    return InterfaceID.__f_WORLD_MAP;
  }
  static set WORLD_MAP(v) { InterfaceID.__f_WORLD_MAP = v; InterfaceID.__f_WORLD_MAP_done = true; }
  static __f_WORLD_SWITCHER_done = false;
  static get WORLD_SWITCHER() {
    if (!InterfaceID.__f_WORLD_SWITCHER_done) { InterfaceID.__f_WORLD_SWITCHER_done = true; InterfaceID.__f_WORLD_SWITCHER = net.runelite.api.gameval.InterfaceID.WORLDSWITCHER; }
    return InterfaceID.__f_WORLD_SWITCHER;
  }
  static set WORLD_SWITCHER(v) { InterfaceID.__f_WORLD_SWITCHER = v; InterfaceID.__f_WORLD_SWITCHER_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (InterfaceID.__clinitDone) return;
    InterfaceID.__clinitDone = true;
  }

}

