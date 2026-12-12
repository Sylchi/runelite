import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MinigameLocation {
  static ANIMATION_ROOM = Object.assign(new MinigameLocation(), { __enumName: "ANIMATION_ROOM" });
  static BARBARIAN_ASSAULT = Object.assign(new MinigameLocation(), { __enumName: "BARBARIAN_ASSAULT" });
  static BRIMHAVEN_AGILITY_ARENA = Object.assign(new MinigameLocation(), { __enumName: "BRIMHAVEN_AGILITY_ARENA" });
  static BURGH_DE_ROTT_RAMBLE = Object.assign(new MinigameLocation(), { __enumName: "BURGH_DE_ROTT_RAMBLE" });
  static BURTHORPE_GAMES_ROOM = Object.assign(new MinigameLocation(), { __enumName: "BURTHORPE_GAMES_ROOM" });
  static CASTLE_WARS = Object.assign(new MinigameLocation(), { __enumName: "CASTLE_WARS" });
  static CASTLE_WARS_PORTAL = Object.assign(new MinigameLocation(), { __enumName: "CASTLE_WARS_PORTAL" });
  static CATAPULT_ROOM = Object.assign(new MinigameLocation(), { __enumName: "CATAPULT_ROOM" });
  static CLAN_WARS = Object.assign(new MinigameLocation(), { __enumName: "CLAN_WARS" });
  static DUMMY_ROOM = Object.assign(new MinigameLocation(), { __enumName: "DUMMY_ROOM" });
  static EMIRS_ARENA = Object.assign(new MinigameLocation(), { __enumName: "EMIRS_ARENA" });
  static FISHING_TRAWLER = Object.assign(new MinigameLocation(), { __enumName: "FISHING_TRAWLER" });
  static FORTIS_COLOSSEUM = Object.assign(new MinigameLocation(), { __enumName: "FORTIS_COLOSSEUM" });
  static FORTIS_COLOSSEUM_SURFACE = Object.assign(new MinigameLocation(), { __enumName: "FORTIS_COLOSSEUM_SURFACE" });
  static GAMES_ZONE = Object.assign(new MinigameLocation(), { __enumName: "GAMES_ZONE" });
  static GNOME_BALL = Object.assign(new MinigameLocation(), { __enumName: "GNOME_BALL" });
  static GNOME_RESTAURANT = Object.assign(new MinigameLocation(), { __enumName: "GNOME_RESTAURANT" });
  static HALLOWED_SEPULCHRE = Object.assign(new MinigameLocation(), { __enumName: "HALLOWED_SEPULCHRE" });
  static IMPETUOUS_IMPULSES = Object.assign(new MinigameLocation(), { __enumName: "IMPETUOUS_IMPULSES" });
  static INFERNO = Object.assign(new MinigameLocation(), { __enumName: "INFERNO" });
  static LAST_MAN_STANDING = Object.assign(new MinigameLocation(), { __enumName: "LAST_MAN_STANDING" });
  static MAGE_ARENA = Object.assign(new MinigameLocation(), { __enumName: "MAGE_ARENA" });
  static MAGE_TRAINING_ARENA = Object.assign(new MinigameLocation(), { __enumName: "MAGE_TRAINING_ARENA" });
  static MAHOGANY_HOMES_ARDOUGNE = Object.assign(new MinigameLocation(), { __enumName: "MAHOGANY_HOMES_ARDOUGNE" });
  static MAHOGANY_HOMES_FALADOR = Object.assign(new MinigameLocation(), { __enumName: "MAHOGANY_HOMES_FALADOR" });
  static MAHOGANY_HOMES_HOSIDIUS = Object.assign(new MinigameLocation(), { __enumName: "MAHOGANY_HOMES_HOSIDIUS" });
  static MAHOGANY_HOMES_VARROCK = Object.assign(new MinigameLocation(), { __enumName: "MAHOGANY_HOMES_VARROCK" });
  static MASTERING_MIXOLOGY = Object.assign(new MinigameLocation(), { __enumName: "MASTERING_MIXOLOGY" });
  static MASTERING_MIXOLOGY_SURFACE = Object.assign(new MinigameLocation(), { __enumName: "MASTERING_MIXOLOGY_SURFACE" });
  static NIGHTMARE_ZONE = Object.assign(new MinigameLocation(), { __enumName: "NIGHTMARE_ZONE" });
  static PEST_CONTROL_INTERMEDIATE = Object.assign(new MinigameLocation(), { __enumName: "PEST_CONTROL_INTERMEDIATE" });
  static PEST_CONTROL_NOVICE = Object.assign(new MinigameLocation(), { __enumName: "PEST_CONTROL_NOVICE" });
  static PEST_CONTROL_VETERAN = Object.assign(new MinigameLocation(), { __enumName: "PEST_CONTROL_VETERAN" });
  static PYRAMID_PLUNDER = Object.assign(new MinigameLocation(), { __enumName: "PYRAMID_PLUNDER" });
  static RANGING_GUILD = Object.assign(new MinigameLocation(), { __enumName: "RANGING_GUILD" });
  static RAT_PITS_ARDOUGNE = Object.assign(new MinigameLocation(), { __enumName: "RAT_PITS_ARDOUGNE" });
  static RAT_PITS_KELDAGRIM = Object.assign(new MinigameLocation(), { __enumName: "RAT_PITS_KELDAGRIM" });
  static RAT_PITS_PORT_SARIM = Object.assign(new MinigameLocation(), { __enumName: "RAT_PITS_PORT_SARIM" });
  static RAT_PITS_VARROCK = Object.assign(new MinigameLocation(), { __enumName: "RAT_PITS_VARROCK" });
  static ROGUES_DEN = Object.assign(new MinigameLocation(), { __enumName: "ROGUES_DEN" });
  static SHADES_OF_MORTTON = Object.assign(new MinigameLocation(), { __enumName: "SHADES_OF_MORTTON" });
  static SHOT_PUT_ROOM = Object.assign(new MinigameLocation(), { __enumName: "SHOT_PUT_ROOM" });
  static SORCERESSS_GARDEN = Object.assign(new MinigameLocation(), { __enumName: "SORCERESSS_GARDEN" });
  static SOUL_WARS = Object.assign(new MinigameLocation(), { __enumName: "SOUL_WARS" });
  static SOUL_WARS_EDGEVILLE_PORTAL = Object.assign(new MinigameLocation(), { __enumName: "SOUL_WARS_EDGEVILLE_PORTAL" });
  static TACKLE_ORGANIZED_CRIME = Object.assign(new MinigameLocation(), { __enumName: "TACKLE_ORGANIZED_CRIME" });
  static TAI_BWO_WANNAI_CLEANUP = Object.assign(new MinigameLocation(), { __enumName: "TAI_BWO_WANNAI_CLEANUP" });
  static TEARS_OF_GUTHIX = Object.assign(new MinigameLocation(), { __enumName: "TEARS_OF_GUTHIX" });
  static TEMPLE_TREKKING = Object.assign(new MinigameLocation(), { __enumName: "TEMPLE_TREKKING" });
  static THE_GAUNTLET = Object.assign(new MinigameLocation(), { __enumName: "THE_GAUNTLET" });
  static THE_MESS = Object.assign(new MinigameLocation(), { __enumName: "THE_MESS" });
  static TITHE_FARM = Object.assign(new MinigameLocation(), { __enumName: "TITHE_FARM" });
  static TOTEM_FLETCHING = Object.assign(new MinigameLocation(), { __enumName: "TOTEM_FLETCHING" });
  static TROUBLE_BREWING = Object.assign(new MinigameLocation(), { __enumName: "TROUBLE_BREWING" });
  static TZHAAR_FIGHT_CAVE = Object.assign(new MinigameLocation(), { __enumName: "TZHAAR_FIGHT_CAVE" });
  static TZHAAR_FIGHT_PIT = Object.assign(new MinigameLocation(), { __enumName: "TZHAAR_FIGHT_PIT" });
  static TZHAAR_KET_RAKS_CHALLENGES = Object.assign(new MinigameLocation(), { __enumName: "TZHAAR_KET_RAKS_CHALLENGES" });
  static VOLCANIC_MINE = Object.assign(new MinigameLocation(), { __enumName: "VOLCANIC_MINE" });
  name() { return this.__enumName; }
  static values() { return [MinigameLocation.ANIMATION_ROOM, MinigameLocation.BARBARIAN_ASSAULT, MinigameLocation.BRIMHAVEN_AGILITY_ARENA, MinigameLocation.BURGH_DE_ROTT_RAMBLE, MinigameLocation.BURTHORPE_GAMES_ROOM, MinigameLocation.CASTLE_WARS, MinigameLocation.CASTLE_WARS_PORTAL, MinigameLocation.CATAPULT_ROOM, MinigameLocation.CLAN_WARS, MinigameLocation.DUMMY_ROOM, MinigameLocation.EMIRS_ARENA, MinigameLocation.FISHING_TRAWLER, MinigameLocation.FORTIS_COLOSSEUM, MinigameLocation.FORTIS_COLOSSEUM_SURFACE, MinigameLocation.GAMES_ZONE, MinigameLocation.GNOME_BALL, MinigameLocation.GNOME_RESTAURANT, MinigameLocation.HALLOWED_SEPULCHRE, MinigameLocation.IMPETUOUS_IMPULSES, MinigameLocation.INFERNO, MinigameLocation.LAST_MAN_STANDING, MinigameLocation.MAGE_ARENA, MinigameLocation.MAGE_TRAINING_ARENA, MinigameLocation.MAHOGANY_HOMES_ARDOUGNE, MinigameLocation.MAHOGANY_HOMES_FALADOR, MinigameLocation.MAHOGANY_HOMES_HOSIDIUS, MinigameLocation.MAHOGANY_HOMES_VARROCK, MinigameLocation.MASTERING_MIXOLOGY, MinigameLocation.MASTERING_MIXOLOGY_SURFACE, MinigameLocation.NIGHTMARE_ZONE, MinigameLocation.PEST_CONTROL_INTERMEDIATE, MinigameLocation.PEST_CONTROL_NOVICE, MinigameLocation.PEST_CONTROL_VETERAN, MinigameLocation.PYRAMID_PLUNDER, MinigameLocation.RANGING_GUILD, MinigameLocation.RAT_PITS_ARDOUGNE, MinigameLocation.RAT_PITS_KELDAGRIM, MinigameLocation.RAT_PITS_PORT_SARIM, MinigameLocation.RAT_PITS_VARROCK, MinigameLocation.ROGUES_DEN, MinigameLocation.SHADES_OF_MORTTON, MinigameLocation.SHOT_PUT_ROOM, MinigameLocation.SORCERESSS_GARDEN, MinigameLocation.SOUL_WARS, MinigameLocation.SOUL_WARS_EDGEVILLE_PORTAL, MinigameLocation.TACKLE_ORGANIZED_CRIME, MinigameLocation.TAI_BWO_WANNAI_CLEANUP, MinigameLocation.TEARS_OF_GUTHIX, MinigameLocation.TEMPLE_TREKKING, MinigameLocation.THE_GAUNTLET, MinigameLocation.THE_MESS, MinigameLocation.TITHE_FARM, MinigameLocation.TOTEM_FLETCHING, MinigameLocation.TROUBLE_BREWING, MinigameLocation.TZHAAR_FIGHT_CAVE, MinigameLocation.TZHAAR_FIGHT_PIT, MinigameLocation.TZHAAR_KET_RAKS_CHALLENGES, MinigameLocation.VOLCANIC_MINE]; }

  tooltip;
  location;

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(tooltip, location) {
    (this.tooltip = tooltip);
    (this.location = location);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MinigameLocation.__clinitDone) return;
    MinigameLocation.__clinitDone = true;
  }

}

