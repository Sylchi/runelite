import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DiscordConfig } from './DiscordConfig.js';
import { DiscordGameEventType } from './DiscordGameEventType.js';
import { DiscordUserInfo } from './DiscordUserInfo.js';
import { CharMatcher } from '../../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { DiscordService } from '../../discord/DiscordService.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { PartyService } from '../../party/PartyService.js';
import { WSClient } from '../../party/WSClient.js';
import { UserSync } from '../../party/messages/UserSync.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DiscordState } from './DiscordState.js';

export class DiscordPlugin extends Plugin {
  client;
  config;
  clientToolbar;
  discordState;
  partyService;
  discordService;
  wsClient;
  okHttpClient;
  discordInvite;
  skillExp = new HashMap();
  discordButton;
  loginFlag;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "DiscordConfig", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    discordState: { type: "DiscordState", anns: ["Inject"], ctor: () => DiscordState },
    partyService: { type: "PartyService", anns: ["Inject"], ctor: () => PartyService },
    discordService: { type: "DiscordService", anns: ["Inject"], ctor: () => DiscordService },
    wsClient: { type: "WSClient", anns: ["Inject"], ctor: () => WSClient },
    okHttpClient: { type: "OkHttpClient", anns: ["Inject"], ctor: () => OkHttpClient },
    discordInvite: { type: "String", anns: ["Inject","Named(runelite.discord.invite)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordPlugin.__clinitDone) return;
    DiscordPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((DiscordConfig).class);
  }

  startUp() {
    let icon = ImageUtil.loadImageResource(getClass(), "discord.png");
    (this.discordButton = NavigationButton.builder().tooltip("Join Discord").icon(icon).onClick(() => LinkBrowser.browse(this.discordInvite)).build());
    this.clientToolbar.addNavigation(this.discordButton);
    this.resetState();
    this.checkForGameStateUpdate();
    this.checkForAreaUpdate();
    this.wsClient.registerMessage((DiscordUserInfo).class);
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.discordButton);
    this.resetState();
    this.wsClient.unregisterMessage((DiscordUserInfo).class);
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  onConfigChanged(event) {
    if (__eqIgnoreCase(event.getGroup(), "discord"))
    {
      this.resetState();
      this.checkForGameStateUpdate();
      this.checkForAreaUpdate();
    }
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    let exp = statChanged.getXp();
    let previous = this.skillExp.put(skill, exp);
    if (((previous == null) || (previous >= exp)))
    {
      return;
    }
    let discordGameEventType = DiscordGameEventType.fromSkill(skill);
    if (((discordGameEventType != null) && this.config.showSkillingActivity()))
    {
      this.discordState.triggerEvent(discordGameEventType);
    }
  }

  onDiscordUserInfo(event) {
    let matcher = CharMatcher.anyOf("abcdef0123456789");
    if (((!matcher.matchesAllOf(event.getUserId())) || (!matcher.matchesAllOf(event.getAvatarId().replace("a_", "")))))
    {
      return;
    }
    let url;
    if (Strings.isNullOrEmpty(event.getAvatarId()))
    {
      let disc = Integer.parseInt(event.getDiscriminator());
      let avatarId = (disc % 5);
      (url = (("https://cdn.discordapp.com/embed/avatars/" + avatarId) + ".png"));
    }
    else
    {
      (url = (((("https://cdn.discordapp.com/avatars/" + event.getUserId()) + "/") + event.getAvatarId()) + ".png"));
    }
    DiscordPlugin.log.debug("Got user avatar {}", url);
    let request = new Request.Builder().url(url).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
  
}
onResponse(call, response) {
      {
        const response = response;
        try {
          if ((!response.isSuccessful()))
          {
            throw new IOException(("Unexpected code " + response));
          }
          let inputStream = response.body().byteStream();
          let image;
          {
            (image = ImageIO.read(inputStream));
          }
          this.partyService.setPartyMemberAvatar(event.getMemberId(), image);
        }
        finally
        {
          response.close();
        }
      }
}
 })());
  }

  onUserSync(event) {
    let discordUser = this.discordService.getCurrentUser();
    if ((discordUser != null))
    {
      let userInfo = new DiscordUserInfo(discordUser.userId, discordUser.username, discordUser.discriminator, discordUser.avatar);
      this.partyService.send(userInfo);
    }
  }

  checkForValidStatus() {
    this.discordState.checkForTimeout();
  }

  resetState() {
    this.discordState.reset();
  }

  checkForGameStateUpdate() {
    let isLoggedIn = (this.client.getGameState() == GameState.LOGGED_IN);
    if ((this.config.showMainMenu() || isLoggedIn))
    {
      this.discordState.triggerEvent((isLoggedIn ? DiscordGameEventType.IN_GAME : DiscordGameEventType.IN_MENU));
    }
  }

  checkForAreaUpdate() {
    if ((this.client.getLocalPlayer() == null))
    {
      return;
    }
    let playerRegionID = WorldPoint.fromLocalInstance(this.client, this.client.getLocalPlayer().getLocalLocation()).getRegionID();
    if ((playerRegionID == 0))
    {
      return;
    }
    let worldType = this.client.getWorldType();
    if (worldType.contains(WorldType.DEADMAN))
    {
      this.discordState.triggerEvent(DiscordGameEventType.PLAYING_DEADMAN);
      return;
    }
    else
    if (WorldType.isPvpWorld(worldType))
    {
      this.discordState.triggerEvent(DiscordGameEventType.PLAYING_PVP);
      return;
    }
    let discordGameEventType = DiscordGameEventType.fromRegion(playerRegionID);
    if (((DiscordGameEventType.MG_NIGHTMARE_ZONE == discordGameEventType) && (this.client.getLocalPlayer().getWorldLocation().getPlane() == 0)))
    {
      (discordGameEventType = null);
    }
    if ((discordGameEventType == null))
    {
      this.discordState.triggerEvent(DiscordGameEventType.IN_GAME);
      return;
    }
    if ((!this.showArea(discordGameEventType)))
    {
      return;
    }
    this.discordState.triggerEvent(discordGameEventType);
  }

  showArea(event) {
    if ((event == null))
    {
      return false;
    }
    switch (event.getDiscordAreaType()) {
      case (typeof BOSSES === 'undefined' ? null : BOSSES):
      case (typeof CITIES === 'undefined' ? null : CITIES):
      case (typeof DUNGEONS === 'undefined' ? null : DUNGEONS):
      case (typeof MINIGAMES === 'undefined' ? null : MINIGAMES):
      case (typeof REGIONS === 'undefined' ? null : REGIONS):
      case (typeof RAIDS === 'undefined' ? null : RAIDS):
    }
    return false;
  }

}

