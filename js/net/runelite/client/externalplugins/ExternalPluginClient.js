import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PluginHubManifest } from './PluginHubManifest.js';
import { ByteArrayInputStream } from '../../../../../tools/runtime/java/io/ByteArrayInputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { RuneLiteProperties } from '../RuneLiteProperties.js';
import { VerificationException } from '../util/VerificationException.js';
import { RuneLiteAPI } from '../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ExternalPluginClient {
  okHttpClient;
  gson;
  apiBase;
  pluginHubBase;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "HttpUrl", ctor: () => HttpUrl }],
  };

  constructor(okHttpClient, gson, apiBase, pluginHubBase) {
    (this.okHttpClient = okHttpClient);
    (this.gson = gson);
    (this.apiBase = apiBase);
    (this.pluginHubBase = pluginHubBase);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ExternalPluginClient.__clinitDone) return;
    ExternalPluginClient.__clinitDone = true;
  }

  downloadManifestLite() {
    return this.downloadManifest("lite", (PluginHubManifest.ManifestLite).class);
  }

  downloadManifestFull() {
    return this.downloadManifest("full", (PluginHubManifest.ManifestFull).class);
  }

  downloadManifest(name, clazz) {
    let manifest = this.pluginHubBase.newBuilder().addPathSegment("manifest").addPathSegment((((RuneLiteProperties.getPluginHubVersion() + "_") + name) + ".js")).build();
    {
      const res = this.okHttpClient.newCall(new Request.Builder().url(manifest).build()).execute();
      try {
        if ((res.code() != 200))
        {
          throw new IOException(("Non-OK response code: " + res.code()));
        }
        let src = res.body().source();
        let signature = new Int8Array(src.readInt());
        src.readFully(signature);
        let data = src.readByteArray();
        let s = Signature.getInstance("SHA256withRSA");
        s.initVerify(ExternalPluginClient.loadCertificate());
        s.update(data);
        if ((!s.verify(signature)))
        {
          throw new VerificationException("Unable to verify external plugin manifest");
        }
        return this.gson.fromJson(new String(data, StandardCharsets.UTF_8), clazz);
      }
      catch (__e)
      {
        throw new VerificationException(e);
      }
      finally
      {
        res.close();
      }
    }
  }

  downloadIcon(plugin) {
    if ((plugin.getIconHash() == null))
    {
      return null;
    }
    let url = this.pluginHubBase.newBuilder().addPathSegment("icon").addPathSegment((((plugin.getInternalName() + "_") + plugin.getIconHash()) + ".png")).build();
    {
      const res = this.okHttpClient.newCall(new Request.Builder().url(url).build()).execute();
      try {
        let bytes = res.body().bytes();
        {
          return ImageIO.read(new ByteArrayInputStream(bytes));
        }
      }
      finally
      {
        res.close();
      }
    }
  }

  getJarURL(plugin) {
    return this.pluginHubBase.newBuilder().addPathSegment("jar").addPathSegment((((plugin.getInternalName() + "_") + plugin.getJarHash()) + ".jar")).build();
  }

  static loadCertificate() {
    ExternalPluginClient.__clinit();
    {
      const in_ = (ExternalPluginClient).class.getResourceAsStream("externalplugins.crt");
      try {
        let certFactory = CertificateFactory.getInstance("X.509");
        return certFactory.generateCertificate(in_);
      }
      catch (__e)
      {
        throw new RuntimeException(e);
      }
      finally
      {
        in_.close();
      }
    }
  }

  submitPlugins(plugins) {
    if (__isEmpty(plugins))
    {
      return;
    }
    let url = this.apiBase.newBuilder().addPathSegment("pluginhub").build();
    let request = new Request.Builder().url(url).post(RequestBody.create(RuneLiteAPI.JSON, this.gson.toJson(plugins))).build();
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      ExternalPluginClient.log.debug("Error submitting plugins", e);
}
onResponse(call, response) {
      ExternalPluginClient.log.debug("Submitted plugin list");
      response.close();
}
 })());
  }

  getPluginCounts() {
    let url = this.apiBase.newBuilder().addPathSegments("pluginhub").build();
    {
      const res = this.okHttpClient.newCall(new Request.Builder().url(url).build()).execute();
      try {
        if ((res.code() != 200))
        {
          throw new IOException(("Non-OK response code: " + res.code()));
        }
        return this.gson.fromJson(res.body().string(), new TypeToken().getType());
      }
      catch (ex)
      {
        throw new IOException(ex);
      }
      finally
      {
        res.close();
      }
    }
  }

}

