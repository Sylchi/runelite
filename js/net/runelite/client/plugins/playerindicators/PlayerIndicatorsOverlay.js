import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PlayerNameLocation } from './PlayerNameLocation.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { FriendsChatRank } from '../../../api/FriendsChatRank.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { PlayerIndicatorsService } from './PlayerIndicatorsService.js';

export class PlayerIndicatorsOverlay extends Overlay {
  static __f_ACTOR_OVERHEAD_TEXT_MARGIN_done = false;
  static get ACTOR_OVERHEAD_TEXT_MARGIN() {
    if (!PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN_done) { PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN_done = true; PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN = 40; }
    return PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN;
  }
  static set ACTOR_OVERHEAD_TEXT_MARGIN(v) { PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN = v; PlayerIndicatorsOverlay.__f_ACTOR_OVERHEAD_TEXT_MARGIN_done = true; }
  static __f_ACTOR_HORIZONTAL_TEXT_MARGIN_done = false;
  static get ACTOR_HORIZONTAL_TEXT_MARGIN() {
    if (!PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN_done) { PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN_done = true; PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN = 10; }
    return PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN;
  }
  static set ACTOR_HORIZONTAL_TEXT_MARGIN(v) { PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN = v; PlayerIndicatorsOverlay.__f_ACTOR_HORIZONTAL_TEXT_MARGIN_done = true; }
  playerIndicatorsService;
  config;
  chatIconManager;

  static __ctorParams = {
    3: [{ type: "PlayerIndicatorsConfig", ctor: () => PlayerIndicatorsConfig }, { type: "PlayerIndicatorsService", ctor: () => PlayerIndicatorsService }, { type: "ChatIconManager", ctor: () => ChatIconManager }],
  };

  constructor(config, playerIndicatorsService, chatIconManager) {
    super(...arguments);
    (this.config = config);
    (this.playerIndicatorsService = playerIndicatorsService);
    (this.chatIconManager = chatIconManager);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsOverlay.__clinitDone) return;
    PlayerIndicatorsOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.playerIndicatorsService.forEachPlayer((player, decorations) => this.renderPlayerOverlay(graphics, player, decorations));
    return null;
  }

  renderPlayerOverlay(graphics, actor, decorations) {
    let drawPlayerNamesConfig = this.config.playerNamePosition();
    if ((drawPlayerNamesConfig == PlayerNameLocation.DISABLED))
    {
      return;
    }
    let zOffset;
    switch (drawPlayerNamesConfig) {
      case (typeof MODEL_CENTER === 'undefined' ? null : MODEL_CENTER):
      case (typeof MODEL_RIGHT === 'undefined' ? null : MODEL_RIGHT):
      default:
    }
    let name = Text.sanitize(actor.getName());
    let textLocation = actor.getCanvasTextLocation(graphics, name, zOffset);
    if ((drawPlayerNamesConfig == PlayerNameLocation.MODEL_RIGHT))
    {
      (textLocation = actor.getCanvasTextLocation(graphics, "", zOffset));
      if ((textLocation == null))
      {
        return;
      }
      (textLocation = new Point((textLocation.getX() + PlayerIndicatorsOverlay.ACTOR_HORIZONTAL_TEXT_MARGIN), textLocation.getY()));
    }
    if ((textLocation == null))
    {
      return;
    }
    let rankImage = null;
    if (((decorations.getFriendsChatRank() != null) && this.config.showFriendsChatRanks()))
    {
      if ((decorations.getFriendsChatRank() != FriendsChatRank.UNRANKED))
      {
        (rankImage = this.chatIconManager.getRankImage(decorations.getFriendsChatRank()));
      }
    }
    else
    if (((decorations.getClanTitle() != null) && this.config.showClanChatRanks()))
    {
      (rankImage = this.chatIconManager.getRankImage(decorations.getClanTitle()));
    }
    if ((rankImage != null))
    {
      let imageWidth = rankImage.getWidth();
      let imageTextMargin;
      let imageNegativeMargin;
      if ((drawPlayerNamesConfig == PlayerNameLocation.MODEL_RIGHT))
      {
        (imageTextMargin = imageWidth);
        (imageNegativeMargin = 0);
      }
      else
      {
        (imageTextMargin = (Math.trunc(imageWidth / 2)));
        (imageNegativeMargin = (Math.trunc(imageWidth / 2)));
      }
      let textHeight = (graphics.getFontMetrics().getHeight() - graphics.getFontMetrics().getMaxDescent());
      let imageLocation = new Point(((textLocation.getX() - imageNegativeMargin) - 1), ((textLocation.getY() - (Math.trunc(textHeight / 2))) - (Math.trunc(rankImage.getHeight() / 2))));
      OverlayUtil.renderImageLocation(graphics, imageLocation, rankImage);
      (textLocation = new Point((textLocation.getX() + imageTextMargin), textLocation.getY()));
    }
    OverlayUtil.renderTextLocation(graphics, textLocation, name, decorations.getColor());
  }

}

