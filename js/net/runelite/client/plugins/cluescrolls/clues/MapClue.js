import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { ObjectClueScroll } from './ObjectClueScroll.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ObjectComposition } from '../../../../api/ObjectComposition.js';
import { TileObject } from '../../../../api/TileObject.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../../api/gameval/ObjectID.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { CLICKBOX_BORDER_COLOR } from '../ClueScrollWorldOverlay.js';
import { CLICKBOX_FILL_COLOR } from '../ClueScrollWorldOverlay.js';
import { CLICKBOX_HOVER_BORDER_COLOR } from '../ClueScrollWorldOverlay.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MapClue extends ClueScroll {
  static __f_CHAMPIONS_GUILD_done = false;
  static get CHAMPIONS_GUILD() {
    if (!MapClue.__f_CHAMPIONS_GUILD_done) { MapClue.__f_CHAMPIONS_GUILD_done = true; MapClue.__f_CHAMPIONS_GUILD = "West of the Champions' Guild"; }
    return MapClue.__f_CHAMPIONS_GUILD;
  }
  static set CHAMPIONS_GUILD(v) { MapClue.__f_CHAMPIONS_GUILD = v; MapClue.__f_CHAMPIONS_GUILD_done = true; }
  static __f_VARROCK_EAST_MINE_done = false;
  static get VARROCK_EAST_MINE() {
    if (!MapClue.__f_VARROCK_EAST_MINE_done) { MapClue.__f_VARROCK_EAST_MINE_done = true; MapClue.__f_VARROCK_EAST_MINE = "Outside Varrock East Mine"; }
    return MapClue.__f_VARROCK_EAST_MINE;
  }
  static set VARROCK_EAST_MINE(v) { MapClue.__f_VARROCK_EAST_MINE = v; MapClue.__f_VARROCK_EAST_MINE_done = true; }
  static __f_STANDING_STONES_done = false;
  static get STANDING_STONES() {
    if (!MapClue.__f_STANDING_STONES_done) { MapClue.__f_STANDING_STONES_done = true; MapClue.__f_STANDING_STONES = "At the standing stones north of Falador"; }
    return MapClue.__f_STANDING_STONES;
  }
  static set STANDING_STONES(v) { MapClue.__f_STANDING_STONES = v; MapClue.__f_STANDING_STONES_done = true; }
  static __f_WIZARDS_TOWER_DIS_done = false;
  static get WIZARDS_TOWER_DIS() {
    if (!MapClue.__f_WIZARDS_TOWER_DIS_done) { MapClue.__f_WIZARDS_TOWER_DIS_done = true; MapClue.__f_WIZARDS_TOWER_DIS = "On the south side of the Wizards' Tower (DIS)"; }
    return MapClue.__f_WIZARDS_TOWER_DIS;
  }
  static set WIZARDS_TOWER_DIS(v) { MapClue.__f_WIZARDS_TOWER_DIS = v; MapClue.__f_WIZARDS_TOWER_DIS_done = true; }
  static __f_SOUTH_OF_DRAYNOR_BANK_done = false;
  static get SOUTH_OF_DRAYNOR_BANK() {
    if (!MapClue.__f_SOUTH_OF_DRAYNOR_BANK_done) { MapClue.__f_SOUTH_OF_DRAYNOR_BANK_done = true; MapClue.__f_SOUTH_OF_DRAYNOR_BANK = "South of Draynor Village Bank"; }
    return MapClue.__f_SOUTH_OF_DRAYNOR_BANK;
  }
  static set SOUTH_OF_DRAYNOR_BANK(v) { MapClue.__f_SOUTH_OF_DRAYNOR_BANK = v; MapClue.__f_SOUTH_OF_DRAYNOR_BANK_done = true; }
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!MapClue.__f_CLUES_done) { MapClue.__f_CLUES_done = true; MapClue.__f_CLUES = ImmutableList.of_(new MapClue(ItemID.TRAIL_EASY_MAP_EXP1, new WorldPoint(3300, 3291, 0), "Al Kharid mine"), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP001, new WorldPoint(3166, 3361, 0), MapClue.CHAMPIONS_GUILD), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP002, new WorldPoint(3290, 3374, 0), MapClue.VARROCK_EAST_MINE), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP003, new WorldPoint(3043, 3398, 0), MapClue.STANDING_STONES), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP004, new WorldPoint(2612, 3482, 0), "Brother Galahad's house, West of McGrubor's Wood."), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP005, new WorldPoint(3110, 3152, 0), MapClue.WIZARDS_TOWER_DIS), new MapClue(ItemID.TRAIL_CLUE_EASY_MAP006, new WorldPoint(2970, 3415, 0), "North of Falador."), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP001, new WorldPoint(3091, 3227, 0), MapClue.SOUTH_OF_DRAYNOR_BANK), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP003, new WorldPoint(2907, 3295, 0), "West of the Crafting Guild"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP004, new WorldPoint(2658, 3488, 0), ObjectID.CRATE2_OLD, "The crate in McGrubor's Wood. Fairy ring ALS"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP005, new WorldPoint(2651, 3231, 0), "North of the Tower of Life. Fairy ring DJP"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP006, new WorldPoint(2565, 3248, 0), ObjectID.CRATE2, "The crate west of the Clocktower."), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP007, new WorldPoint(2924, 3210, 0), "Behind the Chemist's house in Rimmington."), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP008, new WorldPoint(2536, 3865, 0), "Miscellania. Fairy ring CIP"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP009, new WorldPoint(3434, 3265, 0), "Mort Myre Swamp, west of Mort'ton. Fairy ring BIP"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP010, new WorldPoint(2454, 3230, 0), "At the entrance to the Ourania Cave."), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP011, new WorldPoint(2578, 3597, 0), "South-east of the Lighthouse. Fairy ring ALP"), new MapClue(ItemID.TRAIL_CLUE_MEDIUM_MAP012, new WorldPoint(2666, 3562, 0), "Between Seers' Village and Rellekka. South-west of Fairy ring CJR"), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP001, new WorldPoint(3309, 3503, 0), ObjectID.GERTRUDEEMPTY_CRATE, "A crate in the Lumber Yard, north-east of Varrock."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP002, new WorldPoint(2615, 3078, 0), "Yanille anvils, south of the bank. You can dig from inside the building."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP003, new WorldPoint(2488, 3308, 0), "In the western section of West Ardougne."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP004, new WorldPoint(2457, 3182, 0), ObjectID.ELEM_CRATE_1, "In a crate by the stairs to the Observatory Dungeon."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP005, new WorldPoint(3026, 3628, 0), ObjectID.CRATE2, "In a crate at the Dark Warriors' Fortress in level 14 Wilderness."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP006, new WorldPoint(3021, 3912, 0), "South-east of the Wilderness Agility Course in level 50 Wilderness."), new MapClue(ItemID.TRAIL_CLUE_HARD_MAP007, new WorldPoint(2722, 3338, 0), "South of the Legends' Guild. Fairy ring BLR"), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP1, new WorldPoint(2449, 3130, 0), "South-west of Tree Gnome Village."), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP2, new WorldPoint(2953, 9523, 1), "In the Mogre Camp, near Port Khazard. You require a Diving Apparatus and a Fishbowl Helmet"), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP3, new WorldPoint(2202, 3062, 0), "Zul-Andra. Fairy ring BJS"), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP4, new WorldPoint(1815, 3852, 0), "At the Soul Altar, north-east of the Arceuus essence mine."), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP5, new WorldPoint(3538, 3208, 0), "East of Burgh de Rott."), new MapClue(ItemID.TRAIL_ELITE_MAP_EXP6, new WorldPoint(2703, 2716, 0), ObjectID.MM_CRATE, "The crate in south-western Ape Atoll"), new MapClue(ItemID.CLUEQUEST_CLUE2, new WorldPoint(3203, 3213, 0), "Behind Lumbridge Castle, just outside the kitchen door"), new MapClue(ItemID.CLUEQUEST_CLUE3, new WorldPoint(3108, 3262, 0), "South-west of the wheat field east of Draynor Village.")); }
    return MapClue.__f_CLUES;
  }
  static set CLUES(v) { MapClue.__f_CLUES = v; MapClue.__f_CLUES_done = true; }
  itemId = 0;
  location;
  objectId = 0;
  description;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  setLocation(v) {
    this.location = v;
  }

  getObjectId() {
    return this.objectId;
  }

  setObjectId(v) {
    this.objectId = v;
  }

  getDescription() {
    return this.description;
  }

  setDescription(v) {
    this.description = v;
  }

  static __fieldAnns = {
    location: { type: "WorldPoint", anns: ["Getter(AccessLevel.PRIVATE)"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    3: [{ type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }],
    3: [{ type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
    4: [{ type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof WorldPoint && typeof __args[2] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof WorldPoint && typeof __args[2] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof WorldPoint && typeof __args[2] === 'number' && typeof __args[3] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(itemId, location, objectId) {
    this.__ctor2(itemId, location, objectId, null);
  }

  __ctor1(itemId, location, description) {
    this.__ctor2(itemId, location, (-1), description);
  }

  __ctor2(itemId, location, objectId, description) {
    (this.itemId = itemId);
    (this.location = location);
    (this.objectId = objectId);
    (this.description = description);
    setRequiresSpade((objectId == (-1)));
  }

  static __clinitDone = false;
  static __clinit() {
    if (MapClue.__clinitDone) return;
    MapClue.__clinitDone = true;
  }

  getLocation(plugin) {
    return this.location;
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Map Clue").build());
    panelComponent.getChildren().add(LineComponent.builder().left("Click the clue scroll along the edge of your world map to see your destination.").build());
    if ((this.objectId != (-1)))
    {
      let objectToClick = plugin.getClient().getObjectDefinition(getObjectId());
      let objectName = "N/A";
      if ((objectToClick != null))
      {
        (objectName = objectToClick.getName());
      }
      panelComponent.getChildren().add(LineComponent.builder().left((("Travel to the destination and click the " + objectName) + ".")).build());
    }
    else
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Travel to the destination and dig on the marked tile.").build());
    }
    if ((this.description != null))
    {
      panelComponent.getChildren().add(LineComponent.builder().build());
      panelComponent.getChildren().add(LineComponent.builder().left(this.description).build());
    }
    renderOverlayNote(panelComponent, plugin);
  }

  makeWorldOverlayHint(graphics, plugin) {
    let localLocation = LocalPoint.fromWorld(plugin.getClient(), this.getLocation());
    if ((localLocation == null))
    {
      return;
    }
    if ((this.objectId != (-1)))
    {
      let mousePosition = plugin.getClient().getMouseCanvasPosition();
      if ((plugin.getObjectsToMark() != null))
      {
        for (const gameObject of plugin.getObjectsToMark())
        {
          OverlayUtil.renderHoverableArea(graphics, gameObject.getClickbox(), mousePosition, CLICKBOX_FILL_COLOR, CLICKBOX_BORDER_COLOR, CLICKBOX_HOVER_BORDER_COLOR);
          OverlayUtil.renderImageLocation(plugin.getClient(), graphics, gameObject.getLocalLocation(), plugin.getClueScrollImage(), IMAGE_Z_OFFSET);
        }
      }
    }
    else
    {
      OverlayUtil.renderTileOverlay(plugin.getClient(), graphics, localLocation, plugin.getSpadeImage(), Color.ORANGE);
    }
  }

  static forItemId(itemId) {
    MapClue.__clinit();
    for (const clue of MapClue.CLUES)
    {
      if ((clue.itemId == itemId))
      {
        return clue;
      }
    }
    return null;
  }

  getObjectIds() {
    return [this.objectId];
  }

  getConfigKeys() {
    return [__hash(this.location)];
  }

}

