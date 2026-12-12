import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Config } from '../../config/Config.js';
import { ConfigDescriptor } from '../../config/ConfigDescriptor.js';
import { ExternalPluginManager } from '../../externalplugins/ExternalPluginManager.js';
import { Plugin } from '../Plugin.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PluginConfigurationDescriptor {
  name;
  description;
  tags;
  plugin;
  config;
  configDescriptor;
  conflicts;

  static __fieldAnns = {
    plugin: { type: "Plugin", anns: ["Nullable"], ctor: () => Plugin },
    config: { type: "Config", anns: ["Nullable"] },
    configDescriptor: { type: "ConfigDescriptor", anns: ["Nullable"], ctor: () => ConfigDescriptor },
    conflicts: { type: "List", anns: ["Nullable"], ctor: () => List },
  };

  static __ctorParams = {
    5: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "Config" }, { type: "ConfigDescriptor", ctor: () => ConfigDescriptor }],
  };

  __chain7(a0, a1, a2, a3, a4, a5, a6) {
    this.name = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.description = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.tags = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.plugin = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.config = a4;
    if (typeof a4 === 'function') a4.test = a4;
    this.configDescriptor = a5;
    if (typeof a5 === 'function') a5.test = a5;
    this.conflicts = a6;
    if (typeof a6 === 'function') a6.test = a6;
  }

  constructor(name, description, tags, config, configDescriptor) {
    this.__chain7(name, description, tags, null, config, configDescriptor, null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginConfigurationDescriptor.__clinitDone) return;
    PluginConfigurationDescriptor.__clinitDone = true;
  }

  createSupportMenuItem() {
    let iname = this.getInternalPluginHubName();
    if ((iname != null))
    {
      let menuItem = new JMenuItem("Support");
      menuItem.addActionListener((e) => LinkBrowser.browse(("https://runelite.net/plugin-hub/show/" + iname)));
      return menuItem;
    }
    let menuItem = new JMenuItem("Wiki");
    menuItem.addActionListener((e) => LinkBrowser.browse(("https://github.com/runelite/runelite/wiki/" + this.name.replace(32, 45))));
    return menuItem;
  }

  getInternalPluginHubName() {
    if ((this.plugin == null))
    {
      return null;
    }
    return ExternalPluginManager.getInternalName(this.plugin.getClass());
  }

}

