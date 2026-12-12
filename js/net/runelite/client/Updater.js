import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../tools/runtime/java/io/InputStream.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../tools/runtime/java/nio/file/Path.js';
import { Paths } from '../../../../tools/runtime/java/nio/file/Paths.js';
import { Instant } from '../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Arrays } from '../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../tools/runtime/java/util/stream/Collectors.js';
import { ConfigManager } from './config/ConfigManager.js';
import { SplashScreen } from './ui/SplashScreen.js';
import { OSType } from './util/OSType.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';
import { RuntimeConfig } from './RuntimeConfig.js';

export class Updater {
  static __f_LAUNCHER_EXECUTABLE_NAME_WIN_done = false;
  static get LAUNCHER_EXECUTABLE_NAME_WIN() {
    if (!Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN_done) { Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN_done = true; Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN = "RuneLite.exe"; }
    return Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN;
  }
  static set LAUNCHER_EXECUTABLE_NAME_WIN(v) { Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN = v; Updater.__f_LAUNCHER_EXECUTABLE_NAME_WIN_done = true; }
  static __f_WIN64_URL_done = false;
  static get WIN64_URL() {
    if (!Updater.__f_WIN64_URL_done) { Updater.__f_WIN64_URL_done = true; Updater.__f_WIN64_URL = "https://github.com/runelite/launcher/releases/download/2.6.7/RuneLiteSetup.exe"; }
    return Updater.__f_WIN64_URL;
  }
  static set WIN64_URL(v) { Updater.__f_WIN64_URL = v; Updater.__f_WIN64_URL_done = true; }
  static __f_WIN64_CHECKSUM_done = false;
  static get WIN64_CHECKSUM() {
    if (!Updater.__f_WIN64_CHECKSUM_done) { Updater.__f_WIN64_CHECKSUM_done = true; Updater.__f_WIN64_CHECKSUM = "6e388243311622782deaed24555fdcc89672c6d22b843245d8514fdaeee4586c"; }
    return Updater.__f_WIN64_CHECKSUM;
  }
  static set WIN64_CHECKSUM(v) { Updater.__f_WIN64_CHECKSUM = v; Updater.__f_WIN64_CHECKSUM_done = true; }
  static __f_WIN64_SIZE_done = false;
  static get WIN64_SIZE() {
    if (!Updater.__f_WIN64_SIZE_done) { Updater.__f_WIN64_SIZE_done = true; Updater.__f_WIN64_SIZE = 29440032; }
    return Updater.__f_WIN64_SIZE;
  }
  static set WIN64_SIZE(v) { Updater.__f_WIN64_SIZE = v; Updater.__f_WIN64_SIZE_done = true; }
  static __f_WIN32_URL_done = false;
  static get WIN32_URL() {
    if (!Updater.__f_WIN32_URL_done) { Updater.__f_WIN32_URL_done = true; Updater.__f_WIN32_URL = "https://github.com/runelite/launcher/releases/download/2.6.7/RuneLiteSetup32.exe"; }
    return Updater.__f_WIN32_URL;
  }
  static set WIN32_URL(v) { Updater.__f_WIN32_URL = v; Updater.__f_WIN32_URL_done = true; }
  static __f_WIN32_CHECKSUM_done = false;
  static get WIN32_CHECKSUM() {
    if (!Updater.__f_WIN32_CHECKSUM_done) { Updater.__f_WIN32_CHECKSUM_done = true; Updater.__f_WIN32_CHECKSUM = "3e79a0aa4d09ff8782e8ca7a30b4948abb935eacdce8b71d6263fb92e1d25e79"; }
    return Updater.__f_WIN32_CHECKSUM;
  }
  static set WIN32_CHECKSUM(v) { Updater.__f_WIN32_CHECKSUM = v; Updater.__f_WIN32_CHECKSUM_done = true; }
  static __f_WIN32_SIZE_done = false;
  static get WIN32_SIZE() {
    if (!Updater.__f_WIN32_SIZE_done) { Updater.__f_WIN32_SIZE_done = true; Updater.__f_WIN32_SIZE = 25299936; }
    return Updater.__f_WIN32_SIZE;
  }
  static set WIN32_SIZE(v) { Updater.__f_WIN32_SIZE = v; Updater.__f_WIN32_SIZE_done = true; }
  okHttpClient;
  runtimeConfig;
  configManager;
  noupdate;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "RuntimeConfig", ctor: () => RuntimeConfig }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "boolean" }],
  };

  constructor(okHttpClient, runtimeConfig, configManager, noupdate) {
    (this.okHttpClient = okHttpClient);
    (this.runtimeConfig = runtimeConfig);
    (this.configManager = configManager);
    (this.noupdate = noupdate);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Updater.__clinitDone) return;
    Updater.__clinitDone = true;
  }

  update() {
    try {
      this.tryUpdate();
    }
    catch (ex)
    {
      Updater.log.error("error updating", ex);
    }
  }

  tryUpdate() {
    let osName = System.getProperty("os.name");
    if (((!__eq("Windows 10", osName)) && (!__eq("Windows 11", osName))))
    {
      Updater.log.debug("Unsupported OS: {}", osName);
      return;
    }
    let arch = System.getProperty("os.arch");
    let downloadUrl;
    let checksum;
    let size;
    if (__eq("amd64", arch))
    {
      (downloadUrl = Updater.WIN64_URL);
      (checksum = Updater.WIN64_CHECKSUM);
      (size = Updater.WIN64_SIZE);
    }
    else
    if (__eq("x86", arch))
    {
      (downloadUrl = Updater.WIN32_URL);
      (checksum = Updater.WIN32_CHECKSUM);
      (size = Updater.WIN32_SIZE);
    }
    else
    {
      Updater.log.debug("Unsupported arch {}", arch);
      return;
    }
    let current = ProcessHandle.current();
    if (__isEmpty(current.info().command()))
    {
      Updater.log.debug("Running process has no command");
      return;
    }
    let path = Paths.get_(current.info().command().get_());
    if ((!__eq(path.getFileName().toString(), Updater.LAUNCHER_EXECUTABLE_NAME_WIN)))
    {
      Updater.log.debug("Skipping update check due to not running from installer, command is {}", current.info().command().get_());
      return;
    }
    let launcherVersion = RuneLiteProperties.getLauncherVersion();
    if (((launcherVersion == null) || __isEmpty(launcherVersion)))
    {
      Updater.log.debug("Skipping update check due to not running from installer, no launcher version");
      return;
    }
    Updater.log.debug("Running from installer");
    if ((((this.runtimeConfig == null) || (this.runtimeConfig.getUpdateLauncherWinVers() == null)) || (!Arrays.asList(this.runtimeConfig.getUpdateLauncherWinVers()).contains(launcherVersion))))
    {
      Updater.log.debug("No update available");
      return;
    }
    if (this.noupdate)
    {
      Updater.log.info("Skipping update due to noupdate being set");
      return;
    }
    if ((System.getenv("RUNELITE_UPGRADE") != null))
    {
      Updater.log.info("Skipping update due to launching from an upgrade");
      return;
    }
    let updateAttemptNum = this.configManager.getConfiguration("runelite", "updateNum", (Integer).class);
    if ((updateAttemptNum == null))
    {
      (updateAttemptNum = 0);
    }
    let updateAttemptTime = this.configManager.getConfiguration("runelite", "updateAttemptTime", (Long).class);
    if ((updateAttemptTime == null))
    {
      (updateAttemptTime = 0);
    }
    let lastUpdateHash = this.configManager.getConfiguration("runelite", "lastUpdateHash");
    let hours = (1 << Math.min(9, updateAttemptNum));
    if ((__eq(checksum, lastUpdateHash) && Instant.ofEpochMilli(updateAttemptTime).isAfter(Instant.now().minus(hours, ChronoUnit.HOURS))))
    {
      Updater.log.info("Previous upgrade attempt was at {} (backoff: {} hours), skipping", LocalTime.from(Instant.ofEpochMilli(updateAttemptTime).atZone(ZoneId.systemDefault())), hours);
      return;
    }
    let allProcesses = ProcessHandle.allProcesses().collect(Collectors.toList());
    for (const ph of allProcesses)
    {
      if ((ph.pid() == current.pid()))
      {
        continue;
      }
      if (__eq(ph.info().command(), current.info().command()))
      {
        Updater.log.info("Skipping update due to {} process {}", Updater.LAUNCHER_EXECUTABLE_NAME_WIN, ph);
        return;
      }
    }
    if (((this.runtimeConfig.getUpdateRollout() > 0) && (Updater.installRollout() > this.runtimeConfig.getUpdateRollout())))
    {
      Updater.log.debug("Skipping update due to rollout");
      return;
    }
    Updater.log.info("Performing launcher update");
    this.configManager.setConfiguration("runelite", "updateAttemptNum", (updateAttemptNum + 1));
    this.configManager.setConfiguration("runelite", "updateAttemptTime", System.currentTimeMillis());
    this.configManager.setConfiguration("runelite", "lastUpdateHash", checksum);
    this.configManager.sendConfig();
    try {
      Updater.log.info("Downloading launcher update");
      let request = new Request.Builder().url(downloadUrl).build();
      let tempExe = Files.createTempFile("rlupdate", "exe");
      let hash;
      {
        const response = this.okHttpClient.newCall(request).execute();
        const out = new HashingOutputStream(Hashing.sha256(), Files.newOutputStream(tempExe));
        try {
          if ((!response.isSuccessful()))
          {
            Updater.log.info("Bad response downloading {}", downloadUrl);
            return;
          }
          let in_ = response.body().byteStream();
          let buffer = new Int8Array((1024 * 1024));
          let downloaded = 0;
          for (; ; )
          {
            let i = in_.read(buffer);
            if ((i == (-1)))
            {
              break;
            }
            (downloaded += i);
            SplashScreen.stage(0.6, 1, null, "RuneLite Setup", downloaded, size, true);
            out.write(buffer, 0, i);
          }
          (hash = out.hash());
        }
        finally
        {
          response.close();
          out.close();
        }
      }
      if ((!__eq(hash.toString(), checksum)))
      {
        Updater.log.info("Hash mismatch for update. Expected {} got {}.", checksum, hash);
        return;
      }
      Updater.log.info("Launching installer");
      let pb = new ProcessBuilder(tempExe.toFile().getAbsolutePath(), "/SILENT");
      let env = pb.environment();
      env.put("RUNELITE_UPGRADE", "1");
      pb.start();
      System.exit(0);
    }
    catch (e)
    {
      Updater.log.error("io error performing upgrade", e);
    }
  }

  static installRollout() {
    Updater.__clinit();
    try {
      let hasher = Hashing.sha256().newHasher();
      let runtime = Runtime.getRuntime();
      hasher.putByte((((OSType.getOSType().ordinal()) << 24) >> 24));
      hasher.putByte((((runtime.availableProcessors()) << 24) >> 24));
      hasher.putUnencodedChars(System.getProperty("os.arch", ""));
      hasher.putUnencodedChars(System.getProperty("os.version", ""));
      hasher.putUnencodedChars(System.getProperty("user.name", ""));
      let networkInterfaces = NetworkInterface.getNetworkInterfaces();
      while (networkInterfaces.hasMoreElements())
      {
        let networkInterface = networkInterfaces.nextElement();
        let hardwareAddress = networkInterface.getHardwareAddress();
        if ((hardwareAddress != null))
        {
          hasher.putBytes(hardwareAddress);
        }
      }
      let hash = hasher.hash();
      return ((hash.asInt() & 2147483647) / Integer.MAX_VALUE);
    }
    catch (ex)
    {
      Updater.log.error("unable to generate machine id", ex);
      return Math.random();
    }
  }

}

