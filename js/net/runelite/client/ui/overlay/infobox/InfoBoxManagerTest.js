import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { InfoBox } from './InfoBox.js';
import { InfoBoxPriority } from './InfoBoxPriority.js';
import { Guice } from '../../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../../api/Client.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../../config/RuneLiteConfig.js';
import { Plugin } from '../../../plugins/Plugin.js';
import { OverlayManager } from '../OverlayManager.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { InfoBoxManager } from './InfoBoxManager.js';

export class InfoBoxManagerTest {
  infoBoxManager;
  runeLiteConfig;
  configManager;
  client;
  overlayManager;

  static __fieldAnns = {
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxManagerTest.__clinitDone) return;
    InfoBoxManagerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testSorting() {
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.LOW));
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.HIGH));
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.MED));
    let order = this.infoBoxManager.getInfoBoxes().stream().map(__mref(InfoBox, "getPriority")).collect(Collectors.toList());
    assertEquals(Arrays.asList(InfoBoxPriority.HIGH, InfoBoxPriority.MED, InfoBoxPriority.LOW), order);
  }

  testSamePluginAndPriority() {
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.MED, "one"));
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.MED, "two"));
    this.infoBoxManager.addInfoBox(new TestInfobox(InfoBoxPriority.MED, "three"));
    assertEquals(3, this.infoBoxManager.getInfoBoxes().size());
    assertEquals("one", this.infoBoxManager.getInfoBoxes().get_(0).getText());
    assertEquals("two", this.infoBoxManager.getInfoBoxes().get_(1).getText());
    assertEquals("three", this.infoBoxManager.getInfoBoxes().get_(2).getText());
  }

}


export class TestInfobox extends InfoBox {
  static __f_PLUGIN_done = false;
  static get PLUGIN() {
    if (!TestInfobox.__f_PLUGIN_done) { TestInfobox.__f_PLUGIN_done = true; TestInfobox.__f_PLUGIN = mock((Plugin).class); }
    return TestInfobox.__f_PLUGIN;
  }
  static set PLUGIN(v) { TestInfobox.__f_PLUGIN = v; TestInfobox.__f_PLUGIN_done = true; }
  text;

  static __ctorParams = {
    1: [{ type: "InfoBoxPriority", ctor: () => InfoBoxPriority }],
    2: [{ type: "InfoBoxPriority", ctor: () => InfoBoxPriority }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof InfoBoxPriority) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof InfoBoxPriority && typeof __args[1] === 'string') {
      super(null, TestInfobox.PLUGIN);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(infoBoxPriority) {
    this.__ctor1(infoBoxPriority, null);
  }

  __ctor1(infoBoxPriority, text) {
    setPriority(infoBoxPriority);
    (this.text = text);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TestInfobox.__clinitDone) return;
    TestInfobox.__clinitDone = true;
    when(TestInfobox.PLUGIN.getName()).thenReturn("");
  }

  getText() {
    return this.text;
  }

  getTextColor() {
    return null;
  }

}

