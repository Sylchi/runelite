import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { LocationClueScroll } from './LocationClueScroll.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { OverlayUtil } from '../../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingClue extends ClueScroll {
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!FairyRingClue.__f_CLUES_done) { FairyRingClue.__f_CLUES_done = true; FairyRingClue.__f_CLUES = ImmutableList.of_(new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY002, "A I R 2 3 3 1", new WorldPoint(2702, 3246, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY001, "A I Q 0 4 4 0", new WorldPoint(3000, 3110, 0)), new FairyRingClue(ItemID.TRAIL_HARD_FAIRY_VM01, "A J P 3 0 1 5", new WorldPoint(1646, 3012, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY003, "A L P 1 1 4 0", new WorldPoint(2504, 3633, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY006, "B L P 6 2 0 0", new WorldPoint(2439, 5132, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY005, "B J R 1 1 2 3", new WorldPoint(2648, 4729, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY004, "B I P 7 0 1 3", new WorldPoint(3407, 3330, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY010, "C I S 0 0 0 9", new WorldPoint(1630, 3868, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY007, "C K P 0 2 2 4", new WorldPoint(2073, 4846, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY008, "D I P 8 5 1 1", new WorldPoint(3041, 4770, 0)), new FairyRingClue(ItemID.TRAIL_CLUE_HARD_FAIRY009, "D K S 2 3 1 0", new WorldPoint(2747, 3720, 0))); }
    return FairyRingClue.__f_CLUES;
  }
  static set CLUES(v) { FairyRingClue.__f_CLUES = v; FairyRingClue.__f_CLUES_done = true; }
  itemId = 0;
  text;
  location;

  static __fieldAnns = {
    itemId: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    text: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    3: [{ type: "int" }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(itemId, text, location) {
    super(...arguments);
    (this.itemId = itemId);
    (this.text = text);
    (this.location = location);
    setRequiresSpade(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRingClue.__clinitDone) return;
    FairyRingClue.__clinitDone = true;
  }

  getLocation(plugin) {
    return this.location;
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.getChildren().add(TitleComponent.builder().text("Fairy Ring Clue").build());
    panelComponent.getChildren().add(LineComponent.builder().left("Code:").build());
    panelComponent.getChildren().add(LineComponent.builder().left(getText().substring(0, 5)).leftColor(TITLED_CONTENT_COLOR).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Travel to the fairy ring to see where to dig.").build());
    renderOverlayNote(panelComponent, plugin);
  }

  makeWorldOverlayHint(graphics, plugin) {
    let localLocation = LocalPoint.fromWorld(plugin.getClient(), this.getLocation(plugin));
    if ((localLocation == null))
    {
      return;
    }
    OverlayUtil.renderTileOverlay(plugin.getClient(), graphics, localLocation, plugin.getSpadeImage(), Color.ORANGE);
  }

  static forItemId(itemId) {
    FairyRingClue.__clinit();
    for (const clue of FairyRingClue.CLUES)
    {
      if ((clue.itemId == itemId))
      {
        return clue;
      }
    }
    return null;
  }

  getConfigKeys() {
    return [__hash(this.text)];
  }

  static forText(text) {
    FairyRingClue.__clinit();
    for (const clue of FairyRingClue.CLUES)
    {
      if (__eqIgnoreCase(clue.text, text))
      {
        return clue;
      }
    }
    return null;
  }

}

