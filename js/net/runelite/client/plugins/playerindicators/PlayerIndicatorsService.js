import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PlayerIndicatorsConfig } from './PlayerIndicatorsConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { FriendsChatMember } from '../../../api/FriendsChatMember.js';
import { FriendsChatRank } from '../../../api/FriendsChatRank.js';
import { UNRANKED } from '../../../api/FriendsChatRank.js';
import { Player } from '../../../api/Player.js';
import { WorldView } from '../../../api/WorldView.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ClanChannelMember } from '../../../api/clan/ClanChannelMember.js';
import { ClanRank } from '../../../api/clan/ClanRank.js';
import { ClanSettings } from '../../../api/clan/ClanSettings.js';
import { ClanTitle } from '../../../api/clan/ClanTitle.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { PartyService } from '../../party/PartyService.js';
import { Text } from '../../util/Text.js';

export class PlayerIndicatorsService {
  client;
  config;
  partyService;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PlayerIndicatorsConfig" }, { type: "PartyService", ctor: () => PartyService }],
  };

  constructor(client, config, partyService) {
    (this.config = config);
    (this.client = client);
    (this.partyService = partyService);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PlayerIndicatorsService.__clinitDone) return;
    PlayerIndicatorsService.__clinitDone = true;
  }

  forEachPlayer(...__args) {
    if (__args.length === 1) {
      return this.forEachPlayer$1(...__args);
    }
    if (__args.length === 2) {
      return this.forEachPlayer$2(...__args);
    }
  }

  forEachPlayer$1(consumer) {
    let wv = this.client.getTopLevelWorldView();
    this.forEachPlayer(consumer, wv);
    for (const sub of wv.worldViews())
    {
      this.forEachPlayer(consumer, sub);
    }
  }

  forEachPlayer$2(consumer, wv) {
    for (const player of wv.players())
    {
      let lp = player.getLocalLocation();
      if ((!wv.contains(lp)))
      {
        continue;
      }
      let decorations = this.getDecorations(player);
      if (((decorations != null) && (decorations.getColor() != null)))
      {
        consumer.accept(player, decorations);
      }
    }
  }

  getDecorations(player) {
    if ((player.getName() == null))
    {
      return null;
    }
    let isEnabled = (hs) => ((hs == PlayerIndicatorsConfig.HighlightSetting.ENABLED) || ((hs == PlayerIndicatorsConfig.HighlightSetting.PVP) && ((this.client.getVarbitValue(VarbitID.INSIDE_WILDERNESS) == 1) || (this.client.getVarbitValue(VarbitID.PVP_AREA_CLIENT) == 1))));
    let color = null;
    if ((player == this.client.getLocalPlayer()))
    {
      if (isEnabled.test(this.config.highlightOwnPlayer()))
      {
        (color = this.config.getOwnPlayerColor());
      }
    }
    else
    if (((this.partyService.isInParty() && isEnabled.test(this.config.highlightPartyMembers())) && (this.partyService.getMemberByDisplayName(player.getName()) != null)))
    {
      (color = this.config.getPartyMemberColor());
    }
    else
    if ((player.isFriend() && isEnabled.test(this.config.highlightFriends())))
    {
      (color = this.config.getFriendColor());
    }
    else
    if ((player.isFriendsChatMember() && isEnabled.test(this.config.highlightFriendsChat())))
    {
      (color = this.config.getFriendsChatMemberColor());
    }
    else
    if ((((player.getTeam() > 0) && (this.client.getLocalPlayer().getTeam() == player.getTeam())) && isEnabled.test(this.config.highlightTeamMembers())))
    {
      (color = this.config.getTeamMemberColor());
    }
    else
    if ((player.isClanMember() && isEnabled.test(this.config.highlightClanMembers())))
    {
      (color = this.config.getClanMemberColor());
    }
    else
    if ((((!player.isFriendsChatMember()) && (!player.isClanMember())) && isEnabled.test(this.config.highlightOthers())))
    {
      (color = this.config.getOthersColor());
    }
    let rank = null;
    let clanTitle = null;
    if ((player.isFriendsChatMember() && this.config.showFriendsChatRanks()))
    {
      (rank = this.getFriendsChatRank(player));
    }
    if ((player.isClanMember() && this.config.showClanChatRanks()))
    {
      (clanTitle = this.getClanTitle(player));
    }
    if ((((color == null) && (rank == null)) && (clanTitle == null)))
    {
      return null;
    }
    return new Decorations(rank, clanTitle, color);
  }

  getClanTitle(player) {
    let clanChannel = this.client.getClanChannel();
    let clanSettings = this.client.getClanSettings();
    if (((clanChannel == null) || (clanSettings == null)))
    {
      return null;
    }
    let member = clanChannel.findMember(player.getName());
    if ((member == null))
    {
      return null;
    }
    let rank = member.getRank();
    return clanSettings.titleForRank(rank);
  }

  getFriendsChatRank(player) {
    let friendsChatManager = this.client.getFriendsChatManager();
    if ((friendsChatManager == null))
    {
      return UNRANKED;
    }
    let friendsChatMember = friendsChatManager.findByName(Text.removeTags(player.getName()));
    return ((friendsChatMember != null) ? friendsChatMember.getRank() : UNRANKED);
  }

}


export class Decorations {
  friendsChatRank;
  clanTitle;
  color;

  static __clinitDone = false;
  static __clinit() {
    if (Decorations.__clinitDone) return;
    Decorations.__clinitDone = true;
  }

}

