import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { matches } from './WildcardMatcher.js';
import { assertFalse } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../tools/runtime/org/junit/Assert.js';

export class WildcardMatcherTest {
  static __clinitDone = false;
  static __clinit() {
    if (WildcardMatcherTest.__clinitDone) return;
    WildcardMatcherTest.__clinitDone = true;
  }

  testMatches() {
    assertTrue(matches("rune*", "rune pouch"));
    assertTrue(matches("rune*", "Rune pouch"));
    assertFalse(matches("Abyssal whip", "Adamant dagger"));
    assertTrue(matches("rune*", "Runeite Ore"));
    assertTrue(matches("Abyssal whip", "Abyssal whip"));
    assertTrue(matches("string $ with special character", "string $ with special character"));
  }

}

