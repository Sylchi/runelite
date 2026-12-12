import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Timer } from '../../ui/overlay/infobox/Timer.js';
import { NpcAggroAreaPlugin } from './NpcAggroAreaPlugin.js';

export class AggressionTimer extends Timer {
  plugin;

  static __ctorParams = {
    3: [{ type: "Duration", ctor: () => Duration }, { type: "BufferedImage", ctor: () => BufferedImage }, { type: "NpcAggroAreaPlugin", ctor: () => NpcAggroAreaPlugin }],
  };

  constructor(duration, image, plugin) {
    super(duration.toMillis(), ChronoUnit.MILLIS, image, this.plugin);
    setTooltip("Time until NPCs become unaggressive");
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AggressionTimer.__clinitDone) return;
    AggressionTimer.__clinitDone = true;
  }

  getTextColor() {
    let timeLeft = Duration.between(Instant.now(), getEndTime());
    if ((timeLeft.getSeconds() < 60))
    {
      return Color.RED.brighter();
    }
    return Color.WHITE;
  }

  render() {
    return (this.plugin.shouldDisplayTimer() && super.render());
  }

}

