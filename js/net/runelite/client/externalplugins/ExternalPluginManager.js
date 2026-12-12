import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PluginHubClassLoader } from './PluginHubClassLoader.js';
import { PluginHubManifest } from './PluginHubManifest.js';
import { HashMultimap } from '../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Multimap } from '../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Files } from '../../../../../tools/runtime/com/google/common/io/Files.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Random } from '../../../../../tools/runtime/java/util/Random.js';
import { RuneLite } from '../RuneLite.js';
import { ConfigManager } from '../config/ConfigManager.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ExternalPluginsChanged } from '../events/ExternalPluginsChanged.js';
import { ProfileChanged } from '../events/ProfileChanged.js';
import { Plugin } from '../plugins/Plugin.js';
import { PluginInstantiationException } from '../plugins/PluginInstantiationException.js';
import { PluginManager } from '../plugins/PluginManager.js';
import { SplashScreen } from '../ui/SplashScreen.js';
import { CountingInputStream } from '../util/CountingInputStream.js';
import { Text } from '../util/Text.js';
import { VerificationException } from '../util/VerificationException.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { ExternalPluginClient } from './ExternalPluginClient.js';

export class ExternalPluginManager {
  static __f_PLUGIN_LIST_KEY_done = false;
  static get PLUGIN_LIST_KEY() {
    if (!ExternalPluginManager.__f_PLUGIN_LIST_KEY_done) { ExternalPluginManager.__f_PLUGIN_LIST_KEY_done = true; ExternalPluginManager.__f_PLUGIN_LIST_KEY = "externalPlugins"; }
    return ExternalPluginManager.__f_PLUGIN_LIST_KEY;
  }
  static set PLUGIN_LIST_KEY(v) { ExternalPluginManager.__f_PLUGIN_LIST_KEY = v; ExternalPluginManager.__f_PLUGIN_LIST_KEY_done = true; }
  static __f_builtinExternals_done = false;
  static get builtinExternals() {
    if (!ExternalPluginManager.__f_builtinExternals_done) { ExternalPluginManager.__f_builtinExternals_done = true; ExternalPluginManager.__f_builtinExternals = null; }
    return ExternalPluginManager.__f_builtinExternals;
  }
  static set builtinExternals(v) { ExternalPluginManager.__f_builtinExternals = v; ExternalPluginManager.__f_builtinExternals_done = true; }
  safeMode;
  configManager;
  externalPluginClient;
  executor;
  pluginManager;
  eventBus;
  okHttpClient;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    safeMode: { type: "boolean", anns: ["Inject","Named(safeMode)"] },
  };

  static __ctorParams = {
    7: [{ type: "ConfigManager", ctor: () => ConfigManager }, { type: "ExternalPluginClient", ctor: () => ExternalPluginClient }, { type: "ScheduledExecutorService" }, { type: "PluginManager", ctor: () => PluginManager }, { type: "EventBus", ctor: () => EventBus }, { type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }],
  };

  constructor(configManager, externalPluginClient, executor, pluginManager, eventBus, okHttpClient, gson) {
    (this.configManager = configManager);
    (this.externalPluginClient = externalPluginClient);
    (this.executor = executor);
    (this.pluginManager = pluginManager);
    (this.eventBus = eventBus);
    (this.okHttpClient = okHttpClient);
    (this.gson = gson);
    executor.scheduleWithFixedDelay(() => externalPluginClient.submitPlugins(this.getInstalledExternalPlugins()), new Random().nextInt(60), 180, TimeUnit.MINUTES);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ExternalPluginManager.__clinitDone) return;
    ExternalPluginManager.__clinitDone = true;
  }

  loadExternalPlugins() {
    this.refreshPlugins();
    if ((ExternalPluginManager.builtinExternals != null))
    {
      this.pluginManager.loadPlugins(Lists.newArrayList(ExternalPluginManager.builtinExternals), null);
    }
  }

  onProfileChanged(profileChanged) {
    this.executor.submit(__mref(this, "refreshPlugins"));
  }

  refreshPlugins() {
    if (this.safeMode)
    {
      ExternalPluginManager.log.debug("External plugins are disabled in safe mode!");
      return;
    }
    let builtinExternalClasses = new HashSet();
    if ((ExternalPluginManager.builtinExternals != null))
    {
      for (const pluginClass of ExternalPluginManager.builtinExternals)
      {
        builtinExternalClasses.add(pluginClass.getName());
      }
    }
    let loadedExternalPlugins = HashMultimap.create();
    for (const p of this.pluginManager.getPlugins())
    {
      let m = ExternalPluginManager.getJarData(p.getClass());
      if ((m != null))
      {
        loadedExternalPlugins.put(m, p);
      }
    }
    let installedIDs = this.getInstalledExternalPlugins();
    if ((__isEmpty(installedIDs) && __isEmpty(loadedExternalPlugins)))
    {
      return;
    }
    let startup = SplashScreen.isOpen();
    try {
      let splashStart = (startup ? 0.6 : 0);
      let splashLength = (startup ? 0.1 : 1);
      if ((!startup))
      {
        SplashScreen.init();
      }
      let now = Instant.now();
      let keepAfter = now.minus(3, ChronoUnit.DAYS);
      SplashScreen.stage(splashStart, null, "Downloading external plugins");
      let externalPlugins = new HashSet();
      RuneLite.PLUGINS_DIR.mkdirs();
      try {
        let manifest = this.externalPluginClient.downloadManifestLite();
        let manifests = manifest.getJars().stream().collect(ImmutableMap.toImmutableMap(__mref(PluginHubManifest.JarData, "getInternalName"), Function.identity()));
        let needsDownload = new HashSet();
        let keep = new HashSet();
        for (const name of installedIDs)
        {
          let jarData = manifests.get_(name);
          if ((jarData != null))
          {
            externalPlugins.add(jarData);
            jarData.getJarFile().setLastModified(now.toEpochMilli());
            if ((!jarData.isValid()))
            {
              needsDownload.add(jarData);
            }
            else
            {
              keep.add(jarData.getJarFile());
            }
          }
        }
        let files = RuneLite.PLUGINS_DIR.listFiles();
        if ((files != null))
        {
          for (const fi of files)
          {
            if (((!keep.contains(fi)) && (fi.lastModified() < keepAfter.toEpochMilli())))
            {
              fi.delete_();
            }
          }
        }
        let toDownload = needsDownload.stream().mapToInt(__mref(PluginHubManifest.JarData, "getJarSize")).sum();
        let downloaded = 0;
        for (const jarData of needsDownload)
        {
          let url = this.externalPluginClient.getJarURL(jarData);
          {
            const res = this.okHttpClient.newCall(new Request.Builder().url(url).build()).execute();
            try {
              let fdownloaded = downloaded;
              (downloaded += jarData.getJarSize());
              let his = new HashingInputStream(Hashing.sha256(), new CountingInputStream(res.body().byteStream(), (i) => SplashScreen.stage((splashStart + (splashLength * 0.2)), (splashStart + (splashLength * 0.8)), null, ("Downloading " + jarData.getDisplayName()), (i + fdownloaded), toDownload, true)));
              Files.asByteSink(jarData.getJarFile()).writeFrom(his);
              if ((!__eq(PluginHubManifest.HASH_ENCODER.encodeToString(his.hash().asBytes()), jarData.getJarHash())))
              {
                throw new VerificationException((("Plugin " + jarData.getInternalName()) + " didn't match its hash"));
              }
            }
            catch (__e)
            {
              externalPlugins.remove(jarData);
              ExternalPluginManager.log.error("Unable to download external plugin \"{}\"", jarData.getInternalName(), e);
            }
            finally
            {
              res.close();
            }
          }
        }
      }
      catch (__e)
      {
        ExternalPluginManager.log.error("Unable to download external plugins", e);
        return;
      }
      SplashScreen.stage((splashStart + (splashLength * 0.8)), null, "Starting external plugins");
      let add = new HashSet();
      for (const jarData of externalPlugins)
      {
        if ((loadedExternalPlugins.removeAll(jarData).size() <= 0))
        {
          add.add(jarData);
        }
      }
      let remove = loadedExternalPlugins.values();
      for (const p of remove)
      {
        ExternalPluginManager.log.info("Stopping external plugin \"{}\"", p.getClass());
        try {
          SwingUtilities.invokeAndWait(() => {
            try {
              this.pluginManager.stopPlugin(p);
            }
            catch (e)
            {
              throw new RuntimeException(e);
            }
});
        }
        catch (__e)
        {
          ExternalPluginManager.log.warn("Unable to stop external plugin \"{}\"", p.getClass().getName(), e);
        }
        this.pluginManager.remove(p);
      }
      for (const jarData of add)
      {
        if ((!jarData.isValid()))
        {
          ExternalPluginManager.log.warn("Invalid plugin for validated manifest: {}", jarData);
          continue;
        }
        ExternalPluginManager.log.info("Loading external plugin \"{}\" jar \"{}\"", jarData.getInternalName(), jarData.getJarHash());
        let newPlugins = null;
        try {
          let cl = new PluginHubClassLoader(jarData, [jarData.getJarFile().toURI().toURL()], this.gson);
          if (Arrays.stream(cl.getStub().getPlugins()).anyMatch(__mref(builtinExternalClasses, "contains")))
          {
            ExternalPluginManager.log.debug("Skipping loading \"{}\" from hub as a conflicting builtin external is present", jarData.getInternalName());
            continue;
          }
          let clazzes = new ArrayList();
          for (const className of cl.getStub().getPlugins())
          {
            clazzes.add(cl.loadClass(className));
          }
          let newPlugins2 = (newPlugins = this.pluginManager.loadPlugins(clazzes, null));
          if ((!startup))
          {
            this.pluginManager.loadDefaultPluginConfiguration(newPlugins);
            SwingUtilities.invokeAndWait(() => {
              try {
                for (const p of newPlugins2)
                {
                  this.pluginManager.startPlugin(p);
                }
              }
              catch (e)
              {
                throw new RuntimeException(e);
              }
});
          }
        }
        catch (e) {
          if (e instanceof ThreadDeath)
          {
            throw e;
          }
          else if (e instanceof Throwable)
          {
            ExternalPluginManager.log.warn("Unable to start or load external plugin \"{}\"", jarData.getInternalName(), e);
            if ((newPlugins != null))
            {
              for (const p of newPlugins)
              {
                try {
                  SwingUtilities.invokeAndWait(() => {
                    try {
                      this.pluginManager.stopPlugin(p);
                    }
                    catch (e2)
                    {
                      throw new RuntimeException(e2);
                    }
});
                }
                catch (__e)
                {
                  ExternalPluginManager.log.info("Unable to fully stop plugin \"{}\"", jarData.getInternalName(), e2);
                }
                this.pluginManager.remove(p);
              }
            }
          }
          else throw e;
        }
      }
      if ((!startup))
      {
        this.eventBus.post(new ExternalPluginsChanged());
      }
    }
    finally
    {
      if ((!startup))
      {
        SplashScreen.stop();
      }
    }
  }

  getInstalledExternalPlugins() {
    let externalPluginsStr = this.configManager.getConfiguration(RuneLiteConfig.GROUP_NAME, ExternalPluginManager.PLUGIN_LIST_KEY);
    return Text.fromCSV(((externalPluginsStr == null) ? "" : externalPluginsStr));
  }

  install(key) {
    let plugins = new HashSet(this.getInstalledExternalPlugins());
    if (plugins.add(key))
    {
      this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, ExternalPluginManager.PLUGIN_LIST_KEY, Text.toCSV(plugins));
      this.executor.submit(__mref(this, "refreshPlugins"));
    }
  }

  remove(key) {
    let plugins = new HashSet(this.getInstalledExternalPlugins());
    if (plugins.remove(key))
    {
      this.configManager.setConfiguration(RuneLiteConfig.GROUP_NAME, ExternalPluginManager.PLUGIN_LIST_KEY, Text.toCSV(plugins));
      this.executor.submit(__mref(this, "refreshPlugins"));
    }
  }

  update() {
    this.executor.submit(__mref(this, "refreshPlugins"));
  }

  static getJarData(plugin) {
    ExternalPluginManager.__clinit();
    let cl = plugin.getClassLoader();
    if ((cl instanceof PluginHubClassLoader))
    {
      let ecl = cl;
      return ecl.getJarData();
    }
    return null;
  }

  static getDisplayData(plugin) {
    ExternalPluginManager.__clinit();
    let cl = plugin.getClassLoader();
    if ((cl instanceof PluginHubClassLoader))
    {
      let ecl = cl;
      return ecl.getStub();
    }
    return null;
  }

  static getInternalName(plugin) {
    ExternalPluginManager.__clinit();
    let jd = ExternalPluginManager.getJarData(plugin);
    return ((jd == null) ? null : jd.getInternalName());
  }

  static loadBuiltin(plugins) {
    ExternalPluginManager.__clinit();
    let assertsEnabled = false;
    assert(true);
    if ((!assertsEnabled))
    {
      throw new RuntimeException("Assertions are not enabled, add '-ea' to your VM options. Enabling assertions during development catches undefined behavior and incorrect API usage.");
    }
    (ExternalPluginManager.builtinExternals = plugins);
  }

}

