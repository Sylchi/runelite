import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ItemManager } from '../../game/ItemManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { ExaminePlugin } from './ExaminePlugin.js';

export class ExaminePluginTest {
  examinePlugin;
  client;
  chatMessageManager;
  itemManager;

  static __fieldAnns = {
    examinePlugin: { type: "ExaminePlugin", anns: ["Inject"], ctor: () => ExaminePlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ExaminePluginTest.__clinitDone) return;
    ExaminePluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testGetItemPrice() {
    let itemComposition = mock((ItemComposition).class);
    when(itemComposition.getMembersName()).thenReturn("Abyssal whip");
    when(itemComposition.getHaPrice()).thenReturn(2);
    when(this.itemManager.getItemPrice(ItemID.ABYSSAL_WHIP)).thenReturn(3);
    this.examinePlugin.getItemPrice(ItemID.ABYSSAL_WHIP, itemComposition, 2000000000);
    let argumentCaptor = ArgumentCaptor.forClass((QueuedMessage).class);
    verify(this.chatMessageManager).queue(argumentCaptor.capture());
    let queuedMessage = argumentCaptor.getValue();
    assertEquals("<colNORMAL>Price of <colHIGHLIGHT>2,000,000,000 x Abyssal whip<colNORMAL>:<colNORMAL> GE average <colHIGHLIGHT>6,000,000,000<colNORMAL> (<colHIGHLIGHT>3<colNORMAL>ea)<colNORMAL> HA value <colHIGHLIGHT>4,000,000,000<colNORMAL> (<colHIGHLIGHT>2<colNORMAL>ea)", queuedMessage.getRuneLiteFormattedMessage());
  }

}

