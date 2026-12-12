import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../api/Client.js';
import { EnumComposition } from '../../api/EnumComposition.js';
import { EnumID } from '../../api/EnumID.js';
import { FriendsChatRank } from '../../api/FriendsChatRank.js';
import { GameState } from '../../api/GameState.js';
import { IndexedSprite } from '../../api/IndexedSprite.js';
import { ClanTitle } from '../../api/clan/ClanTitle.js';
import { GameStateChanged } from '../../api/events/GameStateChanged.js';
import { ClientThread } from '../callback/ClientThread.js';
import { EventBus } from '../eventbus/EventBus.js';
import { AsyncBufferedImage } from '../util/AsyncBufferedImage.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { SpriteManager } from './SpriteManager.js';

export class ChatIconManager {
  static __f_IMAGE_DIMENSION_done = false;
  static get IMAGE_DIMENSION() {
    if (!ChatIconManager.__f_IMAGE_DIMENSION_done) { ChatIconManager.__f_IMAGE_DIMENSION_done = true; ChatIconManager.__f_IMAGE_DIMENSION = new Dimension(11, 11); }
    return ChatIconManager.__f_IMAGE_DIMENSION;
  }
  static set IMAGE_DIMENSION(v) { ChatIconManager.__f_IMAGE_DIMENSION = v; ChatIconManager.__f_IMAGE_DIMENSION_done = true; }
  static __f_IMAGE_OUTLINE_COLOR_done = false;
  static get IMAGE_OUTLINE_COLOR() {
    if (!ChatIconManager.__f_IMAGE_OUTLINE_COLOR_done) { ChatIconManager.__f_IMAGE_OUTLINE_COLOR_done = true; ChatIconManager.__f_IMAGE_OUTLINE_COLOR = new Color(33, 33, 33); }
    return ChatIconManager.__f_IMAGE_OUTLINE_COLOR;
  }
  static set IMAGE_OUTLINE_COLOR(v) { ChatIconManager.__f_IMAGE_OUTLINE_COLOR = v; ChatIconManager.__f_IMAGE_OUTLINE_COLOR_done = true; }
  client;
  spriteManager;
  clientThread;
  friendsChatRankImages;
  clanRankImages;
  friendsChatOffset = (-1);
  clanOffset = (-1);
  icons = new ArrayList();

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "SpriteManager", ctor: () => SpriteManager }, { type: "ClientThread", ctor: () => ClientThread }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, spriteManager, clientThread, eventBus) {
    (this.client = client);
    (this.spriteManager = spriteManager);
    (this.clientThread = clientThread);
    eventBus.register(this);
    clientThread.invokeLater(() => {
      if ((client.getGameState().getState() >= GameState.LOGIN_SCREEN.getState()))
      {
        if ((this.friendsChatOffset == (-1)))
        {
          this.loadRankIcons();
        }
        this.refreshIcons();
      }
});
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatIconManager.__clinitDone) return;
    ChatIconManager.__clinitDone = true;
  }

  onGameStateChanged(gameStateChanged) {
    let state = gameStateChanged.getGameState();
    if ((state == GameState.STARTING))
    {
      (this.friendsChatOffset = (this.clanOffset = (-1)));
      {
        for (const icon of this.icons)
        {
          (icon.idx = (-1));
        }
      }
    }
    else
    if ((state == GameState.LOGIN_SCREEN))
    {
      if ((this.friendsChatOffset == (-1)))
      {
        this.loadRankIcons();
      }
      this.refreshIcons();
    }
  }

  registerChatIcon(image) {
    if (((image == null) || (image instanceof AsyncBufferedImage)))
    {
      throw new IllegalArgumentException("invalid image");
    }
    let i = ImageUtil.getImageIndexedSprite(image, this.client);
    this.icons.add(new ChatIcon((-1), i));
    this.clientThread.invokeLater(__mref(this, "refreshIcons"));
    return (this.icons.size() - 1);
  }

  reserveChatIcon() {
    this.client.isClientThread();
    let dummy = new BufferedImage(13, 13, BufferedImage.TYPE_INT_RGB);
    let sprite = ImageUtil.getImageIndexedSprite(dummy, this.client);
    let modicons = this.client.getModIcons();
    (modicons = Arrays.copyOf(modicons, (modicons.length + 1)));
    (modicons[(modicons.length - 1)] = sprite);
    this.client.setModIcons(modicons);
    this.icons.add(new ChatIcon((modicons.length - 1), sprite));
    return (this.icons.size() - 1);
  }

  updateChatIcon(iconId, image) {
    let ci = this.icons.get_(iconId);
    let sprite = ImageUtil.getImageIndexedSprite(image, this.client);
    let idx = ci.idx;
    if ((idx == (-1)))
    {
      (ci.sprite = sprite);
      return;
    }
    let modicons = this.client.getModIcons();
    (modicons[idx] = sprite);
  }

  chatIconIndex(iconId) {
    if (((iconId < 0) || (iconId >= this.icons.size())))
    {
      return (-1);
    }
    return this.icons.get_(iconId).idx;
  }

  getRankImage(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof FriendsChatRank) return this.getRankImage$1(...__args);
      if (__args[0] instanceof ClanTitle) return this.getRankImage$1(...__args);
    }
  }

  getRankImage$1(friendsChatRank) {
    if ((friendsChatRank == FriendsChatRank.UNRANKED))
    {
      return null;
    }
    return this.friendsChatRankImages[(friendsChatRank.ordinal() - 1)];
  }

  getRankImage$1(clanTitle) {
    let rank = clanTitle.getId();
    let idx = ChatIconManager.clanRankToIdx(rank);
    return this.clanRankImages[idx];
  }

  getIconNumber(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof FriendsChatRank) return this.getIconNumber$1(...__args);
      if (__args[0] instanceof ClanTitle) return this.getIconNumber$1(...__args);
    }
  }

  getIconNumber$1(friendsChatRank) {
    return ((this.friendsChatOffset == (-1)) ? (-1) : ((this.friendsChatOffset + friendsChatRank.ordinal()) - 1));
  }

  getIconNumber$1(clanTitle) {
    let rank = clanTitle.getId();
    return ((this.clanOffset == (-1)) ? (-1) : (this.clanOffset + ChatIconManager.clanRankToIdx(rank)));
  }

  refreshIcons() {
    let chatIcons = this.client.getModIcons();
    if ((chatIcons == null))
    {
      return;
    }
    let offset = chatIcons.length;
    let newIcons = 0;
    for (const icon of this.icons)
    {
      (icon.idx < offset);
      if ((icon.idx == (-1)))
      {
        (newIcons++);
      }
    }
    if ((newIcons == 0))
    {
      return;
    }
    let newChatIcons = Arrays.copyOf(chatIcons, (chatIcons.length + newIcons));
    (newIcons = 0);
    for (const icon of this.icons)
    {
      if ((icon.idx == (-1)))
      {
        (icon.idx = (offset + (newIcons++)));
        (newChatIcons[icon.idx] = icon.sprite);
      }
    }
    this.client.setModIcons(newChatIcons);
  }

  loadRankIcons() {
    let friendsChatIcons = this.client.getEnum(EnumID.FRIENDS_CHAT_RANK_ICONS);
    let clanIcons = this.client.getEnum(EnumID.CLAN_RANK_GRAPHIC);
    {
      let modIcons = this.client.getModIcons();
      (this.friendsChatOffset = modIcons.length);
      (this.clanOffset = (this.friendsChatOffset + friendsChatIcons.size()));
      let blank = ImageUtil.getImageIndexedSprite(new BufferedImage(modIcons[0].getWidth(), modIcons[0].getHeight(), BufferedImage.TYPE_INT_ARGB), this.client);
      (modIcons = Arrays.copyOf(modIcons, ((this.friendsChatOffset + friendsChatIcons.size()) + clanIcons.size())));
      Arrays.fill(modIcons, this.friendsChatOffset, modIcons.length, blank);
      this.client.setModIcons(modIcons);
    }
    (this.friendsChatRankImages = new Array(friendsChatIcons.size()));
    (this.clanRankImages = new Array(clanIcons.size()));
    for (let i = 0; (i < friendsChatIcons.size()); (i++))
    {
      let fi = i;
      this.spriteManager.getSpriteAsync(friendsChatIcons.getIntValue(friendsChatIcons.getKeys()[i]), 0, (sprite) => {
        let modIcons = this.client.getModIcons();
        (this.friendsChatRankImages[fi] = ChatIconManager.friendsChatImageFromSprite(sprite));
        (modIcons[(this.friendsChatOffset + fi)] = ImageUtil.getImageIndexedSprite(this.friendsChatRankImages[fi], this.client));
});
    }
    for (let i = 0; (i < clanIcons.size()); (i++))
    {
      let key = clanIcons.getKeys()[i];
      let idx = ChatIconManager.clanRankToIdx(key);
      ((idx >= 0) && (idx < clanIcons.size()));
      this.spriteManager.getSpriteAsync(clanIcons.getIntValue(key), 0, (sprite) => {
        let modIcons = this.client.getModIcons();
        let img = ImageUtil.resizeCanvas(sprite, ChatIconManager.IMAGE_DIMENSION.width, ChatIconManager.IMAGE_DIMENSION.height);
        (this.clanRankImages[idx] = img);
        (modIcons[(this.clanOffset + idx)] = ImageUtil.getImageIndexedSprite(img, this.client));
});
    }
  }

  static friendsChatImageFromSprite(sprite) {
    ChatIconManager.__clinit();
    let canvas = ImageUtil.resizeCanvas(sprite, ChatIconManager.IMAGE_DIMENSION.width, ChatIconManager.IMAGE_DIMENSION.height);
    return ImageUtil.outlineImage(canvas, ChatIconManager.IMAGE_OUTLINE_COLOR);
  }

  static clanRankToIdx(key) {
    ChatIconManager.__clinit();
    return ((key < 0) ? (~key) : (key + 5));
  }

}


export class ChatIcon {
  idx = 0;
  sprite;

  static __clinitDone = false;
  static __clinit() {
    if (ChatIcon.__clinitDone) return;
    ChatIcon.__clinitDone = true;
  }

}

