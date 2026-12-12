import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarbarianAssaultConfig } from './BarbarianAssaultConfig.js';
import { GameTimer } from './GameTimer.js';
import { Role } from './Role.js';
import { Round } from './Round.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { HealerOverlay } from './HealerOverlay.js';
import { TimerOverlay } from './TimerOverlay.js';

export class BarbarianAssaultPlugin extends Plugin {
  static __f_BA_WAVE_NUM_INDEX_done = false;
  static get BA_WAVE_NUM_INDEX() {
    if (!BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX_done) { BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX_done = true; BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX = 2; }
    return BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX;
  }
  static set BA_WAVE_NUM_INDEX(v) { BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX = v; BarbarianAssaultPlugin.__f_BA_WAVE_NUM_INDEX_done = true; }
  static __f_START_WAVE_done = false;
  static get START_WAVE() {
    if (!BarbarianAssaultPlugin.__f_START_WAVE_done) { BarbarianAssaultPlugin.__f_START_WAVE_done = true; BarbarianAssaultPlugin.__f_START_WAVE = "1"; }
    return BarbarianAssaultPlugin.__f_START_WAVE;
  }
  static set START_WAVE(v) { BarbarianAssaultPlugin.__f_START_WAVE = v; BarbarianAssaultPlugin.__f_START_WAVE_done = true; }
  static __f_ENDGAME_REWARD_NEEDLE_TEXT_done = false;
  static get ENDGAME_REWARD_NEEDLE_TEXT() {
    if (!BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT_done) { BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT_done = true; BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT = "<br>5"; }
    return BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT;
  }
  static set ENDGAME_REWARD_NEEDLE_TEXT(v) { BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT = v; BarbarianAssaultPlugin.__f_ENDGAME_REWARD_NEEDLE_TEXT_done = true; }
  clockImage;
  currentWave = BarbarianAssaultPlugin.START_WAVE;
  gameTime;
  currentRound;
  client;
  chatMessageManager;
  overlayManager;
  config;
  timerOverlay;
  healerOverlay;

  static __fieldAnns = {
    clockImage: { type: "Image", anns: ["Getter(AccessLevel.PACKAGE)"] },
    currentRound: { type: "Round", anns: ["Getter"], ctor: () => Round },
    client: { type: "Client", anns: ["Inject"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "BarbarianAssaultConfig", anns: ["Inject"] },
    timerOverlay: { type: "TimerOverlay", anns: ["Inject"], ctor: () => TimerOverlay },
    healerOverlay: { type: "HealerOverlay", anns: ["Inject"], ctor: () => HealerOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarbarianAssaultPlugin.__clinitDone) return;
    BarbarianAssaultPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((BarbarianAssaultConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.timerOverlay);
    this.overlayManager.add(this.healerOverlay);
    (this.clockImage = ImageUtil.loadImageResource(getClass(), "clock.png"));
  }

  shutDown() {
    this.overlayManager.remove(this.timerOverlay);
    this.overlayManager.remove(this.healerOverlay);
    (this.gameTime = null);
    (this.currentWave = BarbarianAssaultPlugin.START_WAVE);
    (this.clockImage = null);
  }

  onWidgetLoaded(event) {
    switch (event.getGroupId()) {
      case InterfaceID.BARBASSAULT_WAVECOMPLETE:
      case InterfaceID.BARBASSAULT_OVER_ATT:
      case InterfaceID.BARBASSAULT_OVER_DEF:
      case InterfaceID.BARBASSAULT_OVER_HEAL:
      case InterfaceID.BARBASSAULT_OVER_COL:
    }
  }

  onVarbitChanged(event) {
    if (((event.getVarbitId() == VarbitID.BARBASSAULT_AREAEXIT_PENDING) && (event.getValue() == 0)))
    {
      (this.currentRound = null);
      if (((this.config.waveTimes() && (this.gameTime != null)) && this.client.isInInstancedRegion()))
      {
        this.announceTime((("Wave " + this.currentWave) + " duration: "), this.gameTime.getTime(true));
      }
    }
  }

  onChatMessage(event) {
    if (((event.getType() == ChatMessageType.GAMEMESSAGE) && event.getMessage().startsWith("---- Wave:")))
    {
      let message = event.getMessage().split(" ");
      (this.currentWave = message[BarbarianAssaultPlugin.BA_WAVE_NUM_INDEX]);
      if (__eq(this.currentWave, BarbarianAssaultPlugin.START_WAVE))
      {
        (this.gameTime = new GameTimer());
      }
      else
      if ((this.gameTime != null))
      {
        this.gameTime.setWaveStartTime();
      }
    }
  }

  setRound(role) {
    if ((this.currentRound == null))
    {
      (this.currentRound = new Round(role));
    }
  }

  announceTime(preText, time) {
    let chatMessage = new ChatMessageBuilder().append(ChatColorType.NORMAL).append(preText).append(ChatColorType.HIGHLIGHT).append(time).build();
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(chatMessage).build());
  }

}

