import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Plugin } from './Plugin.js';
import { PluginClassLoader } from './PluginClassLoader.js';
import { PluginInstantiationException } from './PluginInstantiationException.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Key } from '../../../../../tools/runtime/com/google/inject/Key.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { RuneLite } from '../RuneLite.js';
import { Config } from '../config/Config.js';
import { ConfigManager } from '../config/ConfigManager.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { PluginChanged } from '../events/PluginChanged.js';
import { ProfileChanged } from '../events/ProfileChanged.js';
import { Scheduler } from '../task/Scheduler.js';
import { SplashScreen } from '../ui/SplashScreen.js';
import { GameEventManager } from '../util/GameEventManager.js';
import { ReflectUtil } from '../util/ReflectUtil.js';
import { Boolean } from '../../../../../tools/runtime/java/lang/Boolean.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { PluginModuleFactory } from './PluginModuleFactory.js';

export class PluginManager {
  static __f_PLUGIN_PACKAGE_done = false;
  static get PLUGIN_PACKAGE() {
    if (!PluginManager.__f_PLUGIN_PACKAGE_done) { PluginManager.__f_PLUGIN_PACKAGE_done = true; PluginManager.__f_PLUGIN_PACKAGE = "net.runelite.client.plugins"; }
    return PluginManager.__f_PLUGIN_PACKAGE;
  }
  static set PLUGIN_PACKAGE(v) { PluginManager.__f_PLUGIN_PACKAGE = v; PluginManager.__f_PLUGIN_PACKAGE_done = true; }
  static __f_SIDELOADED_PLUGINS_done = false;
  static get SIDELOADED_PLUGINS() {
    if (!PluginManager.__f_SIDELOADED_PLUGINS_done) { PluginManager.__f_SIDELOADED_PLUGINS_done = true; PluginManager.__f_SIDELOADED_PLUGINS = new File(RuneLite.RUNELITE_DIR, "sideloaded-plugins"); }
    return PluginManager.__f_SIDELOADED_PLUGINS;
  }
  static set SIDELOADED_PLUGINS(v) { PluginManager.__f_SIDELOADED_PLUGINS = v; PluginManager.__f_SIDELOADED_PLUGINS_done = true; }
  developerMode;
  safeMode;
  eventBus;
  scheduler;
  configManager;
  sceneTileManager;
  pluginModuleFactory;
  plugins = new CopyOnWriteArrayList();
  activePlugins = new CopyOnWriteArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    7: [{ type: "boolean" }, { type: "boolean" }, { type: "EventBus", ctor: () => EventBus }, { type: "Scheduler", ctor: () => Scheduler }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "Provider" }, { type: "PluginModuleFactory", ctor: () => PluginModuleFactory }],
  };

  constructor(developerMode, safeMode, eventBus, scheduler, configManager, sceneTileManager, pluginModuleFactory) {
    (this.developerMode = developerMode);
    (this.safeMode = safeMode);
    (this.eventBus = eventBus);
    (this.scheduler = scheduler);
    (this.configManager = configManager);
    (this.sceneTileManager = sceneTileManager);
    (this.pluginModuleFactory = pluginModuleFactory);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginManager.__clinitDone) return;
    PluginManager.__clinitDone = true;
  }

  onProfileChanged(profileChanged) {
    this.refreshPlugins();
  }

  refreshPlugins() {
    this.loadDefaultPluginConfiguration(null);
    SwingUtilities.invokeLater(() => {
      for (const plugin of this.getPlugins())
      {
        try {
          if ((this.isPluginEnabled(plugin) != this.activePlugins.contains(plugin)))
          {
            if (this.activePlugins.contains(plugin))
            {
              this.stopPlugin(plugin);
            }
            else
            {
              this.startPlugin(plugin);
            }
          }
        }
        catch (e)
        {
          PluginManager.log.error("Error during starting/stopping plugin {}", plugin.getClass().getSimpleName(), e);
        }
      }
});
  }

  getPluginConfigProxy(plugin) {
    try {
      let injector = plugin.getInjector();
      for (const key of injector.getBindings().keySet())
      {
        let type = key.getTypeLiteral().getRawType();
        if ((Config).class.isAssignableFrom(type))
        {
          return injector.getInstance(key);
        }
      }
    }
    catch (e) {
      if (e instanceof ThreadDeath)
      {
        throw e;
      }
      else if (e instanceof Throwable)
      {
        PluginManager.log.error("Unable to get plugin config", e);
      }
      else throw e;
    }
    return null;
  }

  getPluginConfigProxies(plugins) {
    let injectors = new ArrayList();
    if ((plugins == null))
    {
      injectors.add(RuneLite.getInjector());
      (plugins = this.getPlugins());
    }
    plugins.forEach((pl) => injectors.add(pl.getInjector()));
    let list = new ArrayList();
    for (const injector of injectors)
    {
      for (const key of injector.getBindings().keySet())
      {
        let type = key.getTypeLiteral().getRawType();
        if ((Config).class.isAssignableFrom(type))
        {
          let config = injector.getInstance(key);
          list.add(config);
        }
      }
    }
    return list;
  }

  loadDefaultPluginConfiguration(plugins) {
    try {
      for (const config of this.getPluginConfigProxies(plugins))
      {
        this.configManager.setDefaultConfiguration(config, false);
      }
    }
    catch (e) {
      if (e instanceof ThreadDeath)
      {
        throw e;
      }
      else if (e instanceof Throwable)
      {
        const ex = e;
        PluginManager.log.error("Unable to reset plugin configuration", ex);
      }
      else throw e;
    }
  }

  startPlugins() {
    let scannedPlugins = new ArrayList(this.plugins);
    let loaded = 0;
    for (const plugin of scannedPlugins)
    {
      try {
        SwingUtilities.invokeAndWait(() => {
          try {
            this.startPlugin(plugin);
          }
          catch (ex)
          {
            PluginManager.log.error("Unable to start plugin {}", plugin.getClass().getSimpleName(), ex);
          }
});
      }
      catch (__e)
      {
        throw new RuntimeException(e);
      }
      (loaded++);
      SplashScreen.stage(0.8, 1, null, "Starting plugins", loaded, scannedPlugins.size(), false);
    }
    for (const plugin of this.plugins)
    {
      ReflectUtil.queueInjectorAnnotationCacheInvalidation(plugin.injector);
    }
  }

  loadCorePlugins() {
    SplashScreen.stage(0.59, null, "Loading plugins");
    let classPath = ClassPath.from(getClass().getClassLoader());
    let plugins = classPath.getTopLevelClassesRecursive(PluginManager.PLUGIN_PACKAGE).stream().map(__mref(ClassInfo, "load")).collect(Collectors.toList());
    this.loadPlugins(plugins, (loaded, total) => SplashScreen.stage(0.6, 0.7, null, "Loading plugins", loaded, total, false));
  }

  loadSideLoadPlugins() {
    if ((!this.developerMode))
    {
      return;
    }
    let files = PluginManager.SIDELOADED_PLUGINS.listFiles();
    if ((files == null))
    {
      return;
    }
    for (const f of files)
    {
      if (f.getName().endsWith(".jar"))
      {
        PluginManager.log.info("Side-loading plugin {}", f);
        try {
          let classLoader = new PluginClassLoader(f, getClass().getClassLoader());
          let plugins = ClassPath.from(classLoader).getAllClasses().stream().map(__mref(ClassInfo, "load")).collect(Collectors.toList());
          this.loadPlugins(plugins, null);
        }
        catch (__e)
        {
          PluginManager.log.error("error sideloading plugin", ex);
        }
      }
    }
  }

  loadPlugins(plugins, onPluginLoaded) {
    let graph = GraphBuilder.directed().build();
    for (const clazz of plugins)
    {
      let pluginDescriptor = clazz.getAnnotation((PluginDescriptor).class);
      if ((pluginDescriptor == null))
      {
        if ((clazz.getSuperclass() == (Plugin).class))
        {
          PluginManager.log.error("Class {} is a plugin, but has no plugin descriptor", clazz);
        }
        continue;
      }
      if ((clazz.getSuperclass() != (Plugin).class))
      {
        PluginManager.log.error("Class {} has plugin descriptor, but is not a plugin", clazz);
        continue;
      }
      if ((pluginDescriptor.developerPlugin() && (!this.developerMode)))
      {
        continue;
      }
      if ((this.safeMode && (!pluginDescriptor.loadInSafeMode())))
      {
        PluginManager.log.debug("Disabling {} due to safe mode", clazz);
        this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, (Strings.isNullOrEmpty(pluginDescriptor.configName()) ? clazz.getSimpleName() : pluginDescriptor.configName()).toLowerCase(), false);
        continue;
      }
      graph.addNode(clazz);
    }
    for (const pluginClazz of graph.nodes())
    {
      let pluginDependencies = pluginClazz.getAnnotationsByType((PluginDependency).class);
      for (const pluginDependency of pluginDependencies)
      {
        if (graph.nodes().contains(pluginDependency.value_()))
        {
          graph.putEdge(pluginDependency.value_(), pluginClazz);
        }
      }
    }
    if (Graphs.hasCycle(graph))
    {
      throw new PluginInstantiationException("Plugin dependency graph contains a cycle!");
    }
    let sortedPlugins = PluginManager.topologicalSort(graph);
    let loaded = 0;
    let newPlugins = new ArrayList();
    for (const pluginClazz of sortedPlugins)
    {
      let plugin;
      try {
        (plugin = this.instantiate(this.plugins, pluginClazz));
        newPlugins.add(plugin);
        this.plugins.add(plugin);
      }
      catch (ex)
      {
        PluginManager.log.error("Error instantiating plugin {}!", pluginClazz, ex);
      }
      (loaded++);
      if ((onPluginLoaded != null))
      {
        onPluginLoaded.accept(loaded, sortedPlugins.size());
      }
    }
    return newPlugins;
  }

  startPlugin(plugin) {
    SwingUtilities.isEventDispatchThread();
    if ((this.activePlugins.contains(plugin) || (!this.isPluginEnabled(plugin))))
    {
      return false;
    }
    let conflicts = this.conflictsForPlugin(plugin);
    for (const conflict of conflicts)
    {
      if (this.isPluginEnabled(conflict))
      {
        this.setPluginEnabled(conflict, false);
      }
      if (this.activePlugins.contains(conflict))
      {
        this.stopPlugin(conflict);
      }
    }
    this.activePlugins.add(plugin);
    try {
      plugin.startUp();
      PluginManager.log.debug("Plugin {} is now running", plugin.getClass().getSimpleName());
      if ((this.sceneTileManager != null))
      {
        let gameEventManager = this.sceneTileManager.get_();
        if ((gameEventManager != null))
        {
          gameEventManager.simulateGameEvents(plugin);
        }
      }
      this.eventBus.register(plugin);
      this.scheduler.register(plugin);
      this.eventBus.post(new PluginChanged(plugin, true));
    }
    catch (e) {
      if (e instanceof ThreadDeath)
      {
        throw e;
      }
      else if (e instanceof Throwable)
      {
        const ex = e;
        try {
          this.stopPlugin(plugin);
        }
        catch (ex2)
        {
          PluginManager.log.error("unable to stop plugin", ex2);
        }
        throw new PluginInstantiationException(ex);
      }
      else throw e;
    }
    return true;
  }

  stopPlugin(plugin) {
    SwingUtilities.isEventDispatchThread();
    if ((!this.activePlugins.remove(plugin)))
    {
      return false;
    }
    this.scheduler.unregister(plugin);
    this.eventBus.unregister(plugin);
    try {
      plugin.shutDown();
      PluginManager.log.debug("Plugin {} is now stopped", plugin.getClass().getSimpleName());
      this.eventBus.post(new PluginChanged(plugin, false));
    }
    catch (ex)
    {
      throw new PluginInstantiationException(ex);
    }
    return true;
  }

  setPluginEnabled(plugin, enabled) {
    let pluginDescriptor = plugin.getClass().getAnnotation((PluginDescriptor).class);
    let keyName = (Strings.isNullOrEmpty(pluginDescriptor.configName()) ? plugin.getClass().getSimpleName() : pluginDescriptor.configName());
    this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, keyName.toLowerCase(), String.valueOf(enabled));
    if (enabled)
    {
      let conflicts = this.conflictsForPlugin(plugin);
      for (const conflict of conflicts)
      {
        if (this.isPluginEnabled(conflict))
        {
          this.setPluginEnabled(conflict, false);
        }
      }
    }
  }

  isPluginEnabled(plugin) {
    let pluginDescriptor = plugin.getClass().getAnnotation((PluginDescriptor).class);
    let keyName = (Strings.isNullOrEmpty(pluginDescriptor.configName()) ? plugin.getClass().getSimpleName() : pluginDescriptor.configName());
    let value_ = this.configManager.getConfiguration(RuneLiteConfig.GROUP_NAME, keyName.toLowerCase());
    return ((value_ != null) ? Boolean.parseBoolean(value_) : pluginDescriptor.enabledByDefault());
  }

  isPluginActive(plugin) {
    return this.activePlugins.contains(plugin);
  }

  instantiate(scannedPlugins, clazz) {
    let pluginDependencies = clazz.getAnnotationsByType((PluginDependency).class);
    let modules = new ArrayList();
    for (const pluginDependency of pluginDependencies)
    {
      let dependency = scannedPlugins.stream().filter((p) => (p.getClass() == pluginDependency.value_())).findFirst();
      if ((!dependency.isPresent()))
      {
        throw new PluginInstantiationException(((("Unmet dependency for " + clazz.getSimpleName()) + ": ") + pluginDependency.value_().getSimpleName()));
      }
      let module = dependency.get_().getPublicModule();
      if ((module == null))
      {
        throw new PluginInstantiationException((("Plugin dependency " + pluginDependency.value_().getSimpleName()) + " does not expose any services"));
      }
      modules.add(module);
    }
    let plugin;
    try {
      (plugin = clazz.getDeclaredConstructor().newInstance());
    }
    catch (e) {
      if (e instanceof ThreadDeath)
      {
        throw e;
      }
      else if (e instanceof Throwable)
      {
        const ex = e;
        throw new PluginInstantiationException(ex);
      }
      else throw e;
    }
    try {
      let parent = RuneLite.getInjector();
      modules.add(this.pluginModuleFactory.PluginModule(plugin));
      let pluginInjector = parent.createChildInjector(modules);
      (plugin.injector = pluginInjector);
    }
    catch (ex)
    {
      throw new PluginInstantiationException(ex);
    }
    PluginManager.log.debug("Loaded plugin {}", clazz.getSimpleName());
    return plugin;
  }

  add(plugin) {
    this.plugins.add(plugin);
  }

  remove(plugin) {
    this.plugins.remove(plugin);
  }

  getPlugins() {
    return this.plugins;
  }

  static topologicalSort(graph) {
    PluginManager.__clinit();
    let graphCopy = Graphs.copyOf(graph);
    let l = new ArrayList();
    let s = graphCopy.nodes().stream().filter((node) => (graphCopy.inDegree(node) == 0)).collect(Collectors.toSet());
    while ((!__isEmpty(s)))
    {
      let it = s.iterator();
      let n = it.next();
      it.remove();
      l.add(n);
      for (const m of new HashSet(graphCopy.successors(n)))
      {
        graphCopy.removeEdge(n, m);
        if ((graphCopy.inDegree(m) == 0))
        {
          s.add(m);
        }
      }
    }
    if ((!__isEmpty(graphCopy.edges())))
    {
      throw new RuntimeException("Graph has at least one cycle");
    }
    return l;
  }

  conflictsForPlugin(plugin) {
    let conflicts;
    {
      let desc = plugin.getClass().getAnnotation((PluginDescriptor).class);
      (conflicts = new HashSet(Arrays.asList(desc.conflicts())));
      conflicts.add(desc.name());
    }
    return this.plugins.stream().filter((p) => {
      if ((p == plugin))
      {
        return false;
      }
      let desc = p.getClass().getAnnotation((PluginDescriptor).class);
      if (conflicts.contains(desc.name()))
      {
        return true;
      }
      for (const conflict of desc.conflicts())
      {
        if (conflicts.contains(conflict))
        {
          return true;
        }
      }
      return false;
}).collect(Collectors.toList());
  }

}

