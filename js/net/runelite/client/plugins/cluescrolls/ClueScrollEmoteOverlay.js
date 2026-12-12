import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClueScroll } from './clues/ClueScroll.js';
import { EmoteClue } from './clues/EmoteClue.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollEmoteOverlay extends Overlay {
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
    if (ClueScrollEmoteOverlay.__clinitDone) return;
    ClueScrollEmoteOverlay.__clinitDone = true;
  }

  render(graphics) {
    let clue = this.plugin.getClue();
    if ((!(clue instanceof EmoteClue)))
    {
      (this.hasScrolled = false);
      return null;
    }
    let emoteClue = clue;
    if ((!emoteClue.getFirstEmote().hasSprite()))
    {
      return null;
    }
    let emoteContainer = this.client.getWidget(InterfaceID.Emote.CONTENTS);
    if (((emoteContainer == null) || emoteContainer.isHidden()))
    {
      return null;
    }
    let emoteWindow = this.client.getWidget(InterfaceID.Emote.UNIVERSE);
    if ((emoteWindow == null))
    {
      return null;
    }
    let firstEmoteWidget = null;
    let secondEmoteWidget = null;
    for (const emoteWidget of emoteContainer.getDynamicChildren())
    {
      if ((emoteWidget.getSpriteId() == emoteClue.getFirstEmote().getSpriteId()))
      {
        (firstEmoteWidget = emoteWidget);
        this.plugin.highlightWidget(graphics, emoteWidget, emoteWindow, null, ((emoteClue.getSecondEmote() != null) ? "1st" : null));
      }
      else
      if (((emoteClue.getSecondEmote() != null) && (emoteWidget.getSpriteId() == emoteClue.getSecondEmote().getSpriteId())))
      {
        (secondEmoteWidget = emoteWidget);
        this.plugin.highlightWidget(graphics, emoteWidget, emoteWindow, null, "2nd");
      }
    }
    if ((!this.hasScrolled))
    {
      (this.hasScrolled = true);
      this.plugin.scrollToWidget(InterfaceID.Emote.SCROLLABLE, InterfaceID.Emote.SCROLLBAR, firstEmoteWidget, secondEmoteWidget);
    }
    return null;
  }

}

