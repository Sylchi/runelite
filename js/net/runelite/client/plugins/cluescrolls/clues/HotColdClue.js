import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { LocationClueScroll } from './LocationClueScroll.js';
import { LocationsClueScroll } from './LocationsClueScroll.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../../tools/runtime/java/util/Collection.js';
import { EnumMap } from '../../../../../../../tools/runtime/java/util/EnumMap.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { NPC } from '../../../../api/NPC.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { HotColdArea } from './hotcold/HotColdArea.js';
import { HotColdLocation } from './hotcold/HotColdLocation.js';
import { HotColdSolver } from './hotcold/HotColdSolver.js';
import { HotColdTemperature } from './hotcold/HotColdTemperature.js';
import { HotColdTemperatureChange } from './hotcold/HotColdTemperatureChange.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdClue extends ClueScroll {
  static __f_BEGINNER_CLUE_done = false;
  static get BEGINNER_CLUE() {
    if (!HotColdClue.__f_BEGINNER_CLUE_done) { HotColdClue.__f_BEGINNER_CLUE_done = true; HotColdClue.__f_BEGINNER_CLUE = new HotColdClue("Buried beneath the ground, who knows where it's found. Lucky for you, A man called Reldo may have a clue.", "Reldo", "Speak to Reldo to receive a strange device.", new WorldPoint(3211, 3494, 0), true); }
    return HotColdClue.__f_BEGINNER_CLUE;
  }
  static set BEGINNER_CLUE(v) { HotColdClue.__f_BEGINNER_CLUE = v; HotColdClue.__f_BEGINNER_CLUE_done = true; }
  static __f_MASTER_CLUE_done = false;
  static get MASTER_CLUE() {
    if (!HotColdClue.__f_MASTER_CLUE_done) { HotColdClue.__f_MASTER_CLUE_done = true; HotColdClue.__f_MASTER_CLUE = new HotColdClue("Buried beneath the ground, who knows where it's found. Lucky for you, A man called Jorral may have a clue.", "Jorral", "Speak to Jorral to receive a strange device.", new WorldPoint(2436, 3347, 0), false); }
    return HotColdClue.__f_MASTER_CLUE;
  }
  static set MASTER_CLUE(v) { HotColdClue.__f_MASTER_CLUE = v; HotColdClue.__f_MASTER_CLUE_done = true; }
  static __f_LEAGUE_TUTOR_CLUE_TEXT_done = false;
  static get LEAGUE_TUTOR_CLUE_TEXT() {
    if (!HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT_done) { HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT_done = true; HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT = "Buried beneath the ground, who knows where it's found. The League Tutor may have a strange device lying around."; }
    return HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT;
  }
  static set LEAGUE_TUTOR_CLUE_TEXT(v) { HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT = v; HotColdClue.__f_LEAGUE_TUTOR_CLUE_TEXT_done = true; }
  static __f_LEAGUE_TUTOR_BEGINNER_CLUE_done = false;
  static get LEAGUE_TUTOR_BEGINNER_CLUE() {
    if (!HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE_done) { HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE_done = true; HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE = new HotColdClue(HotColdClue.LEAGUE_TUTOR_CLUE_TEXT, "Leagues Tutor", "Speak to Leagues Tutor to receive a strange device.", new WorldPoint(1500, 5596, 0), true); }
    return HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE;
  }
  static set LEAGUE_TUTOR_BEGINNER_CLUE(v) { HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE = v; HotColdClue.__f_LEAGUE_TUTOR_BEGINNER_CLUE_done = true; }
  static __f_LEAGUE_TUTOR_MASTER_CLUE_done = false;
  static get LEAGUE_TUTOR_MASTER_CLUE() {
    if (!HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE_done) { HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE_done = true; HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE = new HotColdClue(HotColdClue.LEAGUE_TUTOR_CLUE_TEXT, "Leagues Tutor", "Speak to Leagues Tutor to receive a strange device.", new WorldPoint(1500, 5596, 0), false); }
    return HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE;
  }
  static set LEAGUE_TUTOR_MASTER_CLUE(v) { HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE = v; HotColdClue.__f_LEAGUE_TUTOR_MASTER_CLUE_done = true; }
  text;
  npc;
  solution;
  npcLocation;
  isBeginner;
  hotColdSolver;
  location;

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  getNpc() {
    return this.npc;
  }

  setNpc(v) {
    this.npc = v;
  }

  getSolution() {
    return this.solution;
  }

  setSolution(v) {
    this.solution = v;
  }

  getNpcLocation() {
    return this.npcLocation;
  }

  setNpcLocation(v) {
    this.npcLocation = v;
  }

  isIsBeginner() {
    return this.isBeginner;
  }

  setIsBeginner(v) {
    this.isBeginner = v;
  }

  getHotColdSolver() {
    return this.hotColdSolver;
  }

  setHotColdSolver(v) {
    this.hotColdSolver = v;
  }

  setLocation(v) {
    this.location = v;
  }

  static __fieldAnns = {
    npcLocation: { type: "WorldPoint", anns: ["Getter(AccessLevel.PRIVATE)"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    5: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "boolean" }],
  };

  constructor(text, npc, solution, npcLocation, isBeginner) {
    super(...arguments);
    (this.text = text);
    (this.npc = npc);
    (this.solution = solution);
    (this.npcLocation = npcLocation);
    (this.isBeginner = isBeginner);
    setRequiresSpade(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdClue.__clinitDone) return;
    HotColdClue.__clinitDone = true;
  }

  static forText(text, clueItemId) {
    HotColdClue.__clinit();
    if (__eqIgnoreCase(HotColdClue.BEGINNER_CLUE.text, text))
    {
      HotColdClue.BEGINNER_CLUE.reset();
      return HotColdClue.BEGINNER_CLUE;
    }
    else
    if (__eqIgnoreCase(HotColdClue.MASTER_CLUE.text, text))
    {
      HotColdClue.MASTER_CLUE.reset();
      return HotColdClue.MASTER_CLUE;
    }
    else
    if (__eqIgnoreCase(HotColdClue.LEAGUE_TUTOR_CLUE_TEXT, text))
    {
      if ((clueItemId == ItemID.TRAIL_CLUE_BEGINNER))
      {
        HotColdClue.LEAGUE_TUTOR_BEGINNER_CLUE.reset();
        return HotColdClue.LEAGUE_TUTOR_BEGINNER_CLUE;
      }
      if ((clueItemId == ItemID.TRAIL_CLUE_MASTER))
      {
        HotColdClue.LEAGUE_TUTOR_MASTER_CLUE.reset();
        return HotColdClue.LEAGUE_TUTOR_MASTER_CLUE;
      }
    }
    return null;
  }

  getLocation(plugin) {
    return this.location;
  }

  getLocations(plugin) {
    if ((this.hotColdSolver.getLastWorldPoint() == null))
    {
      return [this.npcLocation];
    }
    else
    {
      return this.hotColdSolver.getPossibleLocations().stream().map(__mref(HotColdLocation, "getWorldPoint")).toArray(__mref(WorldPoint, "new"));
    }
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Hot/Cold Clue").build());
    if (((this.hotColdSolver.getLastWorldPoint() == null) && (this.location == null)))
    {
      if ((getNpc() != null))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("NPC:").build());
        panelComponent.getChildren().add(LineComponent.builder().left(getNpc()).leftColor(TITLED_CONTENT_COLOR).build());
      }
      panelComponent.getChildren().add(LineComponent.builder().left("Solution:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(getSolution()).leftColor(TITLED_CONTENT_COLOR).build());
    }
    else
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Possible locations:").build());
      let locationCounts = new EnumMap((HotColdArea).class);
      let digLocations = this.hotColdSolver.getPossibleLocations();
      for (const hotColdLocation of digLocations)
      {
        let hotColdArea = hotColdLocation.getHotColdArea();
        if (locationCounts.containsKey(hotColdArea))
        {
          locationCounts.put(hotColdArea, (locationCounts.get_(hotColdArea) + 1));
        }
        else
        {
          locationCounts.put(hotColdArea, 1);
        }
      }
      if ((digLocations.size() > 10))
      {
        for (const area of locationCounts.keySet())
        {
          panelComponent.getChildren().add(LineComponent.builder().left(area.getName()).right(Integer.toString(locationCounts.get_(area))).build());
        }
      }
      else
      {
        for (const area of locationCounts.keySet())
        {
          panelComponent.getChildren().add(LineComponent.builder().left((area.getName() + 58)).build());
          for (const hotColdLocation of digLocations)
          {
            if ((hotColdLocation.getHotColdArea() == area))
            {
              panelComponent.getChildren().add(LineComponent.builder().left(("- " + hotColdLocation.getArea())).leftColor(Color.LIGHT_GRAY).build());
              if (((digLocations.size() <= 5) && (hotColdLocation.getEnemy() != null)))
              {
                panelComponent.getChildren().add(LineComponent.builder().left(hotColdLocation.getEnemy().getText()).leftColor(Color.YELLOW).build());
              }
            }
          }
        }
      }
    }
  }

  makeWorldOverlayHint(graphics, plugin) {
    if ((this.location != null))
    {
      let localLocation = LocalPoint.fromWorld(plugin.getClient(), this.getLocation());
      if ((localLocation != null))
      {
        OverlayUtil.renderTileOverlay(plugin.getClient(), graphics, localLocation, plugin.getSpadeImage(), Color.ORANGE);
      }
      return;
    }
    if (((this.hotColdSolver.getLastWorldPoint() == null) && (plugin.getNpcsToMark() != null)))
    {
      for (const npcToMark of plugin.getNpcsToMark())
      {
        OverlayUtil.renderActorOverlayImage(graphics, npcToMark, plugin.getClueScrollImage(), Color.ORANGE, IMAGE_Z_OFFSET);
      }
    }
    let digLocations = this.hotColdSolver.getPossibleLocations();
    if ((digLocations.size() < 10))
    {
      for (const hotColdLocation of digLocations)
      {
        let wp = hotColdLocation.getWorldPoint();
        let localLocation = LocalPoint.fromWorld(plugin.getClient(), wp.getX(), wp.getY());
        if ((localLocation == null))
        {
          return;
        }
        OverlayUtil.renderTileOverlay(plugin.getClient(), graphics, localLocation, plugin.getSpadeImage(), Color.ORANGE);
      }
    }
  }

  update(message, plugin) {
    let temperatureSet;
    (temperatureSet = (this.isBeginner() ? HotColdTemperature.BEGINNER_HOT_COLD_TEMPERATURES : HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES));
    let temperature = HotColdTemperature.getFromTemperatureSet(temperatureSet, message);
    if ((temperature == null))
    {
      return false;
    }
    let localWorld = WorldPoint.getMirrorPoint(plugin.getClient().getLocalPlayer().getWorldLocation(), true);
    if (((this.isBeginner() && (temperature == HotColdTemperature.BEGINNER_VISIBLY_SHAKING)) || ((!this.isBeginner()) && (temperature == HotColdTemperature.MASTER_VISIBLY_SHAKING))))
    {
      this.markFinalSpot(localWorld);
    }
    else
    {
      (this.location = null);
    }
    let temperatureChange = HotColdTemperatureChange.of_(message);
    this.hotColdSolver.signal(localWorld, temperature, temperatureChange);
    return true;
  }

  reset() {
    (this.location = null);
    this.initializeSolver();
  }

  initializeSolver() {
    let locations = Arrays.stream(HotColdLocation.values()).filter((l) => (l.isBeginnerClue() == this.isBeginner())).collect(Collectors.toSet());
    (this.hotColdSolver = new HotColdSolver(locations));
  }

  markFinalSpot(wp) {
    (this.location = wp);
  }

  getNpcs(plugin) {
    return [this.npc];
  }

}

