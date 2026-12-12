import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ClassPreloader } from './ClassPreloader.js';
import { RuneLiteModule } from './RuneLiteModule.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { RuntimeConfigLoader } from './RuntimeConfigLoader.js';
import { Updater } from './Updater.js';
import { MoreObjects } from '../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Guice } from '../../../../tools/runtime/com/google/inject/Guice.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { StandardCharsets } from '../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../tools/runtime/java/nio/file/Path.js';
import { Paths } from '../../../../tools/runtime/java/nio/file/Paths.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { Locale } from '../../../../tools/runtime/java/util/Locale.js';
import { Stream } from '../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../api/Client.js';
import { SessionManager } from './account/SessionManager.js';
import { ConfigManager } from './config/ConfigManager.js';
import { DiscordService } from './discord/DiscordService.js';
import { EventBus } from './eventbus/EventBus.js';
import { ExternalPluginManager } from './externalplugins/ExternalPluginManager.js';
import { PluginManager } from './plugins/PluginManager.js';
import { ClientLoader } from './rs/ClientLoader.js';
import { Account } from './rs/auth/Account.js';
import { JagexAuthService } from './rs/auth/JagexAuthService.js';
import { Session } from './rs/auth/Session.js';
import { ClientUI } from './ui/ClientUI.js';
import { FatalErrorDialog } from './ui/FatalErrorDialog.js';
import { SplashScreen } from './ui/SplashScreen.js';
import { OverlayManager } from './ui/overlay/OverlayManager.js';
import { OSType } from './util/OSType.js';
import { ReflectUtil } from './util/ReflectUtil.js';
import { RuneLiteAPI } from '../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { LoggerFactory } from '../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { Long } from '../../../../tools/runtime/java/lang/Long.js';
import { RuntimeException } from '../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../tools/runtime/java/lang/Thread.js';
import { ClientSessionManager } from './ClientSessionManager.js';
import { RuntimeConfig } from './RuntimeConfig.js';
import { TelemetryClient } from './TelemetryClient.js';

