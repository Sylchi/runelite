import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ModelOutlineRenderer } from '../../ui/overlay/outline/ModelOutlineRenderer.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { HighlightedNpc } from './HighlightedNpc.js';

export class NpcOverlay extends Overlay {
  client;
  modelOutlineRenderer;
  highlightedNpcs;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "ModelOutlineRenderer", ctor: () => ModelOutlineRenderer }, { type: "Map" }],
  };

  constructor(client, modelOutlineRenderer, highlightedNpcs) {
    super(...arguments);
    (this.client = client);
    (this.modelOutlineRenderer = modelOutlineRenderer);
    (this.highlightedNpcs = highlightedNpcs);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcOverlay.__clinitDone) return;
    NpcOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.client.getVarbitValue(VarbitID.CUTSCENE_STATUS) == 1))
    {
      return null;
    }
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
    let borderColor = highlightedNpc.getHighlightColor();
    let borderWidth = highlightedNpc.getBorderWidth();
    let fillColor = highlightedNpc.getFillColor();
    if (highlightedNpc.isHull())
    {
      let objectClickbox = actor.getConvexHull();
      this.renderPoly(graphics, borderColor, borderWidth, fillColor, objectClickbox);
    }
    if (highlightedNpc.isTile())
    {
      let tilePoly = actor.getCanvasTilePoly();
      this.renderPoly(graphics, borderColor, borderWidth, fillColor, tilePoly);
    }
    if (highlightedNpc.isTrueTile())
    {
      let lp = LocalPoint.fromWorld(this.client, actor.getWorldLocation());
      if ((lp != null))
      {
        let size = npcComposition.getSize();
        let centerLp = lp.plus((Math.trunc((Perspective.LOCAL_TILE_SIZE * (size - 1)) / 2)), (Math.trunc((Perspective.LOCAL_TILE_SIZE * (size - 1)) / 2)));
        let tilePoly = Perspective.getCanvasTileAreaPoly(this.client, centerLp, size);
        this.renderPoly(graphics, borderColor, borderWidth, fillColor, tilePoly);
      }
    }
    if (highlightedNpc.isSwTile())
    {
      let size = npcComposition.getSize();
      let lp = actor.getLocalLocation().plus((-(Math.trunc(((size - 1) * Perspective.LOCAL_TILE_SIZE) / 2))), (-(Math.trunc(((size - 1) * Perspective.LOCAL_TILE_SIZE) / 2))));
      let southWestTilePoly = Perspective.getCanvasTilePoly(this.client, lp);
      this.renderPoly(graphics, borderColor, borderWidth, fillColor, southWestTilePoly);
    }
    if (highlightedNpc.isSwTrueTile())
    {
      let lp = LocalPoint.fromWorld(this.client, actor.getWorldLocation());
      if ((lp != null))
      {
        let tilePoly = Perspective.getCanvasTilePoly(this.client, lp);
        this.renderPoly(graphics, borderColor, borderWidth, fillColor, tilePoly);
      }
    }
    if (highlightedNpc.isOutline())
    {
      this.modelOutlineRenderer.drawOutline(actor, ((highlightedNpc.getBorderWidth()) | 0), borderColor, highlightedNpc.getOutlineFeather());
    }
    if ((highlightedNpc.isName() && (actor.getName() != null)))
    {
      let npcName = Text.removeTags(actor.getName());
      let textLocation = actor.getCanvasTextLocation(graphics, npcName, (actor.getLogicalHeight() + 40));
      if ((textLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, textLocation, npcName, borderColor);
      }
    }
  }

  renderPoly(graphics, borderColor, borderWidth, fillColor, polygon) {
    if ((polygon != null))
    {
      graphics.setColor(borderColor);
      graphics.setStroke(new BasicStroke(borderWidth));
      graphics.draw(polygon);
      graphics.setColor(fillColor);
      graphics.fill(polygon);
    }
  }

}

