import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { File } from '../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { Files } from '../../../../tools/runtime/java/nio/file/Files.js';
import { Duration } from '../../../../tools/runtime/java/time/Duration.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { RuneLiteAPI } from '../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Exception } from '../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class TelemetryClient {
  okHttpClient;
  gson;
  apiBase;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (TelemetryClient.__clinitDone) return;
    TelemetryClient.__clinitDone = true;
  }

  submitTelemetry() {
    let url = this.apiBase.newBuilder().addPathSegment("telemetry").build();
    let request = new Request.Builder().url(url).post(RequestBody.create(RuneLiteAPI.JSON, this.gson.toJson(TelemetryClient.buildTelemetry()))).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      TelemetryClient.log.debug("Error submitting telemetry", e);
}
onResponse(call, response) {
      TelemetryClient.log.debug("Submitted telemetry");
      response.close();
}
 })());
  }

  submitVmErrors(logsDir) {
    try {
      let yesterday = (System.currentTimeMillis() - Duration.ofDays(1).toMillis());
      for (const f of logsDir.listFiles())
      {
        if (((((!f.getName().startsWith("jvm_crash_")) || (!f.getName().endsWith(".log"))) || f.getName().endsWith("_r.log")) || (f.lastModified() < yesterday)))
        {
          continue;
        }
        let hsErr = Files.readString(f.toPath());
        let destName = (f.getName().substring(0, (f.getName().length - 4)) + "_r.log");
        let dest = new File(logsDir, destName);
        if ((!f.renameTo(dest)))
        {
          continue;
        }
        let username = System.getProperty("user.name");
        let home = System.getProperty("user.home");
        (hsErr = hsErr.replace(username, "%USERNAME%").replace(home, "%HOME%"));
        this.submitError("vm crash", hsErr, Collections.emptyMap());
      }
    }
    catch (ex)
    {
      TelemetryClient.log.error("error reporting errors", ex);
    }
  }

  submitError(type, error, params) {
    let urlBuilder = this.apiBase.newBuilder().addPathSegment("telemetry").addPathSegment("error").addQueryParameter("type", type).addQueryParameter("osname", System.getProperty("os.name")).addQueryParameter("osver", System.getProperty("os.version")).addQueryParameter("osarch", System.getProperty("os.arch")).addQueryParameter("javaversion", System.getProperty("java.version")).addQueryParameter("javavendor", System.getProperty("java.vendor"));
    params.forEach(__mref(urlBuilder, "addQueryParameter"));
    let url = urlBuilder.build();
    let request = new Request.Builder().url(url).post(RequestBody.create(MediaType.get_("text/plain"), error)).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      TelemetryClient.log.debug("Error submitting error", e);
}
onResponse(call, response) {
      TelemetryClient.log.debug("Submitted error");
      response.close();
}
 })());
  }

  static buildTelemetry() {
    TelemetryClient.__clinit();
    let telemetry = new Telemetry();
    telemetry.setJavaVendor(System.getProperty("java.vendor"));
    telemetry.setJavaVersion(System.getProperty("java.version"));
    telemetry.setOsName(System.getProperty("os.name"));
    telemetry.setOsVersion(System.getProperty("os.version"));
    telemetry.setOsArch(System.getProperty("os.arch"));
    telemetry.setLauncherVersion(System.getProperty("runelite.launcher.version"));
    let operatingSystemMXBean = ManagementFactory.getOperatingSystemMXBean();
    if ((operatingSystemMXBean instanceof com.sun.management.OperatingSystemMXBean))
    {
      let totalPhysicalMemorySize = operatingSystemMXBean.getTotalPhysicalMemorySize();
      telemetry.setTotalMemory(totalPhysicalMemorySize);
    }
    telemetry.setJxAccount(((System.getenv("JX_SESSION_ID") != null) && (System.getenv("JX_CHARACTER_ID") != null)));
    return telemetry;
  }

}

