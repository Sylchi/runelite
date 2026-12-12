import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdTemperatureChange } from './HotColdTemperatureChange.js';
import { assertNotNull } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdTemperatureChangeTest {
  static __f_VALID_MESSAGES_done = false;
  static get VALID_MESSAGES() {
    if (!HotColdTemperatureChangeTest.__f_VALID_MESSAGES_done) { HotColdTemperatureChangeTest.__f_VALID_MESSAGES_done = true; HotColdTemperatureChangeTest.__f_VALID_MESSAGES = ["The device is warm, and warmer than last time.", "The device is cold, but colder than last time.", "The device is very hot, and the same temperature as last time."]; }
    return HotColdTemperatureChangeTest.__f_VALID_MESSAGES;
  }
  static set VALID_MESSAGES(v) { HotColdTemperatureChangeTest.__f_VALID_MESSAGES = v; HotColdTemperatureChangeTest.__f_VALID_MESSAGES_done = true; }
  static __f_INVALID_MESSAGES_done = false;
  static get INVALID_MESSAGES() {
    if (!HotColdTemperatureChangeTest.__f_INVALID_MESSAGES_done) { HotColdTemperatureChangeTest.__f_INVALID_MESSAGES_done = true; HotColdTemperatureChangeTest.__f_INVALID_MESSAGES = ["The device is cold.", "The device is ice cold.", "The device is very cold.", "The device is hot.", "The device is incredibly hot.", "The device is an octopus, and is wetter than last time", "foobar", "a q p w", "My feet are cold, I should put them in some lukewarm water, or run hot water over them.", "and warmer than and colder than and the same temperature"]; }
    return HotColdTemperatureChangeTest.__f_INVALID_MESSAGES;
  }
  static set INVALID_MESSAGES(v) { HotColdTemperatureChangeTest.__f_INVALID_MESSAGES = v; HotColdTemperatureChangeTest.__f_INVALID_MESSAGES_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdTemperatureChangeTest.__clinitDone) return;
    HotColdTemperatureChangeTest.__clinitDone = true;
  }

  testValidTemperatureChangeMessages() {
    for (const message of HotColdTemperatureChangeTest.VALID_MESSAGES)
    {
      assertNotNull(message, HotColdTemperatureChange.of_(message));
    }
  }

  testInvalidTemperatureChangeMessages() {
    for (const message of HotColdTemperatureChangeTest.INVALID_MESSAGES)
    {
      assertNull(message, HotColdTemperatureChange.of_(message));
    }
  }

}

