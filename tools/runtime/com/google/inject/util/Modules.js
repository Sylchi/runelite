/** com.google.inject.util.Modules — Guice Modules.override() stand-in. */

import { AbstractModule } from '../AbstractModule.js';

class MergedModule extends AbstractModule {
  constructor(base, extra) {
    super();
    this.base = base;
    this.extra = extra;
  }
  configure(binder) {
    if (this.base && this.base.configure) this.base.configure(binder);
    if (this.extra && this.extra.configure) this.extra.configure(binder);
  }
}

export const Modules = {
  override(base) {
    return {
      with(extra) {
        return new MergedModule(base, extra);
      },
    };
  },
};

export default Modules;
