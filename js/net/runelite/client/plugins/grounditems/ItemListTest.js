import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GroundItem } from './GroundItem.js';
import { ItemList } from './ItemList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Strings } from '../../../../../../tools/runtime/joptsimple/internal/Strings.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemListTest {
  static __clinitDone = false;
  static __clinit() {
    if (ItemListTest.__clinitDone) return;
    ItemListTest.__clinitDone = true;
  }

  static item(name, qty) {
    ItemListTest.__clinit();
    return GroundItem.builder().name(name).quantity(qty).build();
  }

  testLoadItems() {
    let loader = new ItemList(Arrays.asList("rune*", "Abyssal whip"));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("rune pouch", 1)));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Rune pouch", 1)));
    assertEquals(ItemList.NONE, loader.matches(ItemListTest.item("Adamant dagger", 1)));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Runeite Ore", 1)));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Abyssal whip", 1)));
    assertEquals(ItemList.NONE, loader.matches(ItemListTest.item("Abyssal dagger", 1)));
  }

  testLoadQuantities() {
    let loader = new ItemList(Arrays.asList("rune* < 3", "*whip>3", "nature*<5", "*rune > 30"));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Nature Rune", 50)));
    assertEquals(ItemList.NONE, loader.matches(ItemListTest.item("Nature Impling", 5)));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Abyssal whip", 4)));
    assertEquals(ItemList.NONE, loader.matches(ItemListTest.item("Abyssal dagger", 1)));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item("Rune Longsword", 2)));
  }

  testExplosive() {
    let name = (("archer" + Strings.repeat(101, 50000)) + "s ring");
    let loader = new ItemList(List.of_((name + "* < 100")));
    assertNotEquals(ItemList.NONE, loader.matches(ItemListTest.item(name, 50)));
    assertEquals(ItemList.NONE, loader.matches(ItemListTest.item(name, 150)));
  }

}

