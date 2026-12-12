import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { ClueScroll } from './clues/ClueScroll.js';
import { EmoteClue } from './clues/EmoteClue.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollWorldOverlay extends Overlay {
  static __f_IMAGE_Z_OFFSET_done = false;
  static get IMAGE_Z_OFFSET() {
    if (!ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET_done) { ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET_done = true; ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET = 30; }
    return ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET;
  }
  static set IMAGE_Z_OFFSET(v) { ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET = v; ClueScrollWorldOverlay.__f_IMAGE_Z_OFFSET_done = true; }
  static __f_CLICKBOX_BORDER_COLOR_done = false;
  static get CLICKBOX_BORDER_COLOR() {
    if (!ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR_done) { ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR_done = true; ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR = Color.ORANGE; }
    return ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR;
  }
  static set CLICKBOX_BORDER_COLOR(v) { ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR = v; ClueScrollWorldOverlay.__f_CLICKBOX_BORDER_COLOR_done = true; }
  static __f_CLICKBOX_HOVER_BORDER_COLOR_done = false;
  static get CLICKBOX_HOVER_BORDER_COLOR() {
    if (!ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR_done) { ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR_done = true; ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR = ClueScrollWorldOverlay.CLICKBOX_BORDER_COLOR.darker(); }
    return ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR;
  }
  static set CLICKBOX_HOVER_BORDER_COLOR(v) { ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR = v; ClueScrollWorldOverlay.__f_CLICKBOX_HOVER_BORDER_COLOR_done = true; }
  static __f_CLICKBOX_FILL_COLOR_done = false;
  static get CLICKBOX_FILL_COLOR() {
    if (!ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR_done) { ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR_done = true; ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR = new Color(0, 255, 0, 20); }
    return ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR;
  }
  static set CLICKBOX_FILL_COLOR(v) { ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR = v; ClueScrollWorldOverlay.__f_CLICKBOX_FILL_COLOR_done = true; }
  plugin;

  static __ctorParams = {
    1: [{ type: "ClueScrollPlugin", ctor: () => ClueScrollPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollWorldOverlay.__clinitDone) return;
    ClueScrollWorldOverlay.__clinitDone = true;
  }

  render(graphics) {
    let clue = this.plugin.getClue();
    if ((clue != null))
    {
      clue.makeWorldOverlayHint(graphics, this.plugin);
    }
    let activeSTASHClue = this.plugin.getActiveSTASHClue();
    if (((activeSTASHClue != null) && (activeSTASHClue != clue)))
    {
      activeSTASHClue.makeSTASHOverlay(graphics, this.plugin);
    }
    return null;
  }

}

export const CLICKBOX_BORDER_COLOR = ClueScrollWorldOverlay.CLICKBOX_BORDER_COLOR;
export const CLICKBOX_FILL_COLOR = ClueScrollWorldOverlay.CLICKBOX_FILL_COLOR;
export const CLICKBOX_HOVER_BORDER_COLOR = ClueScrollWorldOverlay.CLICKBOX_HOVER_BORDER_COLOR;
export const IMAGE_Z_OFFSET = ClueScrollWorldOverlay.IMAGE_Z_OFFSET;

