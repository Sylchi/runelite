import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Point } from '../../../api/Point.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { HighlightedNpc } from './HighlightedNpc.js';

export class NpcMinimapOverlay extends Overlay {
  highlightedNpcs;

  static __ctorParams = {
    1: [{ type: "Map" }],
  };

  constructor(highlightedNpcs) {
    super(...arguments);
    (this.highlightedNpcs = highlightedNpcs);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcMinimapOverlay.__clinitDone) return;
    NpcMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    for (const highlightedNpc of this.highlightedNpcs.values())
    {
      this.renderNpcOverlay(graphics, highlightedNpc);
    }
    return null;
  }

  renderNpcOverlay(graphics, highlightedNpc) {
    let actor = highlightedNpc.getNpc();
    let npcComposition = actor.getTransformedComposition();
    if (((npcComposition == null) || (!npcComposition.isInteractible())))
    {
      return;
    }
    let render = highlightedNpc.getRender();
    if (((render != null) && (!render.test(actor))))
    {
      return;
    }
    let minimapLocation = actor.getMinimapLocation();
    if ((minimapLocation != null))
    {
      let color = highlightedNpc.getHighlightColor();
      OverlayUtil.renderMinimapLocation(graphics, minimapLocation, color);
      if ((highlightedNpc.isNameOnMinimap() && (actor.getName() != null)))
      {
        let name = Text.removeTags(actor.getName());
        OverlayUtil.renderTextLocation(graphics, minimapLocation, name, color);
      }
    }
  }

}