export class RuneLite {
  static __f_RUNELITE_DIR_done = false;
  static get RUNELITE_DIR() {
    if (!RuneLite.__f_RUNELITE_DIR_done) { RuneLite.__f_RUNELITE_DIR_done = true; RuneLite.__f_RUNELITE_DIR = new File(System.getProperty("user.home"), ".runelite"); }
    return RuneLite.__f_RUNELITE_DIR;
  }
  static set RUNELITE_DIR(v) { RuneLite.__f_RUNELITE_DIR = v; RuneLite.__f_RUNELITE_DIR_done = true; }
  static __f_CACHE_DIR_done = false;
  static get CACHE_DIR() {
    if (!RuneLite.__f_CACHE_DIR_done) { RuneLite.__f_CACHE_DIR_done = true; RuneLite.__f_CACHE_DIR = new File(RuneLite.RUNELITE_DIR, "cache"); }
    return RuneLite.__f_CACHE_DIR;
  }
  static set CACHE_DIR(v) { RuneLite.__f_CACHE_DIR = v; RuneLite.__f_CACHE_DIR_done = true; }
  static __f_PLUGINS_DIR_done = false;
  static get PLUGINS_DIR() {
    if (!RuneLite.__f_PLUGINS_DIR_done) { RuneLite.__f_PLUGINS_DIR_done = true; RuneLite.__f_PLUGINS_DIR = new File(RuneLite.RUNELITE_DIR, "plugins"); }
    return RuneLite.__f_PLUGINS_DIR;
  }
  static set PLUGINS_DIR(v) { RuneLite.__f_PLUGINS_DIR = v; RuneLite.__f_PLUGINS_DIR_done = true; }
  static __f_SCREENSHOT_DIR_done = false;
  static get SCREENSHOT_DIR() {
    if (!RuneLite.__f_SCREENSHOT_DIR_done) { RuneLite.__f_SCREENSHOT_DIR_done = true; RuneLite.__f_SCREENSHOT_DIR = new File(RuneLite.RUNELITE_DIR, "screenshots"); }
    return RuneLite.__f_SCREENSHOT_DIR;
  }
  static set SCREENSHOT_DIR(v) { RuneLite.__f_SCREENSHOT_DIR = v; RuneLite.__f_SCREENSHOT_DIR_done = true; }
  static __f_LOGS_DIR_done = false;
  static get LOGS_DIR() {
    if (!RuneLite.__f_LOGS_DIR_done) { RuneLite.__f_LOGS_DIR_done = true; RuneLite.__f_LOGS_DIR = new File(RuneLite.RUNELITE_DIR, "logs"); }
    return RuneLite.__f_LOGS_DIR;
  }
  static set LOGS_DIR(v) { RuneLite.__f_LOGS_DIR = v; RuneLite.__f_LOGS_DIR_done = true; }
  static __f_DEFAULT_SESSION_FILE_done = false;
  static get DEFAULT_SESSION_FILE() {
    if (!RuneLite.__f_DEFAULT_SESSION_FILE_done) { RuneLite.__f_DEFAULT_SESSION_FILE_done = true; RuneLite.__f_DEFAULT_SESSION_FILE = new File(RuneLite.RUNELITE_DIR, "session"); }
    return RuneLite.__f_DEFAULT_SESSION_FILE;
  }
  static set DEFAULT_SESSION_FILE(v) { RuneLite.__f_DEFAULT_SESSION_FILE = v; RuneLite.__f_DEFAULT_SESSION_FILE_done = true; }
  static __f_NOTIFICATIONS_DIR_done = false;
  static get NOTIFICATIONS_DIR() {
    if (!RuneLite.__f_NOTIFICATIONS_DIR_done) { RuneLite.__f_NOTIFICATIONS_DIR_done = true; RuneLite.__f_NOTIFICATIONS_DIR = new File(RuneLite.RUNELITE_DIR, "notifications"); }
    return RuneLite.__f_NOTIFICATIONS_DIR;
  }
  static set NOTIFICATIONS_DIR(v) { RuneLite.__f_NOTIFICATIONS_DIR = v; RuneLite.__f_NOTIFICATIONS_DIR_done = true; }
  static __f_FONTS_DIR_done = false;
  static get FONTS_DIR() {
    if (!RuneLite.__f_FONTS_DIR_done) { RuneLite.__f_FONTS_DIR_done = true; RuneLite.__f_FONTS_DIR = new File(RuneLite.RUNELITE_DIR, "fonts"); }
    return RuneLite.__f_FONTS_DIR;
  }
  static set FONTS_DIR(v) { RuneLite.__f_FONTS_DIR = v; RuneLite.__f_FONTS_DIR_done = true; }
  static __f_PLUGIN_DATA_done = false;
  static get PLUGIN_DATA() {
    if (!RuneLite.__f_PLUGIN_DATA_done) { RuneLite.__f_PLUGIN_DATA_done = true; RuneLite.__f_PLUGIN_DATA = new File(RuneLite.RUNELITE_DIR, "plugin-data").toPath(); }
    return RuneLite.__f_PLUGIN_DATA;
  }
  static set PLUGIN_DATA(v) { RuneLite.__f_PLUGIN_DATA = v; RuneLite.__f_PLUGIN_DATA_done = true; }
  static __f_MAX_OKHTTP_CACHE_SIZE_done = false;
  static get MAX_OKHTTP_CACHE_SIZE() {
    if (!RuneLite.__f_MAX_OKHTTP_CACHE_SIZE_done) { RuneLite.__f_MAX_OKHTTP_CACHE_SIZE_done = true; RuneLite.__f_MAX_OKHTTP_CACHE_SIZE = ((20 * 1024) * 1024); }
    return RuneLite.__f_MAX_OKHTTP_CACHE_SIZE;
  }
  static set MAX_OKHTTP_CACHE_SIZE(v) { RuneLite.__f_MAX_OKHTTP_CACHE_SIZE = v; RuneLite.__f_MAX_OKHTTP_CACHE_SIZE_done = true; }
  static __f_USER_AGENT_done = false;
  static get USER_AGENT() {
    if (!RuneLite.__f_USER_AGENT_done) { RuneLite.__f_USER_AGENT_done = true; RuneLite.__f_USER_AGENT = (((("RuneLite/" + RuneLiteProperties.getVersion()) + "-") + RuneLiteProperties.getCommit()) + (RuneLiteProperties.isDirty() ? "+" : "")); }
    return RuneLite.__f_USER_AGENT;
  }
  static set USER_AGENT(v) { RuneLite.__f_USER_AGENT = v; RuneLite.__f_USER_AGENT_done = true; }
  static __f_injector;
  static get injector() {
    RuneLite.__clinit();
    return RuneLite.__f_injector;
  }
  static set injector(v) { RuneLite.__clinit(); RuneLite.__f_injector = v; }
  pluginManager;
  externalPluginManager;
  eventBus;
  configManager;
  sessionManager;
  discordService;
  clientSessionManager;
  clientUI;
  overlayManager;
  gson;
  client;
  runtimeConfig;
  telemetryClient;
  scheduledExecutorService;
  character;
  jagexAuthService;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    pluginManager: { type: "PluginManager", anns: ["Inject"], ctor: () => PluginManager },
    externalPluginManager: { type: "ExternalPluginManager", anns: ["Inject"], ctor: () => ExternalPluginManager },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    sessionManager: { type: "SessionManager", anns: ["Inject"], ctor: () => SessionManager },
    discordService: { type: "DiscordService", anns: ["Inject"], ctor: () => DiscordService },
    clientSessionManager: { type: "ClientSessionManager", anns: ["Inject"], ctor: () => ClientSessionManager },
    clientUI: { type: "ClientUI", anns: ["Inject"], ctor: () => ClientUI },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    gson: { type: "Gson", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    runtimeConfig: { type: "RuntimeConfig", anns: ["Inject","Nullable"], ctor: () => RuntimeConfig },
    telemetryClient: { type: "TelemetryClient", anns: ["Inject","Nullable"], ctor: () => TelemetryClient },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Inject"] },
    character: { type: "String", anns: ["Inject","Named(character)","Nullable"], ctor: () => String },
    jagexAuthService: { type: "JagexAuthService", anns: ["Inject"], ctor: () => JagexAuthService },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RuneLite.__clinitDone) return;
    RuneLite.__clinitDone = true;
  }

  static main(args) {
    RuneLite.__clinit();
    Locale.setDefault(Locale.ENGLISH);
    let parser = new OptionParser(false);
    parser.accepts("developer-mode", "Enable developer tools");
    parser.accepts("debug", "Show extra debugging output");
    parser.accepts("safe-mode", "Disables external plugins and the GPU plugin");
    parser.accepts("insecure-skip-tls-verification", "Disables TLS verification");
    parser.accepts("jav_config", "jav_config url").withRequiredArg().defaultsTo(RuneLiteProperties.getJavConfig());
    parser.accepts("disable-telemetry", "Disable telemetry");
    parser.accepts("profile", "Configuration profile to use").withRequiredArg();
    parser.accepts("character", "Character name to use").withRequiredArg();
    parser.accepts("noupdate", "Skips the launcher update");
    let sessionfile = parser.accepts("sessionfile", "Use a specified session file").withRequiredArg().withValuesConvertedBy(new ConfigFileConverter()).defaultsTo(RuneLite.DEFAULT_SESSION_FILE);
    let insecureWriteCredentials = parser.accepts("insecure-write-credentials", "Dump authentication tokens from the Jagex Launcher to a text file to be used for development");
    parser.accepts("help", "Show this text").forHelp();
    let options = parser.parse(args);
    if (options.has("help"))
    {
      parser.printHelpOn(System.out);
      System.exit(0);
    }
    if (options.has("debug"))
    {
      let logger = LoggerFactory.getLogger(Logger.ROOT_LOGGER_NAME);
      logger.setLevel(Level.DEBUG);
    }
    Thread.setDefaultUncaughtExceptionHandler((thread, throwable) => {
      RuneLite.log.error("Uncaught exception:", throwable);
      if ((throwable instanceof AbstractMethodError))
      {
        RuneLite.log.error("Classes are out of date; Build with Gradle again.");
      }
});
    let okHttpClient = RuneLite.buildHttpClient(options.has("insecure-skip-tls-verification"));
    (RuneLiteAPI.CLIENT = okHttpClient);
    SplashScreen.init();
    SplashScreen.stage(0, "Preparing RuneScape", "");
    try {
      let runtimeConfigLoader = new RuntimeConfigLoader(okHttpClient);
      let clientLoader = new ClientLoader(okHttpClient, runtimeConfigLoader, options.valueOf("jav_config"));
      new Thread(() => {
        clientLoader.get_();
        ClassPreloader.preload();
}, "Preloader").start();
      let developerMode = (options.has("developer-mode") && (RuneLiteProperties.getLauncherVersion() == null));
      if (developerMode)
      {
        let assertions = false;
        (assertions = true);
        if ((!assertions))
        {
          SwingUtilities.invokeLater(() => new FatalErrorDialog("Developers should enable assertions; Add `-ea` to your JVM arguments`").addHelpButtons().addBuildingGuide().open());
          return;
        }
      }
      RuneLite.log.info("RuneLite {} (launcher version {}) starting up, args: {}", RuneLiteProperties.getVersion(), MoreObjects.firstNonNull(RuneLiteProperties.getLauncherVersion(), "unknown"), ((args.length == 0) ? "none" : String.join(" ", args)));
      let runtime = ManagementFactory.getRuntimeMXBean();
      RuneLite.log.info("Java VM arguments: {}", String.join(" ", runtime.getInputArguments()));
      let start = System.currentTimeMillis();
      (RuneLite.injector = Guice.createInjector(new RuneLiteModule(okHttpClient, clientLoader, runtimeConfigLoader, developerMode, options.has("safe-mode"), options.has("disable-telemetry"), options.valueOf(sessionfile), options.valueOf("profile"), options.valueOf("character"), options.has(insecureWriteCredentials), options.has("noupdate"))));
      RuneLite.injector.getInstance((RuneLite).class).start();
      let end = System.currentTimeMillis();
      let uptime = runtime.getUptime();
      RuneLite.log.info("Client initialization took {}ms. Uptime: {}ms", (end - start), uptime);
    }
    catch (e)
    {
      RuneLite.log.error("Failure during startup", e);
      SwingUtilities.invokeLater(() => new FatalErrorDialog("RuneLite has encountered an unexpected error during startup.").addHelpButtons().open());
    }
    finally
    {
      SplashScreen.stop();
    }
  }

  start() {
    RuneLite.injector.injectMembers(this.client);
    this.setupSystemProps();
    this.setupCompilerControl();
    RuneLite.copyJagexCache();
    System.setProperty("jagex.disableBouncyCastle", "true");
    System.setProperty("jagex.userhome", RuneLite.RUNELITE_DIR.getAbsolutePath());
    this.client.initialize();
    SplashScreen.stage(0.57, null, "Loading configuration");
    this.sessionManager.loadSession();
    this.configManager.load();
    let updater = RuneLite.injector.getInstance((Updater).class);
    updater.update();
    this.pluginManager.loadCorePlugins();
    this.pluginManager.loadSideLoadPlugins();
    this.externalPluginManager.loadExternalPlugins();
    SplashScreen.stage(0.7, null, "Finalizing configuration");
    this.pluginManager.loadDefaultPluginConfiguration(null);
    this.clientSessionManager.start();
    this.eventBus.register(this.clientSessionManager);
    SplashScreen.stage(0.75, null, "Starting core interface");
    this.clientUI.init();
    this.discordService.init();
    this.eventBus.register(this.clientUI);
    this.eventBus.register(this.pluginManager);
    this.eventBus.register(this.externalPluginManager);
    this.eventBus.register(this.overlayManager);
    this.eventBus.register(this.configManager);
    this.eventBus.register(this.discordService);
    this.overlayManager.init();
    this.pluginManager.startPlugins();
    SplashScreen.stop();
    this.clientUI.show();
    this.client.unblockStartup();
    this.setCharacter();
    if ((this.telemetryClient != null))
    {
      this.scheduledExecutorService.execute(() => {
        this.telemetryClient.submitTelemetry();
        this.telemetryClient.submitVmErrors(RuneLite.LOGS_DIR);
});
    }
    ReflectUtil.queueInjectorAnnotationCacheInvalidation(RuneLite.injector);
    ReflectUtil.invalidateAnnotationCaches();
  }

  static setInjector(injector) {
    RuneLite.__clinit();
    (RuneLite.injector = injector);
  }

  static buildHttpClient(insecureSkipTlsVerification) {
    RuneLite.__clinit();
    let builder = new OkHttpClient.Builder().pingInterval(30, TimeUnit.SECONDS).addInterceptor((chain) => {
      let request = chain.request();
      let ua = request.header("User-Agent");
      if ((ua == null))
      {
        (ua = RuneLite.USER_AGENT);
      }
      else
      if ((!ua.startsWith("RuneLite")))
      {
        (ua = ((RuneLite.USER_AGENT + " ") + ua));
      }
      let userAgentRequest = request.newBuilder().header("User-Agent", ua).build();
      return chain.proceed(userAgentRequest);
}).cache(new Cache(new File(RuneLite.CACHE_DIR, "okhttp"), RuneLite.MAX_OKHTTP_CACHE_SIZE)).addNetworkInterceptor((chain) => {
      let res = chain.proceed(chain.request());
      if (((res.code() >= 400) && __eq("GET", res.request().method())))
      {
        (res = res.newBuilder().header("Cache-Control", "no-store").build());
      }
      return res;
});
    try {
      if ((insecureSkipTlsVerification || RuneLiteProperties.isInsecureSkipTlsVerification()))
      {
        RuneLite.setupInsecureTrustManager(builder);
      }
      else
      {
        RuneLite.setupTrustManager(builder);
      }
    }
    catch (__e)
    {
      RuneLite.log.warn("error setting up trust manager", e);
    }
    return builder.build();
  }

  static copyJagexCache() {
    RuneLite.__clinit();
    let from = Paths.get_(System.getProperty("user.home"), "jagexcache");
    let to = Paths.get_(System.getProperty("user.home"), ".runelite", "jagexcache");
    if ((Files.exists(to) || (!Files.exists(from))))
    {
      return;
    }
    RuneLite.log.info("Copying jagexcache from {} to {}", from, to);
    {
      const stream = Files.walk(from);
      try {
        stream.forEach((source) => {
          try {
            Files.copy(source, to.resolve(from.relativize(source)), COPY_ATTRIBUTES);
          }
          catch (e)
          {
            throw new RuntimeException(e);
          }
});
      }
      catch (e)
      {
        RuneLite.log.warn("unable to copy jagexcache", e);
      }
      finally
      {
        stream.close();
      }
    }
  }

  setupSystemProps() {
    if (((this.runtimeConfig == null) || (this.runtimeConfig.getSysProps() == null)))
    {
      return;
    }
    for (const entry of this.runtimeConfig.getSysProps().entrySet())
    {
      let key = entry.getKey();
      let value_ = entry.getValue();
      RuneLite.log.debug("Setting property {}={}", key, value_);
      System.setProperty(key, value_);
    }
  }

  setupCompilerControl() {
    try {
      let file = Files.createTempFile("rl_compilercontrol", "");
      try {
        if (((this.runtimeConfig != null) && (this.runtimeConfig.getCompilerControl() != null)))
        {
          let json = this.gson.toJson(this.runtimeConfig.getCompilerControl());
          Files.writeString(file, json, StandardCharsets.UTF_8);
        }
        else
        {
          {
            const in_ = (RuneLite).class.getResourceAsStream("/compilercontrol.json");
            try {
              Files.copy(in_, file, StandardCopyOption.REPLACE_EXISTING);
            }
            finally
            {
              in_.close();
            }
          }
        }
        ManagementFactory.getPlatformMBeanServer().invoke(new ObjectName("com.sun.management:type=DiagnosticCommand"), "compilerDirectivesAdd", [[file.toFile().getAbsolutePath()]], [(String).class.getName()]);
      }
      finally
      {
        Files.delete_(file);
      }
    }
    catch (e)
    {
      RuneLite.log.info("Failed to set compiler control", e);
    }
  }

  static loadTrustManagers(trustStoreType) {
    RuneLite.__clinit();
    let old;
    if ((trustStoreType != null))
    {
      (old = System.setProperty("javax.net.ssl.trustStoreType", trustStoreType));
    }
    else
    {
      (old = System.clearProperty("javax.net.ssl.trustStoreType"));
    }
    let trustManagerFactory = TrustManagerFactory.getInstance(TrustManagerFactory.getDefaultAlgorithm());
    trustManagerFactory.init(null);
    let trustManagers = trustManagerFactory.getTrustManagers();
    if ((old == null))
    {
      System.clearProperty("javax.net.ssl.trustStoreType");
    }
    else
    {
      System.setProperty("javax.net.ssl.trustStoreType", old);
    }
    return trustManagers;
  }

  static setupTrustManager(okHttpClientBuilder) {
    RuneLite.__clinit();
    if ((OSType.getOSType() != OSType.Windows))
    {
      return;
    }
    let jreTms = RuneLite.loadTrustManagers(null);
    let windowsTms = RuneLite.loadTrustManagers("Windows-ROOT");
    let trustManagers = new Array((jreTms.length + windowsTms.length));
    System.arraycopy(jreTms, 0, trustManagers, 0, jreTms.length);
    System.arraycopy(windowsTms, 0, trustManagers, jreTms.length, windowsTms.length);
    let combiningTrustManager = new (class extends X509TrustManager { checkClientTrusted(chain, authType) {
      let exception = null;
      for (const trustManager of trustManagers)
      {
        if ((trustManager instanceof X509TrustManager))
        {
          try {
            trustManager.checkClientTrusted(chain, authType);
            return;
          }
          catch (ex)
          {
            (exception = ex);
          }
        }
      }
      if ((exception != null))
      {
        throw exception;
      }
      throw new CertificateException("no X509TrustManagers present");
}
checkServerTrusted(chain, authType) {
      let exception = null;
      for (const trustManager of trustManagers)
      {
        if ((trustManager instanceof X509TrustManager))
        {
          try {
            trustManager.checkServerTrusted(chain, authType);
            return;
          }
          catch (ex)
          {
            (exception = ex);
          }
        }
      }
      if ((exception != null))
      {
        throw exception;
      }
      throw new CertificateException("no X509TrustManagers present");
}
getAcceptedIssuers() {
      let certificates = new ArrayList();
      for (const trustManager of trustManagers)
      {
        if ((trustManager instanceof X509TrustManager))
        {
          certificates.addAll(Arrays.asList(trustManager.getAcceptedIssuers()));
        }
      }
      return certificates.toArray(new Array(0));
}
 })();
    let sc = SSLContext.getInstance("TLS");
    sc.init(null, [combiningTrustManager], new SecureRandom());
    okHttpClientBuilder.sslSocketFactory(sc.getSocketFactory(), combiningTrustManager);
  }

  static setupInsecureTrustManager(okHttpClientBuilder) {
    RuneLite.__clinit();
    let trustManager = new (class extends X509TrustManager { checkClientTrusted(chain, authType) {
  
}
checkServerTrusted(chain, authType) {
  
}
getAcceptedIssuers() {
      return new Array(0);
}
 })();
    let sc = SSLContext.getInstance("TLS");
    sc.init(null, [trustManager], new SecureRandom());
    okHttpClientBuilder.sslSocketFactory(sc.getSocketFactory(), trustManager);
  }

  setCharacter() {
    if ((this.character == null))
    {
      return;
    }
    this.jagexAuthService.loadFromStore().thenRun(() => {
      let numChars = 0;
      for (const session of this.jagexAuthService.getSessions())
      {
        let accounts = this.jagexAuthService.getAccounts(session.getSessionId());
        if ((accounts == null))
        {
          continue;
        }
        (numChars += accounts.length);
        for (const account of accounts)
        {
          let displayName = account.getDisplayName();
          if (((displayName != null) && __eqIgnoreCase(displayName, this.character)))
          {
            RuneLite.log.info("Switching to character {}", displayName);
            this.jagexAuthService.switchJagexAccount(session.getSessionId(), Long.toString(account.getAccountId()), displayName);
            return;
          }
        }
      }
      RuneLite.log.info("Unable to find character {} ({} sessions and {} characters total)", this.character, this.jagexAuthService.getSessions().size(), numChars);
});
  }

}


export class ConfigFileConverter {
  static __clinitDone = false;
  static __clinit() {
    if (ConfigFileConverter.__clinitDone) return;
    ConfigFileConverter.__clinitDone = true;
  }

  convert(fileName) {
    let file;
    if (((Paths.get_(fileName).isAbsolute() || fileName.startsWith("./")) || fileName.startsWith(".\\")))
    {
      (file = new File(fileName));
    }
    else
    {
      (file = new File(RuneLite.RUNELITE_DIR, fileName));
    }
    if ((file.exists() && ((!file.isFile()) || (!file.canWrite()))))
    {
      throw new ValueConversionException(String.format("File %s is not accessible", file.getAbsolutePath()));
    }
    return file;
  }

  valueType() {
    return (File).class;
  }

  valuePattern() {
    return null;
  }

}

export const SCREENSHOT_DIR = RuneLite.SCREENSHOT_DIR;

