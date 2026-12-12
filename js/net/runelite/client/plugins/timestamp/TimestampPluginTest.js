import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { TimestampConfig } from './TimestampConfig.js';
import { TimestampPlugin } from './TimestampPlugin.js';

export class TimestampPluginTest {
  client;
  config;
  plugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "TimestampConfig", anns: ["Mock","Bind"], ctor: () => TimestampConfig },
    plugin: { type: "TimestampPlugin", anns: ["Inject"], ctor: () => TimestampPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TimestampPluginTest.__clinitDone) return;
    TimestampPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testGenerateTimestamp() {
    when(this.config.timestampFormat()).thenReturn("[yyyy:MM:dd:HH:hh:mm:ss]");
    let configChanged = new ConfigChanged();
    configChanged.setGroup("timestamp");
    configChanged.setKey("format");
    configChanged.setNewValue("true");
    this.plugin.onConfigChanged(configChanged);
    let testInput = 1554667116;
    let testOutput = "[2019:04:07:15:03:58:36]";
    let timeZone = TimeZone.getTimeZone("America/New_York");
    this.plugin.getFormatter().setTimeZone(timeZone);
    assertTrue(__eq(this.plugin.generateTimestamp(testInput, timeZone.toZoneId()), testOutput));
  }

}

