import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { LocationClueScroll } from './LocationClueScroll.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { NPC } from '../../../../api/NPC.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { IMAGE_Z_OFFSET } from '../ClueScrollWorldOverlay.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MusicClue extends ClueScroll {
  static __f_LOCATION_done = false;
  static get LOCATION() {
    if (!MusicClue.__f_LOCATION_done) { MusicClue.__f_LOCATION_done = true; MusicClue.__f_LOCATION = new WorldPoint(2990, 3384, 0); }
    return MusicClue.__f_LOCATION;
  }
  static set LOCATION(v) { MusicClue.__f_LOCATION = v; MusicClue.__f_LOCATION_done = true; }
  static __f_CECILIA_done = false;
  static get CECILIA() {
    if (!MusicClue.__f_CECILIA_done) { MusicClue.__f_CECILIA_done = true; MusicClue.__f_CECILIA = "Cecilia"; }
    return MusicClue.__f_CECILIA;
  }
  static set CECILIA(v) { MusicClue.__f_CECILIA = v; MusicClue.__f_CECILIA_done = true; }
  static __f_SONG_PATTERN_done = false;
  static get SONG_PATTERN() {
    if (!MusicClue.__f_SONG_PATTERN_done) { MusicClue.__f_SONG_PATTERN_done = true; MusicClue.__f_SONG_PATTERN = Pattern.compile("<col=ffffff>([A-Za-z !&',.]+)</col>"); }
    return MusicClue.__f_SONG_PATTERN;
  }
  static set SONG_PATTERN(v) { MusicClue.__f_SONG_PATTERN = v; MusicClue.__f_SONG_PATTERN_done = true; }
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!MusicClue.__f_CLUES_done) { MusicClue.__f_CLUES_done = true; MusicClue.__f_CLUES = ImmutableList.of_(new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC001, "Vision"), new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC002, "The Forlorn Homestead"), new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC003, "Tiptoe"), new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC004, "Rugged Terrain"), new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC005, "On the Shore"), new MusicClue(ItemID.TRAIL_CLUE_EASY_MUSIC006, "Alone"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC001, "Karamja Jam"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC002, "Faerie"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC003, "Forgotten"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC004, "Catch Me If You Can"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC005, "Cave of Beasts"), new MusicClue(ItemID.TRAIL_CLUE_MEDIUM_MUSIC006, "Devils May Care"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC001, "Scorpia Dances"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC002, "Complication"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC003, "Subterranea"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC004, "Little Cave of Horrors"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC005, "Roc and Roll"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC006, "La Mort"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC007, "Fossilised"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC008, "Hells Bells"), new MusicClue(ItemID.TRAIL_CLUE_HARD_MUSIC009, "Regal Pomp"), new MusicClue(ItemID.TRAIL_HARD_MUSIC_VM01, "The Moons of Ruin"), new MusicClue(ItemID.TRAIL_CLUE_ELITE_MUSIC001, "Lament for the Hallowed"), new MusicClue(ItemID.TRAIL_CLUE_ELITE_MUSIC002, "The Pharaoh")); }
    return MusicClue.__f_CLUES;
  }
  static set CLUES(v) { MusicClue.__f_CLUES = v; MusicClue.__f_CLUES_done = true; }
  itemId = 0;
  song;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getSong() {
    return this.song;
  }

  setSong(v) {
    this.song = v;
  }

  constructor(a0, a1) {
    super(...arguments);
    this.itemId = a0;
    this.song = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MusicClue.__clinitDone) return;
    MusicClue.__clinitDone = true;
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Music Clue").build());
    panelComponent.getChildren().add(LineComponent.builder().left("NPC:").build());
    panelComponent.getChildren().add(LineComponent.builder().left(MusicClue.CECILIA).leftColor(TITLED_CONTENT_COLOR).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Location:").build());
    panelComponent.getChildren().add(LineComponent.builder().left("Falador Park").leftColor(TITLED_CONTENT_COLOR).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Song:").build());
    panelComponent.getChildren().add(LineComponent.builder().left(this.song).leftColor(TITLED_CONTENT_COLOR).build());
  }

  makeWorldOverlayHint(graphics, plugin) {
    if ((!MusicClue.LOCATION.isInScene(plugin.getClient())))
    {
      return;
    }
    for (const npc of plugin.getNpcsToMark())
    {
      OverlayUtil.renderActorOverlayImage(graphics, npc, plugin.getClueScrollImage(), Color.ORANGE, IMAGE_Z_OFFSET);
    }
  }

  static forItemId(itemId) {
    MusicClue.__clinit();
    for (const clue of MusicClue.CLUES)
    {
      if ((clue.itemId == itemId))
      {
        return clue;
      }
    }
    return null;
  }

  static forSong(song) {
    MusicClue.__clinit();
    for (const clue of MusicClue.CLUES)
    {
      if (__eq(clue.song, song))
      {
        return clue;
      }
    }
    return null;
  }

  getNpcs(plugin) {
    return [MusicClue.CECILIA];
  }

  static forText(text) {
    MusicClue.__clinit();
    let m = MusicClue.SONG_PATTERN.matcher(text);
    if (m.find())
    {
      let song = m.group(1);
      let clue = MusicClue.forSong(song);
      if ((clue != null))
      {
        return clue;
      }
      else
      {
        return new MusicClue((-1), song);
      }
    }
    return null;
  }

  getLocation(plugin) {
    return MusicClue.LOCATION;
  }

}

