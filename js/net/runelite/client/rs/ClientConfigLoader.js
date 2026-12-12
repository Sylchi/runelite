import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { RSConfig } from './RSConfig.js';
import { BufferedReader } from '../../../../../tools/runtime/java/io/BufferedReader.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ClientConfigLoader {
  okHttpClient;

  constructor(a0) {
    this.okHttpClient = a0;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientConfigLoader.__clinitDone) return;
    ClientConfigLoader.__clinitDone = true;
  }

  fetch(url) {
    let request = new Request.Builder().url(url).build();
    let config = new RSConfig();
    {
      const response = this.okHttpClient.newCall(request).execute();
      try {
        if ((!response.isSuccessful()))
        {
          throw new IOException(("Unsuccessful response: " + response.message()));
        }
        let str;
        let in_ = new BufferedReader(new InputStreamReader(response.body().byteStream(), StandardCharsets.UTF_8));
        while (((str = in_.readLine()) != null))
        {
          let idx = str.indexOf(61);
          if ((idx == (-1)))
          {
            continue;
          }
          let s = str.substring(0, idx);
          switch (s) {
            case "param":
            case "msg":
            default:
          }
        }
      }
      finally
      {
        response.close();
      }
    }
    return config;
  }

}

