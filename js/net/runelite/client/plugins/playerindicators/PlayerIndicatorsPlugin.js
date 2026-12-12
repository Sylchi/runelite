import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatRank } from '../../../api/FriendsChatRank.js';
import { UNRANKED } from '../../../api/FriendsChatRank.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { ITEM_USE_ON_PLAYER } from '../../../api/MenuAction.js';
import { PLAYER_EIGHTH_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_FIFTH_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_FIRST_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_FOURTH_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_SECOND_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_SEVENTH_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_SIXTH_OPTION } from '../../../api/MenuAction.js';
import { PLAYER_THIRD_OPTION } from '../../../api/MenuAction.js';
import { RUNELITE_PLAYER } from '../../../api/MenuAction.js';
import { WALK } from '../../../api/MenuAction.js';
import { WIDGET_TARGET_ON_PLAYER } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerIndicatorsMinimapOverlay } from './PlayerIndicatorsMinimapOverlay.js';
import { PlayerIndicatorsOverlay } from './PlayerIndicatorsOverlay.js';
import { PlayerIndicatorsService } from './PlayerIndicatorsService.js';
import { PlayerIndicatorsTileOverlay } from './PlayerIndicatorsTileOverlay.js';

export class PlayerIndicatorsPlugin extends Plugin {
  static __f_TRADING_WITH_TEXT_done = false;
  static get TRADING_WITH_TEXT() {
    if (!PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT_done) { PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT_done = true; PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT = "Trading with: "; }
    return PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT;
  }
  static set TRADING_WITH_TEXT(v) { PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT = v; PlayerIndicatorsPlugin.__f_TRADING_WITH_TEXT_done = true; }
  overlayManager;
  config;
  playerIndicatorsOverlay;
  playerIndicatorsTileOverlay;
  playerIndicatorsMinimapOverlay;
  playerIndicatorsService;
  client;
  chatIconManager;
  clientThread;
  configManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "PlayerIndicatorsConfig", anns: ["Inject"] },
    playerIndicatorsOverlay: { type: "PlayerIndicatorsOverlay", anns: ["Inject"], ctor: () => PlayerIndicatorsOverlay },
    playerIndicatorsTileOverlay: { type: "PlayerIndicatorsTileOverlay", anns: ["Inject"], ctor: () => PlayerIndicatorsTileOverlay },
    playerIndicatorsMinimapOverlay: { type: "PlayerIndicatorsMinimapOverlay", anns: ["Inject"], ctor: () => PlayerIndicatorsMinimapOverlay },
    playerIndicatorsService: { type: "PlayerIndicatorsService", anns: ["Inject"], ctor: () => PlayerIndicatorsService },
    client: { type: "Client", anns: ["Inject"] },
    chatIconManager: { type: "ChatIconManager", anns: ["Inject"], ctor: () => ChatIconManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsPlugin.__clinitDone) return;
    PlayerIndicatorsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((PlayerIndicatorsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.playerIndicatorsOverlay);
    this.overlayManager.add(this.playerIndicatorsTileOverlay);
    this.overlayManager.add(this.playerIndicatorsMinimapOverlay);
    this.migrate();
  }

  shutDown() {
    this.overlayManager.remove(this.playerIndicatorsOverlay);
    this.overlayManager.remove(this.playerIndicatorsTileOverlay);
    this.overlayManager.remove(this.playerIndicatorsMinimapOverlay);
  }

  onProfileChanged(profileChanged) {
    this.migrate();
  }

  migrate() {
    let keys = ["drawOwnName", "highlightSelf", "drawPartyMembers", "highlightPartyMembers", "drawFriendNames", "highlightFriends", "drawClanMemberNames", "highlightFriendsChat", "drawTeamMemberNames", "highlightTeamMembers", "drawClanChatMemberNames", "highlightClanMembers", "drawNonClanMemberNames", "highlightOthers"];
    let disableOutsidePvP = this.configManager.getConfiguration(PlayerIndicatorsConfig.GROUP, "disableOutsidePvP", (Boolean).class);
    if ((disableOutsidePvP != null))
    {
      this.configManager.unsetConfiguration(PlayerIndicatorsConfig.GROUP, "disableOutsidePvP");
      for (let i = 0; (i < keys.length); (i += 2))
      {
        let old = keys[i];
        let new_ = keys[(i + 1)];
        let value_ = this.configManager.getConfiguration(PlayerIndicatorsConfig.GROUP, old, (Boolean).class);
        if ((value_ != null))
        {
          let newSetting;
          if ((disableOutsidePvP && value_))
          {
            (newSetting = PlayerIndicatorsConfig.HighlightSetting.PVP);
          }
          else
          if (value_)
          {
            (newSetting = PlayerIndicatorsConfig.HighlightSetting.ENABLED);
          }
          else
          {
            (newSetting = PlayerIndicatorsConfig.HighlightSetting.DISABLED);
          }
          this.configManager.setConfiguration(PlayerIndicatorsConfig.GROUP, new_, newSetting);
          this.configManager.unsetConfiguration(PlayerIndicatorsConfig.GROUP, old);
        }
      }
      PlayerIndicatorsPlugin.log.debug("Migrated player indicators config");
    }
  }

  onClientTick(clientTick) {
    if (this.client.isMenuOpen())
    {
      return;
    }
    let menuEntries = this.client.getMenuEntries();
    for (const entry of menuEntries)
    {
      let type = entry.getType();
      if (((((((((((((type == WALK) || (type == WIDGET_TARGET_ON_PLAYER)) || (type == ITEM_USE_ON_PLAYER)) || (type == PLAYER_FIRST_OPTION)) || (type == PLAYER_SECOND_OPTION)) || (type == PLAYER_THIRD_OPTION)) || (type == PLAYER_FOURTH_OPTION)) || (type == PLAYER_FIFTH_OPTION)) || (type == PLAYER_SIXTH_OPTION)) || (type == PLAYER_SEVENTH_OPTION)) || (type == PLAYER_EIGHTH_OPTION)) || (type == RUNELITE_PLAYER)))
      {
        let player = entry.getPlayer();
        if ((player == null))
        {
          continue;
        }
        let decorations = this.playerIndicatorsService.getDecorations(player);
        if ((decorations == null))
        {
          continue;
        }
        let oldTarget = entry.getTarget();
        let newTarget = this.decorateTarget(oldTarget, decorations);
        entry.setTarget(newTarget);
      }
    }
  }

  decorateTarget(oldTarget, decorations) {
    let newTarget = oldTarget;
    if (((decorations.getColor() != null) && this.config.colorPlayerMenu()))
    {
      let prefix = "";
      let idx = oldTarget.indexOf("->");
      if ((idx != (-1)))
      {
        (prefix = oldTarget.substring(0, (idx + 3)));
        (oldTarget = oldTarget.substring((idx + 3)));
      }
      (idx = oldTarget.indexOf(62));
      (oldTarget = oldTarget.substring((idx + 1)));
      (newTarget = (prefix + ColorUtil.prependColorTag(oldTarget, decorations.getColor())));
    }
    let rank = decorations.getFriendsChatRank();
    let image = (-1);
    if ((((rank != null) && (rank != UNRANKED)) && this.config.showFriendsChatRanks()))
    {
      (image = this.chatIconManager.getIconNumber(rank));
    }
    else
    if (((decorations.getClanTitle() != null) && this.config.showClanChatRanks()))
    {
      (image = this.chatIconManager.getIconNumber(decorations.getClanTitle()));
    }
    if ((image != (-1)))
    {
      (newTarget = ((("<img=" + image) + ">") + newTarget));
    }
    return newTarget;
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.TRADE_MAIN_INIT))
    {
      this.clientThread.invokeLater(() => {
        let tradeTitle = this.client.getWidget(InterfaceID.Trademain.TITLE);
        let header = tradeTitle.getText();
        let playerName = header.substring(PlayerIndicatorsPlugin.TRADING_WITH_TEXT.length);
        let targetPlayer = this.findPlayer(playerName);
        if ((targetPlayer == null))
        {
          return;
        }
        let decorations = this.playerIndicatorsService.getDecorations(targetPlayer);
        if (((decorations != null) && (decorations.getColor() != null)))
        {
          tradeTitle.setText((PlayerIndicatorsPlugin.TRADING_WITH_TEXT + ColorUtil.wrapWithColorTag(playerName, decorations.getColor())));
        }
});
    }
  }

  findPlayer(name) {
    for (const player of this.client.getPlayers())
    {
      if (__eq(player.getName(), name))
      {
        return player;
      }
    }
    return null;
  }

}

