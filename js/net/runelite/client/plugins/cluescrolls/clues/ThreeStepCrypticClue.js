import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClueScroll } from './ClueScroll.js';
import { CrypticClue } from './CrypticClue.js';
import { LocationsClueScroll } from './LocationsClueScroll.js';
import { NpcClueScroll } from './NpcClueScroll.js';
import { ObjectClueScroll } from './ObjectClueScroll.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../../tools/runtime/java/util/Objects.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { TitleComponent } from '../../../ui/overlay/components/TitleComponent.js';
import { Text } from '../../../util/Text.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ThreeStepCrypticClue extends ClueScroll {
  clueSteps;
  text;

  getClueSteps() {
    return this.clueSteps;
  }

  setClueSteps(v) {
    this.clueSteps = v;
  }

  getText() {
    return this.text;
  }

  setText(v) {
    this.text = v;
  }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ThreeStepCrypticClue.__clinitDone) return;
    ThreeStepCrypticClue.__clinitDone = true;
  }

  static forText(plainText, text) {
    ThreeStepCrypticClue.__clinit();
    let split = text.split("<br>\\s*<br>");
    let steps = new ArrayList(split.length);
    for (const part of split)
    {
      let isDone = part.contains("<str>");
      let rawText = Text.sanitizeMultilineText(part);
      for (const clue of CrypticClue.CLUES)
      {
        if ((!__eqIgnoreCase(rawText, clue.getText())))
        {
          continue;
        }
        steps.add(new AbstractMap.SimpleEntry(clue, isDone));
        break;
      }
    }
    if ((__isEmpty(steps) || (steps.size() < 3)))
    {
      return null;
    }
    return new ThreeStepCrypticClue(steps, plainText);
  }

  makeOverlayHint(panelComponent, plugin) {
    panelComponent.setPreferredSize(new Dimension(200, 0));
    for (let i = 0; (i < this.clueSteps.size()); (i++))
    {
      let e = this.clueSteps.get_(i);
      if ((!e.getValue()))
      {
        let c = e.getKey();
        panelComponent.getChildren().add(TitleComponent.builder().text(("Cryptic Clue #" + (i + 1))).build());
        panelComponent.getChildren().add(LineComponent.builder().left("Solution:").build());
        panelComponent.getChildren().add(LineComponent.builder().left(c.getSolution(plugin)).leftColor(TITLED_CONTENT_COLOR).build());
        c.renderOverlayNote(panelComponent, plugin);
      }
    }
  }

  makeWorldOverlayHint(graphics, plugin) {
    for (const e of this.clueSteps)
    {
      if ((!e.getValue()))
      {
        e.getKey().makeWorldOverlayHint(graphics, plugin);
      }
    }
  }

  update(containerId, itemContainer) {
    if ((containerId == InventoryID.INV))
    {
      return ((this.checkForPart(itemContainer, ItemID.TRAIL_MASTER_PART1, 0) || this.checkForPart(itemContainer, ItemID.TRAIL_MASTER_PART2, 1)) || this.checkForPart(itemContainer, ItemID.TRAIL_MASTER_PART3, 2));
    }
    return false;
  }

  checkForPart(itemContainer, clueScrollPart, index) {
    if (itemContainer.contains(clueScrollPart))
    {
      let entry = this.clueSteps.get_(index);
      if ((!entry.getValue()))
      {
        entry.setValue(true);
        return true;
      }
    }
    return false;
  }

  reset() {
    for (const clueStep of this.clueSteps)
    {
      clueStep.setValue(false);
    }
  }

  getLocation(plugin) {
    return null;
  }

  getLocations(plugin) {
    return this.clueSteps.stream().filter((s) => (!s.getValue())).map((s) => s.getKey().getLocation(plugin)).filter(__mref(Objects, "nonNull")).toArray(__mref(WorldPoint, "new"));
  }

  getNpcs(plugin) {
    return this.clueSteps.stream().filter((s) => (!s.getValue())).map((s) => s.getKey().getNpc(plugin)).toArray(__mref(String, "new"));
  }

  getObjectIds() {
    return this.clueSteps.stream().filter((s) => (!s.getValue())).mapToInt((s) => s.getKey().getObjectId()).toArray();
  }

  getConfigKeys() {
    return this.clueSteps.stream().map(__mref(Map.Entry, "getKey")).flatMapToInt((c) => Arrays.stream(c.getConfigKeys())).toArray();
  }

}

