import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MembersIndicator } from './MembersIndicator.js';
import { TeamConfig } from './TeamConfig.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatMember } from '../../../api/FriendsChatMember.js';
import { GameState } from '../../../api/GameState.js';
import { Player } from '../../../api/Player.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ClanChannelMember } from '../../../api/clan/ClanChannelMember.js';
import { ClanID } from '../../../api/clan/ClanID.js';
import { ClanChannelChanged } from '../../../api/events/ClanChannelChanged.js';
import { ClanMemberJoined } from '../../../api/events/ClanMemberJoined.js';
import { ClanMemberLeft } from '../../../api/events/ClanMemberLeft.js';
import { FriendsChatSync } from '../../../api/events/FriendsChatSync.js';
import { FriendsChatMemberJoined } from '../../../api/events/FriendsChatMemberJoined.js';
import { FriendsChatMemberLeft } from '../../../api/events/FriendsChatMemberLeft.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { PlayerChanged } from '../../../api/events/PlayerChanged.js';
import { PlayerDespawned } from '../../../api/events/PlayerDespawned.js';
import { PlayerSpawned } from '../../../api/events/PlayerSpawned.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { TeamCapesOverlay } from './TeamCapesOverlay.js';

export class TeamPlugin extends Plugin {
  client;
  clientThread;
  overlayManager;
  config;
  overlay;
  spriteManager;
  infoBoxManager;
  teams = new LinkedHashMap();
  playerTeam = new HashMap();
  players = HashBiMap.create();
  friendsChatCount = 0;
  clanChatCount = 0;
  friendsChatIndicator;
  clanChatIndicator;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "TeamConfig", anns: ["Inject"] },
    overlay: { type: "TeamCapesOverlay", anns: ["Inject"], ctor: () => TeamCapesOverlay },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    teams: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TeamPlugin.__clinitDone) return;
    TeamPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((TeamConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.clientThread.invokeLater(() => this.client.getPlayers().forEach(__mref(this, "updateTeam")));
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.teams.clear();
    this.playerTeam.clear();
    this.players.clear();
    this.removeFriendsChatCounter();
    this.removeClanChatCounter();
    (this.friendsChatCount = 0);
    (this.clanChatCount = 0);
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), TeamConfig.GROUP))
    {
      if (this.config.friendsChatMemberCounter())
      {
        this.clientThread.invoke(__mref(this, "addFriendsChatCounter"));
      }
      else
      {
        this.removeFriendsChatCounter();
      }
      if (this.config.clanChatMemberCounter())
      {
        this.clientThread.invoke(__mref(this, "addClanChatCounter"));
      }
      else
      {
        this.removeClanChatCounter();
      }
    }
  }

  onGameStateChanged(state) {
    let gameState = state.getGameState();
    if ((((gameState == GameState.LOGIN_SCREEN) || (gameState == GameState.CONNECTION_LOST)) || (gameState == GameState.HOPPING)))
    {
      this.players.clear();
      this.removeFriendsChatCounter();
      this.removeClanChatCounter();
    }
  }

  onPlayerSpawned(event) {
    let local = this.client.getLocalPlayer();
    let player = event.getPlayer();
    if ((player != local))
    {
      this.players.put(Text.removeTags(player.getName()), player);
      if (player.isFriendsChatMember())
      {
        (this.friendsChatCount++);
        this.addFriendsChatCounter();
      }
      if (player.isClanMember())
      {
        (this.clanChatCount++);
        this.addClanChatCounter();
      }
    }
  }

  onPlayerDespawned(playerDespawned) {
    let player = playerDespawned.getPlayer();
    let team = this.playerTeam.remove(player);
    if ((team != null))
    {
      this.teams.computeIfPresent(team, (key, value_) => ((value_ > 1) ? (value_ - 1) : null));
      this.sortTeams();
    }
    this.players.inverse().remove(player);
    if (player.isFriendsChatMember())
    {
      if ((this.friendsChatCount > 0))
      {
        if (((this.friendsChatCount--) == 0))
        {
          this.removeFriendsChatCounter();
        }
      }
    }
    if (player.isClanMember())
    {
      if ((this.clanChatCount > 0))
      {
        if (((this.clanChatCount--) == 0))
        {
          this.removeClanChatCounter();
        }
      }
    }
  }

  onPlayerChanged(playerChanged) {
    let player = playerChanged.getPlayer();
    this.updateTeam(player);
  }

  updateTeam(player) {
    let oldTeam = this.playerTeam.getOrDefault(player, 0);
    if ((oldTeam == player.getTeam()))
    {
      return;
    }
    TeamPlugin.log.debug("{} has changed teams: {} -> {}", player.getName(), oldTeam, player.getTeam());
    if ((oldTeam > 0))
    {
      this.teams.computeIfPresent(oldTeam, (key, value_) => ((value_ > 1) ? (value_ - 1) : null));
      this.playerTeam.remove(player);
    }
    if ((player.getTeam() > 0))
    {
      this.teams.merge(player.getTeam(), 1, __mref(Integer, "sum"));
      this.playerTeam.put(player, player.getTeam());
    }
    this.sortTeams();
  }

  sortTeams() {
    (this.teams = this.teams.entrySet().stream().sorted(Comparator.comparing(__mref(Map.Entry, "getValue"), Comparator.reverseOrder()).thenComparingInt(__mref(Map.Entry, "getKey"))).collect(Collectors.toMap(__mref(Map.Entry, "getKey"), __mref(Map.Entry, "getValue"), (e1, e2) => e1, __mref(LinkedHashMap, "new"))));
  }

  onFriendsChatSync(event) {
    if ((!event.isSync()))
    {
      this.removeFriendsChatCounter();
      (this.friendsChatCount = 0);
    }
  }

  onClanChannelChanged(event) {
    if ((event.getClanId() == ClanID.CLAN))
    {
      this.removeClanChatCounter();
      (this.clanChatCount = 0);
      let clanChannel = event.getClanChannel();
      if ((clanChannel != null))
      {
        for (const member of clanChannel.getMembers())
        {
          let memberName = Text.toJagexName(member.getName());
          let player = this.players.get_(memberName);
          if ((player != null))
          {
            (this.clanChatCount++);
          }
        }
        this.addClanChatCounter();
      }
    }
  }

  onFriendsChatMemberJoined(event) {
    let member = event.getMember();
    if ((member.getWorld() == this.client.getWorld()))
    {
      let memberName = Text.toJagexName(member.getName());
      let player = this.players.get_(memberName);
      if ((player != null))
      {
        (this.friendsChatCount++);
        this.addFriendsChatCounter();
      }
    }
  }

  onFriendsChatMemberLeft(event) {
    let member = event.getMember();
    if ((member.getWorld() == this.client.getWorld()))
    {
      let memberName = Text.toJagexName(member.getName());
      let player = this.players.get_(memberName);
      if ((player != null))
      {
        if ((this.friendsChatCount > 0))
        {
          if (((this.friendsChatCount--) == 0))
          {
            this.removeFriendsChatCounter();
          }
        }
      }
    }
  }

  onClanMemberJoined(clanMemberJoined) {
    let member = clanMemberJoined.getClanMember();
    if ((member.getWorld() == this.client.getWorld()))
    {
      let memberName = Text.toJagexName(member.getName());
      let player = this.players.get_(memberName);
      if ((player != null))
      {
        (this.clanChatCount++);
        this.addClanChatCounter();
      }
    }
  }

  onClanMemberLeft(clanMemberLeft) {
    let member = clanMemberLeft.getClanMember();
    if ((member.getWorld() == this.client.getWorld()))
    {
      let memberName = Text.toJagexName(member.getName());
      let player = this.players.get_(memberName);
      if ((player != null))
      {
        if ((this.clanChatCount > 0))
        {
          if (((this.clanChatCount--) == 0))
          {
            this.removeClanChatCounter();
          }
        }
      }
    }
  }

  addFriendsChatCounter() {
    if ((((!this.config.friendsChatMemberCounter()) || (this.friendsChatIndicator != null)) || (this.friendsChatCount == 0)))
    {
      return;
    }
    let image = this.spriteManager.getSprite(SpriteID.SideIcons.FRIENDS_CHAT, 0);
    (this.friendsChatIndicator = new (class extends MembersIndicator { getText() {
      return Integer.toString(this.friendsChatCount);
}
getTooltip() {
      return (this.friendsChatCount + " friends chat member(s) near you");
}
 })(image, this));
    this.infoBoxManager.addInfoBox(this.friendsChatIndicator);
  }

  removeFriendsChatCounter() {
    this.infoBoxManager.removeInfoBox(this.friendsChatIndicator);
    (this.friendsChatIndicator = null);
  }

  addClanChatCounter() {
    if ((((!this.config.clanChatMemberCounter()) || (this.clanChatIndicator != null)) || (this.clanChatCount == 0)))
    {
      return;
    }
    let image = this.spriteManager.getSprite(SpriteID.SideiconsInterface.CLAN, 0);
    (this.clanChatIndicator = new (class extends MembersIndicator { getText() {
      return Integer.toString(this.clanChatCount);
}
getTooltip() {
      return (this.clanChatCount + " clan chat member(s) near you");
}
 })(image, this));
    this.infoBoxManager.addInfoBox(this.clanChatIndicator);
  }

  removeClanChatCounter() {
    this.infoBoxManager.removeInfoBox(this.clanChatIndicator);
    (this.clanChatIndicator = null);
  }

}

