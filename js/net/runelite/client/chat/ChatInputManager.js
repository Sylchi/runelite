import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../api/Client.js';
import { ScriptID } from '../../api/ScriptID.js';
import { CommandExecuted } from '../../api/events/CommandExecuted.js';
import { ScriptCallbackEvent } from '../../api/events/ScriptCallbackEvent.js';
import { VarClientID } from '../../api/gameval/VarClientID.js';
import { ClientThread } from '../callback/ClientThread.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ChatboxInput } from '../events/ChatboxInput.js';
import { PrivateMessageInput } from '../events/PrivateMessageInput.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatInputManager {
  static __f_RUNELITE_COMMAND_done = false;
  static get RUNELITE_COMMAND() {
    if (!ChatInputManager.__f_RUNELITE_COMMAND_done) { ChatInputManager.__f_RUNELITE_COMMAND_done = true; ChatInputManager.__f_RUNELITE_COMMAND = "runeliteCommand"; }
    return ChatInputManager.__f_RUNELITE_COMMAND;
  }
  static set RUNELITE_COMMAND(v) { ChatInputManager.__f_RUNELITE_COMMAND = v; ChatInputManager.__f_RUNELITE_COMMAND_done = true; }
  static __f_CHATBOX_INPUT_done = false;
  static get CHATBOX_INPUT() {
    if (!ChatInputManager.__f_CHATBOX_INPUT_done) { ChatInputManager.__f_CHATBOX_INPUT_done = true; ChatInputManager.__f_CHATBOX_INPUT = "chatboxInput"; }
    return ChatInputManager.__f_CHATBOX_INPUT;
  }
  static set CHATBOX_INPUT(v) { ChatInputManager.__f_CHATBOX_INPUT = v; ChatInputManager.__f_CHATBOX_INPUT_done = true; }
  static __f_PRIVATE_MESSAGE_done = false;
  static get PRIVATE_MESSAGE() {
    if (!ChatInputManager.__f_PRIVATE_MESSAGE_done) { ChatInputManager.__f_PRIVATE_MESSAGE_done = true; ChatInputManager.__f_PRIVATE_MESSAGE = "privateMessage"; }
    return ChatInputManager.__f_PRIVATE_MESSAGE;
  }
  static set PRIVATE_MESSAGE(v) { ChatInputManager.__f_PRIVATE_MESSAGE = v; ChatInputManager.__f_PRIVATE_MESSAGE_done = true; }
  client;
  eventBus;
  clientThread;
  sending;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "EventBus", ctor: () => EventBus }, { type: "ClientThread", ctor: () => ClientThread }],
  };

  constructor(client, eventBus, clientThread) {
    (this.client = client);
    (this.eventBus = eventBus);
    (this.clientThread = clientThread);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatInputManager.__clinitDone) return;
    ChatInputManager.__clinitDone = true;
  }

  onScriptCallbackEvent(event) {
    if (this.sending)
    {
      return;
    }
    switch (event.getEventName()) {
      case (typeof RUNELITE_COMMAND === 'undefined' ? null : RUNELITE_COMMAND):
      case (typeof CHATBOX_INPUT === 'undefined' ? null : CHATBOX_INPUT):
      case (typeof PRIVATE_MESSAGE === 'undefined' ? null : PRIVATE_MESSAGE):
    }
  }

  runCommand() {
    let typedText = this.client.getVarcStrValue(VarClientID.CHATINPUT).substring(2);
    ChatInputManager.log.debug("Command: {}", typedText);
    let split = typedText.split(" ");
    if ((split.length == 0))
    {
      return;
    }
    let command = split[0];
    let args = Arrays.copyOfRange(split, 1, split.length);
    let commandExecuted = new CommandExecuted(command, args);
    this.eventBus.post(commandExecuted);
  }

  handleInput(event) {
    let objectStack = this.client.getObjectStack();
    let intStack = this.client.getIntStack();
    let objectStackCount = this.client.getObjectStackSize();
    let intStackCount = this.client.getIntStackSize();
    let typedText = objectStack[(objectStackCount - 1)];
    let chatType = intStack[(intStackCount - 2)];
    let clanTarget = intStack[(intStackCount - 1)];
    let chatboxInput = new ChatboxInput(typedText, chatType, () => this.clientThread.invokeLater(() => this.sendChatboxInput(typedText, chatType, clanTarget)));
    this.eventBus.post(chatboxInput);
    if (chatboxInput.isConsumed())
    {
      (objectStack[(objectStackCount - 1)] = "");
    }
  }

  handlePrivateMessage(event) {
    let objectStack = this.client.getObjectStack();
    let intStack = this.client.getIntStack();
    let objectStackCount = this.client.getObjectStackSize();
    let intStackCount = this.client.getIntStackSize();
    let target = objectStack[(objectStackCount - 2)];
    let message = objectStack[(objectStackCount - 1)];
    let privateMessageInput = new PrivateMessageInput(target, message, () => this.clientThread.invokeLater(() => this.sendPrivmsg(target, message)));
    this.eventBus.post(privateMessageInput);
    if (privateMessageInput.isConsumed())
    {
      (intStack[(intStackCount - 1)] = 1);
      this.client.setObjectStackSize((objectStackCount - 2));
    }
  }

  sendChatboxInput(input, chatType, clanTarget) {
    (this.sending = true);
    try {
      this.client.createScriptEventBuilder(ScriptID.CHAT_SEND, input, chatType, clanTarget, 0, (-1)).build().setCanSendPackets(true).run();
    }
    finally
    {
      (this.sending = false);
    }
  }

  sendPrivmsg(target, message) {
    this.client.createScriptEventBuilder(ScriptID.PRIVMSG, target, message).build().setCanSendPackets(true).run();
  }

}

