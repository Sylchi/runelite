import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ClueScrollConfig } from './ClueScrollConfig.js';
import { ClueScrollService } from './ClueScrollService.js';
import { ClueScrollWorldMapPoint } from './ClueScrollWorldMapPoint.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { ParamID } from '../../../api/ParamID.js';
import { Point } from '../../../api/Point.js';
import { Scene } from '../../../api/Scene.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Tile } from '../../../api/Tile.js';
import { TileObject } from '../../../api/TileObject.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GroundObjectDespawned } from '../../../api/events/GroundObjectDespawned.js';
import { GroundObjectSpawned } from '../../../api/events/GroundObjectSpawned.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { WallObjectDespawned } from '../../../api/events/WallObjectDespawned.js';
import { WallObjectSpawned } from '../../../api/events/WallObjectSpawned.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../Plugin.js';
import { TagManager } from '../banktags/TagManager.js';
import { AnagramClue } from './clues/AnagramClue.js';
import { BeginnerMapClue } from './clues/BeginnerMapClue.js';
import { CipherClue } from './clues/CipherClue.js';
import { ClueScroll } from './clues/ClueScroll.js';
import { CoordinateClue } from './clues/CoordinateClue.js';
import { CrypticClue } from './clues/CrypticClue.js';
import { EmoteClue } from './clues/EmoteClue.js';
import { FairyRingClue } from './clues/FairyRingClue.js';
import { FaloTheBardClue } from './clues/FaloTheBardClue.js';
import { HotColdClue } from './clues/HotColdClue.js';
import { LocationClueScroll } from './clues/LocationClueScroll.js';
import { LocationsClueScroll } from './clues/LocationsClueScroll.js';
import { MapClue } from './clues/MapClue.js';
import { MusicClue } from './clues/MusicClue.js';
import { NamedObjectClueScroll } from './clues/NamedObjectClueScroll.js';
import { NpcClueScroll } from './clues/NpcClueScroll.js';
import { ObjectClueScroll } from './clues/ObjectClueScroll.js';
import { SkillChallengeClue } from './clues/SkillChallengeClue.js';
import { ThreeStepCrypticClue } from './clues/ThreeStepCrypticClue.js';
import { ItemRequirement } from './clues/item/ItemRequirement.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { WorldMapPointManager } from '../../ui/overlay/worldmap/WorldMapPointManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Iterable } from '../../../../../../tools/runtime/java/lang/Iterable.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ClueScrollEmoteOverlay } from './ClueScrollEmoteOverlay.js';
import { ClueScrollMusicOverlay } from './ClueScrollMusicOverlay.js';
import { ClueScrollOverlay } from './ClueScrollOverlay.js';
import { ClueScrollServiceImpl } from './ClueScrollServiceImpl.js';
import { ClueScrollWorldOverlay } from './ClueScrollWorldOverlay.js';

