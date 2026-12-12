import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatFilterConfig } from './ChatFilterConfig.js';
import { Splitter } from '../../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ENGINE } from '../../../api/ChatMessageType.js';
import { GAMEMESSAGE } from '../../../api/ChatMessageType.js';
import { ITEM_EXAMINE } from '../../../api/ChatMessageType.js';
import { MODCHAT } from '../../../api/ChatMessageType.js';
import { NPC_EXAMINE } from '../../../api/ChatMessageType.js';
import { NPC_SAY } from '../../../api/ChatMessageType.js';
import { OBJECT_EXAMINE } from '../../../api/ChatMessageType.js';
import { PUBLICCHAT } from '../../../api/ChatMessageType.js';
import { SPAM } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ClanChannel } from '../../../api/clan/ClanChannel.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { OverheadTextChanged } from '../../../api/events/OverheadTextChanged.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class ChatFilterPlugin extends Plugin {
  static __f_NEWLINE_SPLITTER_done = false;
  static get NEWLINE_SPLITTER() {
    if (!ChatFilterPlugin.__f_NEWLINE_SPLITTER_done) { ChatFilterPlugin.__f_NEWLINE_SPLITTER_done = true; ChatFilterPlugin.__f_NEWLINE_SPLITTER = Splitter.on("\n").omitEmptyStrings().trimResults(); }
    return ChatFilterPlugin.__f_NEWLINE_SPLITTER;
  }
  static set NEWLINE_SPLITTER(v) { ChatFilterPlugin.__f_NEWLINE_SPLITTER = v; ChatFilterPlugin.__f_NEWLINE_SPLITTER_done = true; }
  static __f_CENSOR_MESSAGE_done = false;
  static get CENSOR_MESSAGE() {
    if (!ChatFilterPlugin.__f_CENSOR_MESSAGE_done) { ChatFilterPlugin.__f_CENSOR_MESSAGE_done = true; ChatFilterPlugin.__f_CENSOR_MESSAGE = "Hey, everyone, I just tried to say something very silly!"; }
    return ChatFilterPlugin.__f_CENSOR_MESSAGE;
  }
  static set CENSOR_MESSAGE(v) { ChatFilterPlugin.__f_CENSOR_MESSAGE = v; ChatFilterPlugin.__f_CENSOR_MESSAGE_done = true; }
  static __f_COLLAPSIBLE_MESSAGETYPES_done = false;
  static get COLLAPSIBLE_MESSAGETYPES() {
    if (!ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES_done) { ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES_done = true; ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES = ImmutableSet.of_(ENGINE, GAMEMESSAGE, ITEM_EXAMINE, NPC_EXAMINE, OBJECT_EXAMINE, SPAM, PUBLICCHAT, MODCHAT, NPC_SAY); }
    return ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES;
  }
  static set COLLAPSIBLE_MESSAGETYPES(v) { ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES = v; ChatFilterPlugin.__f_COLLAPSIBLE_MESSAGETYPES_done = true; }
  filteredPatterns = Collections.emptyList();
  filteredNamePatterns = Collections.emptyList();
  duplicateChatCache = new (class extends LinkedHashMap { removeEldestEntry(eldest) {
    return (size() > MAX_ENTRIES);
}
 })();
  filterCache = new HashMap();
  client;
  config;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "ChatFilterConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatFilterPlugin.__clinitDone) return;
    ChatFilterPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((ChatFilterConfig).class);
  }

  startUp() {
    this.updateFilteredPatterns();
    this.client.refreshChat();
  }

  shutDown() {
    (this.filteredPatterns = Collections.emptyList());
    (this.filteredNamePatterns = Collections.emptyList());
    this.duplicateChatCache.clear();
    this.filterCache.clear();
    this.client.refreshChat();
  }

  onGameStateChanged(gameStateChanged) {
    switch (gameStateChanged.getGameState()) {
      case (typeof CONNECTION_LOST === 'undefined' ? null : CONNECTION_LOST):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
    }
  }

  onScriptCallbackEvent(event) {
    if ((!__eq("chatFilterCheck", event.getEventName())))
    {
      return;
    }
    let intStack = this.client.getIntStack();
    let intStackSize = this.client.getIntStackSize();
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    let messageType = intStack[(intStackSize - 2)];
    let messageId = intStack[(intStackSize - 1)];
    let message = objectStack[(objectStackSize - 1)];
    let chatMessageType = ChatMessageType.of_(messageType);
    let messageNode = this.client.getMessages().get_(messageId);
    let name = messageNode.getName();
    let duplicateCount = 0;
    let blockMessage = false;
    switch (chatMessageType) {
      case PUBLICCHAT:
      case MODCHAT:
      case (typeof AUTOTYPER === 'undefined' ? null : AUTOTYPER):
      case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
      case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      case GAMEMESSAGE:
      case ENGINE:
      case (typeof FRIENDSCHATNOTIFICATION === 'undefined' ? null : FRIENDSCHATNOTIFICATION):
      case ITEM_EXAMINE:
      case NPC_EXAMINE:
      case OBJECT_EXAMINE:
      case SPAM:
      case (typeof CLAN_MESSAGE === 'undefined' ? null : CLAN_MESSAGE):
      case (typeof CLAN_GUEST_MESSAGE === 'undefined' ? null : CLAN_GUEST_MESSAGE):
      case (typeof CLAN_GIM_MESSAGE === 'undefined' ? null : CLAN_GIM_MESSAGE):
      case NPC_SAY:
    }
    let shouldCollapse = (((chatMessageType == PUBLICCHAT) || (chatMessageType == MODCHAT)) ? this.config.collapsePlayerChat() : (ChatFilterPlugin.COLLAPSIBLE_MESSAGETYPES.contains(chatMessageType) && this.config.collapseGameChat()));
    if (((!blockMessage) && shouldCollapse))
    {
      let duplicateCacheEntry = this.duplicateChatCache.get_(((name + ":") + message));
      if (((duplicateCacheEntry != null) && (duplicateCacheEntry.messageId != (-1))))
      {
        (blockMessage = ((duplicateCacheEntry.messageId != messageId) || ((((chatMessageType == PUBLICCHAT) || (chatMessageType == MODCHAT)) && (this.config.maxRepeatedPublicChats() > 0)) && (duplicateCacheEntry.count > this.config.maxRepeatedPublicChats()))));
        (duplicateCount = duplicateCacheEntry.count);
      }
    }
    if (blockMessage)
    {
      (intStack[(intStackSize - 3)] = 0);
    }
    else
    {
      if ((duplicateCount > 1))
      {
        (message += ((" (" + duplicateCount) + ")"));
      }
      (objectStack[(objectStackSize - 1)] = message);
    }
  }

  onOverheadTextChanged(event) {
    if ((((!(event.getActor() instanceof Player)) || (event.getActor().getName() == null)) || (!this.canFilterPlayer(event.getActor().getName()))))
    {
      return;
    }
    let message = this.censorMessage(event.getActor().getName(), event.getOverheadText());
    if ((message == null))
    {
      (message = " ");
    }
    event.getActor().setOverheadText(message);
  }

  onChatMessage(chatMessage) {
    if (ChatFilterPlugin.COLLAPSIBLE_MESSAGETYPES.contains(chatMessage.getType()))
    {
      let messageNode = chatMessage.getMessageNode();
      let key = ((messageNode.getName() + ":") + messageNode.getValue());
      let duplicate = this.duplicateChatCache.remove(key);
      if ((duplicate == null))
      {
        (duplicate = new Duplicate());
      }
      (duplicate.count++);
      (duplicate.messageId = messageNode.getId());
      this.duplicateChatCache.put(key, duplicate);
    }
  }

  canFilterPlayer(playerName) {
    let local = this.client.getLocalPlayer();
    let isMessageFromSelf = ((local != null) && __eq(playerName, local.getName()));
    return ((((!isMessageFromSelf) && (this.config.filterFriends() || (!this.client.isFriended(playerName, false)))) && (this.config.filterFriendsChat() || (!this.isFriendsChatMember(playerName)))) && (this.config.filterClanChat() || (!this.isClanChatMember(playerName))));
  }

  isFriendsChatMember(name) {
    let friendsChatManager = this.client.getFriendsChatManager();
    return ((friendsChatManager != null) && (friendsChatManager.findByName(name) != null));
  }

  isClanChatMember(name) {
    let clanChannel = this.client.getClanChannel();
    if (((clanChannel != null) && (clanChannel.findMember(name) != null)))
    {
      return true;
    }
    (clanChannel = this.client.getGuestClanChannel());
    if (((clanChannel != null) && (clanChannel.findMember(name) != null)))
    {
      return true;
    }
    return false;
  }

  censorMessage(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.censorMessage$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.censorMessage$3(...__args);
    }
  }

  censorMessage$2(username, message) {
    if (((username != null) && this.isNameFiltered(username)))
    {
      switch (this.config.filterType()) {
        case (typeof CENSOR_WORDS === 'undefined' ? null : CENSOR_WORDS):
        case (typeof CENSOR_MESSAGE === 'undefined' ? null : CENSOR_MESSAGE):
        case (typeof REMOVE_MESSAGE === 'undefined' ? null : REMOVE_MESSAGE):
      }
    }
    let strippedMessage = Text.JAGEX_PRINTABLE_CHAR_MATCHER.retainFrom(Text.unescapeJagex(message)).replace(160, 32);
    let strippedAccents = this.stripAccents(strippedMessage);
    (strippedMessage.length == strippedAccents.length);
    let filtered = false;
    for (const pattern of this.filteredPatterns)
    {
      let m = pattern.matcher(strippedAccents);
      let sb = new StringBuilder();
      let idx = 0;
      while (m.find())
      {
        switch (this.config.filterType()) {
          case (typeof CENSOR_WORDS === 'undefined' ? null : CENSOR_WORDS):
          case (typeof CENSOR_MESSAGE === 'undefined' ? null : CENSOR_MESSAGE):
          case (typeof REMOVE_MESSAGE === 'undefined' ? null : REMOVE_MESSAGE):
        }
      }
      sb.append(strippedMessage.substring(idx));
      (strippedMessage = sb.toString());
      (strippedMessage.length == strippedAccents.length);
    }
    return (filtered ? Text.escapeJagex(strippedMessage) : message);
  }

  censorMessage$3(messageNode, username, message) {
    let map = this.filterCache.get_(messageNode.getType());
    if ((map == null))
    {
      (map = new FilterCacheMap());
      this.filterCache.put(messageNode.getType(), map);
    }
    if (map.containsKey(messageNode.getId()))
    {
      return map.get_(messageNode.getId());
    }
    let censoredMessage = this.censorMessage(username, message);
    map.put(messageNode.getId(), censoredMessage);
    return censoredMessage;
  }

  updateFilteredPatterns() {
    let patterns = new ArrayList();
    let namePatterns = new ArrayList();
    Text.fromCSV(this.config.filteredWords()).stream().map(__mref(this, "stripAccents")).map((s) => Pattern.compile(Pattern.quote(s), Pattern.CASE_INSENSITIVE)).forEach(__mref(patterns, "add"));
    ChatFilterPlugin.NEWLINE_SPLITTER.splitToList(this.config.filteredRegex()).stream().map(__mref(this, "stripAccents")).map(__mref(ChatFilterPlugin, "compilePattern")).filter(__mref(Objects, "nonNull")).forEach(__mref(patterns, "add"));
    ChatFilterPlugin.NEWLINE_SPLITTER.splitToList(this.config.filteredNames()).stream().map(__mref(this, "stripAccents")).map(__mref(ChatFilterPlugin, "compilePattern")).filter(__mref(Objects, "nonNull")).forEach(__mref(namePatterns, "add"));
    (this.filteredPatterns = patterns);
    (this.filteredNamePatterns = namePatterns);
    this.filterCache.clear();
  }

  stripAccents(input) {
    return (this.config.stripAccents() ? StringUtils.stripAccents(input) : input);
  }

  static compilePattern(pattern) {
    ChatFilterPlugin.__clinit();
    try {
      return Pattern.compile(pattern, Pattern.CASE_INSENSITIVE);
    }
    catch (ex)
    {
      return null;
    }
  }

  onConfigChanged(event) {
    if ((!__eq("chatfilter", event.getGroup())))
    {
      return;
    }
    this.updateFilteredPatterns();
    this.client.refreshChat();
  }

  isNameFiltered(playerName) {
    let sanitizedName = Text.standardize(playerName);
    for (const pattern of this.filteredNamePatterns)
    {
      let m = pattern.matcher(sanitizedName);
      if (m.find())
      {
        return true;
      }
    }
    return false;
  }

}


export class Duplicate {
  messageId = 0;
  count = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Duplicate.__clinitDone) return;
    Duplicate.__clinitDone = true;
  }

}


export class FilterCacheMap extends LinkedHashMap {
  static __f_MAX_ENTRIES_done = false;
  static get MAX_ENTRIES() {
    if (!FilterCacheMap.__f_MAX_ENTRIES_done) { FilterCacheMap.__f_MAX_ENTRIES_done = true; FilterCacheMap.__f_MAX_ENTRIES = 100; }
    return FilterCacheMap.__f_MAX_ENTRIES;
  }
  static set MAX_ENTRIES(v) { FilterCacheMap.__f_MAX_ENTRIES = v; FilterCacheMap.__f_MAX_ENTRIES_done = true; }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FilterCacheMap.__clinitDone) return;
    FilterCacheMap.__clinitDone = true;
  }

  removeEldestEntry(eldest) {
    return (size() > FilterCacheMap.MAX_ENTRIES);
  }

}

export const CENSOR_MESSAGE = ChatFilterPlugin.CENSOR_MESSAGE;

