import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PluginManager } from './PluginManager.js';
import { PluginModuleFactory } from './PluginModuleFactory.js';
import { Guice } from '../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Modules } from '../../../../../tools/runtime/com/google/inject/util/Modules.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { PrintWriter } from '../../../../../tools/runtime/java/io/PrintWriter.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { Client } from '../../api/Client.js';
import { RuneLite } from '../RuneLite.js';
import { RuneLiteModule } from '../RuneLiteModule.js';
import { RuntimeConfig } from '../RuntimeConfig.js';
import { RuntimeConfigLoader } from '../RuntimeConfigLoader.js';
import { Config } from '../config/Config.js';
import { ConfigManager } from '../config/ConfigManager.js';
import { EventBus } from '../eventbus/EventBus.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { any } from '../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { Mockito } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../tools/runtime/org/mockito/Mockito.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { Plugin } from './Plugin.js';

export class PluginManagerTest {
  static __f_PLUGIN_PACKAGE_done = false;
  static get PLUGIN_PACKAGE() {
    if (!PluginManagerTest.__f_PLUGIN_PACKAGE_done) { PluginManagerTest.__f_PLUGIN_PACKAGE_done = true; PluginManagerTest.__f_PLUGIN_PACKAGE = "net.runelite.client.plugins"; }
    return PluginManagerTest.__f_PLUGIN_PACKAGE;
  }
  static set PLUGIN_PACKAGE(v) { PluginManagerTest.__f_PLUGIN_PACKAGE = v; PluginManagerTest.__f_PLUGIN_PACKAGE_done = true; }
  folder = new TemporaryFolder();
  client = mock((Component).class, Mockito.withSettings().extraInterfaces((Client).class));
  configManager;
  pluginClasses;
  configClasses;

  static __fieldAnns = {
    folder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
    client: { type: "Client", anns: ["Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PluginManagerTest.__clinitDone) return;
    PluginManagerTest.__clinitDone = true;
  }

  before() {
    let okHttpClient = new OkHttpClient.Builder().addInterceptor((chain) => {
      throw new RuntimeException("in plugin manager test");
}).build();
    when(this.configManager.getConfig(any((Class).class))).thenAnswer((a) => {
      let c = a.getArgument(0);
      return mock(c);
});
    let configLoader = mock((RuntimeConfigLoader).class);
    when(configLoader.get_()).thenReturn(mock((RuntimeConfig).class));
    let injector = Guice.createInjector(Modules.override(new RuneLiteModule(okHttpClient, () => null, configLoader, true, false, false, RuneLite.DEFAULT_SESSION_FILE, null, null, false, false)).with(BoundFieldModule.of_(this)));
    RuneLite.setInjector(injector);
    (this.pluginClasses = new HashSet());
    (this.configClasses = new HashSet());
    let classes = ClassPath.from(getClass().getClassLoader()).getTopLevelClassesRecursive(PluginManagerTest.PLUGIN_PACKAGE);
    for (const classInfo of classes)
    {
      let clazz = classInfo.load();
      let pluginDescriptor = clazz.getAnnotation((PluginDescriptor).class);
      if ((pluginDescriptor != null))
      {
        this.pluginClasses.add(clazz);
        continue;
      }
      if ((Config).class.isAssignableFrom(clazz))
      {
        this.configClasses.add(clazz);
      }
    }
  }

  testLoadPlugins() {
    let pluginManager = new PluginManager(false, false, null, null, null, null, new PluginModuleFactory());
    pluginManager.loadCorePlugins();
    let plugins = pluginManager.getPlugins();
    let eventBus = new EventBus();
    plugins.forEach(__mref(eventBus, "register"));
    let expected = this.pluginClasses.stream().map((cl) => cl.getAnnotation((PluginDescriptor).class)).filter(__mref(Objects, "nonNull")).filter((pd) => (!pd.developerPlugin())).count();
    assertEquals(expected, plugins.size());
  }

  dumpGraph() {
    let pluginManager = new PluginManager(true, false, null, null, null, null, new PluginModuleFactory());
    pluginManager.loadCorePlugins();
    let graphvizInjector = Guice.createInjector(new GraphvizModule());
    let graphvizGrapher = graphvizInjector.getInstance((GraphvizGrapher).class);
    let dotFolder = this.folder.newFolder();
    {
      const out = new PrintWriter(new File(dotFolder, "runelite.dot"), "UTF-8");
      try {
        graphvizGrapher.setOut(out);
        graphvizGrapher.setRankdir("TB");
        graphvizGrapher.graph(RuneLite.getInjector());
      }
      finally
      {
        out.close();
      }
    }
    for (const p of pluginManager.getPlugins())
    {
      {
        const out = new PrintWriter(new File(dotFolder, (p.getName() + ".dot")), "UTF-8");
        try {
          graphvizGrapher.setOut(out);
          graphvizGrapher.setRankdir("TB");
          graphvizGrapher.graph(p.getInjector());
        }
        finally
        {
          out.close();
        }
      }
    }
  }

  ensureNoDuplicateConfigKeyNames() {
    for (const clazz of this.configClasses)
    {
      let configKeyNames = new HashSet();
      for (const method of clazz.getMethods())
      {
        if ((!method.isDefault()))
        {
          continue;
        }
        let annotation = method.getAnnotation((ConfigItem).class);
        if ((annotation == null))
        {
          continue;
        }
        let configKeyName = annotation.keyName();
        if (configKeyNames.contains(configKeyName))
        {
          throw new IllegalArgumentException(((("keyName " + configKeyName) + " is duplicated in ") + clazz));
        }
        configKeyNames.add(configKeyName);
      }
    }
  }

  testTopologicalSort() {
    let graph = GraphBuilder.directed().build();
    graph.addNode(1);
    graph.addNode(2);
    graph.addNode(3);
    graph.putEdge(1, 2);
    graph.putEdge(1, 3);
    let sorted = PluginManager.topologicalSort(graph);
    assertTrue((sorted.indexOf(1) < sorted.indexOf(2)));
    assertTrue((sorted.indexOf(1) < sorted.indexOf(3)));
  }

}

