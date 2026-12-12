import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { MusicUnlockData } from './MusicUnlockData.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { ClientThread } from '../../../callback/ClientThread.js';
import { CrowdsourcingManager } from '../CrowdsourcingManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingMusic {
  static __f_MUSIC_UNLOCK_MESSAGE_done = false;
  static get MUSIC_UNLOCK_MESSAGE() {
    if (!CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE_done) { CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE_done = true; CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE = "You have unlocked a new music track:"; }
    return CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE;
  }
  static set MUSIC_UNLOCK_MESSAGE(v) { CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE = v; CrowdsourcingMusic.__f_MUSIC_UNLOCK_MESSAGE_done = true; }
  client;
  clientThread;
  manager;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingMusic.__clinitDone) return;
    CrowdsourcingMusic.__clinitDone = true;
  }

  onChatMessage(event) {
    if ((event.getType() == ChatMessageType.GAMEMESSAGE))
    {
      let message = event.getMessage();
      if (message.contains(CrowdsourcingMusic.MUSIC_UNLOCK_MESSAGE))
      {
        this.clientThread.invokeLater(() => {
          let local = LocalPoint.fromWorld(this.client, this.client.getLocalPlayer().getWorldLocation());
          let location = WorldPoint.fromLocalInstance(this.client, local);
          let isInInstance = this.client.isInInstancedRegion();
          let data = new MusicUnlockData(location, isInInstance, message);
          this.manager.storeEvent(data);
});
      }
    }
  }

}

