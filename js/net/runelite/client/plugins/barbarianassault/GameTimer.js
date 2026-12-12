import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { GAME_TICKS } from '../../util/RSTimeUnit.js';

export class GameTimer {
  startTime = Instant.now();
  prevWave = this.startTime;

  static __clinitDone = false;
  static __clinit() {
    if (GameTimer.__clinitDone) return;
    GameTimer.__clinitDone = true;
  }

  getTime(waveTime) {
    let now = Instant.now();
    let elapsed;
    if (waveTime)
    {
      (elapsed = Duration.between(this.prevWave, now));
    }
    else
    {
      (elapsed = Duration.between(this.startTime, now).minus(Duration.of_(1, GAME_TICKS)));
    }
    return GameTimer.formatTime(LocalTime.ofSecondOfDay(elapsed.getSeconds()));
  }

  setWaveStartTime() {
    (this.prevWave = Instant.now());
  }

  static formatTime(time) {
    GameTimer.__clinit();
    if ((time.getHour() > 0))
    {
      return time.format(DateTimeFormatter.ofPattern("HH:mm"));
    }
    else
    if ((time.getMinute() > 9))
    {
      return time.format(DateTimeFormatter.ofPattern("mm:ss"));
    }
    else
    {
      return time.format(DateTimeFormatter.ofPattern("m:ss"));
    }
  }

}

