import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLite } from './RuneLite.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { RuntimeConfigLoader } from './RuntimeConfigLoader.js';
import { RuntimeConfigRefresher } from './RuntimeConfigRefresher.js';
import { TelemetryClient } from './TelemetryClient.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { AbstractModule } from '../../../../tools/runtime/com/google/inject/AbstractModule.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { Properties } from '../../../../tools/runtime/java/util/Properties.js';
import { Client } from '../api/Client.js';
import { Callbacks } from '../api/hooks/Callbacks.js';
import { SessionManager } from './account/SessionManager.js';
import { Hooks } from './callback/Hooks.js';
import { ChatMessageManager } from './chat/ChatMessageManager.js';
import { ChatColorConfig } from './config/ChatColorConfig.js';
import { ConfigManager } from './config/ConfigManager.js';
import { RuneLiteConfig } from './config/RuneLiteConfig.js';
import { EventBus } from './eventbus/EventBus.js';
import { ItemManager } from './game/ItemManager.js';
import { MenuManager } from './menus/MenuManager.js';
import { PluginManager } from './plugins/PluginManager.js';
import { Scheduler } from './task/Scheduler.js';
import { DeferredEventBus } from './util/DeferredEventBus.js';
import { ExecutorServiceExceptionLogger } from './util/ExecutorServiceExceptionLogger.js';
import { RuneLiteAPI } from '../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Boolean } from '../../../../tools/runtime/java/lang/Boolean.js';
import { Double } from '../../../../tools/runtime/java/lang/Double.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';
import { RuntimeConfig } from './RuntimeConfig.js';

export class RuneLiteModule extends AbstractModule {
  bootupHttpClient;
  clientLoader;
  configLoader;
  developerMode;
  safeMode;
  disableTelemetry;
  sessionfile;
  profile;
  character;
  insecureWriteCredentials;
  noupdate;

  constructor(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) {
    super(...arguments);
    this.bootupHttpClient = a0;
    this.clientLoader = a1;
    this.configLoader = a2;
    this.developerMode = a3;
    this.safeMode = a4;
    this.disableTelemetry = a5;
    this.sessionfile = a6;
    this.profile = a7;
    this.character = a8;
    this.insecureWriteCredentials = a9;
    this.noupdate = a10;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteModule.__clinitDone) return;
    RuneLiteModule.__clinitDone = true;
  }

  configure() {
    let properties = RuneLiteProperties.getProperties();
    let props = new HashMap(properties);
    let runtimeConfig = this.configLoader.get_();
    if (((runtimeConfig != null) && (runtimeConfig.getProps() != null)))
    {
      props.putAll(runtimeConfig.getProps());
    }
    for (const entry of props.entrySet())
    {
      let key = entry.getKey();
      if ((entry.getValue() instanceof String))
      {
        let binder = bindConstant().annotatedWith(Names.named(key));
        binder.to(entry.getValue());
      }
      else
      if ((entry.getValue() instanceof Double))
      {
        let binder = bindConstant().annotatedWith(Names.named(key));
        if (DoubleMath.isMathematicalInteger(entry.getValue()))
        {
          binder.to(((entry.getValue()) | 0));
        }
        else
        {
          binder.to(entry.getValue());
        }
      }
      else
      if ((entry.getValue() instanceof Boolean))
      {
        let binder = bindConstant().annotatedWith(Names.named(key));
        binder.to(entry.getValue());
      }
    }
    bindConstant().annotatedWith(Names.named("developerMode")).to(this.developerMode);
    bindConstant().annotatedWith(Names.named("safeMode")).to(this.safeMode);
    bindConstant().annotatedWith(Names.named("disableTelemetry")).to(this.disableTelemetry);
    bind((File).class).annotatedWith(Names.named("sessionfile")).toInstance(this.sessionfile);
    bind((String).class).annotatedWith(Names.named("profile")).toProvider(Providers.of_(this.profile));
    bind((String).class).annotatedWith(Names.named("character")).toProvider(Providers.of_(this.character));
    bindConstant().annotatedWith(Names.named("insecureWriteCredentials")).to(this.insecureWriteCredentials);
    bindConstant().annotatedWith(Names.named("noupdate")).to(this.noupdate);
    bind((File).class).annotatedWith(Names.named("runeLiteDir")).toInstance(RuneLite.RUNELITE_DIR);
    bind((ScheduledExecutorService).class).toInstance(new ExecutorServiceExceptionLogger(Executors.newSingleThreadScheduledExecutor()));
    bind((RuntimeConfigLoader).class).toInstance(this.configLoader);
    bind((RuntimeConfigRefresher).class).asEagerSingleton();
    bind((MenuManager).class);
    bind((ChatMessageManager).class);
    bind((ItemManager).class);
    bind((Scheduler).class);
    bind((PluginManager).class);
    bind((SessionManager).class);
    bind((Gson).class).toInstance(RuneLiteAPI.GSON);
    bind((Callbacks).class).to((Hooks).class);
    bind((EventBus).class).toInstance(new EventBus());
    bind((EventBus).class).annotatedWith(Names.named("Deferred EventBus")).to((DeferredEventBus).class);
  }

  provideClient() {
    return this.clientLoader.get_();
  }

  provideRuntimeConfig() {
    return this.configLoader.get_();
  }

  provideConfig(configManager) {
    return configManager.getConfig((RuneLiteConfig).class);
  }

  provideChatColorConfig(configManager) {
    return configManager.getConfig((ChatColorConfig).class);
  }

  provideHttpClient(client) {
    return this.bootupHttpClient.newBuilder().addInterceptor((chain) => {
      if (client.isClientThread())
      {
        throw new IOException("Blocking network calls are not allowed on the client thread");
      }
      if (SwingUtilities.isEventDispatchThread())
      {
        throw new IOException("Blocking network calls are not allowed on the event dispatch thread");
      }
      if ((client.getEnvironment() != 0))
      {
        let url = chain.request().url();
        for (const domain of RuneLiteProperties.getJagexBlockedDomains())
        {
          if (url.host().endsWith(domain))
          {
            throw new IOException((("Network call to " + url) + " blocked outside of LIVE environment"));
          }
        }
      }
      return chain.proceed(chain.request());
}).build();
  }

  provideApiBase(s) {
    let prop = System.getProperty("runelite.http-service.url");
    return HttpUrl.get_((Strings.isNullOrEmpty(prop) ? s : prop));
  }

  provideSession(s) {
    let prop = System.getProperty("runelite.session.url");
    return HttpUrl.get_((Strings.isNullOrEmpty(prop) ? s : prop));
  }

  provideStaticBase(s) {
    let prop = System.getProperty("runelite.static.url");
    return HttpUrl.get_((Strings.isNullOrEmpty(prop) ? s : prop));
  }

  provideWs(s) {
    let prop = System.getProperty("runelite.ws.url");
    return HttpUrl.get_((Strings.isNullOrEmpty(prop) ? s : prop));
  }

  providePluginHubBase(s) {
    return HttpUrl.get_(System.getProperty("runelite.pluginhub.url", s));
  }

  provideTelemetry(okHttpClient, gson, apiBase) {
    return (this.disableTelemetry ? null : new TelemetryClient(okHttpClient, gson, apiBase));
  }

}

