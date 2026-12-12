import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Guice } from '../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { EnumSet } from '../../../../../tools/runtime/java/util/EnumSet.js';
import { Client } from '../../api/Client.js';
import { WorldType } from '../../api/WorldType.js';
import { ItemID } from '../../api/gameval/ItemID.js';
import { ClientThread } from '../callback/ClientThread.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { ItemClient } from './ItemClient.js';
import { ItemManager } from './ItemManager.js';

export class ItemManagerTest {
  itemManager;
  client;
  scheduledExecutorService;
  clientThread;
  itemClient;
  runeLiteConfig;

  static __fieldAnns = {
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    itemClient: { type: "ItemClient", anns: ["Mock","Bind"], ctor: () => ItemClient },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemManagerTest.__clinitDone) return;
    ItemManagerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getWorldType()).thenReturn(EnumSet.noneOf((WorldType).class));
  }

  testGetWikiPrice() {
    let itemPrice = new ItemPrice();
    itemPrice.setId(ItemID.YEW_SEED);
    itemPrice.setName("Yew seed");
    itemPrice.setPrice(47975);
    itemPrice.setWikiPrice(50754);
    assertEquals(itemPrice.getWikiPrice(), this.itemManager.getWikiPrice(itemPrice));
  }

}

