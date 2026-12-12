import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientConfigLoader } from './ClientConfigLoader.js';
import { RSAppletStub } from './RSAppletStub.js';
import { WorldSupplier } from './WorldSupplier.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Client } from '../../api/Client.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { RuntimeConfig } from '../RuntimeConfig.js';
import { RuntimeConfigLoader } from '../RuntimeConfigLoader.js';
import { FatalErrorDialog } from '../ui/FatalErrorDialog.js';
import { SplashScreen } from '../ui/SplashScreen.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { RSConfig } from './RSConfig.js';

export class ClientLoader {
  static __f_NUM_ATTEMPTS_done = false;
  static get NUM_ATTEMPTS() {
    if (!ClientLoader.__f_NUM_ATTEMPTS_done) { ClientLoader.__f_NUM_ATTEMPTS_done = true; ClientLoader.__f_NUM_ATTEMPTS = 6; }
    return ClientLoader.__f_NUM_ATTEMPTS;
  }
  static set NUM_ATTEMPTS(v) { ClientLoader.__f_NUM_ATTEMPTS = v; ClientLoader.__f_NUM_ATTEMPTS_done = true; }
  clientConfigLoader;
  worldSupplier;
  runtimeConfigLoader;
  javConfigUrl;
  client;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    3: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "RuntimeConfigLoader", ctor: () => RuntimeConfigLoader }, { type: "String", ctor: () => String }],
  };

  constructor(okHttpClient, runtimeConfigLoader, javConfigUrl) {
    (this.clientConfigLoader = new ClientConfigLoader(okHttpClient));
    (this.worldSupplier = new WorldSupplier(okHttpClient));
    (this.runtimeConfigLoader = runtimeConfigLoader);
    (this.javConfigUrl = javConfigUrl);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientLoader.__clinitDone) return;
    ClientLoader.__clinitDone = true;
  }

  get_() {
    if ((this.client == null))
    {
      (this.client = this.doLoad());
    }
    if ((this.client instanceof Throwable))
    {
      throw new RuntimeException(this.client);
    }
    return this.client;
  }

  doLoad() {
    try {
      SplashScreen.stage(0, null, "Fetching client config");
      let config = this.downloadConfig();
      SplashScreen.stage(0.3, "Starting", "Starting Old School RuneScape");
      let rs = this.loadClient(config);
      SplashScreen.stage(0.4, null, "Starting core classes");
      return rs;
    }
    catch (e) {
      if (e instanceof OutageException)
      {
        return e;
      }
      else if (true)
      {
        const __e = e;
        ClientLoader.log.error("Error loading RS!", e);
        if ((!this.checkOutages()))
        {
          SwingUtilities.invokeLater(() => FatalErrorDialog.showNetErrorWindow("loading the client", e));
        }
        return e;
      }
      else throw e;
    }
  }

  downloadConfig() {
    let url = HttpUrl.get_(this.javConfigUrl);
    let err = null;
    for (let attempt = 0; (attempt < ClientLoader.NUM_ATTEMPTS); (attempt++))
    {
      try {
        let config = this.clientConfigLoader.fetch(url);
        if (((Strings.isNullOrEmpty(config.getCodeBase()) || Strings.isNullOrEmpty(config.getInitialJar())) || Strings.isNullOrEmpty(config.getInitialClass())))
        {
          throw new IOException("Invalid or missing jav_config");
        }
        return config;
      }
      catch (e)
      {
        ClientLoader.log.info("Failed to get jav_config from host \"{}\" ({})", url.host(), e.getMessage());
        if (this.checkOutages())
        {
          throw new OutageException(e);
        }
        if ((!__eq(this.javConfigUrl, RuneLiteProperties.getJavConfig())))
        {
          throw e;
        }
        let host = this.worldSupplier.get_().getAddress();
        (url = url.newBuilder().host(host).build());
        (err = e);
      }
    }
    ClientLoader.log.info("Falling back to backup client config");
    try {
      return this.downloadFallbackConfig();
    }
    catch (ex)
    {
      ClientLoader.log.debug("error downloading backup config", ex);
      throw err;
    }
  }

  downloadFallbackConfig() {
    let backupConfig = this.clientConfigLoader.fetch(HttpUrl.get_(RuneLiteProperties.getJavConfigBackup()));
    if (((Strings.isNullOrEmpty(backupConfig.getCodeBase()) || Strings.isNullOrEmpty(backupConfig.getInitialJar())) || Strings.isNullOrEmpty(backupConfig.getInitialClass())))
    {
      throw new IOException("Invalid or missing jav_config");
    }
    if (Strings.isNullOrEmpty(backupConfig.getRuneLiteWorldParam()))
    {
      throw new IOException("Backup config does not have RuneLite gamepack url");
    }
    let world = this.worldSupplier.get_();
    backupConfig.setCodebase((("http://" + world.getAddress()) + "/"));
    let appletProperties = backupConfig.getAppletProperties();
    appletProperties.put(backupConfig.getRuneLiteWorldParam(), Integer.toString(world.getId()));
    return backupConfig;
  }

  loadClient(config) {
    let initialClass = config.getInitialClass();
    let clientClass = (ClientLoader).class.getClassLoader().loadClass(initialClass);
    let rs = clientClass.newInstance();
    rs.setConfiguration(new RSAppletStub(config, this.runtimeConfigLoader));
    ClientLoader.log.info("injected-client {}", rs.getBuildID());
    return rs;
  }

  checkOutages() {
    let rtc = this.runtimeConfigLoader.tryGet();
    if ((rtc != null))
    {
      return rtc.showOutageMessage();
    }
    return false;
  }

}


export class OutageException extends RuntimeException {
  static __ctorParams = {
    1: [{ type: "Throwable" }],
  };

  constructor(cause) {
    super(cause);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OutageException.__clinitDone) return;
    OutageException.__clinitDone = true;
  }

}