export class ClueScrollPlugin extends Plugin {
  static __f_HIGHLIGHT_BORDER_COLOR_done = false;
  static get HIGHLIGHT_BORDER_COLOR() {
    if (!ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR_done) { ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR_done = true; ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR = Color.ORANGE; }
    return ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR;
  }
  static set HIGHLIGHT_BORDER_COLOR(v) { ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR = v; ClueScrollPlugin.__f_HIGHLIGHT_BORDER_COLOR_done = true; }
  static __f_HIGHLIGHT_HOVER_BORDER_COLOR_done = false;
  static get HIGHLIGHT_HOVER_BORDER_COLOR() {
    if (!ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR_done) { ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR_done = true; ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR = ClueScrollPlugin.HIGHLIGHT_BORDER_COLOR.darker(); }
    return ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR;
  }
  static set HIGHLIGHT_HOVER_BORDER_COLOR(v) { ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR = v; ClueScrollPlugin.__f_HIGHLIGHT_HOVER_BORDER_COLOR_done = true; }
  static __f_HIGHLIGHT_FILL_COLOR_done = false;
  static get HIGHLIGHT_FILL_COLOR() {
    if (!ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR_done) { ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR_done = true; ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR = new Color(0, 255, 0, 20); }
    return ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR;
  }
  static set HIGHLIGHT_FILL_COLOR(v) { ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR = v; ClueScrollPlugin.__f_HIGHLIGHT_FILL_COLOR_done = true; }
  static __f_CLUE_TAG_NAME_done = false;
  static get CLUE_TAG_NAME() {
    if (!ClueScrollPlugin.__f_CLUE_TAG_NAME_done) { ClueScrollPlugin.__f_CLUE_TAG_NAME_done = true; ClueScrollPlugin.__f_CLUE_TAG_NAME = "clue"; }
    return ClueScrollPlugin.__f_CLUE_TAG_NAME;
  }
  static set CLUE_TAG_NAME(v) { ClueScrollPlugin.__f_CLUE_TAG_NAME = v; ClueScrollPlugin.__f_CLUE_TAG_NAME_done = true; }
  static __f_TREASURE_CHEST_TAG_NAME_done = false;
  static get TREASURE_CHEST_TAG_NAME() {
    if (!ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME_done) { ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME_done = true; ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME = "treasure chest"; }
    return ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME;
  }
  static set TREASURE_CHEST_TAG_NAME(v) { ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME = v; ClueScrollPlugin.__f_TREASURE_CHEST_TAG_NAME_done = true; }
  static __f_MAGIC_WARDROBE_TAG_NAME_done = false;
  static get MAGIC_WARDROBE_TAG_NAME() {
    if (!ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME_done) { ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME_done = true; ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME = "magic wardrobe"; }
    return ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME;
  }
  static set MAGIC_WARDROBE_TAG_NAME(v) { ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME = v; ClueScrollPlugin.__f_MAGIC_WARDROBE_TAG_NAME_done = true; }
  static __f_ARMOUR_CASE_TAG_NAME_done = false;
  static get ARMOUR_CASE_TAG_NAME() {
    if (!ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME_done) { ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME_done = true; ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME = "armour case"; }
    return ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME;
  }
  static set ARMOUR_CASE_TAG_NAME(v) { ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME = v; ClueScrollPlugin.__f_ARMOUR_CASE_TAG_NAME_done = true; }
  static __f_CAPE_RACK_TAG_NAME_done = false;
  static get CAPE_RACK_TAG_NAME() {
    if (!ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME_done) { ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME_done = true; ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME = "cape rack"; }
    return ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME;
  }
  static set CAPE_RACK_TAG_NAME(v) { ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME = v; ClueScrollPlugin.__f_CAPE_RACK_TAG_NAME_done = true; }
  static __f_TOY_BOX_TAG_NAME_done = false;
  static get TOY_BOX_TAG_NAME() {
    if (!ClueScrollPlugin.__f_TOY_BOX_TAG_NAME_done) { ClueScrollPlugin.__f_TOY_BOX_TAG_NAME_done = true; ClueScrollPlugin.__f_TOY_BOX_TAG_NAME = "toy box"; }
    return ClueScrollPlugin.__f_TOY_BOX_TAG_NAME;
  }
  static set TOY_BOX_TAG_NAME(v) { ClueScrollPlugin.__f_TOY_BOX_TAG_NAME = v; ClueScrollPlugin.__f_TOY_BOX_TAG_NAME_done = true; }
  static __f_RUNEPOUCH_AMOUNT_VARBITS_done = false;
  static get RUNEPOUCH_AMOUNT_VARBITS() {
    if (!ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS_done) { ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS_done = true; ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS = [VarbitID.RUNE_POUCH_QUANTITY_1, VarbitID.RUNE_POUCH_QUANTITY_2, VarbitID.RUNE_POUCH_QUANTITY_3, VarbitID.RUNE_POUCH_QUANTITY_4]; }
    return ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS;
  }
  static set RUNEPOUCH_AMOUNT_VARBITS(v) { ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS = v; ClueScrollPlugin.__f_RUNEPOUCH_AMOUNT_VARBITS_done = true; }
  static __f_RUNEPOUCH_RUNE_VARBITS_done = false;
  static get RUNEPOUCH_RUNE_VARBITS() {
    if (!ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS_done) { ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS_done = true; ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS = [VarbitID.RUNE_POUCH_TYPE_1, VarbitID.RUNE_POUCH_TYPE_2, VarbitID.RUNE_POUCH_TYPE_3, VarbitID.RUNE_POUCH_TYPE_4]; }
    return ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS;
  }
  static set RUNEPOUCH_RUNE_VARBITS(v) { ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS = v; ClueScrollPlugin.__f_RUNEPOUCH_RUNE_VARBITS_done = true; }
  static __f_CLUE_NOTE_KEY_PREFIX_done = false;
  static get CLUE_NOTE_KEY_PREFIX() {
    if (!ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX_done) { ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX_done = true; ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX = "note_"; }
    return ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX;
  }
  static set CLUE_NOTE_KEY_PREFIX(v) { ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX = v; ClueScrollPlugin.__f_CLUE_NOTE_KEY_PREFIX_done = true; }
  clue;
  npcsToMark = new ArrayList();
  objectsToMark = new ArrayList();
  namedObjectsToMark = new HashSet();
  equippedItems;
  inventoryItems;
  client;
  clientThread;
  configManager;
  chatboxPanelManager;
  itemManager;
  overlayManager;
  clueScrollOverlay;
  clueScrollEmoteOverlay;
  clueScrollMusicOverlay;
  clueScrollWorldOverlay;
  config;
  worldMapPointManager;
  clueScrollService;
  tagManager;
  developerMode;
  emoteImage;
  mapArrow;
  clueItemId;
  worldMapPointsSet = false;
  currentPlane = (-1);
  namedObjectCheckThisTick;
  textComponent = new TextComponent();
  activeSTASHClue;
  clickedSTASHClue;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    clue: { type: "ClueScroll", anns: ["Getter"], ctor: () => ClueScroll },
    npcsToMark: { type: "List", anns: ["Getter"], ctor: () => List },
    objectsToMark: { type: "List", anns: ["Getter"], ctor: () => List },
    namedObjectsToMark: { type: "Set", anns: ["Getter"] },
    equippedItems: { type: "Item", anns: ["Getter"], ctor: () => Item },
    inventoryItems: { type: "Item", anns: ["Getter"], ctor: () => Item },
    client: { type: "Client", anns: ["Inject","Getter"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    clueScrollOverlay: { type: "ClueScrollOverlay", anns: ["Inject"], ctor: () => ClueScrollOverlay },
    clueScrollEmoteOverlay: { type: "ClueScrollEmoteOverlay", anns: ["Inject"], ctor: () => ClueScrollEmoteOverlay },
    clueScrollMusicOverlay: { type: "ClueScrollMusicOverlay", anns: ["Inject"], ctor: () => ClueScrollMusicOverlay },
    clueScrollWorldOverlay: { type: "ClueScrollWorldOverlay", anns: ["Inject"], ctor: () => ClueScrollWorldOverlay },
    config: { type: "ClueScrollConfig", anns: ["Inject"] },
    worldMapPointManager: { type: "WorldMapPointManager", anns: ["Inject"], ctor: () => WorldMapPointManager },
    clueScrollService: { type: "ClueScrollServiceImpl", anns: ["Inject"], ctor: () => ClueScrollServiceImpl },
    tagManager: { type: "TagManager", anns: ["Inject"], ctor: () => TagManager },
    developerMode: { type: "boolean", anns: ["Inject","Named(developerMode)"] },
    activeSTASHClue: { type: "EmoteClue", anns: ["Getter"], ctor: () => EmoteClue },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollPlugin.__clinitDone) return;
    ClueScrollPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ClueScrollConfig).class);
  }

  getPublicModule() {
    return (b) => b.bind((ClueScrollService).class).toProvider(Providers.of_(this.clueScrollService));
  }

  startUp() {
    this.overlayManager.add(this.clueScrollOverlay);
    this.overlayManager.add(this.clueScrollEmoteOverlay);
    this.overlayManager.add(this.clueScrollWorldOverlay);
    this.overlayManager.add(this.clueScrollMusicOverlay);
    this.tagManager.registerTag(ClueScrollPlugin.CLUE_TAG_NAME, __mref(this, "testClueTag"));
    this.tagManager.registerTag(ClueScrollPlugin.TREASURE_CHEST_TAG_NAME, __mref(this, "testTreasureChestTag"));
    this.tagManager.registerTag(ClueScrollPlugin.MAGIC_WARDROBE_TAG_NAME, __mref(this, "testMagicWardrobe"));
    this.tagManager.registerTag(ClueScrollPlugin.ARMOUR_CASE_TAG_NAME, __mref(this, "testArmourCase"));
    this.tagManager.registerTag(ClueScrollPlugin.CAPE_RACK_TAG_NAME, __mref(this, "testCapeRack"));
    this.tagManager.registerTag(ClueScrollPlugin.TOY_BOX_TAG_NAME, __mref(this, "testToyBox"));
  }

  shutDown() {
    this.tagManager.unregisterTag(ClueScrollPlugin.CLUE_TAG_NAME);
    this.tagManager.unregisterTag(ClueScrollPlugin.TREASURE_CHEST_TAG_NAME);
    this.tagManager.unregisterTag(ClueScrollPlugin.MAGIC_WARDROBE_TAG_NAME);
    this.tagManager.unregisterTag(ClueScrollPlugin.ARMOUR_CASE_TAG_NAME);
    this.tagManager.unregisterTag(ClueScrollPlugin.CAPE_RACK_TAG_NAME);
    this.tagManager.unregisterTag(ClueScrollPlugin.TOY_BOX_TAG_NAME);
    this.overlayManager.remove(this.clueScrollOverlay);
    this.overlayManager.remove(this.clueScrollEmoteOverlay);
    this.overlayManager.remove(this.clueScrollWorldOverlay);
    this.overlayManager.remove(this.clueScrollMusicOverlay);
    this.npcsToMark.clear();
    this.namedObjectsToMark.clear();
    (this.inventoryItems = null);
    (this.equippedItems = null);
    (this.currentPlane = (-1));
    (this.namedObjectCheckThisTick = false);
    this.resetClue(true);
  }

  onChatMessage(event) {
    switch (event.getType()) {
      case (typeof GAMEMESSAGE === 'undefined' ? null : GAMEMESSAGE):
      case (typeof SPAM === 'undefined' ? null : SPAM):
      case (typeof DIALOG === 'undefined' ? null : DIALOG):
    }
  }

  onMenuOptionClicked(event) {
    if ((event.getMenuOption() == null))
    {
      return;
    }
    let isXMarksTheSpotOrb = (event.getItemId() == ItemID.CLUEQUEST_CLUE3);
    if ((isXMarksTheSpotOrb || __eq(event.getMenuOption(), "Read")))
    {
      let itemComposition = this.itemManager.getItemComposition(event.getItemId());
      if ((((isXMarksTheSpotOrb || itemComposition.getName().startsWith("Clue scroll")) || itemComposition.getName().startsWith("Challenge scroll")) || itemComposition.getName().startsWith("Treasure scroll")))
      {
        (this.clueItemId = itemComposition.getId());
        this.updateClue(ClueScrollPlugin.findClueScroll(this.clueItemId));
      }
    }
    else
    if ((__eq(event.getMenuOption(), "Search") && (this.clue instanceof EmoteClue)))
    {
      let emoteClue = this.clue;
      if (((emoteClue.getStashUnit() != null) && (emoteClue.getStashUnit().getObjectId() == event.getId())))
      {
        (this.clickedSTASHClue = emoteClue);
      }
    }
  }

  onItemContainerChanged(event) {
    let itemContainer = event.getItemContainer();
    if ((event.getContainerId() == InventoryID.WORN))
    {
      (this.equippedItems = itemContainer.getItems());
      return;
    }
    if ((event.getContainerId() != InventoryID.INV))
    {
      return;
    }
    let previousInventory = this.inventoryItems;
    (this.inventoryItems = itemContainer.getItems());
    if ((((itemContainer.contains(ItemID.BH_RUNE_POUCH) || itemContainer.contains(ItemID.BH_RUNE_POUCH_TROUVER)) || itemContainer.contains(ItemID.DIVINE_RUNE_POUCH)) || itemContainer.contains(ItemID.DIVINE_RUNE_POUCH_TROUVER)))
    {
      let runePouchContents = this.getRunepouchContents();
      if ((!__isEmpty(runePouchContents)))
      {
        for (let i = 0; (i < this.inventoryItems.length); (i++))
        {
          let invItem = this.inventoryItems[i];
          for (const rune of runePouchContents)
          {
            if ((invItem.getId() == rune.getId()))
            {
              (this.inventoryItems[i] = new Item(invItem.getId(), (rune.getQuantity() + invItem.getQuantity())));
              runePouchContents.remove(rune);
              break;
            }
          }
        }
        (this.inventoryItems = ArrayUtils.addAll(this.inventoryItems, runePouchContents.toArray(new Array(0))));
      }
    }
    if (((this.clue != null) && (this.clueItemId != null)))
    {
      if ((!itemContainer.contains(this.clueItemId)))
      {
        this.resetClue(true);
      }
    }
    if ((this.clue instanceof ThreeStepCrypticClue))
    {
      if (this.clue.update(event.getContainerId(), itemContainer))
      {
        (this.worldMapPointsSet = false);
        this.npcsToMark.clear();
        if (this.config.displayHintArrows())
        {
          this.client.clearHintArrow();
        }
        this.checkClueNPCs(this.clue, this.client.getTopLevelWorldView().npcs());
      }
    }
    let newInventoryClues = new HashSet();
    Collections.addAll(newInventoryClues, this.inventoryItems);
    if ((previousInventory != null))
    {
      for (const item of previousInventory)
      {
        newInventoryClues.remove(item);
      }
    }
    newInventoryClues.removeIf((item) => {
      let itemComposition = this.client.getItemDefinition(item.getId());
      return ((itemComposition == null) || (itemComposition.getIntValue(ParamID.CLUE_SCROLL) == (-1)));
});
    if ((!__isEmpty(newInventoryClues)))
    {
      let newClueId = newInventoryClues.iterator().next().getId();
      let identificationMode = this.config.identify();
      if (((identificationMode == ClueScrollConfig.IdentificationMode.ON_PICKUP) || (((identificationMode == ClueScrollConfig.IdentificationMode.IF_INACTIVE) && (this.clue == null)) && (this.clueItemId == null))))
      {
        this.setActiveClue(newClueId);
      }
    }
  }

  setActiveClue(itemId) {
    let clueScroll = ClueScrollPlugin.findClueScroll(itemId);
    if ((clueScroll != null))
    {
      (this.clueItemId = itemId);
      this.updateClue(clueScroll);
    }
    else
    if (((itemId != ItemID.TRAIL_CLUE_BEGINNER) && (itemId != ItemID.TRAIL_CLUE_MASTER)))
    {
      ClueScrollPlugin.log.info("Unknown clue scroll id: {}", itemId);
    }
  }

  getRunepouchContents() {
    let runepouchEnum = this.client.getEnum(EnumID.RUNEPOUCH_RUNE);
    let items = new ArrayList(ClueScrollPlugin.RUNEPOUCH_AMOUNT_VARBITS.length);
    for (let i = 0; (i < ClueScrollPlugin.RUNEPOUCH_AMOUNT_VARBITS.length); (i++))
    {
      let amount = this.client.getVarbitValue(ClueScrollPlugin.RUNEPOUCH_AMOUNT_VARBITS[i]);
      if ((amount <= 0))
      {
        continue;
      }
      let runeId = this.client.getVarbitValue(ClueScrollPlugin.RUNEPOUCH_RUNE_VARBITS[i]);
      if ((runeId == 0))
      {
        continue;
      }
      let itemId = runepouchEnum.getIntValue(runeId);
      let item = new Item(itemId, amount);
      items.add(item);
    }
    return items;
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    this.checkClueNPCs(this.clue, Collections.singletonList(npc));
  }

  onNpcDespawned(event) {
    let removed = this.npcsToMark.remove(event.getNpc());
    if (removed)
    {
      if (__isEmpty(this.npcsToMark))
      {
        this.client.clearHintArrow();
      }
      else
      {
        this.client.setHintArrow(this.npcsToMark.get_(0));
      }
    }
  }

  onDecorativeObjectDespawned(event) {
    this.tileObjectDespawnedHandler(event.getDecorativeObject());
  }

  onDecorativeObjectSpawned(event) {
    this.tileObjectSpawnedHandler(event.getDecorativeObject());
  }

  onGameObjectDespawned(event) {
    this.tileObjectDespawnedHandler(event.getGameObject());
  }

  onGameObjectSpawned(event) {
    this.tileObjectSpawnedHandler(event.getGameObject());
  }

  onGroundObjectDespawned(event) {
    this.tileObjectDespawnedHandler(event.getGroundObject());
  }

  onGroundObjectSpawned(event) {
    this.tileObjectSpawnedHandler(event.getGroundObject());
  }

  onWallObjectDespawned(event) {
    this.tileObjectDespawnedHandler(event.getWallObject());
  }

  onWallObjectSpawned(event) {
    this.tileObjectSpawnedHandler(event.getWallObject());
  }

  tileObjectDespawnedHandler(despawned) {
    this.namedObjectsToMark.remove(despawned);
  }

  tileObjectSpawnedHandler(spawned) {
    this.checkClueNamedObject(this.clue, spawned);
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), ClueScrollConfig.GROUP) && (!this.config.displayHintArrows())))
    {
      this.client.clearHintArrow();
    }
  }

  onGameStateChanged(event) {
    let state = event.getGameState();
    if ((state != GameState.LOGGED_IN))
    {
      this.namedObjectsToMark.clear();
    }
    if ((state == GameState.LOGIN_SCREEN))
    {
      this.resetClue(true);
    }
    else
    if ((state == GameState.HOPPING))
    {
      (this.namedObjectCheckThisTick = true);
    }
  }

  onGameTick(event) {
    this.objectsToMark.clear();
    if ((this.clue instanceof LocationsClueScroll))
    {
      let locations = this.clue.getLocations(this);
      if ((locations.length > 0))
      {
        this.addMapPoints(locations);
      }
      if ((this.clue instanceof ObjectClueScroll))
      {
        let objectIds = this.clue.getObjectIds();
        if ((objectIds.length > 0))
        {
          for (const location of locations)
          {
            if ((location != null))
            {
              this.highlightObjectsForLocation(location, objectIds);
            }
          }
        }
      }
    }
    if ((this.clue instanceof LocationClueScroll))
    {
      let locations = this.clue.getLocations(this);
      let npcHintArrowMarked = ((this.client.getHintArrowNpc() != null) && this.npcsToMark.contains(this.client.getHintArrowNpc()));
      if ((!npcHintArrowMarked))
      {
        this.client.clearHintArrow();
      }
      for (const location of locations)
      {
        if (((location.isInScene(this.client) && this.config.displayHintArrows()) && (!npcHintArrowMarked)))
        {
          this.client.setHintArrow(location);
        }
        this.addMapPoints(location);
        if ((this.clue instanceof ObjectClueScroll))
        {
          let objectIds = this.clue.getObjectIds();
          if ((objectIds.length > 0))
          {
            this.highlightObjectsForLocation(location, objectIds);
          }
        }
      }
    }
    if ((this.currentPlane != this.client.getPlane()))
    {
      this.namedObjectsToMark.clear();
      (this.currentPlane = this.client.getPlane());
      (this.namedObjectCheckThisTick = true);
    }
    else
    if (this.namedObjectCheckThisTick)
    {
      (this.namedObjectCheckThisTick = false);
      this.checkClueNamedObjects(this.clue);
    }
    let chatDialogClueItem = this.client.getWidget(InterfaceID.Objectbox.ITEM);
    if (((chatDialogClueItem != null) && ((chatDialogClueItem.getItemId() == ItemID.TRAIL_CLUE_BEGINNER) || (chatDialogClueItem.getItemId() == ItemID.TRAIL_CLUE_MASTER))))
    {
      this.resetClue(false);
    }
  }

  onWidgetLoaded(event) {
    if (((event.getGroupId() >= InterfaceID.TRAIL_MAP01) && (event.getGroupId() <= InterfaceID.TRAIL_MAP11)))
    {
      this.updateClue(BeginnerMapClue.forWidgetID(event.getGroupId()));
    }
    else
    if ((event.getGroupId() == InterfaceID.TRAIL_CLUETEXT))
    {
      this.clientThread.invokeLater(() => {
        let clueScrollText = this.client.getWidget(InterfaceID.TrailCluetext.TEXT);
        if ((clueScrollText != null))
        {
          let clueScroll = ClueScrollPlugin.findClueScroll(clueScrollText.getText());
          if ((clueScroll != null))
          {
            this.updateClue(clueScroll);
          }
          else
          {
            ClueScrollPlugin.log.info("Unknown clue scroll (id {}) for text '{}'", this.clueItemId, clueScrollText.getText());
            this.resetClue(true);
          }
        }
});
    }
  }

  onCommandExecuted(commandExecuted) {
    if ((this.developerMode && __eqIgnoreCase(commandExecuted.getCommand(), "clue")))
    {
      let text = String.join(" ", commandExecuted.getArguments());
      if (__isEmpty(text))
      {
        this.resetClue(true);
      }
      else
      {
        let clueScroll = ClueScrollPlugin.findClueScroll(text);
        ClueScrollPlugin.log.debug("Found clue scroll for '{}': {}", text, clueScroll);
        this.updateClue(clueScroll);
      }
    }
  }

  getClueScrollImage() {
    return this.itemManager.getImage(ItemID.TRAIL_CLUE_MASTER);
  }

  getEmoteImage() {
    if ((this.emoteImage != null))
    {
      return this.emoteImage;
    }
    (this.emoteImage = ImageUtil.loadImageResource(getClass(), "emote.png"));
    return this.emoteImage;
  }

  getSpadeImage() {
    return this.itemManager.getImage(ItemID.SPADE);
  }

  getMapArrow() {
    if ((this.mapArrow != null))
    {
      return this.mapArrow;
    }
    (this.mapArrow = ImageUtil.loadImageResource(getClass(), "/util/clue_arrow.png"));
    return this.mapArrow;
  }

  resetClue(withItemId) {
    if ((this.clue instanceof LocationsClueScroll))
    {
      this.clue.reset();
    }
    if (withItemId)
    {
      (this.clueItemId = null);
    }
    (this.clue = null);
    this.worldMapPointManager.removeIf(__mref((ClueScrollWorldMapPoint).class, "isInstance"));
    (this.worldMapPointsSet = false);
    this.npcsToMark.clear();
    this.namedObjectsToMark.clear();
    if (this.config.displayHintArrows())
    {
      this.client.clearHintArrow();
    }
    this.updateOverlayMenuEntries();
  }

  findClueScroll(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.findClueScroll$1(...__args);
      if (typeof __args[0] === 'number') return this.findClueScroll$1(...__args);
    }
  }

  findClueScroll$1(rawText) {
    let text = Text.sanitizeMultilineText(rawText).toLowerCase();
    if (text.startsWith("i'd like to hear some music."))
    {
      return MusicClue.forText(rawText);
    }
    if ((text.contains("degrees") && text.contains("minutes")))
    {
      return this.coordinatesToWorldPoint(text);
    }
    let anagramClue = AnagramClue.forText(this, text);
    if ((anagramClue != null))
    {
      return anagramClue;
    }
    let cipherClue = CipherClue.forText(text);
    if ((cipherClue != null))
    {
      return cipherClue;
    }
    let crypticClue = CrypticClue.forText(text);
    if ((crypticClue != null))
    {
      return crypticClue;
    }
    let emoteClue = EmoteClue.forText(text);
    if ((emoteClue != null))
    {
      return emoteClue;
    }
    let fairyRingClue = FairyRingClue.forText(text);
    if ((fairyRingClue != null))
    {
      return fairyRingClue;
    }
    let faloTheBardClue = FaloTheBardClue.forText(text);
    if ((faloTheBardClue != null))
    {
      return faloTheBardClue;
    }
    let hotColdClue = HotColdClue.forText(text, ((this.clueItemId != null) ? this.clueItemId : (-1)));
    if ((hotColdClue != null))
    {
      return hotColdClue;
    }
    let skillChallengeClue = SkillChallengeClue.forText(text, rawText);
    if ((skillChallengeClue != null))
    {
      return skillChallengeClue;
    }
    let threeStepCrypticClue = ThreeStepCrypticClue.forText(text, rawText);
    if ((threeStepCrypticClue != null))
    {
      return threeStepCrypticClue;
    }
    return null;
  }

  static findClueScroll$1(itemId) {
    ClueScrollPlugin.__clinit();
    if (((itemId == ItemID.TRAIL_CLUE_BEGINNER) || (itemId == ItemID.TRAIL_CLUE_MASTER)))
    {
      return null;
    }
    let mapClue = MapClue.forItemId(itemId);
    if ((mapClue != null))
    {
      return mapClue;
    }
    let musicClue = MusicClue.forItemId(itemId);
    if ((musicClue != null))
    {
      return musicClue;
    }
    let coordinateClue = CoordinateClue.forItemId(itemId);
    if ((coordinateClue != null))
    {
      return coordinateClue;
    }
    let anagramClue = AnagramClue.forItemId(itemId);
    if ((anagramClue != null))
    {
      return anagramClue;
    }
    let cipherClue = CipherClue.forItemId(itemId);
    if ((cipherClue != null))
    {
      return cipherClue;
    }
    let crypticClue = CrypticClue.forItemId(itemId);
    if ((crypticClue != null))
    {
      return crypticClue;
    }
    let emoteClue = EmoteClue.forItemId(itemId);
    if ((emoteClue != null))
    {
      return emoteClue;
    }
    let fairyRingClue = FairyRingClue.forItemId(itemId);
    if ((fairyRingClue != null))
    {
      return fairyRingClue;
    }
    return null;
  }

  static findNpcChatClueScroll(sender, rawText) {
    ClueScrollPlugin.__clinit();
    let text = Text.sanitizeMultilineText(rawText).toLowerCase();
    let skillChallengeClue = SkillChallengeClue.forChatboxText(sender, text);
    if ((skillChallengeClue != null))
    {
      return skillChallengeClue;
    }
    let faloTheBardClue = FaloTheBardClue.forChatboxText(sender, text);
    if ((faloTheBardClue != null))
    {
      return faloTheBardClue;
    }
    return null;
  }

  coordinatesToWorldPoint(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.coordinatesToWorldPoint$1(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.coordinatesToWorldPoint$4(...__args);
    }
  }

  coordinatesToWorldPoint$1(text) {
    let splitText = text.split(" ");
    if ((splitText.length != 10))
    {
      ClueScrollPlugin.log.warn((("Splitting \"" + text) + "\" did not result in an array of 10 cells"));
      return null;
    }
    if (((!splitText[1].startsWith("degree")) || (!splitText[3].startsWith("minute"))))
    {
      ClueScrollPlugin.log.warn((("\"" + text) + "\" is not a well formed coordinate string"));
      return null;
    }
    let degY = Integer.parseInt(splitText[0]);
    let minY = Integer.parseInt(splitText[2]);
    if (__eq(splitText[4], "south"))
    {
      (degY *= (-1));
      (minY *= (-1));
    }
    let degX = Integer.parseInt(splitText[5]);
    let minX = Integer.parseInt(splitText[7]);
    if (__eq(splitText[9], "west"))
    {
      (degX *= (-1));
      (minX *= (-1));
    }
    let coordinate = this.coordinatesToWorldPoint(degX, minX, degY, minY);
    return CoordinateClue.forLocation(coordinate);
  }

  coordinatesToWorldPoint$4(degX, minX, degY, minY) {
    let x2 = 2440;
    let y2 = 3161;
    (x2 += ((degX * 32) + Math.round((minX / 1.875))));
    (y2 += ((degY * 32) + Math.round((minY / 1.875))));
    return new WorldPoint(x2, y2, 0);
  }

  addMapPoints(points) {
    if (this.worldMapPointsSet)
    {
      return;
    }
    (this.worldMapPointsSet = true);
    this.worldMapPointManager.removeIf(__mref((ClueScrollWorldMapPoint).class, "isInstance"));
    for (const point of points)
    {
      this.worldMapPointManager.add(new ClueScrollWorldMapPoint(point, this));
    }
  }

  highlightObjectsForLocation(location, objectIds) {
    let localLocation = LocalPoint.fromWorld(this.client, location);
    if ((localLocation == null))
    {
      return;
    }
    let scene = this.client.getScene();
    let tiles = scene.getTiles();
    let tile = tiles[this.client.getPlane()][localLocation.getSceneX()][localLocation.getSceneY()];
    Stream.concat(Stream.of_(tile.getGameObjects()), Stream.of_(tile.getDecorativeObject())).filter(__mref(Objects, "nonNull")).forEach((object) => {
      for (const id of objectIds)
      {
        if ((object.getId() == id))
        {
          this.objectsToMark.add(object);
          continue;
        }
        let comp = this.client.getObjectDefinition(object.getId());
        let impostor = ((comp.getImpostorIds() != null) ? comp.getImpostor() : comp);
        if (((impostor != null) && (impostor.getId() == id)))
        {
          this.objectsToMark.add(object);
        }
      }
});
  }

  checkClueNPCs(clue, npcs) {
    if ((!(clue instanceof NpcClueScroll)))
    {
      return;
    }
    let npcClueScroll = clue;
    let clueNpcs = npcClueScroll.getNpcs(this);
    let clueNpcRegions = npcClueScroll.getNpcRegions();
    if (((clueNpcs == null) || (clueNpcs.length == 0)))
    {
      return;
    }
    for (const npc of npcs)
    {
      if (((npc == null) || (npc.getName() == null)))
      {
        continue;
      }
      if (((!__isEmpty(clueNpcRegions)) && (!clueNpcRegions.contains(npc.getWorldLocation().getRegionID()))))
      {
        continue;
      }
      for (const npcName of clueNpcs)
      {
        if ((!__eq(Objects, npc.getName(), npcName)))
        {
          continue;
        }
        this.npcsToMark.add(npc);
      }
    }
    if (((!__isEmpty(this.npcsToMark)) && this.config.displayHintArrows()))
    {
      this.client.setHintArrow(this.npcsToMark.get_(0));
    }
  }

  checkClueNamedObjects(clue) {
    if ((!(clue instanceof NamedObjectClueScroll)))
    {
      return;
    }
    for (const tiles of this.client.getScene().getTiles()[this.client.getPlane()])
    {
      for (const tile of tiles)
      {
        if ((tile == null))
        {
          continue;
        }
        for (const object of tile.getGameObjects())
        {
          if ((object == null))
          {
            continue;
          }
          this.checkClueNamedObject(clue, object);
        }
      }
    }
  }

  checkClueNamedObject(clue, object) {
    if ((!(clue instanceof NamedObjectClueScroll)))
    {
      return;
    }
    let namedObjectClue = clue;
    let objectNames = namedObjectClue.getObjectNames();
    let regionIds = namedObjectClue.getObjectRegions();
    if ((((objectNames == null) || (objectNames.length == 0)) || ((regionIds != null) && (!ArrayUtils.contains(regionIds, object.getWorldLocation().getRegionID())))))
    {
      return;
    }
    let comp = this.client.getObjectDefinition(object.getId());
    let impostor = ((comp.getImpostorIds() != null) ? comp.getImpostor() : comp);
    for (const name of objectNames)
    {
      if ((__eq(comp.getName(), name) || __eq(impostor.getName(), name)))
      {
        this.namedObjectsToMark.add(object);
      }
    }
  }

  updateClue(clue) {
    if (((clue == null) || (clue == this.clue)))
    {
      return;
    }
    this.resetClue(false);
    this.checkClueNPCs(clue, this.client.getTopLevelWorldView().npcs());
    this.checkClueNamedObjects(clue);
    (this.clue = clue);
    this.updateOverlayMenuEntries();
  }

  highlightWidget(graphics, toHighlight, container, padding, text) {
    (padding = MoreObjects.firstNonNull(padding, new Rectangle()));
    let canvasLocation = toHighlight.getCanvasLocation();
    if ((canvasLocation == null))
    {
      return;
    }
    let windowLocation = container.getCanvasLocation();
    if (((windowLocation.getY() > (canvasLocation.getY() + toHighlight.getHeight())) || ((windowLocation.getY() + container.getHeight()) < canvasLocation.getY())))
    {
      return;
    }
    let widgetArea = new Area(new Rectangle((canvasLocation.getX() - padding.x), (Math.max(canvasLocation.getY(), windowLocation.getY()) - padding.y), ((toHighlight.getWidth() + padding.x) + padding.width), ((Math.min(Math.min(((windowLocation.getY() + container.getHeight()) - canvasLocation.getY()), toHighlight.getHeight()), Math.min(((canvasLocation.getY() + toHighlight.getHeight()) - windowLocation.getY()), toHighlight.getHeight())) + padding.y) + padding.height)));
    OverlayUtil.renderHoverableArea(graphics, widgetArea, this.client.getMouseCanvasPosition(), ClueScrollPlugin.HIGHLIGHT_FILL_COLOR, ClueScrollPlugin.HIGHLIGHT_BORDER_COLOR, ClueScrollPlugin.HIGHLIGHT_HOVER_BORDER_COLOR);
    if ((text == null))
    {
      return;
    }
    let fontMetrics = graphics.getFontMetrics();
    this.textComponent.setPosition(new java.awt.Point(((canvasLocation.getX() + (Math.trunc(toHighlight.getWidth() / 2))) - (Math.trunc(fontMetrics.stringWidth(text) / 2))), (canvasLocation.getY() + fontMetrics.getHeight())));
    this.textComponent.setText(text);
    this.textComponent.render(graphics);
  }

  scrollToWidget(list, scrollbar, toHighlight) {
    let parent = this.client.getWidget(list);
    let averageCentralY = 0;
    let nonnullCount = 0;
    for (const widget of toHighlight)
    {
      if ((widget != null))
      {
        (averageCentralY += (widget.getRelativeY() + (Math.trunc(widget.getHeight() / 2))));
        (nonnullCount += 1);
      }
    }
    if ((nonnullCount == 0))
    {
      return;
    }
    (averageCentralY /= nonnullCount);
    let newScroll = Math.max(0, Math.min(parent.getScrollHeight(), (averageCentralY - (Math.trunc(parent.getHeight() / 2)))));
    this.client.runScript(ScriptID.UPDATE_SCROLLBAR, scrollbar, list, newScroll);
  }

  testClueTag(itemId) {
    let c = this.clue;
    if ((c == null))
    {
      return false;
    }
    if ((c instanceof EmoteClue))
    {
      let emote = c;
      for (const ir of emote.getItemRequirements())
      {
        if (ir.fulfilledBy(itemId))
        {
          return true;
        }
      }
    }
    else
    if ((((c instanceof CoordinateClue) || (c instanceof HotColdClue)) || (c instanceof FairyRingClue)))
    {
      return (itemId == ItemID.SPADE);
    }
    else
    if ((c instanceof MapClue))
    {
      let mapClue = c;
      return ((mapClue.getObjectId() == (-1)) && (itemId == ItemID.SPADE));
    }
    else
    if ((c instanceof SkillChallengeClue))
    {
      let challengeClue = c;
      for (const ir of challengeClue.getItemRequirements())
      {
        if (ir.fulfilledBy(itemId))
        {
          return true;
        }
      }
    }
    return false;
  }

  testTreasureChestTag(itemId) {
    return this.testPohCostume(itemId, EnumID.POH_COSTUME_CLUE_BEGINNER, EnumID.POH_COSTUME_CLUE_EASY, EnumID.POH_COSTUME_CLUE_MEDIUM, EnumID.POH_COSTUME_CLUE_HARD, EnumID.POH_COSTUME_CLUE_ELITE, EnumID.POH_COSTUME_CLUE_MASTER);
  }

  testMagicWardrobe(itemId) {
    return this.testPohCostume(itemId, EnumID.POH_COSTUME_WARDROBE);
  }

  testArmourCase(itemId) {
    return this.testPohCostume(itemId, EnumID.POH_COSTUME_ARMOUR_CASE);
  }

  testCapeRack(itemId) {
    return this.testPohCostume(itemId, EnumID.POH_CAPE_RACK);
  }

  testToyBox(itemId) {
    return this.testPohCostume(itemId, EnumID.POH_TOY_BOX);
  }

  testPohCostume(itemId, enums) {
    let members = this.client.getEnum(EnumID.POH_COSTUME_MEMBERS);
    let alt = this.client.getEnum(EnumID.POH_COSTUME_ALTERNATE);
    let alts = this.client.getEnum(EnumID.POH_COSTUME_ALTERNATES);
    for (const tierEnumId of enums)
    {
      let tierEnum = this.client.getEnum(tierEnumId);
      for (const baseItem of tierEnum.getIntVals())
      {
        if ((baseItem == itemId))
        {
          return true;
        }
        let membersEnumId = members.getIntValue(baseItem);
        if ((membersEnumId != (-1)))
        {
          let memberEnum = this.client.getEnum(membersEnumId);
          for (const memberItem of memberEnum.getIntVals())
          {
            if ((memberItem == itemId))
            {
              return true;
            }
            if (this.checkAlternates(alt, alts, itemId, memberItem))
            {
              return true;
            }
          }
        }
        else
        {
          if (this.checkAlternates(alt, alts, itemId, baseItem))
          {
            return true;
          }
        }
      }
    }
    return false;
  }

  checkAlternates(alt, alts, targetItemId, checkItemId) {
    if ((alt.getIntValue(checkItemId) == targetItemId))
    {
      return true;
    }
    let altsEnumId = alts.getIntValue(checkItemId);
    if ((altsEnumId != (-1)))
    {
      let e = this.client.getEnum(altsEnumId);
      for (const item of e.getIntVals())
      {
        if ((item == targetItemId))
        {
          return true;
        }
      }
    }
    return false;
  }

  updateOverlayMenuEntries() {
    this.clueScrollOverlay.removeMenuEntry(RUNELITE_OVERLAY, "Set note", "Clue Scroll overlay");
    this.clueScrollOverlay.removeMenuEntry(RUNELITE_OVERLAY, "Set note 1", "Clue Scroll overlay");
    this.clueScrollOverlay.removeMenuEntry(RUNELITE_OVERLAY, "Set note 2", "Clue Scroll overlay");
    this.clueScrollOverlay.removeMenuEntry(RUNELITE_OVERLAY, "Set note 3", "Clue Scroll overlay");
    if ((this.clue != null))
    {
      let keys = this.clue.getConfigKeys();
      if ((keys == null))
      {
        return;
      }
      if ((keys.length == 1))
      {
        this.clueScrollOverlay.addMenuEntry(RUNELITE_OVERLAY, "Set note", "Clue Scroll overlay", this.setNoteConsumer(keys[0]));
      }
      else
      {
        for (let i = 0; (i < Math.min(keys.length, 3)); (i++))
        {
          this.clueScrollOverlay.addMenuEntry(RUNELITE_OVERLAY, ("Set note " + (i + 1)), "Clue Scroll overlay", this.setNoteConsumer(keys[i]));
        }
      }
    }
  }

  setNoteConsumer(key) {
    return (e) => this.chatboxPanelManager.openTextInput("Enter note").value_(MoreObjects.firstNonNull(this.getClueNote(key), "")).onDone((s) => {
      if (Strings.isNullOrEmpty(s))
      {
        this.unsetClueNote(key);
      }
      else
      {
        this.setClueNote(key, s);
      }
}).build();
  }

  setClueNote(key, note) {
    this.configManager.setConfiguration(ClueScrollConfig.GROUP, (ClueScrollPlugin.CLUE_NOTE_KEY_PREFIX + key), note);
  }

  unsetClueNote(key) {
    this.configManager.unsetConfiguration(ClueScrollConfig.GROUP, (ClueScrollPlugin.CLUE_NOTE_KEY_PREFIX + key));
  }

  getClueNote(key) {
    return this.configManager.getConfiguration(ClueScrollConfig.GROUP, (ClueScrollPlugin.CLUE_NOTE_KEY_PREFIX + key), (String).class);
  }

}

