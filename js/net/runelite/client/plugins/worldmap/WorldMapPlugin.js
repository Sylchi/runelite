import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AgilityCourseLocation } from './AgilityCourseLocation.js';
import { DungeonLocation } from './DungeonLocation.js';
import { FairyRingLocation } from './FairyRingLocation.js';
import { FarmingPatchLocation } from './FarmingPatchLocation.js';
import { FishingSpotLocation } from './FishingSpotLocation.js';
import { HunterAreaLocation } from './HunterAreaLocation.js';
import { MapPoint } from './MapPoint.js';
import { MinigameLocation } from './MinigameLocation.js';
import { MiningSiteLocation } from './MiningSiteLocation.js';
import { MooringLocation } from './MooringLocation.js';
import { RareTreeLocation } from './RareTreeLocation.js';
import { RunecraftingAltarLocation } from './RunecraftingAltarLocation.js';
import { SalvagingSpotLocation } from './SalvagingSpotLocation.js';
import { TeleportLocationData } from './TeleportLocationData.js';
import { TransportationPointLocation } from './TransportationPointLocation.js';
import { WorldMapConfig } from './WorldMapConfig.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { Quest } from '../../../api/Quest.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { DBTableID } from '../../../api/gameval/DBTableID.js';
import { MapElementConfig } from '../../../api/worldmap/MapElementConfig.js';
import { WorldMap } from '../../../api/worldmap/WorldMap.js';
import { WorldMapIcon } from '../../../api/worldmap/WorldMapIcon.js';
import { WorldMapRegion } from '../../../api/worldmap/WorldMapRegion.js';
import { WorldMapRenderer } from '../../../api/worldmap/WorldMapRenderer.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { AgilityShortcut } from '../../game/AgilityShortcut.js';
import { Plugin } from '../Plugin.js';
import { WorldMapPointManager } from '../../ui/overlay/worldmap/WorldMapPointManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WorldMapPlugin extends Plugin {
  static __f_CATEGORY_QUEST_done = false;
  static get CATEGORY_QUEST() {
    if (!WorldMapPlugin.__f_CATEGORY_QUEST_done) { WorldMapPlugin.__f_CATEGORY_QUEST_done = true; WorldMapPlugin.__f_CATEGORY_QUEST = 1056; }
    return WorldMapPlugin.__f_CATEGORY_QUEST;
  }
  static set CATEGORY_QUEST(v) { WorldMapPlugin.__f_CATEGORY_QUEST = v; WorldMapPlugin.__f_CATEGORY_QUEST_done = true; }
  static __f_BLANK_ICON;
  static get BLANK_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_BLANK_ICON;
  }
  static set BLANK_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_BLANK_ICON = v; }
  static __f_FAIRY_TRAVEL_ICON;
  static get FAIRY_TRAVEL_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_FAIRY_TRAVEL_ICON;
  }
  static set FAIRY_TRAVEL_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_FAIRY_TRAVEL_ICON = v; }
  static __f_NOPE_ICON;
  static get NOPE_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_NOPE_ICON;
  }
  static set NOPE_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_NOPE_ICON = v; }
  static __f_NOT_STARTED_ICON;
  static get NOT_STARTED_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_NOT_STARTED_ICON;
  }
  static set NOT_STARTED_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_NOT_STARTED_ICON = v; }
  static __f_STARTED_ICON;
  static get STARTED_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_STARTED_ICON;
  }
  static set STARTED_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_STARTED_ICON = v; }
  static __f_FINISHED_ICON;
  static get FINISHED_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_FINISHED_ICON;
  }
  static set FINISHED_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_FINISHED_ICON = v; }
  static __f_MINING_SITE_ICON;
  static get MINING_SITE_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_MINING_SITE_ICON;
  }
  static set MINING_SITE_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_MINING_SITE_ICON = v; }
  static __f_ROOFTOP_COURSE_ICON;
  static get ROOFTOP_COURSE_ICON() {
    WorldMapPlugin.__clinit();
    return WorldMapPlugin.__f_ROOFTOP_COURSE_ICON;
  }
  static set ROOFTOP_COURSE_ICON(v) { WorldMapPlugin.__clinit(); WorldMapPlugin.__f_ROOFTOP_COURSE_ICON = v; }
  static __f_CONFIG_KEY_done = false;
  static get CONFIG_KEY() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_done) { WorldMapPlugin.__f_CONFIG_KEY_done = true; WorldMapPlugin.__f_CONFIG_KEY = "worldmap"; }
    return WorldMapPlugin.__f_CONFIG_KEY;
  }
  static set CONFIG_KEY(v) { WorldMapPlugin.__f_CONFIG_KEY = v; WorldMapPlugin.__f_CONFIG_KEY_done = true; }
  static __f_CONFIG_KEY_FAIRY_RING_TOOLTIPS_done = false;
  static get CONFIG_KEY_FAIRY_RING_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS = "fairyRingTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS;
  }
  static set CONFIG_KEY_FAIRY_RING_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_FAIRY_RING_ICON_done = false;
  static get CONFIG_KEY_FAIRY_RING_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON = "fairyRingIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON;
  }
  static set CONFIG_KEY_FAIRY_RING_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_FAIRY_RING_ICON_done = true; }
  static __f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS_done = false;
  static get CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS = "agilityShortcutTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS;
  }
  static set CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON_done = false;
  static get CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON = "agilityShortcutIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON;
  }
  static set CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_SHORTCUT_LEVEL_ICON_done = true; }
  static __f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS_done = false;
  static get CONFIG_KEY_AGILITY_COURSE_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS = "agilityCourseTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS;
  }
  static set CONFIG_KEY_AGILITY_COURSE_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON_done = false;
  static get CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON = "agilityCourseRooftopIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON;
  }
  static set CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_AGILITY_COURSE_ROOFTOP_ICON_done = true; }
  static __f_CONFIG_KEY_NORMAL_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_NORMAL_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON = "standardSpellbookIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON;
  }
  static set CONFIG_KEY_NORMAL_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_NORMAL_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_ANCIENT_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_ANCIENT_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON = "ancientSpellbookIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON;
  }
  static set CONFIG_KEY_ANCIENT_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_ANCIENT_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_LUNAR_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_LUNAR_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON = "lunarSpellbookIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON;
  }
  static set CONFIG_KEY_LUNAR_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_LUNAR_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_ARCEUUS_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON = "arceuusSpellbookIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON;
  }
  static set CONFIG_KEY_ARCEUUS_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_ARCEUUS_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_JEWELLERY_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON = "jewelleryIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON;
  }
  static set CONFIG_KEY_JEWELLERY_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_JEWELLERY_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_SCROLL_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_SCROLL_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON = "scrollIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON;
  }
  static set CONFIG_KEY_SCROLL_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_SCROLL_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_MISC_TELEPORT_ICON_done = false;
  static get CONFIG_KEY_MISC_TELEPORT_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON = "miscellaneousTeleportIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON;
  }
  static set CONFIG_KEY_MISC_TELEPORT_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_MISC_TELEPORT_ICON_done = true; }
  static __f_CONFIG_KEY_QUEST_START_TOOLTIPS_done = false;
  static get CONFIG_KEY_QUEST_START_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS = "questStartTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS;
  }
  static set CONFIG_KEY_QUEST_START_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_QUEST_START_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_MINIGAME_TOOLTIP_done = false;
  static get CONFIG_KEY_MINIGAME_TOOLTIP() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP_done) { WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP_done = true; WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP = "minigameTooltip"; }
    return WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP;
  }
  static set CONFIG_KEY_MINIGAME_TOOLTIP(v) { WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP = v; WorldMapPlugin.__f_CONFIG_KEY_MINIGAME_TOOLTIP_done = true; }
  static __f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS_done = false;
  static get CONFIG_KEY_FARMING_PATCH_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS = "farmingpatchTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS;
  }
  static set CONFIG_KEY_FARMING_PATCH_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_FARMING_PATCH_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_RARE_TREE_TOOLTIPS_done = false;
  static get CONFIG_KEY_RARE_TREE_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS = "rareTreeTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS;
  }
  static set CONFIG_KEY_RARE_TREE_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_RARE_TREE_LEVEL_ICON_done = false;
  static get CONFIG_KEY_RARE_TREE_LEVEL_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON = "rareTreeIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON;
  }
  static set CONFIG_KEY_RARE_TREE_LEVEL_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_RARE_TREE_LEVEL_ICON_done = true; }
  static __f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS_done = false;
  static get CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS = "transportationTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS;
  }
  static set CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_TRANSPORTATION_TELEPORT_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON_done = false;
  static get CONFIG_KEY_RUNECRAFTING_ALTAR_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON = "runecraftingAltarIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON;
  }
  static set CONFIG_KEY_RUNECRAFTING_ALTAR_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_RUNECRAFTING_ALTAR_ICON_done = true; }
  static __f_CONFIG_KEY_MINING_SITE_TOOLTIPS_done = false;
  static get CONFIG_KEY_MINING_SITE_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS = "miningSiteTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS;
  }
  static set CONFIG_KEY_MINING_SITE_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_MINING_SITE_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_DUNGEON_TOOLTIPS_done = false;
  static get CONFIG_KEY_DUNGEON_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS = "dungeonTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS;
  }
  static set CONFIG_KEY_DUNGEON_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_DUNGEON_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS_done = false;
  static get CONFIG_KEY_HUNTER_AREA_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS = "hunterAreaTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS;
  }
  static set CONFIG_KEY_HUNTER_AREA_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_HUNTER_AREA_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS_done = false;
  static get CONFIG_KEY_FISHING_SPOT_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS = "fishingSpotTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS;
  }
  static set CONFIG_KEY_FISHING_SPOT_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_FISHING_SPOT_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS_done = false;
  static get CONFIG_KEY_MOORING_LOCATION_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS = "mooringLocationTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS;
  }
  static set CONFIG_KEY_MOORING_LOCATION_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON_done = false;
  static get CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON = "mooringLocationShortcutIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON;
  }
  static set CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_MOORING_LOCATION_LEVEL_ICON_done = true; }
  static __f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS_done = false;
  static get CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS_done) { WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS_done = true; WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS = "salvagingSpotTooltips"; }
    return WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS;
  }
  static set CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS(v) { WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS = v; WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_TOOLTIPS_done = true; }
  static __f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON_done = false;
  static get CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON() {
    if (!WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON_done) { WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON_done = true; WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON = "salvagingSpotIcon"; }
    return WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON;
  }
  static set CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON(v) { WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON = v; WorldMapPlugin.__f_CONFIG_KEY_SALVAGING_SPOT_LEVEL_ICON_done = true; }
  client;
  config;
  worldMapPointManager;
  agilityLevel = 0;
  woodcuttingLevel = 0;
  sailingLevel = 0;
  questStartLocations = new EnumMap((Quest).class);

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "WorldMapConfig", anns: ["Inject"] },
    worldMapPointManager: { type: "WorldMapPointManager", anns: ["Inject"], ctor: () => WorldMapPointManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapPlugin.__clinitDone) return;
    WorldMapPlugin.__clinitDone = true;
    let worldMapIconSize = 15;
    let iconOffset = 1;
    let iconBufferSize = (worldMapIconSize + (iconOffset * 2));
    let questIconOffset = 5;
    let questIconBufferSize = (worldMapIconSize + (questIconOffset * 2));
    (WorldMapPlugin.BLANK_ICON = new BufferedImage(iconBufferSize, iconBufferSize, BufferedImage.TYPE_INT_ARGB));
    (WorldMapPlugin.FAIRY_TRAVEL_ICON = new BufferedImage(iconBufferSize, iconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let fairyTravelIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "fairy_ring_travel.png");
    WorldMapPlugin.FAIRY_TRAVEL_ICON.getGraphics().drawImage(fairyTravelIcon, iconOffset, iconOffset, null);
    (WorldMapPlugin.NOPE_ICON = new BufferedImage(iconBufferSize, iconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let nopeImage = ImageUtil.loadImageResource((WorldMapPlugin).class, "nope_icon.png");
    WorldMapPlugin.NOPE_ICON.getGraphics().drawImage(nopeImage, iconOffset, iconOffset, null);
    (WorldMapPlugin.NOT_STARTED_ICON = new BufferedImage(questIconBufferSize, questIconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let notStartedIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "quest_not_started_icon.png");
    WorldMapPlugin.NOT_STARTED_ICON.getGraphics().drawImage(notStartedIcon, questIconOffset, questIconOffset, null);
    (WorldMapPlugin.STARTED_ICON = new BufferedImage(questIconBufferSize, questIconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let startedIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "quest_started_icon.png");
    WorldMapPlugin.STARTED_ICON.getGraphics().drawImage(startedIcon, questIconOffset, questIconOffset, null);
    (WorldMapPlugin.FINISHED_ICON = new BufferedImage(questIconBufferSize, questIconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let finishedIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "quest_completed_icon.png");
    WorldMapPlugin.FINISHED_ICON.getGraphics().drawImage(finishedIcon, questIconOffset, questIconOffset, null);
    (WorldMapPlugin.MINING_SITE_ICON = new BufferedImage(iconBufferSize, iconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let miningSiteIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "mining_site_icon.png");
    WorldMapPlugin.MINING_SITE_ICON.getGraphics().drawImage(miningSiteIcon, iconOffset, iconOffset, null);
    (WorldMapPlugin.ROOFTOP_COURSE_ICON = new BufferedImage(iconBufferSize, iconBufferSize, BufferedImage.TYPE_INT_ARGB));
    let rooftopCourseIcon = ImageUtil.loadImageResource((WorldMapPlugin).class, "rooftop_course_icon.png");
    WorldMapPlugin.ROOFTOP_COURSE_ICON.getGraphics().drawImage(rooftopCourseIcon, iconOffset, iconOffset, null);
  }

  provideConfig(configManager) {
    return configManager.getConfig((WorldMapConfig).class);
  }

  startUp() {
    (this.agilityLevel = this.client.getRealSkillLevel(Skill.AGILITY));
    (this.woodcuttingLevel = this.client.getRealSkillLevel(Skill.WOODCUTTING));
    (this.sailingLevel = this.client.getRealSkillLevel(Skill.SAILING));
    this.updateShownIcons();
  }

  shutDown() {
    this.worldMapPointManager.removeIf(__mref((MapPoint).class, "isInstance"));
    this.questStartLocations.clear();
    (this.agilityLevel = 0);
    (this.woodcuttingLevel = 0);
    (this.sailingLevel = 0);
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), WorldMapPlugin.CONFIG_KEY)))
    {
      return;
    }
    this.updateShownIcons();
  }

  onStatChanged(statChanged) {
    switch (statChanged.getSkill()) {
      case (typeof AGILITY === 'undefined' ? null : AGILITY):
      case (typeof WOODCUTTING === 'undefined' ? null : WOODCUTTING):
      case (typeof SAILING === 'undefined' ? null : SAILING):
    }
  }

  onScriptPostFired(scriptPostFired) {
    if ((scriptPostFired.getScriptId() == ScriptID.WORLDMAP_LOADMAP))
    {
      this.updateQuestStartPointIcons();
    }
  }

  onClientTick(clientTick) {
    let worldMap = this.client.getWorldMap();
    let wmm = worldMap.getWorldMapRenderer();
    if ((!wmm.isLoaded()))
    {
      return;
    }
    WorldMapPlugin.log.trace("Checking map icons");
    if ((!config.questStartTooltips()))
    {
      return;
    }
    let regions = wmm.getMapRegions();
    let questMap = Arrays.stream(Quest.values()).collect(Collectors.toMap(__mref(Quest, "getId"), Function.identity()));
    for (let i = 0; (i < regions.length); (i++))
    {
      for (let j = 0; (j < regions[i].length); (j++))
      {
        let region = regions[i][j];
        for (const icon of region.getMapIcons())
        {
          let config = this.client.getMapElementConfig(icon.getType());
          if ((config.getCategory() == WorldMapPlugin.CATEGORY_QUEST))
          {
            let quests = this.client.getDBRowsByValue(DBTableID.Quest.ID, DBTableID.Quest.COL_MAPELEMENT, 0, icon.getType());
            for (const questID of quests)
            {
              if ((this.client.getDBTableField(questID, DBTableID.Quest.COL_PARENT_QUEST, 0).length > 0))
              {
                continue;
              }
              let quest = questMap.get_(questID);
              if ((quest == null))
              {
                continue;
              }
              if ((!this.questStartLocations.containsKey(quest)))
              {
                WorldMapPlugin.log.debug("Found quest start location {} for {}", icon.getCoordinate(), quest);
                this.questStartLocations.put(quest, icon.getCoordinate());
                this.worldMapPointManager.add(this.createQuestStartPoint(quest, icon));
              }
            }
          }
        }
      }
    }
  }

  updateAgilityIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.AGILITY_SHORTCUT));
    if ((this.config.agilityShortcutLevelIcon() || this.config.agilityShortcutTooltips()))
    {
      Arrays.stream(AgilityShortcut.values()).filter((value_) => (value_.getWorldMapLocation() != null)).map((l) => MapPoint.builder().type(MapPoint.Type.AGILITY_SHORTCUT).worldPoint(l.getWorldMapLocation()).image(((((this.agilityLevel > 0) && this.config.agilityShortcutLevelIcon()) && (l.getLevel() > this.agilityLevel)) ? WorldMapPlugin.NOPE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.agilityShortcutTooltips() ? l.getTooltip() : null)).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
  }

  updateAgilityCourseIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.AGILITY_COURSE));
    if ((this.config.agilityCourseTooltip() || this.config.agilityCourseRooftop()))
    {
      Arrays.stream(AgilityCourseLocation.values()).filter((value_) => (value_.getLocation() != null)).map((l) => MapPoint.builder().type(MapPoint.Type.AGILITY_COURSE).worldPoint(l.getLocation()).image(((this.config.agilityCourseRooftop() && l.isRooftopCourse()) ? WorldMapPlugin.ROOFTOP_COURSE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.agilityCourseTooltip() ? l.getTooltip() : null)).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
  }

  updateRareTreeIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.RARE_TREE));
    if ((this.config.rareTreeLevelIcon() || this.config.rareTreeTooltips()))
    {
      Arrays.stream(RareTreeLocation.values()).forEach((rareTree) => Arrays.stream(rareTree.getLocations()).map((point) => MapPoint.builder().type(MapPoint.Type.RARE_TREE).worldPoint(point).image(((((this.woodcuttingLevel > 0) && this.config.rareTreeLevelIcon()) && (rareTree.getLevelReq() > this.woodcuttingLevel)) ? WorldMapPlugin.NOPE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.rareTreeTooltips() ? rareTree.getTooltip() : null)).build()).forEach(__mref(this.worldMapPointManager, "add")));
    }
  }

  updateMooringPointIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.MOORING_POINT));
    if ((this.config.mooringLocationTooltips() || this.config.mooringPointLevelIcon()))
    {
      Arrays.stream(MooringLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.MOORING_POINT).worldPoint(l.getLocation()).image(((((this.sailingLevel > 0) && this.config.mooringPointLevelIcon()) && (l.getLevelReq() > this.sailingLevel)) ? WorldMapPlugin.NOPE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.mooringLocationTooltips() ? l.getTooltip() : null)).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
  }

  updateSalvagingSpotIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.SALVAGING));
    if ((this.config.salvagingSpotTooltips() || this.config.salvagingSpotLevelIcon()))
    {
      Arrays.stream(SalvagingSpotLocation.values()).forEach((salvagingSpot) => Arrays.stream(salvagingSpot.getLocations()).map((point) => MapPoint.builder().type(MapPoint.Type.SALVAGING).worldPoint(point).image(((((this.sailingLevel > 0) && this.config.salvagingSpotLevelIcon()) && (salvagingSpot.getLevelReq() > this.sailingLevel)) ? WorldMapPlugin.NOPE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.salvagingSpotTooltips() ? salvagingSpot.getTooltip() : null)).build()).forEach(__mref(this.worldMapPointManager, "add")));
    }
  }

  updateShownIcons() {
    this.updateAgilityIcons();
    this.updateAgilityCourseIcons();
    this.updateMooringPointIcons();
    this.updateRareTreeIcons();
    this.updateQuestStartPointIcons();
    this.updateSalvagingSpotIcons();
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.FAIRY_RING));
    if ((this.config.fairyRingIcon() || this.config.fairyRingTooltips()))
    {
      Arrays.stream(FairyRingLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.FAIRY_RING).worldPoint(l.getLocation()).image((this.config.fairyRingIcon() ? WorldMapPlugin.FAIRY_TRAVEL_ICON : WorldMapPlugin.BLANK_ICON)).tooltip((this.config.fairyRingTooltips() ? ("Fairy Ring - " + l.getCode()) : null)).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.MINIGAME));
    if (this.config.minigameTooltip())
    {
      Arrays.stream(MinigameLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.MINIGAME).worldPoint(l.getLocation()).image(WorldMapPlugin.BLANK_ICON).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.TRANSPORTATION));
    if (this.config.transportationTeleportTooltips())
    {
      Arrays.stream(TransportationPointLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.TRANSPORTATION).worldPoint(l.getLocation()).image(WorldMapPlugin.BLANK_ICON).target(l.getTarget()).jumpOnClick((l.getTarget() != null)).name(Text.titleCase(l)).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.FARMING_PATCH));
    if (this.config.farmingPatchTooltips())
    {
      Arrays.stream(FarmingPatchLocation.values()).forEach((location) => Arrays.stream(location.getLocations()).map((point) => MapPoint.builder().type(MapPoint.Type.FARMING_PATCH).worldPoint(point).image(WorldMapPlugin.BLANK_ICON).tooltip(location.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add")));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.TELEPORT));
    let imageCache = new HashMap();
    Arrays.stream(TeleportLocationData.values()).filter((data) => {
      switch (data.getType()) {
        case (typeof NORMAL_MAGIC === 'undefined' ? null : NORMAL_MAGIC):
        case (typeof ANCIENT_MAGICKS === 'undefined' ? null : ANCIENT_MAGICKS):
        case (typeof LUNAR_MAGIC === 'undefined' ? null : LUNAR_MAGIC):
        case (typeof ARCEUUS_MAGIC === 'undefined' ? null : ARCEUUS_MAGIC):
        case (typeof JEWELLERY === 'undefined' ? null : JEWELLERY):
        case (typeof SCROLL === 'undefined' ? null : SCROLL):
        case (typeof OTHER === 'undefined' ? null : OTHER):
        default:
      }
}).map((l) => MapPoint.builder().type(MapPoint.Type.TELEPORT).worldPoint(l.getLocation()).tooltip(l.getTooltip()).image(imageCache.computeIfAbsent(l.getIconPath(), (p) => ImageUtil.loadImageResource((WorldMapPlugin).class, p))).build()).forEach(__mref(this.worldMapPointManager, "add"));
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.RUNECRAFT_ALTAR));
    if (this.config.runecraftingAltarIcon())
    {
      Arrays.stream(RunecraftingAltarLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.RUNECRAFT_ALTAR).worldPoint(l.getLocation()).image(ImageUtil.loadImageResource((WorldMapPlugin).class, l.getIconPath())).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.MINING_SITE));
    if (this.config.miningSiteTooltips())
    {
      Arrays.stream(MiningSiteLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.MINING_SITE).worldPoint(l.getLocation()).image((l.isIconRequired() ? WorldMapPlugin.MINING_SITE_ICON : WorldMapPlugin.BLANK_ICON)).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.DUNGEON));
    if (this.config.dungeonTooltips())
    {
      Arrays.stream(DungeonLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.DUNGEON).worldPoint(l.getLocation()).image(WorldMapPlugin.BLANK_ICON).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.HUNTER));
    if (this.config.hunterAreaTooltips())
    {
      Arrays.stream(HunterAreaLocation.values()).map((l) => MapPoint.builder().type(MapPoint.Type.HUNTER).worldPoint(l.getLocation()).image(WorldMapPlugin.BLANK_ICON).tooltip(l.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add"));
    }
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.FISHING));
    if (this.config.fishingSpotTooltips())
    {
      Arrays.stream(FishingSpotLocation.values()).forEach((location) => Arrays.stream(location.getLocations()).map((point) => MapPoint.builder().type(MapPoint.Type.FISHING).worldPoint(point).image(WorldMapPlugin.BLANK_ICON).tooltip(location.getTooltip()).build()).forEach(__mref(this.worldMapPointManager, "add")));
    }
  }

  updateQuestStartPointIcons() {
    this.worldMapPointManager.removeIf(WorldMapPlugin.isType(MapPoint.Type.QUEST));
    this.questStartLocations.clear();
    WorldMapPlugin.log.debug("Reset quest start positions");
  }

  createQuestStartPoint(quest, worldMapIcon) {
    let location = worldMapIcon.getCoordinate().dx((-1));
    let icon = WorldMapPlugin.BLANK_ICON;
    if ((quest != null))
    {
      switch (quest.getState(this.client)) {
        case (typeof FINISHED === 'undefined' ? null : FINISHED):
        case (typeof IN_PROGRESS === 'undefined' ? null : IN_PROGRESS):
        case (typeof NOT_STARTED === 'undefined' ? null : NOT_STARTED):
      }
    }
    return MapPoint.builder().type(MapPoint.Type.QUEST).worldPoint(location).image(icon).build();
  }

  static isType(type) {
    WorldMapPlugin.__clinit();
    return (w) => ((w instanceof MapPoint) && (w.getType() == type));
  }

}

