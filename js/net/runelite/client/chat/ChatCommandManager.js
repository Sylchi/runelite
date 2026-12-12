import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatCommand } from './ChatCommand.js';
import { ConcurrentHashMap } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { ChatMessage } from '../../api/events/ChatMessage.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ChatboxInput } from '../events/ChatboxInput.js';
import { PrivateMessageInput } from '../events/PrivateMessageInput.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { ChatInputManager } from './ChatInputManager.js';

export class ChatCommandManager {
  commands = new ConcurrentHashMap();
  scheduledExecutorService;

  static __ctorParams = {
    3: [{ type: "EventBus", ctor: () => EventBus }, { type: "ChatInputManager", ctor: () => ChatInputManager }, { type: "ScheduledExecutorService" }],
  };

  constructor(eventBus, chatInputManager, scheduledExecutorService) {
    (this.scheduledExecutorService = scheduledExecutorService);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatCommandManager.__clinitDone) return;
    ChatCommandManager.__clinitDone = true;
  }

  registerCommand(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.registerCommand$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.registerCommand$3(...__args);
    }
  }

  registerCommand$2(command, execute) {
    this.registerCommand(command, execute, null);
  }

  registerCommand$3(command, execute, input) {
    this.commands.put(command.toLowerCase(), new ChatCommand(command, false, execute, input));
  }

  registerCommandAsync(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string') return this.registerCommandAsync$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string') return this.registerCommandAsync$3(...__args);
    }
  }

  registerCommandAsync$2(command, execute) {
    this.registerCommandAsync(command, execute, null);
  }

  registerCommandAsync$3(command, execute, input) {
    this.commands.put(command.toLowerCase(), new ChatCommand(command, true, execute, input));
  }

  unregisterCommand(command) {
    this.commands.remove(command.toLowerCase());
  }

  onChatMessage(chatMessage) {
    switch (chatMessage.getType()) {
      case (typeof PUBLICCHAT === 'undefined' ? null : PUBLICCHAT):
      case (typeof MODCHAT === 'undefined' ? null : MODCHAT):
      case (typeof FRIENDSCHAT === 'undefined' ? null : FRIENDSCHAT):
      case (typeof PRIVATECHAT === 'undefined' ? null : PRIVATECHAT):
      case (typeof MODPRIVATECHAT === 'undefined' ? null : MODPRIVATECHAT):
      case (typeof PRIVATECHATOUT === 'undefined' ? null : PRIVATECHATOUT):
      case (typeof CLAN_CHAT === 'undefined' ? null : CLAN_CHAT):
      case (typeof CLAN_GUEST_CHAT === 'undefined' ? null : CLAN_GUEST_CHAT):
      case (typeof CLAN_GIM_CHAT === 'undefined' ? null : CLAN_GIM_CHAT):
      default:
    }
    let message = chatMessage.getMessage();
    let command = ChatCommandManager.extractCommand(message);
    let chatCommand = this.commands.get_(command.toLowerCase());
    if ((chatCommand == null))
    {
      return;
    }
    if (chatCommand.isAsync())
    {
      this.scheduledExecutorService.execute(() => chatCommand.getExecute().accept(chatMessage, message));
    }
    else
    {
      chatCommand.getExecute().accept(chatMessage, message);
    }
  }

  onChatboxInput(chatboxInput) {
    let message = chatboxInput.getValue();
    let command = ChatCommandManager.extractCommand(message);
    let chatCommand = this.commands.get_(command.toLowerCase());
    if ((chatCommand == null))
    {
      return;
    }
    let input = chatCommand.getInput();
    if ((input == null))
    {
      return;
    }
    if (input.test(chatboxInput, message))
    {
      chatboxInput.consume();
    }
  }

  onPrivateMessageInput(privateMessageInput) {
    let message = privateMessageInput.getMessage();
    let command = ChatCommandManager.extractCommand(message);
    let chatCommand = this.commands.get_(command.toLowerCase());
    if ((chatCommand == null))
    {
      return;
    }
    let input = chatCommand.getInput();
    if ((input == null))
    {
      return;
    }
    if (input.test(privateMessageInput, message))
    {
      privateMessageInput.consume();
    }
  }

  static extractCommand(message) {
    ChatCommandManager.__clinit();
    let idx = message.indexOf(32);
    if ((idx == (-1)))
    {
      return message;
    }
    return message.substring(0, idx);
  }

}

