import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { BankConfig } from './BankConfig.js';
import { BankPlugin } from './BankPlugin.js';
import { ContainerPrices } from './ContainerPrices.js';

export class BankPluginTest {
  client;
  itemManager;
  bankConfig;
  bankPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    bankConfig: { type: "BankConfig", anns: ["Mock","Bind"], ctor: () => BankConfig },
    bankPlugin: { type: "BankPlugin", anns: ["Inject"], ctor: () => BankPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (BankPluginTest.__clinitDone) return;
    BankPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testValueSearch() {
    let itemId = ItemID.ABYSSAL_WHIP;
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(itemId, 30)]);
    when(this.client.getItemContainer(InventoryID.BANK)).thenReturn(itemContainer);
    let comp = mock((ItemComposition).class);
    when(comp.getHaPrice()).thenReturn(60000);
    when(this.itemManager.getItemPrice(itemId)).thenReturn(400000);
    when(this.itemManager.getItemComposition(itemId)).thenReturn(comp);
    assertTrue(this.bankPlugin.valueSearch(itemId, ">500k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "< 5.5b"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "500k - 20.6m"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "per=400k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ge per 50k - 20.6m"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ge per > 300k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha=1.8m"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha 500k - 20.6m"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha > 940k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha per=60k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha per 50k - 20.6m"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "ha per > 9k"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "qty=0"));
    assertTrue(this.bankPlugin.valueSearch(itemId, "qty<600"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "<500k"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "ha >2m"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "ge > 0.02b"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "ha per >100k"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "ge per > 1m"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "qty=1"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "qty>30"));
    assertFalse(this.bankPlugin.valueSearch(itemId, "1000k"));
  }

  testCalculate() {
    let coins = new Item(ItemID.COINS, Integer.MAX_VALUE);
    let whip = new Item(ItemID.ABYSSAL_WHIP, 1000000000);
    let items = ImmutableList.of_(coins, whip).toArray(new Array(0));
    let whipComp = mock((ItemComposition).class);
    when(whipComp.getHaPrice()).thenReturn(4);
    when(this.itemManager.getItemComposition(ItemID.ABYSSAL_WHIP)).thenReturn(whipComp);
    when(this.itemManager.getItemPrice(ItemID.ABYSSAL_WHIP)).thenReturn(3);
    let prices = this.bankPlugin.calculate(items);
    assertNotNull(prices);
    assertTrue((prices.getHighAlchPrice() > Integer.MAX_VALUE));
    assertTrue((prices.getGePrice() > Integer.MAX_VALUE));
  }

}

