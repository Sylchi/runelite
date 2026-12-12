import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemMapping } from './ItemMapping.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { assertFalse } from '../../../../../tools/runtime/org/junit/Assert.js';

export class ItemMappingTest {
  static __clinitDone = false;
  static __clinit() {
    if (ItemMappingTest.__clinitDone) return;
    ItemMappingTest.__clinitDone = true;
  }

  testCycles() {
    let mappings = ItemMapping.MAPPINGS;
    let graph = GraphBuilder.directed().build();
    for (const entry of mappings.entries())
    {
      graph.putEdge(entry.getKey(), entry.getValue().getTradeableItem());
    }
    assertFalse("item mapping contains a cycle", Graphs.hasCycle(graph));
  }

}

