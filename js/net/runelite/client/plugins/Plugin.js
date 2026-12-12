import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Module } from '../../../../../tools/runtime/com/google/inject/Module.js';
import { FileNotFoundException } from '../../../../../tools/runtime/java/io/FileNotFoundException.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { RuneLite } from '../RuneLite.js';
import { Filepath } from '../util/Filepath.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';

export class Plugin {
  injector;

  static __clinitDone = false;
  static __clinit() {
    if (Plugin.__clinitDone) return;
    Plugin.__clinitDone = true;
  }

  hashCode() {
    return super.hashCode();
  }

  equals(obj) {
    return super.equals(obj);
  }

  configure(binder) {
  }

  startUp() {
  }

  shutDown() {
  }

  getPublicModule() {
    return null;
  }

  resetConfiguration() {
  }

  getInjector() {
    return this.injector;
  }

  getName() {
    return getClass().getAnnotation((PluginDescriptor).class).name();
  }

  getPluginDirectory() {
    let desc = getClass().getAnnotation((PluginDescriptor).class);
    let internalName = desc.internalName();
    if (Strings.isNullOrEmpty(internalName))
    {
      throw new IllegalArgumentException("internalName must be set in @PluginDescriptor.");
    }
    if ((!Files.exists(RuneLite.PLUGIN_DATA)))
    {
      try {
        Files.createDirectories(RuneLite.PLUGIN_DATA);
      }
      catch (ignored)
      {
      }
    }
    let fp = Filepath.Unchecked.getRooted(RuneLite.PLUGIN_DATA).joinSegment(internalName).rooted();
    let legacyName = desc.legacyDataDirectory();
    if ((!Strings.isNullOrEmpty(legacyName)))
    {
      let legacy = Filepath.Unchecked.getLegacyPluginDirectory(RuneLite.RUNELITE_DIR.toPath(), legacyName);
      if (((!fp.exists()) && legacy.exists()))
      {
        legacy.moveTo(fp);
      }
    }
    return fp;
  }

}

