import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConfigManager } from './ConfigManager.js';
import { ConfigProfile } from './ConfigProfile.js';
import { ProfileManager } from './ProfileManager.js';
import { TestConfig } from './TestConfig.js';
import { Guice } from '../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { Client } from '../../api/Client.js';
import { RuneLite } from '../RuneLite.js';
import { SessionManager } from '../account/SessionManager.js';
import { EventBus } from '../eventbus/EventBus.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../tools/runtime/org/junit/Assert.js';
import { anyLong } from '../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { ConfigClient } from './ConfigClient.js';
import { ConfigDescriptor } from './ConfigDescriptor.js';
import { RuneLiteConfig } from './RuneLiteConfig.js';

export class ConfigManagerTest {
  eventBus;
  executor;
  runeliteConfig;
  sessionfile = RuneLite.DEFAULT_SESSION_FILE;
  profile;
  client;
  configClient;
  sessionManager;
  profileManager;
  manager;

  static __fieldAnns = {
    eventBus: { type: "EventBus", anns: ["Mock","Bind"], ctor: () => EventBus },
    executor: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    runeliteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"], ctor: () => RuneLiteConfig },
    sessionfile: { type: "File", anns: ["Bind","Named(sessionfile)"], ctor: () => File },
    profile: { type: "String", anns: ["Bind","Named(profile)","Nullable"], ctor: () => String },
    client: { type: "Client", anns: ["Mock","Bind"] },
    configClient: { type: "ConfigClient", anns: ["Mock","Bind"], ctor: () => ConfigClient },
    sessionManager: { type: "SessionManager", anns: ["Mock","Bind"], ctor: () => SessionManager },
    profileManager: { type: "ProfileManager", anns: ["Mock","Bind"], ctor: () => ProfileManager },
    manager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ConfigManagerTest.__clinitDone) return;
    ConfigManagerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    let lock = mock((ProfileManager.Lock).class);
    when(lock.createProfile(anyString())).thenAnswer((a) => {
      let name = a.getArgument(0);
      let profile = new ConfigProfile(System.nanoTime());
      profile.setName(name);
      return profile;
});
    when(lock.createProfile(anyString(), anyLong())).thenAnswer((a) => {
      let name = a.getArgument(0);
      let id = a.getArgument(1);
      let profile = new ConfigProfile(id);
      profile.setName(name);
      return profile;
});
    when(this.profileManager.lock()).thenReturn(lock);
    this.manager.load();
  }

  testGetConfig() {
    this.manager.setConfiguration("test", "key", "moo");
    let conf = this.manager.getConfig((TestConfig).class);
    Assert.assertEquals("moo", conf.key());
  }

  testGetConfigDefault() {
    let conf = this.manager.getConfig((TestConfig).class);
    Assert.assertEquals("default", conf.key());
  }

  testSetConfig() {
    let conf = this.manager.getConfig((TestConfig).class);
    conf.key("new value");
    Assert.assertEquals("new value", conf.key());
  }

  testGetConfigDescriptor() {
    let conf = this.manager.getConfig((TestConfig).class);
    let descriptor = this.manager.getConfigDescriptor(conf);
    Assert.assertEquals(2, descriptor.getItems().size());
  }

  testResetNullDefaultConfig() {
    let conf = this.manager.getConfig((TestConfig).class);
    let descriptor = this.manager.getConfigDescriptor(conf);
    conf.nullDefaultKey("new value");
    this.manager.unsetConfiguration(descriptor.getGroup().value_(), "nullDefaultKey");
    this.manager.setDefaultConfiguration(conf, false);
    Assert.assertNull(conf.nullDefaultKey());
  }

  testKeySplitter() {
    for (const test of [["rsprofile", "rsprofile.123", "rsprofileThing"], ["rsprofile", null, "rsprofileThing"], ["foo", "rsprofile.123", "big.bad"], ["foo", null, "big.bad"], ["foo", "rsprofile.123", "456"], ["foo", null, "file.256"]])
    {
      let whole = ConfigManager.getWholeKey(test[0], test[1], test[2]);
      let split = ConfigManager.splitKey(whole);
      assertNotNull(split);
      Assert.assertEquals(split[0], test[0]);
      Assert.assertEquals(split[1], test[1]);
      Assert.assertEquals(split[2], test[2]);
    }
  }

}

