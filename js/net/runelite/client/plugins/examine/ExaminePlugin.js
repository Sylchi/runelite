import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PendingExamine } from './PendingExamine.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class ExaminePlugin extends Plugin {
  pending = new ArrayDeque();
  client;
  itemManager;
  chatMessageManager;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ExaminePlugin.__clinitDone) return;
    ExaminePlugin.__clinitDone = true;
  }

  onGameStateChanged(event) {
    this.pending.clear();
  }

  onMenuOptionClicked(event) {
    if ((!__eq(event.getMenuOption(), "Examine")))
    {
      return;
    }
    let type;
    let id;
    let quantity = (-1);
    switch (event.getMenuAction()) {
      case (typeof EXAMINE_ITEM_GROUND === 'undefined' ? null : EXAMINE_ITEM_GROUND):
      case (typeof CC_OP_LOW_PRIORITY === 'undefined' ? null : CC_OP_LOW_PRIORITY):
      default:
    }
    let pendingExamine = new PendingExamine();
    pendingExamine.setResponseType(type);
    pendingExamine.setId(id);
    pendingExamine.setQuantity(quantity);
    this.pending.push(pendingExamine);
  }

  onChatMessage(event) {
    if (__isEmpty(this.pending))
    {
      return;
    }
    let pendingExamine = this.pending.peek();
    if ((pendingExamine.getResponseType() != event.getType()))
    {
      ExaminePlugin.log.debug("Type mismatch for pending examine: {} != {}", pendingExamine.getResponseType(), event.getType());
      return;
    }
    this.pending.pop();
    ExaminePlugin.log.debug("Got examine type {} {}: {}", pendingExamine.getResponseType(), pendingExamine.getId(), event.getMessage());
    let itemId = pendingExamine.getId();
    let itemQuantity = pendingExamine.getQuantity();
    if ((itemId == ItemID.COINS))
    {
      return;
    }
    let itemComposition = this.itemManager.getItemComposition(itemId);
    this.getItemPrice(itemComposition.getId(), itemComposition, itemQuantity);
  }

  findItemFromWidget(widgetId, childIdx) {
    let widgetGroup = WidgetUtil.componentToInterface(widgetId);
    let widget = this.client.getWidget(widgetId);
    if ((widget == null))
    {
      return null;
    }
    if ((InterfaceID.WORNITEMS == widgetGroup))
    {
      let widgetItem = widget.getChild(1);
      if ((widgetItem != null))
      {
        return [widgetItem.getItemQuantity(), widgetItem.getItemId()];
      }
    }
    else
    if ((InterfaceID.SMITHING == widgetGroup))
    {
      let widgetItem = widget.getChild(2);
      if ((widgetItem != null))
      {
        return [widgetItem.getItemQuantity(), widgetItem.getItemId()];
      }
    }
    else
    if ((InterfaceID.SHOPMAIN == widgetGroup))
    {
      let widgetItem = widget.getChild(childIdx);
      if ((widgetItem != null))
      {
        return [1, widgetItem.getItemId()];
      }
    }
    else
    {
      let widgetItem = widget.getChild(childIdx);
      if (((widgetItem != null) && (widgetItem.getItemId() > (-1))))
      {
        return [widgetItem.getItemQuantity(), widgetItem.getItemId()];
      }
    }
    return null;
  }

  getItemPrice(id, itemComposition, quantity) {
    (quantity = Math.max(1, quantity));
    let gePrice = this.itemManager.getItemPrice(id);
    let alchPrice = itemComposition.getHaPrice();
    if (((gePrice > 0) || (alchPrice > 0)))
    {
      let message = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Price of ").append(ChatColorType.HIGHLIGHT);
      if ((quantity > 1))
      {
        message.append(QuantityFormatter.formatNumber(quantity)).append(" x ");
      }
      message.append(itemComposition.getMembersName()).append(ChatColorType.NORMAL).append(":");
      if ((gePrice > 0))
      {
        message.append(ChatColorType.NORMAL).append(" GE average ").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber((gePrice * quantity)));
        if ((quantity > 1))
        {
          message.append(ChatColorType.NORMAL).append(" (").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber(gePrice)).append(ChatColorType.NORMAL).append("ea)");
        }
      }
      if ((alchPrice > 0))
      {
        message.append(ChatColorType.NORMAL).append(" HA value ").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber((alchPrice * quantity)));
        if ((quantity > 1))
        {
          message.append(ChatColorType.NORMAL).append(" (").append(ChatColorType.HIGHLIGHT).append(QuantityFormatter.formatNumber(alchPrice)).append(ChatColorType.NORMAL).append("ea)");
        }
      }
      this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.ITEM_EXAMINE).runeLiteFormattedMessage(message.build()).build());
    }
  }

}

