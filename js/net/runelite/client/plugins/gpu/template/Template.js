import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { IOException } from '../../../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Class } from '../../../../../../../tools/runtime/java/lang/Class.js';
import { RuntimeException } from '../../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class Template {
  resourceLoaders = new ArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (Template.__clinitDone) return;
    Template.__clinitDone = true;
  }

  process(str) {
    let sb = new StringBuilder();
    for (const line of str.split("\r?\n"))
    {
      if (line.startsWith("#include "))
      {
        let resource = line.substring(9);
        if ((resource.startsWith("\"") && resource.endsWith("\"")))
        {
          (resource = resource.substring(1, (resource.length - 1)));
        }
        let resourceStr = this.load(resource);
        sb.append(resourceStr);
      }
      else
      {
        sb.append(line).append(10);
      }
    }
    return sb.toString();
  }

  load(filename) {
    for (const loader of this.resourceLoaders)
    {
      let value_ = loader.apply(filename);
      if ((value_ != null))
      {
        return this.process(value_);
      }
    }
    return "";
  }

  add(fn) {
    this.resourceLoaders.add(fn);
    return this;
  }

  addInclude(clazz) {
    return this.add((f) => {
      {
        const is = clazz.getResourceAsStream(f);
        try {
          if ((is != null))
          {
            return Template.inputStreamToString(is);
          }
        }
        catch (ex)
        {
          Template.log.warn(null, ex);
        }
        finally
        {
          is.close();
        }
      }
      return null;
});
  }

  static inputStreamToString(in_) {
    Template.__clinit();
    try {
      return CharStreams.toString(new InputStreamReader(in_, StandardCharsets.UTF_8));
    }
    catch (e)
    {
      throw new RuntimeException(e);
    }
  }

}

