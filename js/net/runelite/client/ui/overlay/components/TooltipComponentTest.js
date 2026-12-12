import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { calculateTextWidth } from './TooltipComponent.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { anyString } from '../../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TooltipComponentTest {
  static __clinitDone = false;
  static __clinit() {
    if (TooltipComponentTest.__clinitDone) return;
    TooltipComponentTest.__clinitDone = true;
  }

  testCalculateTextWidth() {
    let fontMetics = mock((FontMetrics).class);
    when(fontMetics.stringWidth(anyString())).thenAnswer((invocation) => invocation.getArguments()[0].length);
    assertEquals(11, calculateTextWidth(fontMetics, "line1<col=ff0000>>line2"));
  }

}

