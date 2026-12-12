import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AbstractModule } from '../../../../../tools/runtime/com/google/inject/AbstractModule.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Plugin } from './Plugin.js';

export class PluginModuleFactory {
  static __clinitDone = false;
  static __clinit() {
    if (PluginModuleFactory.__clinitDone) return;
    PluginModuleFactory.__clinitDone = true;
  }

}


export class PluginModule extends AbstractModule {
  plugin;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginModule.__clinitDone) return;
    PluginModule.__clinitDone = true;
  }

  configure() {
    binder().bind(this.plugin.getClass()).toInstance(this.plugin);
    binder().install(this.plugin);
  }

}

