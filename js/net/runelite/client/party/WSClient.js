import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Party } from './Party.js';
import { ConcurrentHashMap } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { RuneLite } from '../RuneLite.js';
import { EventBus } from '../eventbus/EventBus.js';
import { UserJoin } from './events/UserJoin.js';
import { UserPart } from './events/UserPart.js';
import { PartyMemberMessage } from './messages/PartyMemberMessage.js';
import { WebsocketMessage } from './messages/WebsocketMessage.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { AutoCloseable } from '../../../../../tools/runtime/java/lang/AutoCloseable.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class WSClient extends WebSocketListener {
  eventBus;
  okHttpClient;
  runeliteWs;
  gson;
  messageTypes = new ConcurrentHashMap();
  webSocket;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "EventBus", ctor: () => EventBus }, { type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "Gson" }],
  };

  constructor(eventBus, okHttpClient, runeliteWs, gson) {
    super(...arguments);
    (this.eventBus = eventBus);
    (this.okHttpClient = okHttpClient);
    (this.runeliteWs = runeliteWs);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WSClient.__clinitDone) return;
    WSClient.__clinitDone = true;
  }

  connect(partyId, memberId) {
    if ((this.webSocket != null))
    {
      throw new IllegalStateException("Already connected");
    }
    let request = new Request.Builder().url(this.runeliteWs.newBuilder().addQueryParameter("sessionId", UUID.randomUUID().toString()).addQueryParameter("partyId", String.valueOf(partyId)).addQueryParameter("memberId", String.valueOf(memberId)).build()).header("User-Agent", RuneLite.USER_AGENT).build();
    (this.webSocket = this.okHttpClient.newWebSocket(request, this));
    this.join(partyId, memberId);
  }

  isOpen() {
    return (this.webSocket != null);
  }

  registerMessage(message) {
    this.messageTypes.put(message.getSimpleName(), message);
  }

  unregisterMessage(message) {
    this.messageTypes.remove(message.getSimpleName());
  }

  join(partyId, memberId) {
    let join = Party.Join.newBuilder().setPartyId(partyId).setMemberId(memberId).build();
    let c2s = Party.C2S.newBuilder().setJoin(join).build();
    this.send(c2s);
  }

  send(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof WebsocketMessage) return this.send$1(...__args);
      return this.send$1(...__args);
    }
  }

  send$1(message) {
    WSClient.log.debug("Sending: {}", message);
    let json = this.gson.toJson(message);
    let data = Party.Data.newBuilder().setType(message.getClass().getSimpleName()).setData(com.google.protobuf.ByteString.copyFromUtf8(json)).build();
    let c2s = Party.C2S.newBuilder().setData(data).build();
    this.send(c2s);
  }

  send$1(message) {
    if ((this.webSocket == null))
    {
      throw new IllegalStateException("not connected");
    }
    this.webSocket.send(ByteString.of_(message.toByteArray()));
  }

  close() {
    if ((this.webSocket != null))
    {
      this.webSocket.close(1000, null);
      (this.webSocket = null);
    }
  }

  onOpen(webSocket, response) {
    WSClient.log.info("Websocket {} opened", webSocket);
  }

  onMessage(webSocket, bytes) {
    let s2c;
    try {
      (s2c = Party.S2C.parseFrom(bytes.toByteArray()));
    }
    catch (e)
    {
      WSClient.log.debug("Failed to deserialize message", e);
      return;
    }
    switch (s2c.getMsgCase()) {
      case (typeof JOIN === 'undefined' ? null : JOIN):
      case (typeof PART === 'undefined' ? null : PART):
      case (typeof DATA === 'undefined' ? null : DATA):
    }
  }

  onClosed(webSocket, code, reason) {
    WSClient.log.info("Websocket {} closed: {}/{}", webSocket, code, reason);
    if ((webSocket == this.webSocket))
    {
      (this.webSocket = null);
    }
  }

  onFailure(webSocket, t, response) {
    WSClient.log.warn("Error in websocket: {}", response, t);
    if ((webSocket == this.webSocket))
    {
      (this.webSocket = null);
    }
  }

}

