import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PluginHubManifest } from './PluginHubManifest.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { URLClassLoader } from '../../../../../tools/runtime/java/net/URLClassLoader.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ReflectUtil } from '../util/ReflectUtil.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PluginHubClassLoader extends URLClassLoader {
  jarData;
  stub;
  lookup;

  static __fieldAnns = {
    jarData: { type: "PluginHubManifest.JarData", anns: ["Getter"] },
    stub: { type: "PluginHubManifest.Stub", anns: ["Getter"] },
    lookup: { type: "MethodHandles.Lookup", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    3: [{ type: "JarData" }, { type: "URL" }, { type: "Gson" }],
  };

  constructor(jarData, urls, gson) {
    super(urls, (PluginHubClassLoader).class.getClassLoader());
    (this.jarData = jarData);
    {
      const is = getResourceAsStream("runelite_plugin.json");
      try {
        (this.stub = gson.fromJson(new InputStreamReader(is, StandardCharsets.UTF_8), (PluginHubManifest.Stub).class));
      }
      finally
      {
        is.close();
      }
    }
    ReflectUtil.installLookupHelper(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginHubClassLoader.__clinitDone) return;
    PluginHubClassLoader.__clinitDone = true;
  }

  defineClass0(name, b, off, len) {
    return super.defineClass(name, b, off, len);
  }

}

