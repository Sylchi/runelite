import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientConfigLoader } from './ClientConfigLoader.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { MockWebServer } from '../../../../../tools/runtime/okhttp3/mockwebserver/MockWebServer.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { RSConfig } from './RSConfig.js';

export class ClientConfigLoaderTest {
  server = new MockWebServer();

  static __fieldAnns = {
    server: { type: "MockWebServer", anns: ["Rule"], ctor: () => MockWebServer },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClientConfigLoaderTest.__clinitDone) return;
    ClientConfigLoaderTest.__clinitDone = true;
  }

  before() {
    let response;
    {
      const in_ = getClass().getResourceAsStream("jav_config.ws");
      try {
        (response = CharStreams.toString(new InputStreamReader(in_, Charsets.UTF_8)));
      }
      finally
      {
        in_.close();
      }
    }
    this.server.enqueue(new MockResponse().setBody(response));
  }

  testFetch() {
    let config = new ClientConfigLoader(new OkHttpClient()).fetch(this.server.url("/"));
    assertEquals("http://oldschool1.runescape.com/", config.getCodeBase());
  }

}

