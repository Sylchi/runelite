import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ElapsedTimer } from './ElapsedTimer.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class ElapsedTimerTest {
  static __clinitDone = false;
  static __clinit() {
    if (ElapsedTimerTest.__clinitDone) return;
    ElapsedTimerTest.__clinitDone = true;
  }

  testGetText() {
    let now = Instant.now();
    let fiveSecondsAgo = now.minusSeconds(5);
    let fiveMinutesAgo = now.minusSeconds((5 * 60));
    let oneHourAgo = now.minusSeconds((60 * 60));
    let fiveHoursAgo = now.minusSeconds(((5 * 60) * 60));
    assertEquals("00:00", ElapsedTimerTest.timerText(now, now));
    assertEquals("00:00", ElapsedTimerTest.timerText(now, null));
    assertEquals("00:05", ElapsedTimerTest.timerText(fiveSecondsAgo, now));
    assertEquals("00:05", ElapsedTimerTest.timerText(fiveSecondsAgo, null));
    assertEquals("04:55", ElapsedTimerTest.timerText(fiveMinutesAgo, fiveSecondsAgo));
    assertEquals("05:00", ElapsedTimerTest.timerText(fiveMinutesAgo, now));
    assertEquals("05:00", ElapsedTimerTest.timerText(fiveMinutesAgo, null));
    assertEquals("55:00", ElapsedTimerTest.timerText(oneHourAgo, fiveMinutesAgo));
    assertEquals("59:55", ElapsedTimerTest.timerText(oneHourAgo, fiveSecondsAgo));
    assertEquals("60:00", ElapsedTimerTest.timerText(oneHourAgo, now));
    assertEquals("60:00", ElapsedTimerTest.timerText(oneHourAgo, null));
    assertEquals("240:00", ElapsedTimerTest.timerText(fiveHoursAgo, oneHourAgo));
    assertEquals("295:00", ElapsedTimerTest.timerText(fiveHoursAgo, fiveMinutesAgo));
    assertEquals("299:55", ElapsedTimerTest.timerText(fiveHoursAgo, fiveSecondsAgo));
    assertEquals("300:00", ElapsedTimerTest.timerText(fiveHoursAgo, now));
    assertEquals("300:00", ElapsedTimerTest.timerText(fiveHoursAgo, null));
  }

  static timerText(startTime, lastTime) {
    ElapsedTimerTest.__clinit();
    return new ElapsedTimer(null, null, startTime, lastTime).getText();
  }

}

