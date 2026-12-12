import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClueScroll } from './clues/ClueScroll.js';
import { MusicClue } from './clues/MusicClue.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollMusicOverlay extends Overlay {
  static __f_PADDING_done = false;
  static get PADDING() {
    if (!ClueScrollMusicOverlay.__f_PADDING_done) { ClueScrollMusicOverlay.__f_PADDING_done = true; ClueScrollMusicOverlay.__f_PADDING = new Rectangle(2, 1, 0, 1); }
    return ClueScrollMusicOverlay.__f_PADDING;
  }
  static set PADDING(v) { ClueScrollMusicOverlay.__f_PADDING = v; ClueScrollMusicOverlay.__f_PADDING_done = true; }
  plugin;
  client;
  hasScrolled;

  static __ctorParams = {
    2: [{ type: "ClueScrollPlugin", ctor: () => ClueScrollPlugin }, { type: "Client" }],
  };

  constructor(plugin, client) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.plugin = plugin);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollMusicOverlay.__clinitDone) return;
    ClueScrollMusicOverlay.__clinitDone = true;
  }

  render(graphics) {
    let clue = this.plugin.getClue();
    if ((!(clue instanceof MusicClue)))
    {
      (this.hasScrolled = false);
      return null;
    }
    let musicClue = clue;
    let musicContainer = this.client.getWidget(InterfaceID.Music.UNIVERSE);
    if (((musicContainer == null) || musicContainer.isHidden()))
    {
      return null;
    }
    let trackList = this.client.getWidget(InterfaceID.Music.JUKEBOX);
    let trackToFind = musicClue.getSong();
    let found = null;
    if ((trackList == null))
    {
      return null;
    }
    for (const track of trackList.getDynamicChildren())
    {
      if (__eq(track.getText(), trackToFind))
      {
        (found = track);
        break;
      }
    }
    if ((found == null))
    {
      return null;
    }
    if ((!this.hasScrolled))
    {
      (this.hasScrolled = true);
      this.plugin.scrollToWidget(InterfaceID.Music.SCROLLABLE, InterfaceID.Music.SCROLLBAR, found);
    }
    this.plugin.highlightWidget(graphics, found, trackList, ClueScrollMusicOverlay.PADDING, null);
    return null;
  }

}

