import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { VirtualLevelsConfig } from './VirtualLevelsConfig.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { PluginChanged } from '../../events/PluginChanged.js';
import { Plugin } from '../Plugin.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class VirtualLevelsPlugin extends Plugin {
  static __f_TOTAL_LEVEL_TEXT_PREFIX_done = false;
  static get TOTAL_LEVEL_TEXT_PREFIX() {
    if (!VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX_done) { VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX_done = true; VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX = "Total level: "; }
    return VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX;
  }
  static set TOTAL_LEVEL_TEXT_PREFIX(v) { VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX = v; VirtualLevelsPlugin.__f_TOTAL_LEVEL_TEXT_PREFIX_done = true; }
  config;
  client;
  clientThread;

  static __fieldAnns = {
    config: { type: "VirtualLevelsConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (VirtualLevelsPlugin.__clinitDone) return;
    VirtualLevelsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((VirtualLevelsConfig).class);
  }

  shutDown() {
    this.clientThread.invoke(__mref(this, "simulateSkillChange"));
  }

  onPluginChanged(pluginChanged) {
    if ((pluginChanged.getPlugin() == this))
    {
      this.clientThread.invoke(__mref(this, "simulateSkillChange"));
    }
  }

  onConfigChanged(configChanged) {
    if ((!__eq(configChanged.getGroup(), "virtuallevels")))
    {
      return;
    }
    this.clientThread.invoke(__mref(this, "simulateSkillChange"));
  }

  onScriptCallbackEvent(e) {
    let eventName = e.getEventName();
    let intStack = this.client.getIntStack();
    let intStackSize = this.client.getIntStackSize();
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    switch (eventName) {
      case "skillTabBaseLevel":
      case "skillTabMaxLevel":
      case "skillTabTotalLevel":
    }
  }

  simulateSkillChange() {
    for (const skill of Skill.values())
    {
      this.client.queueChangedSkill(skill);
    }
  }

}

