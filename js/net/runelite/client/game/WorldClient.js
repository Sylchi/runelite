import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { RuneLiteAPI } from '../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';

export class WorldClient {
  client;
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
    if (WorldClient.__clinitDone) return;
    WorldClient.__clinitDone = true;
  }

  lookupWorlds() {
    let url = this.apiBase.newBuilder().addPathSegment("worlds.js").build();
    WorldClient.log.debug("Built URI: {}", url);
    let request = new Request.Builder().url(url).build();
    {
      const response = this.client.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          WorldClient.log.debug("Error looking up worlds: {}", response);
          throw new IOException("unsuccessful response looking up worlds");
        }
        let in_ = response.body().byteStream();
        return RuneLiteAPI.GSON.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (WorldResult).class);
      }
      catch (ex)
      {
        throw new IOException(ex);
      }
      finally
      {
        response.close();
      }
    }
  }

}

