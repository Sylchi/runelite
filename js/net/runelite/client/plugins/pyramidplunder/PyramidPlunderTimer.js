import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Client } from '../../../api/Client.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PyramidPlunderConfig } from './PyramidPlunderConfig.js';
import { PyramidPlunderPlugin } from './PyramidPlunderPlugin.js';

export class PyramidPlunderTimer extends Timer {
  config;
  client;

  static __ctorParams = {
    5: [{ type: "Duration", ctor: () => Duration }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "PyramidPlunderPlugin", ctor: () => PyramidPlunderPlugin }, { type: "PyramidPlunderConfig", ctor: () => PyramidPlunderConfig }, { type: "Client" }],
  };

  constructor(duration, image, plugin, config, client) {
    super(duration.toMillis(), ChronoUnit.MILLIS, image, plugin);
    (this.config = config);
    (this.client = client);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PyramidPlunderTimer.__clinitDone) return;
    PyramidPlunderTimer.__clinitDone = true;
  }

  getTextColor() {
    let secondsLeft = Duration.between(Instant.now(), getEndTime()).getSeconds();
    return ((secondsLeft < this.config.timerLowWarning()) ? Color.RED.brighter() : Color.white);
  }

  getTooltip() {
    let floor = this.client.getVarbitValue(VarbitID.NTK_ROOM_NUMBER);
    let thievingLevel = this.client.getVarbitValue(VarbitID.NTK_THIEVING_REQUIRED);
    return String.format("Time remaining. Floor: %d. Thieving level: %d", floor, thievingLevel);
  }

  render() {
    return this.config.showExactTimer();
  }

}

