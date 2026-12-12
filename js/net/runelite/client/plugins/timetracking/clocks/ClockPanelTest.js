import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClockPanel } from './ClockPanel.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { fail } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { Class } from '../../../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../../../tools/runtime/java/lang/Exception.js';
import { NumberFormatException } from '../../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ClockPanelTest {
  static __clinitDone = false;
  static __clinit() {
    if (ClockPanelTest.__clinitDone) return;
    ClockPanelTest.__clinitDone = true;
  }

  properColonSeparatedTimeStringShouldReturnCorrectSeconds() {
    assertEquals(5, ClockPanel.stringToSeconds("5"));
    assertEquals(50, ClockPanel.stringToSeconds("50"));
    assertEquals(120, ClockPanel.stringToSeconds("2:00"));
    assertEquals(120, ClockPanel.stringToSeconds("0:120"));
    assertEquals(120, ClockPanel.stringToSeconds("0:0:120"));
    assertEquals(1200, ClockPanel.stringToSeconds("20:00"));
    assertEquals(50, ClockPanel.stringToSeconds("00:00:50"));
    assertEquals(121, ClockPanel.stringToSeconds("00:02:01"));
    assertEquals(3660, ClockPanel.stringToSeconds("01:01:00"));
    assertEquals(9000, ClockPanel.stringToSeconds("2:30:00"));
    assertEquals(9033, ClockPanel.stringToSeconds("02:30:33"));
    assertEquals(82800, ClockPanel.stringToSeconds("23:00:00"));
    assertEquals(400271, ClockPanel.stringToSeconds("111:11:11"));
  }

  properIntuitiveTimeStringShouldReturnCorrectSeconds() {
    assertEquals(5, ClockPanel.stringToSeconds("5s"));
    assertEquals(50, ClockPanel.stringToSeconds("50s"));
    assertEquals(120, ClockPanel.stringToSeconds("2m"));
    assertEquals(120, ClockPanel.stringToSeconds("120s"));
    assertEquals(1200, ClockPanel.stringToSeconds("20m"));
    assertEquals(121, ClockPanel.stringToSeconds("2m1s"));
    assertEquals(121, ClockPanel.stringToSeconds("2m     1s"));
    assertEquals(3660, ClockPanel.stringToSeconds("1h 1m"));
    assertEquals(3660, ClockPanel.stringToSeconds("61m"));
    assertEquals(3660, ClockPanel.stringToSeconds("3660s"));
    assertEquals(9000, ClockPanel.stringToSeconds("2h 30m"));
    assertEquals(9033, ClockPanel.stringToSeconds("2h 30m 33s"));
    assertEquals(82800, ClockPanel.stringToSeconds("23h"));
    assertEquals(400271, ClockPanel.stringToSeconds("111h 11m 11s"));
  }

  incorrectTimeStringShouldThrowException() {
    let numberEx = (NumberFormatException).class;
    let dateTimeEx = (DateTimeParseException).class;
    this.tryFail("a", numberEx);
    this.tryFail("abc", numberEx);
    this.tryFail("aa:bb:cc", numberEx);
    this.tryFail("01:12=", numberEx);
    this.tryFail("s", dateTimeEx);
    this.tryFail("1s 1m", dateTimeEx);
    this.tryFail("20m:10s", dateTimeEx);
    this.tryFail("20hh10m10s", dateTimeEx);
  }

  tryFail(input, expectedException) {
    try {
      ClockPanel.stringToSeconds(input);
      fail(("Should have thrown " + expectedException.getSimpleName()));
    }
    catch (exception)
    {
      assertEquals(expectedException, exception.getClass());
    }
  }

}

