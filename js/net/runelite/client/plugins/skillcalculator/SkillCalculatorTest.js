import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { formatBonusPercentage } from './SkillCalculator.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class SkillCalculatorTest {
  static __clinitDone = false;
  static __clinit() {
    if (SkillCalculatorTest.__clinitDone) return;
    SkillCalculatorTest.__clinitDone = true;
  }

  testFormatBonusPercentage() {
    assertEquals("33.33", formatBonusPercentage(0.33333333));
    assertEquals("50", formatBonusPercentage(0.5));
    assertEquals("102.5", formatBonusPercentage(1.025));
    assertEquals("105", formatBonusPercentage(1.05));
    assertEquals("110", formatBonusPercentage(1.1));
    assertEquals("115", formatBonusPercentage(1.15));
    assertEquals("120", formatBonusPercentage(1.2));
    assertEquals("150", formatBonusPercentage(1.5));
    assertEquals("250", formatBonusPercentage(2.5));
    assertEquals("300", formatBonusPercentage(3));
    assertEquals("350", formatBonusPercentage(3.5));
    assertEquals("400", formatBonusPercentage(4));
    assertEquals("700", formatBonusPercentage(7));
  }

}

