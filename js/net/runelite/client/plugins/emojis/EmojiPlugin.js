import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Emoji } from './Emoji.js';
import { Files } from '../../../../../../tools/runtime/com/google/common/io/Files.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { OverheadTextChanged } from '../../../api/events/OverheadTextChanged.js';
import { RuneLite } from '../../RuneLite.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatIconManager } from '../../game/ChatIconManager.js';
import { Plugin } from '../Plugin.js';
import { Text } from '../../util/Text.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Character } from '../../../../../../tools/runtime/java/lang/Character.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class EmojiPlugin extends Plugin {
  static __f_EMOJI_DIR_done = false;
  static get EMOJI_DIR() {
    if (!EmojiPlugin.__f_EMOJI_DIR_done) { EmojiPlugin.__f_EMOJI_DIR_done = true; EmojiPlugin.__f_EMOJI_DIR = new File(RuneLite.CACHE_DIR, "emojis"); }
    return EmojiPlugin.__f_EMOJI_DIR;
  }
  static set EMOJI_DIR(v) { EmojiPlugin.__f_EMOJI_DIR = v; EmojiPlugin.__f_EMOJI_DIR_done = true; }
  client;
  clientThread;
  chatIconManager;
  okHttpClient;
  gson;
  scheduledExecutorService;
  staticBase;
  index;
  imageCache = new HashMap();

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
    chatIconManager: { type: "ChatIconManager", anns: ["Inject"], ctor: () => ChatIconManager },
    okHttpClient: { type: "OkHttpClient", anns: ["Inject"], ctor: () => OkHttpClient },
    gson: { type: "Gson", anns: ["Inject"] },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Inject"] },
    staticBase: { type: "HttpUrl", anns: ["Inject","Named(runelite.static.base)"], ctor: () => HttpUrl },
    index: { type: "Index", anns: ["VisibleForTesting"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (EmojiPlugin.__clinitDone) return;
    EmojiPlugin.__clinitDone = true;
  }

  startUp() {
    this.scheduledExecutorService.execute(__mref(this, "initEmojiCache"));
  }

  onChatMessage(chatMessage) {
    switch (chatMessage.getType()) {
      case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
      case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
      case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
      case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
      default:
    }
    let messageNode = chatMessage.getMessageNode();
    let message = messageNode.getValue();
    let updatedMessage = this.updateMessage(message);
    if ((updatedMessage == null))
    {
      return;
    }
    messageNode.setValue(updatedMessage);
  }

  onOverheadTextChanged(event) {
    if ((!(event.getActor() instanceof Player)))
    {
      return;
    }
    let message = event.getOverheadText();
    let updatedMessage = this.updateMessage(message);
    if ((updatedMessage == null))
    {
      return;
    }
    event.getActor().setOverheadText(updatedMessage);
  }

  updateMessage(message) {
    if ((this.index == null))
    {
      return null;
    }
    let editedMessage = message;
    let idxStart = (-1);
    let idxStartWs = (-1);
    for (let i = 0; (i < message.length); (i++))
    {
      let c = message.charCodeAt(i);
      if ((c == 58))
      {
        if ((idxStart == (-1)))
        {
          (idxStart = i);
        }
        else
        {
          let emojiName = message.substring((idxStart + 1), i);
          (idxStart = (-1));
          let id = this.index.names.get_(emojiName);
          if ((id != null))
          {
            let emojiId = this.getEmojiChatIconIndex(emojiName, id);
            (editedMessage = editedMessage.replace(((":" + emojiName) + ":"), (("<img=" + this.chatIconManager.chatIconIndex(emojiId)) + ">")));
          }
        }
      }
      if (((Character.isWhitespace(c) || (c == 160)) || ((i + 1) == message.length)))
      {
        let idxEndWs = (((i + 1) == message.length) ? message.length : i);
        let shortname = Text.removeFormattingTags(message.substring((idxStartWs + 1), idxEndWs));
        (idxStart = (-1));
        (idxStartWs = i);
        let emoji = Emoji.getEmoji(shortname);
        if ((emoji != null))
        {
          let id = Integer.toHexString(emoji.codepoint);
          let emojiId = this.getEmojiChatIconIndex(emoji.name(), id);
          (editedMessage = editedMessage.replace(shortname, (("<img=" + this.chatIconManager.chatIconIndex(emojiId)) + ">")));
        }
      }
    }
    return ((message == editedMessage) ? null : editedMessage);
  }

  getEmojiChatIconIndex(name, codepoint) {
    let emojiId = this.imageCache.get_(codepoint);
    if ((emojiId != null))
    {
      return emojiId;
    }
    let iconId = this.chatIconManager.reserveChatIcon();
    this.imageCache.put(codepoint, iconId);
    this.scheduledExecutorService.submit(() => {
      try {
        let image = this.loadEmojiFromDisk(name, codepoint);
        this.chatIconManager.updateChatIcon(iconId, image);
      }
      catch (ex)
      {
        EmojiPlugin.log.error("Unable to load emoji {}", name, ex);
      }
});
    return iconId;
  }

  initEmojiCache() {
    EmojiPlugin.EMOJI_DIR.mkdirs();
    let indexFile = new File(EmojiPlugin.EMOJI_DIR, "index.json");
    this.download("emoji/index.json", indexFile, () => {
      {
        const in_ = new InputStreamReader(Files.asByteSource(indexFile).openStream());
        try {
          (this.index = this.gson.fromJson(in_, (Index).class));
        }
        catch (__e)
        {
          EmojiPlugin.log.error("Unable to load emoji index", ex);
        }
        finally
        {
          in_.close();
        }
      }
      try {
        let assetFile = new File(EmojiPlugin.EMOJI_DIR, "assets.zip");
        let hash = Files.asByteSource(assetFile).hash(Hashing.sha256()).toString();
        if (((this.index != null) && __eq(hash, this.index.assetsHash)))
        {
          EmojiPlugin.log.debug("Emoji assets are up to date");
          return;
        }
      }
      catch (ex)
      {
        EmojiPlugin.log.debug(null, ex);
      }
      EmojiPlugin.log.info("Downloading emoji assets");
      this.download("emoji/assets.zip", new File(EmojiPlugin.EMOJI_DIR, "assets.zip"), Runnables.doNothing());
});
  }

  download(srnPath, to, cb) {
    let url = this.staticBase.newBuilder().addPathSegments(srnPath).build();
    let request = new Request.Builder().url(url).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onResponse(call, response) {
      {
        const response = response;
        const in_ = response.body().byteStream();
        try {
          Files.asByteSink(to).writeFrom(in_);
        }
        catch (ex)
        {
          EmojiPlugin.log.error("unable to download {} to {}", srnPath, to, ex);
          throw ex;
        }
        finally
        {
          cb.run();
        }
      }
}
onFailure(call, e) {
      EmojiPlugin.log.error("Unable to download {}", url, e);
      cb.run();
}
 })());
  }

  loadEmojiFromDisk(name, id) {
    {
      const zipFile = new ZipFile(new File(EmojiPlugin.EMOJI_DIR, "assets.zip"));
      try {
        let entry = zipFile.getEntry((id + ".png"));
        if ((entry != null))
        {
          {
            const in_ = zipFile.getInputStream(entry);
            try {
              let image;
              {
                (image = ImageIO.read(in_));
              }
              EmojiPlugin.log.debug("Loaded emoji {}: {}", name, id);
              return image;
            }
            finally
            {
              in_.close();
            }
          }
        }
        throw new IOException((("file " + id) + ".png doesn't exist"));
      }
      finally
      {
        zipFile.close();
      }
    }
  }

}


export class Index {
  names = Collections.emptyMap();
  assetsHash;

  static __fieldAnns = {
    assetsHash: { type: "String", anns: ["SerializedName(assets_hash)"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Index.__clinitDone) return;
    Index.__clinitDone = true;
  }

}

