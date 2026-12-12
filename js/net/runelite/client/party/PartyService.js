import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PartyMember } from './PartyMember.js';
import { CharMatcher } from '../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Locale } from '../../../../../tools/runtime/java/util/Locale.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { ChatMessageType } from '../../api/ChatMessageType.js';
import { Client } from '../../api/Client.js';
import { GameState } from '../../api/GameState.js';
import { ItemComposition } from '../../api/ItemComposition.js';
import { ChatMessageManager } from '../chat/ChatMessageManager.js';
import { QueuedMessage } from '../chat/QueuedMessage.js';
import { EventBus } from '../eventbus/EventBus.js';
import { PartyChanged } from '../events/PartyChanged.js';
import { PartyMemberAvatar } from '../events/PartyMemberAvatar.js';
import { UserJoin } from './events/UserJoin.js';
import { UserPart } from './events/UserPart.js';
import { PartyChatMessage } from './messages/PartyChatMessage.js';
import { UserSync } from './messages/UserSync.js';
import { Text } from '../util/Text.js';
import { JAGEX_PRINTABLE_CHAR_MATCHER } from '../util/Text.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';
import { WSClient } from './WSClient.js';

export class PartyService {
  static __f_MAX_MESSAGE_LEN_done = false;
  static get MAX_MESSAGE_LEN() {
    if (!PartyService.__f_MAX_MESSAGE_LEN_done) { PartyService.__f_MAX_MESSAGE_LEN_done = true; PartyService.__f_MAX_MESSAGE_LEN = 150; }
    return PartyService.__f_MAX_MESSAGE_LEN;
  }
  static set MAX_MESSAGE_LEN(v) { PartyService.__f_MAX_MESSAGE_LEN = v; PartyService.__f_MAX_MESSAGE_LEN_done = true; }
  static __f_ALPHABET_done = false;
  static get ALPHABET() {
    if (!PartyService.__f_ALPHABET_done) { PartyService.__f_ALPHABET_done = true; PartyService.__f_ALPHABET = "bcdfghjklmnpqrstvwxyz"; }
    return PartyService.__f_ALPHABET;
  }
  static set ALPHABET(v) { PartyService.__f_ALPHABET = v; PartyService.__f_ALPHABET_done = true; }
  client;
  wsClient;
  eventBus;
  chat;
  members = new ArrayList();
  partyId;
  memberId = PartyService.randomMemberId();
  partyPassphrase;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    partyId: { type: "long", anns: ["Getter"] },
    partyPassphrase: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "WSClient", ctor: () => WSClient }, { type: "EventBus", ctor: () => EventBus }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }],
  };

  constructor(client, wsClient, eventBus, chat) {
    (this.client = client);
    (this.wsClient = wsClient);
    (this.eventBus = eventBus);
    (this.chat = chat);
    eventBus.register(this);
    wsClient.registerMessage((UserSync).class);
    wsClient.registerMessage((PartyChatMessage).class);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyService.__clinitDone) return;
    PartyService.__clinitDone = true;
  }

  generatePassphrase() {
    this.client.isClientThread();
    let r = new Random();
    let sb = new StringBuilder();
    if ((this.client.getGameState().getState() >= GameState.LOGIN_SCREEN.getState()))
    {
      let len = 0;
      let matcher = CharMatcher.javaLetter();
      do
      {
        let itemId = r.nextInt(this.client.getItemCount());
        let def = this.client.getItemDefinition(itemId);
        let name = def.getMembersName();
        if ((((name == null) || __isEmpty(name)) || __eqIgnoreCase(name, "null")))
        {
          continue;
        }
        let split = name.split(" ");
        let token = split[r.nextInt(split.length)];
        if (((!matcher.matchesAllOf(token)) || (token.length <= 2)))
        {
          continue;
        }
        if ((sb.length > 0))
        {
          sb.append(45);
        }
        sb.append(token.toLowerCase(Locale.US));
        (len++);
      }
      while ((len < 4));
    }
    else
    {
      let len = 0;
      do
      {
        if ((sb.length > 0))
        {
          sb.append(45);
        }
        for (let i = 0; (i < 5); (i++))
        {
          sb.append(PartyService.ALPHABET.charCodeAt(r.nextInt(PartyService.ALPHABET.length)));
        }
        (len++);
      }
      while ((len < 4));
    }
    let partyPassphrase = sb.toString();
    PartyService.log.debug("Generated party passphrase {}", partyPassphrase);
    return partyPassphrase;
  }

  changeParty(passphrase) {
    if (this.wsClient.isOpen())
    {
      this.wsClient.close();
      (this.memberId = PartyService.randomMemberId());
    }
    let id = ((passphrase != null) ? PartyService.passphraseToId(passphrase) : 0);
    PartyService.log.debug("Party change to {} (id {})", passphrase, id);
    this.members.clear();
    (this.partyId = id);
    (this.partyPassphrase = passphrase);
    if ((passphrase == null))
    {
      this.eventBus.post(new PartyChanged(null, null));
      return;
    }
    this.wsClient.connect(this.partyId, this.memberId);
    this.eventBus.post(new PartyChanged(this.partyPassphrase, this.partyId));
  }

  send(message) {
    if ((!this.wsClient.isOpen()))
    {
      PartyService.log.debug("Reconnecting to server");
      this.members.clear();
      this.wsClient.connect(this.partyId, this.memberId);
    }
    this.wsClient.send(message);
  }

  onUserJoin(message) {
    if ((this.partyId != message.getPartyId()))
    {
      return;
    }
    let partyMember = this.getMemberById(message.getMemberId());
    if ((partyMember == null))
    {
      (partyMember = new PartyMember(message.getMemberId()));
      this.members.add(partyMember);
      PartyService.log.debug("User {} joins party, {} members", partyMember, this.members.size());
    }
    let localMember = this.getLocalMember();
    if (((localMember != null) && (localMember == partyMember)))
    {
      PartyService.log.debug("Requesting sync");
      let userSync = new UserSync();
      this.wsClient.send(userSync);
    }
  }

  onUserPart(message) {
    if (this.members.removeIf((member) => (member.getMemberId() == message.getMemberId())))
    {
      PartyService.log.debug("User {} leaves party, {} members", message.getMemberId(), this.members.size());
    }
  }

  onPartyChatMessage(message) {
    let member = this.getMemberById(message.getMemberId());
    if (((member == null) || (!member.isLoggedIn())))
    {
      PartyService.log.debug("Dropping party chat from non logged-in member");
      return;
    }
    let sentMesage = JAGEX_PRINTABLE_CHAR_MATCHER.retainFrom(message.getValue()).replaceAll("<img=.+>", "");
    if ((sentMesage.length > PartyService.MAX_MESSAGE_LEN))
    {
      (sentMesage = sentMesage.substring(0, PartyService.MAX_MESSAGE_LEN));
    }
    this.chat.queue(QueuedMessage.builder().type(ChatMessageType.FRIENDSCHAT).sender("Party").name(member.getDisplayName()).runeLiteFormattedMessage(sentMesage).build());
  }

  getLocalMember() {
    return this.getMemberById(this.memberId);
  }

  getMemberById(id) {
    for (const member of this.members)
    {
      if ((id == member.getMemberId()))
      {
        return member;
      }
    }
    return null;
  }

  getMemberByDisplayName(name) {
    let sanitized = Text.removeTags(Text.toJagexName(name));
    for (const member of this.members)
    {
      if ((member.isLoggedIn() && __eq(sanitized, member.getDisplayName())))
      {
        return member;
      }
    }
    return null;
  }

  getMembers() {
    return Collections.unmodifiableList(this.members);
  }

  isInParty() {
    return (this.partyId != 0);
  }

  setPartyMemberAvatar(memberID, image) {
    let memberById = this.getMemberById(memberID);
    if ((memberById != null))
    {
      (memberById.avatar = image);
      this.eventBus.post(new PartyMemberAvatar(memberID, image));
    }
  }

  static passphraseToId(passphrase) {
    PartyService.__clinit();
    return (Hashing.sha256().hashBytes(__getBytes(passphrase)).asLong() & Long.MAX_VALUE);
  }

  static randomMemberId() {
    PartyService.__clinit();
    return (new Random().nextLong() & Long.MAX_VALUE);
  }

}

