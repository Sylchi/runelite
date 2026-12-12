import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Plugin } from '../Plugin.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { RaidsConfig } from './RaidsConfig.js';

export class RaidsTimer extends InfoBox {
  startTime;
  config;
  floorTime;
  time;
  firstFloorTime;
  secondFloorTime;
  thirdFloorTime;
  olmTime;
  stopped;

  static __fieldAnns = {
    stopped: { type: "boolean", anns: ["Setter"] },
  };

  static __ctorParams = {
    3: [{ type: "Plugin", ctor: () => Plugin }, { type: "Instant", ctor: () => Instant }, { type: "RaidsConfig", ctor: () => RaidsConfig }],
  };

  constructor(plugin, startTime, raidsConfig) {
    super(null, plugin);
    (this.startTime = startTime);
    (this.config = raidsConfig);
    (this.floorTime = startTime);
    (this.stopped = false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RaidsTimer.__clinitDone) return;
    RaidsTimer.__clinitDone = true;
  }

  timeFloor() {
    let elapsed = Duration.between(this.floorTime, Instant.now());
    if ((this.firstFloorTime == null))
    {
      (this.firstFloorTime = LocalTime.ofSecondOfDay(elapsed.getSeconds()));
    }
    else
    if ((this.secondFloorTime == null))
    {
      (this.secondFloorTime = LocalTime.ofSecondOfDay(elapsed.getSeconds()));
    }
    else
    if ((this.thirdFloorTime == null))
    {
      (this.thirdFloorTime = LocalTime.ofSecondOfDay(elapsed.getSeconds()));
    }
    (this.floorTime = Instant.now());
  }

  timeOlm() {
    let elapsed = Duration.between(this.floorTime, Instant.now());
    (this.olmTime = LocalTime.ofSecondOfDay(elapsed.getSeconds()));
  }

  getText() {
    if ((this.startTime == null))
    {
      return "";
    }
    if ((!this.stopped))
    {
      let elapsed = Duration.between(this.startTime, Instant.now());
      (this.time = LocalTime.ofSecondOfDay(elapsed.getSeconds()));
    }
    if ((this.time.getHour() > 0))
    {
      return this.time.format(DateTimeFormatter.ofPattern("HH:mm"));
    }
    return this.time.format(DateTimeFormatter.ofPattern("mm:ss"));
  }

  getTextColor() {
    if (this.stopped)
    {
      return Color.GREEN;
    }
    return Color.WHITE;
  }

  getTooltip() {
    let builder = new StringBuilder();
    builder.append("Elapsed raid time: ");
    builder.append(this.time.format(DateTimeFormatter.ofPattern("HH:mm:ss")));
    if ((this.firstFloorTime != null))
    {
      builder.append("</br>First floor: ");
      builder.append(this.firstFloorTime.format(DateTimeFormatter.ofPattern("mm:ss")));
    }
    if ((this.secondFloorTime != null))
    {
      builder.append("</br>Second floor: ");
      builder.append(this.secondFloorTime.format(DateTimeFormatter.ofPattern("mm:ss")));
    }
    if ((this.thirdFloorTime != null))
    {
      builder.append("</br>Third floor: ");
      builder.append(this.thirdFloorTime.format(DateTimeFormatter.ofPattern("mm:ss")));
    }
    if ((this.olmTime != null))
    {
      builder.append("</br>Olm: ");
      builder.append(this.olmTime.format(DateTimeFormatter.ofPattern("mm:ss")));
    }
    return builder.toString();
  }

  render() {
    return this.config.raidsTimer();
  }

}

