import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TwitchConfig } from './TwitchConfig.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { TwitchIRCClient } from './irc/TwitchIRCClient.js';
import { TwitchListener } from './irc/TwitchListener.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class TwitchPlugin extends Plugin {
  twitchConfig;
  client;
  chatMessageManager;
  twitchIRCClient;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    twitchConfig: { type: "TwitchConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TwitchPlugin.__clinitDone) return;
    TwitchPlugin.__clinitDone = true;
  }

  startUp() {
    this.connect();
  }

  shutDown() {
    if ((this.twitchIRCClient != null))
    {
      this.twitchIRCClient.close();
      (this.twitchIRCClient = null);
    }
  }

  provideConfig(configManager) {
    return configManager.getConfig((TwitchConfig).class);
  }

  connect() {
    if ((this.twitchIRCClient != null))
    {
      TwitchPlugin.log.debug("Terminating Twitch client {}", this.twitchIRCClient);
      this.twitchIRCClient.close();
      (this.twitchIRCClient = null);
    }
    if ((((!Strings.isNullOrEmpty(this.twitchConfig.username())) && (!Strings.isNullOrEmpty(this.twitchConfig.oauthToken()))) && (!Strings.isNullOrEmpty(this.twitchConfig.channel()))))
    {
      let channel = this.twitchConfig.channel().toLowerCase();
      if (channel.startsWith("https://www.twitch.tv/"))
      {
        (channel = channel.substring("https://www.twitch.tv/".length));
      }
      if ((!channel.startsWith("#")))
      {
        (channel = ("#" + channel));
      }
      let token = this.twitchConfig.oauthToken().trim();
      if ((!token.startsWith("oauth:")))
      {
        (token = ("oauth:" + token));
      }
      TwitchPlugin.log.debug("Connecting to Twitch as {}", this.twitchConfig.username());
      (this.twitchIRCClient = new TwitchIRCClient(this, this.twitchConfig.username(), token, channel));
      this.twitchIRCClient.start();
    }
  }

  checkClient() {
    if ((this.twitchIRCClient != null))
    {
      if (this.twitchIRCClient.isConnected())
      {
        this.twitchIRCClient.pingCheck();
      }
      if ((!this.twitchIRCClient.isConnected()))
      {
        TwitchPlugin.log.debug("Reconnecting...");
        this.connect();
      }
    }
  }

  onConfigChanged(configChanged) {
    if ((!__eq(configChanged.getGroup(), "twitch")))
    {
      return;
    }
    this.connect();
  }

  addChatMessage(sender, message) {
    let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append(message).build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.FRIENDSCHAT).sender("Twitch").name(sender).runeLiteFormattedMessage(chatMessage).timestamp((((Math.trunc(System.currentTimeMillis() / 1000))) | 0)).build());
  }

  privmsg(source, tags, message) {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let displayName = tags.get_("display-name");
    let name = (__eqIgnoreCase(source, displayName) ? displayName : source);
    this.addChatMessage(name, message);
  }

  roomstate(tags) {
    TwitchPlugin.log.debug("Room state: {}", tags);
  }

  usernotice(tags, message) {
    TwitchPlugin.log.debug("Usernotice tags: {} message: {}", tags, message);
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let sysmsg = tags.get_("system-msg");
    this.addChatMessage("[System]", sysmsg);
  }

  onScriptCallbackEvent(scriptCallbackEvent) {
    if ((!__eq("chatDefaultReturn", scriptCallbackEvent.getEventName())))
    {
      return;
    }
    let intStack = this.client.getIntStack();
    let intStackCount = this.client.getIntStackSize();
    let message = this.client.getVarcStrValue(VarClientID.CHATINPUT);
    if (message.startsWith("/t "))
    {
      (message = message.substring("/t ".length));
      (intStack[(intStackCount - 3)] = 1);
      if ((__isEmpty(message) || (this.twitchIRCClient == null)))
      {
        return;
      }
      try {
        this.twitchIRCClient.privmsg(message);
        this.addChatMessage(this.twitchConfig.username(), message);
      }
      catch (e)
      {
        TwitchPlugin.log.warn("failed to send message", e);
      }
    }
  }

}

