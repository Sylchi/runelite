import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../tools/runtime/java/io/FileInputStream.js';
import { FileNotFoundException } from '../../../../../tools/runtime/java/io/FileNotFoundException.js';
import { FileOutputStream } from '../../../../../tools/runtime/java/io/FileOutputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OutputStreamWriter } from '../../../../../tools/runtime/java/io/OutputStreamWriter.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { Properties } from '../../../../../tools/runtime/java/util/Properties.js';
import { ConcurrentHashMap } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ConfigData {
  configPath;
  properties;
  patchChanges = new HashMap();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    1: [{ type: "File", ctor: () => File }],
  };

  constructor(configPath) {
    (this.configPath = configPath);
    let props = new Properties();
    {
      const in_ = new FileInputStream(configPath);
      const reader = new InputStreamReader(in_, StandardCharsets.UTF_8);
      try {
        props.load(reader);
      }
      catch (ignored) {
        if (ignored instanceof FileNotFoundException)
        {
        }
        else if (ignored instanceof Exception)
        {
          const ex = ignored;
          throw new RuntimeException(ex);
        }
        else throw ignored;
      }
      finally
      {
        in_.close();
        reader.close();
      }
    }
    (this.properties = new ConcurrentHashMap(props.size()));
    props.forEach((k, v) => this.properties.put(k, v));
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigData.__clinitDone) return;
    ConfigData.__clinitDone = true;
  }

  getProperty(key) {
    return this.properties.get_(key);
  }

  setProperty(key, value_) {
    let old = this.properties.put(key, value_);
    if ((!__eq(Objects, old, value_)))
    {
      this.patchChanges.put(key, value_);
    }
    return old;
  }

  unset(key) {
    let old = this.properties.remove(key);
    if ((old != null))
    {
      this.patchChanges.put(key, null);
    }
    return old;
  }

  putAll(values) {
    this.patchChanges.putAll(values);
    this.properties.putAll(values);
  }

  keySet() {
    return this.properties.keySet();
  }

  get_() {
    return Collections.unmodifiableMap(this.properties);
  }

  swapChanges() {
    if (__isEmpty(this.patchChanges))
    {
      return Collections.emptyMap();
    }
    let p = this.patchChanges;
    (this.patchChanges = new HashMap());
    return p;
  }

  patch(patch) {
    let lckFile = new File(this.configPath.getParentFile(), (this.configPath.getName() + ".lck"));
    {
      const lockOut = new FileOutputStream(lckFile);
      const lckChannel = lockOut.getChannel();
      try {
        lckChannel.lock();
        let tempProps = new Properties();
        {
          const in_ = new FileInputStream(this.configPath);
          const reader = new InputStreamReader(in_, StandardCharsets.UTF_8);
          try {
            tempProps.load(reader);
          }
          catch (e)
          {
            ConfigData.log.debug("config file {} does not exist", this.configPath);
          }
          finally
          {
            in_.close();
            reader.close();
          }
        }
        if (__isEmpty(tempProps))
        {
          tempProps.putAll(this.properties);
        }
        else
        {
          for (const entry of patch.entrySet())
          {
            if ((entry.getValue() == null))
            {
              tempProps.remove(entry.getKey());
            }
            else
            {
              tempProps.put(entry.getKey(), entry.getValue());
            }
          }
        }
        let tempFile = File.createTempFile("runelite_config", null, this.configPath.getParentFile());
        {
          const out = new FileOutputStream(tempFile);
          const channel = out.getChannel();
          const writer = new OutputStreamWriter(out, StandardCharsets.UTF_8);
          try {
            channel.lock();
            tempProps.store(writer, "RuneLite configuration");
            writer.flush();
            channel.force(true);
          }
          finally
          {
            out.close();
            channel.close();
            writer.close();
          }
        }
        try {
          Files.move(tempFile.toPath(), this.configPath.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        }
        catch (ex)
        {
          ConfigData.log.debug("atomic move not supported", ex);
          Files.move(tempFile.toPath(), this.configPath.toPath(), StandardCopyOption.REPLACE_EXISTING);
        }
      }
      catch (ex)
      {
        ConfigData.log.error("unable to save configuration file", ex);
      }
      finally
      {
        lockOut.close();
        lckChannel.close();
      }
    }
    lckFile.delete_();
  }

}

