import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Counter } from '../../ui/overlay/infobox/Counter.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { GameCounter } from './GameCounter.js';
import { TimersAndBuffsPlugin } from './TimersAndBuffsPlugin.js';

export class BuffCounter extends Counter {
  plugin;
  gameCounter;

  getPlugin() {
    return this.plugin;
  }

  setPlugin(v) {
    this.plugin = v;
  }

  getGameCounter() {
    return this.gameCounter;
  }

  setGameCounter(v) {
    this.gameCounter = v;
  }

  static __ctorParams = {
    3: [{ type: "TimersAndBuffsPlugin", ctor: () => TimersAndBuffsPlugin }, { type: "GameCounter", ctor: () => GameCounter }, { type: "int" }],
  };

  constructor(plugin, gameCounter, count) {
    super(null, this.plugin, count);
    (this.plugin = plugin);
    (this.gameCounter = gameCounter);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BuffCounter.__clinitDone) return;
    BuffCounter.__clinitDone = true;
  }

  getText() {
    return (this.gameCounter.isShouldDisplayCount() ? Integer.toString(getCount()) : "");
  }

  getTextColor() {
    return (this.gameCounter.getColorBoundaryType().shouldRecolor(getCount(), this.gameCounter.getBoundary()) ? this.gameCounter.getColor() : Color.WHITE);
  }

}

