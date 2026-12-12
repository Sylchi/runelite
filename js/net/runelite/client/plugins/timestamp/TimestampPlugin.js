import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TimestampConfig } from './TimestampConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimestampPlugin extends Plugin {
  client;
  clientThread;
  config;
  formatter;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "TimestampConfig", anns: ["Inject"] },
    formatter: { type: "SimpleDateFormat", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimestampPlugin.__clinitDone) return;
    TimestampPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((TimestampConfig).class);
  }

  startUp() {
    this.updateFormatter();
  }

  shutDown() {
    (this.formatter = null);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), TimestampConfig.GROUP))
    {
      switch (event.getKey()) {
        case "format":
        case "opaqueTimestamp":
        case "transparentTimestamp":
      }
    }
  }

  onScriptCallbackEvent(event) {
    if ((!__eq("chatMessageBuilding", event.getEventName())))
    {
      return;
    }
    let uid = this.client.getIntStack()[(this.client.getIntStackSize() - 1)];
    let messageNode = this.client.getMessages().get_(uid);
    (messageNode != null);
    let timestamp = this.generateTimestamp(messageNode.getTimestamp(), ZoneId.systemDefault());
    let timestampColour = this.getTimestampColour();
    if ((timestampColour != null))
    {
      (timestamp = ColorUtil.wrapWithColorTag(timestamp, timestampColour));
    }
    (this.client.getObjectStack()[(this.client.getObjectStackSize() - 1)] = timestamp);
  }

  getTimestampColour() {
    let isChatboxTransparent = (this.client.isResized() && (this.client.getVarbitValue(VarbitID.CHATBOX_TRANSPARENCY) == 1));
    return (isChatboxTransparent ? this.config.transparentTimestamp() : this.config.opaqueTimestamp());
  }

  generateTimestamp(timestamp, zoneId) {
    let time = ZonedDateTime.ofInstant(Instant.ofEpochSecond(timestamp), zoneId);
    return this.formatter.format(Date.from(time.toInstant()));
  }

  updateFormatter() {
    try {
      (this.formatter = new SimpleDateFormat(this.config.timestampFormat()));
    }
    catch (e)
    {
      (this.formatter = new SimpleDateFormat("[HH:mm]"));
    }
  }

}

