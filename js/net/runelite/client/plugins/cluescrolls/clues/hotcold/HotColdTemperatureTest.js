import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdTemperature } from './HotColdTemperature.js';
import { assertEquals } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdTemperatureTest {
  static __f_VALID_MESSAGES_done = false;
  static get VALID_MESSAGES() {
    if (!HotColdTemperatureTest.__f_VALID_MESSAGES_done) { HotColdTemperatureTest.__f_VALID_MESSAGES_done = true; HotColdTemperatureTest.__f_VALID_MESSAGES = ["The device is warm, and warmer than last time.", "The device is visibly shaking and burns to the touch. This must be the spot.", "The device is cold.", "The device is ice cold.", "The device is very cold.", "The device is hot.", "The device is incredibly hot."]; }
    return HotColdTemperatureTest.__f_VALID_MESSAGES;
  }
  static set VALID_MESSAGES(v) { HotColdTemperatureTest.__f_VALID_MESSAGES = v; HotColdTemperatureTest.__f_VALID_MESSAGES_done = true; }
  static __f_INVALID_MESSAGES_done = false;
  static get INVALID_MESSAGES() {
    if (!HotColdTemperatureTest.__f_INVALID_MESSAGES_done) { HotColdTemperatureTest.__f_INVALID_MESSAGES_done = true; HotColdTemperatureTest.__f_INVALID_MESSAGES = ["The device is an octopus, and is wetter than last time.", "foobar", "a q p w", "My feet are cold, I should put them in some lukewarm water, or run hot water over them."]; }
    return HotColdTemperatureTest.__f_INVALID_MESSAGES;
  }
  static set INVALID_MESSAGES(v) { HotColdTemperatureTest.__f_INVALID_MESSAGES = v; HotColdTemperatureTest.__f_INVALID_MESSAGES_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdTemperatureTest.__clinitDone) return;
    HotColdTemperatureTest.__clinitDone = true;
  }

  testValidTemperatureMessages() {
    for (const message of HotColdTemperatureTest.VALID_MESSAGES)
    {
      assertNotNull(message, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.BEGINNER_HOT_COLD_TEMPERATURES, message));
      assertNotNull(message, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, message));
    }
  }

  testInvalidTemperatureMessages() {
    for (const message of HotColdTemperatureTest.INVALID_MESSAGES)
    {
      assertNull(message, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.BEGINNER_HOT_COLD_TEMPERATURES, message));
      assertNull(message, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, message));
    }
  }

  testAmbiguousTemperatureMessages() {
    assertEquals(HotColdTemperature.ICE_COLD, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, "The device is ice cold."));
    assertEquals(HotColdTemperature.VERY_COLD, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, "The device is very cold."));
    assertEquals(HotColdTemperature.VERY_HOT, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.MASTER_HOT_COLD_TEMPERATURES, "The device is very hot."));
    assertEquals(HotColdTemperature.COLD, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.BEGINNER_HOT_COLD_TEMPERATURES, "The device is cold, and warmer than last time."));
    assertEquals(HotColdTemperature.WARM, HotColdTemperature.getFromTemperatureSet(HotColdTemperature.BEGINNER_HOT_COLD_TEMPERATURES, "The device is warm, but colder than last time."));
  }

}

