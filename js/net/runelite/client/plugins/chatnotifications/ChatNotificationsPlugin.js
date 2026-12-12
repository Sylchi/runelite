import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatNotificationsConfig } from './ChatNotificationsConfig.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Splitter } from '../../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { Notifier } from '../../Notifier.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuffer } from '../../../../../../tools/runtime/java/lang/StringBuffer.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class ChatNotificationsPlugin extends Plugin {
  client;
  config;
  notifier;
  runeliteTitle;
  usernameMatcher = null;
  highlightPatterns = new ArrayList();

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "ChatNotificationsConfig", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    runeliteTitle: { type: "String", anns: ["Inject","Named(runelite.title)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatNotificationsPlugin.__clinitDone) return;
    ChatNotificationsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((ChatNotificationsConfig).class);
  }

  startUp() {
    this.updateHighlights();
  }

  shutDown() {
    (this.usernameMatcher = null);
    this.highlightPatterns.clear();
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
    }
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "chatnotification"))
    {
      this.updateHighlights();
    }
  }

  updateHighlights() {
    this.highlightPatterns.clear();
    if ((!__eq(this.config.highlightWordsString().trim(), "")))
    {
      let items = Text.fromCSV(this.config.highlightWordsString());
      let joined = items.stream().map(__mref(Text, "escapeJagex")).map(__mref(this, "quoteAndIgnoreColor")).collect(Collectors.joining("|"));
      this.highlightPatterns.add(Pattern.compile((("(?:\\b|(?<=\\s)|\\A)(?:" + joined) + ")(?:\\b|(?=\\s)|\\z)"), Pattern.CASE_INSENSITIVE));
    }
    Splitter.on("\n").omitEmptyStrings().trimResults().splitToList(this.config.highlightRegexString()).stream().map(__mref(ChatNotificationsPlugin, "compilePattern")).filter(__mref(Objects, "nonNull")).forEach(__mref(this.highlightPatterns, "add"));
  }

  static compilePattern(pattern) {
    ChatNotificationsPlugin.__clinit();
    try {
      return Pattern.compile(pattern, Pattern.CASE_INSENSITIVE);
    }
    catch (ex)
    {
      return null;
    }
  }

  onChatMessage(chatMessage) {
    let messageNode = chatMessage.getMessageNode();
    let update = false;
    switch (chatMessage.getType()) {
      case (typeof TRADEREQ === 'undefined' ? null : TRADEREQ):
      case (typeof CHALREQ_TRADE === 'undefined' ? null : CHALREQ_TRADE):
      case (typeof BROADCAST === 'undefined' ? null : BROADCAST):
      case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
      case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
      case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
      case (typeof DIALOG === 'undefined' ? null : DIALOG):
      case (typeof MESBOX === 'undefined' ? null : MESBOX):
      case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
      case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      case (typeof AUTOTYPER === 'undefined' ? null : AUTOTYPER):
      case (typeof MODAUTOTYPER === 'undefined' ? null : MODAUTOTYPER):
      case (typeof CONSOLE === 'undefined' ? null : CONSOLE):
    }
    if ((((this.usernameMatcher == null) && (this.client.getLocalPlayer() != null)) && (this.client.getLocalPlayer().getName() != null)))
    {
      let username = this.client.getLocalPlayer().getName();
      let pattern = Arrays.stream(username.split(" ")).map((s) => (__isEmpty(s) ? "" : Pattern.quote(s))).collect(Collectors.joining("[  ]"));
      (this.usernameMatcher = Pattern.compile((("\\b" + pattern) + "\\b"), Pattern.CASE_INSENSITIVE));
    }
    if ((this.config.highlightOwnName() && (this.usernameMatcher != null)))
    {
      let message = messageNode.getValue();
      let matcher = this.usernameMatcher.matcher(message);
      if (matcher.find())
      {
        let username = this.client.getLocalPlayer().getName();
        let stringBuffer = new StringBuffer();
        do
        {
          let start = matcher.start();
          let closeColor = MoreObjects.firstNonNull(ChatNotificationsPlugin.getLastColor(message.substring(0, start)), (("<col" + ChatColorType.NORMAL) + 62));
          let replacement = ((((("<col" + ChatColorType.HIGHLIGHT.name()) + "><u>") + username) + "</u>") + closeColor);
          matcher.appendReplacement(stringBuffer, replacement);
        }
        while (matcher.find());
        matcher.appendTail(stringBuffer);
        messageNode.setValue(stringBuffer.toString());
        (update = true);
        if ((((((((chatMessage.getType() == ChatMessageType.PUBLICCHAT) || (chatMessage.getType() == ChatMessageType.PRIVATECHAT)) || (chatMessage.getType() == ChatMessageType.FRIENDSCHAT)) || (chatMessage.getType() == ChatMessageType.MODCHAT)) || (chatMessage.getType() == ChatMessageType.MODPRIVATECHAT)) || (chatMessage.getType() == ChatMessageType.CLAN_CHAT)) || (chatMessage.getType() == ChatMessageType.CLAN_GUEST_CHAT)))
        {
          this.sendNotification(this.config.notifyOnOwnName(), chatMessage);
        }
      }
    }
    let matchesHighlight = false;
    let nodeValue = messageNode.getValue();
    for (const pattern of this.highlightPatterns)
    {
      let matcher = pattern.matcher(nodeValue);
      if ((!matcher.find()))
      {
        continue;
      }
      let stringBuffer = new StringBuffer();
      do
      {
        let end = matcher.end();
        let closeColor = MoreObjects.firstNonNull(ChatNotificationsPlugin.getLastColor(nodeValue.substring(0, end)), (("<col" + ChatColorType.NORMAL) + 62));
        let value_ = ChatNotificationsPlugin.stripColor(matcher.group());
        matcher.appendReplacement(stringBuffer, (((("<col" + ChatColorType.HIGHLIGHT) + 62) + value_) + closeColor));
        (update = true);
        (matchesHighlight = true);
      }
      while (matcher.find());
      matcher.appendTail(stringBuffer);
      (nodeValue = stringBuffer.toString());
    }
    if (matchesHighlight)
    {
      messageNode.setValue(nodeValue);
      this.sendNotification(this.config.notifyOnHighlight(), chatMessage);
    }
    if (update)
    {
      messageNode.setRuneLiteFormatMessage(messageNode.getValue());
    }
  }

  sendNotification(notification, message) {
    let name = Text.unescapeJagex(message.getName());
    let sender = message.getSender();
    let stringBuilder = new StringBuilder();
    if ((!Strings.isNullOrEmpty(sender)))
    {
      stringBuilder.append(91).append(sender).append("] ");
    }
    if ((!Strings.isNullOrEmpty(name)))
    {
      stringBuilder.append(name).append(": ");
    }
    stringBuilder.append(Text.unescapeJagex(message.getMessage()));
    let m = stringBuilder.toString();
    this.notifier.notify(notification, m);
  }

  quoteAndIgnoreColor(str) {
    let stringBuilder = new StringBuilder();
    for (let i = 0; (i < str.length); (i++))
    {
      let c = str.charCodeAt(i);
      stringBuilder.append(Pattern.quote(String.valueOf(c)));
      stringBuilder.append("(?:<col=[^>]*?>)?");
    }
    return stringBuilder.toString();
  }

  static getLastColor(str) {
    ChatNotificationsPlugin.__clinit();
    let colIdx = str.lastIndexOf("<col=");
    let colEndIdx = str.lastIndexOf("</col>");
    if ((colEndIdx > colIdx))
    {
      return (("<col" + ChatColorType.NORMAL) + ">");
    }
    if ((colIdx == (-1)))
    {
      return null;
    }
    let closeIdx = str.indexOf(62, colIdx);
    if ((closeIdx == (-1)))
    {
      return null;
    }
    return str.substring(colIdx, (closeIdx + 1));
  }

  static stripColor(str) {
    ChatNotificationsPlugin.__clinit();
    return str.replaceAll("(<col=[0-9a-f]+>|</col>)", "");
  }

}

