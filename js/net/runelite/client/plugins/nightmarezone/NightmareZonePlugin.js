import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { NightmareZoneConfig } from './NightmareZoneConfig.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { NightmareZoneOverlay } from './NightmareZoneOverlay.js';

export class NightmareZonePlugin extends Plugin {
  static __f_NMZ_MAP_REGION_done = false;
  static get NMZ_MAP_REGION() {
    if (!NightmareZonePlugin.__f_NMZ_MAP_REGION_done) { NightmareZonePlugin.__f_NMZ_MAP_REGION_done = true; NightmareZonePlugin.__f_NMZ_MAP_REGION = [9033]; }
    return NightmareZonePlugin.__f_NMZ_MAP_REGION;
  }
  static set NMZ_MAP_REGION(v) { NightmareZonePlugin.__f_NMZ_MAP_REGION = v; NightmareZonePlugin.__f_NMZ_MAP_REGION_done = true; }
  static __f_HOUR_done = false;
  static get HOUR() {
    if (!NightmareZonePlugin.__f_HOUR_done) { NightmareZonePlugin.__f_HOUR_done = true; NightmareZonePlugin.__f_HOUR = Duration.ofHours(1); }
    return NightmareZonePlugin.__f_HOUR;
  }
  static set HOUR(v) { NightmareZonePlugin.__f_HOUR = v; NightmareZonePlugin.__f_HOUR_done = true; }
  static __f_OVERLOAD_DURATION_done = false;
  static get OVERLOAD_DURATION() {
    if (!NightmareZonePlugin.__f_OVERLOAD_DURATION_done) { NightmareZonePlugin.__f_OVERLOAD_DURATION_done = true; NightmareZonePlugin.__f_OVERLOAD_DURATION = Duration.ofMinutes(5); }
    return NightmareZonePlugin.__f_OVERLOAD_DURATION;
  }
  static set OVERLOAD_DURATION(v) { NightmareZonePlugin.__f_OVERLOAD_DURATION = v; NightmareZonePlugin.__f_OVERLOAD_DURATION_done = true; }
  notifier;
  client;
  overlayManager;
  config;
  overlay;
  pointsPerHour = 0;
  nmzSessionStartTime;
  absorptionNotificationSend = true;
  overloadNotificationSend = false;
  lastOverload;

  static __fieldAnns = {
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "NightmareZoneConfig", anns: ["Inject"] },
    overlay: { type: "NightmareZoneOverlay", anns: ["Inject"], ctor: () => NightmareZoneOverlay },
    pointsPerHour: { type: "int", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NightmareZonePlugin.__clinitDone) return;
    NightmareZonePlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlay.removeAbsorptionCounter();
    (this.absorptionNotificationSend = true);
    (this.overloadNotificationSend = false);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.overlay.removeAbsorptionCounter();
    let nmzWidget = this.client.getWidget(InterfaceID.NzoneGame.UNIVERSE);
    if ((nmzWidget != null))
    {
      nmzWidget.setHidden(false);
    }
    this.resetPointsPerHour();
  }

  onConfigChanged(event) {
    this.overlay.updateConfig();
  }

  getConfig(configManager) {
    return configManager.getConfig((NightmareZoneConfig).class);
  }

  onBeforeRender(beforeRender) {
    if (((!this.isInNightmareZone()) || (!this.config.moveOverlay())))
    {
      return;
    }
    let nmzWidget = this.client.getWidget(InterfaceID.NzoneGame.UNIVERSE);
    if ((nmzWidget != null))
    {
      nmzWidget.setHidden(true);
    }
  }

  onGameTick(event) {
    if ((!this.isInNightmareZone()))
    {
      if ((!this.absorptionNotificationSend))
      {
        (this.absorptionNotificationSend = true);
      }
      if ((this.nmzSessionStartTime != null))
      {
        this.resetPointsPerHour();
      }
      (this.overloadNotificationSend = false);
      return;
    }
    this.checkAbsorption();
    if ((this.overloadNotificationSend && (this.config.overloadEarlyWarningSeconds() > 0)))
    {
      this.checkOverload();
    }
    if (this.config.moveOverlay())
    {
      (this.pointsPerHour = this.calculatePointsPerHour());
    }
  }

  onChatMessage(event) {
    if (((!this.isInNightmareZone()) || ((event.getType() != ChatMessageType.GAMEMESSAGE) && (event.getType() != ChatMessageType.SPAM))))
    {
      return;
    }
    let msg = Text.removeTags(event.getMessage());
    if (msg.contains("The effects of overload have worn off, and you feel normal again."))
    {
      (this.overloadNotificationSend = false);
      this.notifier.notify(this.config.overloadNotification(), "Your overload has worn off");
    }
    else
    if (msg.contains("A power-up has spawned:"))
    {
      if (msg.contains("Power surge"))
      {
        this.notifier.notify(this.config.powerSurgeNotification(), msg);
      }
      else
      if (msg.contains("Recurrent damage"))
      {
        this.notifier.notify(this.config.recurrentDamageNotification(), msg);
      }
      else
      if (msg.contains("Zapper"))
      {
        this.notifier.notify(this.config.zapperNotification(), msg);
      }
      else
      if (msg.contains("Ultimate force"))
      {
        this.notifier.notify(this.config.ultimateForceNotification(), msg);
      }
    }
    else
    if (msg.contains("You drink some of your overload potion."))
    {
      (this.lastOverload = Instant.now());
      (this.overloadNotificationSend = true);
    }
  }

  checkOverload() {
    if (Instant.now().isAfter(this.lastOverload.plus(NightmareZonePlugin.OVERLOAD_DURATION).minus(Duration.ofSeconds(this.config.overloadEarlyWarningSeconds()))))
    {
      this.notifier.notify(this.config.overloadNotification(), "Your overload potion is about to expire!");
      (this.overloadNotificationSend = false);
    }
  }

  checkAbsorption() {
    let absorptionPoints = this.client.getVarbitValue(VarbitID.NZONE_ABSORB_POTION_EFFECTS);
    if ((!this.absorptionNotificationSend))
    {
      if ((absorptionPoints < this.config.absorptionThreshold()))
      {
        this.notifier.notify(this.config.absorptionNotification(), ("Absorption points below: " + this.config.absorptionThreshold()));
        (this.absorptionNotificationSend = true);
      }
    }
    else
    {
      if ((absorptionPoints > this.config.absorptionThreshold()))
      {
        (this.absorptionNotificationSend = false);
      }
    }
  }

  calculatePointsPerHour() {
    let now = Instant.now();
    let currentPoints = this.client.getVarbitValue(VarbitID.NZONE_CURRENTPOINTS);
    if ((this.nmzSessionStartTime == null))
    {
      (this.nmzSessionStartTime = now);
    }
    let timeSinceStart = Duration.between(this.nmzSessionStartTime, now);
    if ((!timeSinceStart.isZero()))
    {
      return ((((currentPoints * NightmareZonePlugin.HOUR.toMillis()) / timeSinceStart.toMillis())) | 0);
    }
    return 0;
  }

  resetPointsPerHour() {
    (this.nmzSessionStartTime = null);
    (this.pointsPerHour = 0);
  }

  isInNightmareZone() {
    if ((this.client.getLocalPlayer() == null))
    {
      return false;
    }
    return ((this.client.getLocalPlayer().getWorldLocation().getPlane() > 0) && __eq(Arrays, this.client.getMapRegions(), NightmareZonePlugin.NMZ_MAP_REGION));
  }

}

