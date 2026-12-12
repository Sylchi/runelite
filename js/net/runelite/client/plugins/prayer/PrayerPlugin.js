import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerConfig } from './PrayerConfig.js';
import { PrayerCounter } from './PrayerCounter.js';
import { PrayerFlickLocation } from './PrayerFlickLocation.js';
import { PrayerRestoreType } from './PrayerRestoreType.js';
import { PrayerType } from './PrayerType.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Prayer } from '../../../api/Prayer.js';
import { Skill } from '../../../api/Skill.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PrayerBarOverlay } from './PrayerBarOverlay.js';
import { PrayerDoseOverlay } from './PrayerDoseOverlay.js';
import { PrayerFlickOverlay } from './PrayerFlickOverlay.js';
import { PrayerReorder } from './PrayerReorder.js';

export class PrayerPlugin extends Plugin {
  prayerCounter = new Array(PrayerType.values().length);
  startOfLastTick = Instant.now();
  prayersActive = false;
  prayerBonus = 0;
  client;
  infoBoxManager;
  spriteManager;
  overlayManager;
  flickOverlay;
  doseOverlay;
  barOverlay;
  config;
  itemManager;
  prayerReorder;
  eventBus;

  static __fieldAnns = {
    prayersActive: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    prayerBonus: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    client: { type: "Client", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    flickOverlay: { type: "PrayerFlickOverlay", anns: ["Inject"], ctor: () => PrayerFlickOverlay },
    doseOverlay: { type: "PrayerDoseOverlay", anns: ["Inject"], ctor: () => PrayerDoseOverlay },
    barOverlay: { type: "PrayerBarOverlay", anns: ["Inject"], ctor: () => PrayerBarOverlay },
    config: { type: "PrayerConfig", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    prayerReorder: { type: "PrayerReorder", anns: ["Inject"], ctor: () => PrayerReorder },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerPlugin.__clinitDone) return;
    PrayerPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((PrayerConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.flickOverlay);
    this.overlayManager.add(this.doseOverlay);
    this.overlayManager.add(this.barOverlay);
    this.prayerReorder.startUp();
    this.eventBus.register(this.prayerReorder);
  }

  shutDown() {
    this.overlayManager.remove(this.flickOverlay);
    this.overlayManager.remove(this.doseOverlay);
    this.overlayManager.remove(this.barOverlay);
    this.removeIndicators();
    this.prayerReorder.shutDown();
    this.eventBus.unregister(this.prayerReorder);
  }

  resetConfiguration() {
    this.prayerReorder.reset();
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), PrayerConfig.GROUP))
    {
      if ((!this.config.prayerIndicator()))
      {
        this.removeIndicators();
      }
      else
      if ((!this.config.prayerIndicatorOverheads()))
      {
        this.removeOverheadsIndicators();
      }
    }
  }

  onItemContainerChanged(event) {
    let id = event.getContainerId();
    if ((id == InventoryID.INV))
    {
      this.updatePotionBonus(event.getItemContainer(), this.client.getItemContainer(InventoryID.WORN));
    }
    else
    if ((id == InventoryID.WORN))
    {
      (this.prayerBonus = this.totalPrayerBonus(event.getItemContainer().getItems()));
    }
  }

  onGameTick(tick) {
    (this.prayersActive = this.isAnyPrayerActive());
    if ((!__eq(this.config.prayerFlickLocation(), PrayerFlickLocation.NONE)))
    {
      (this.startOfLastTick = Instant.now());
    }
    if (this.config.showPrayerDoseIndicator())
    {
      this.doseOverlay.onTick();
    }
    if (this.config.showPrayerBar())
    {
      this.barOverlay.onTick();
    }
    if ((this.config.replaceOrbText() && this.isAnyPrayerActive()))
    {
      this.setPrayerOrbText(this.getEstimatedTimeRemaining(true));
    }
    if ((!this.config.prayerIndicator()))
    {
      return;
    }
    for (const prayerType of PrayerType.values())
    {
      let ord = prayerType.ordinal();
      if (prayerType.isActive(this.client))
      {
        if ((prayerType.isOverhead() && (!this.config.prayerIndicatorOverheads())))
        {
          continue;
        }
        if ((this.prayerCounter[ord] == null))
        {
          let counter = (this.prayerCounter[ord] = new PrayerCounter(this, prayerType));
          this.spriteManager.getSpriteAsync(prayerType.getSpriteID(), 0, __mref(counter, "setImage"));
          this.infoBoxManager.addInfoBox(counter);
        }
      }
      else
      if ((this.prayerCounter[ord] != null))
      {
        this.infoBoxManager.removeInfoBox(this.prayerCounter[ord]);
        (this.prayerCounter[ord] = null);
      }
    }
  }

  totalPrayerBonus(items) {
    let total = 0;
    for (const item of items)
    {
      let is = this.itemManager.getItemStats(item.getId());
      if (((is != null) && (is.getEquipment() != null)))
      {
        (total += is.getEquipment().getPrayer());
      }
    }
    return total;
  }

  updatePotionBonus(inventory, equip) {
    let hasPrayerPotion = false;
    let hasSuperRestore = false;
    let hasSanfew = false;
    let hasWrench = false;
    for (const item of inventory.getItems())
    {
      let type = PrayerRestoreType.getType(item.getId());
      if ((type != null))
      {
        switch (type) {
          case (typeof PRAYERPOT === 'undefined' ? null : PRAYERPOT):
          case (typeof RESTOREPOT === 'undefined' ? null : RESTOREPOT):
          case (typeof SANFEWPOT === 'undefined' ? null : SANFEWPOT):
          case (typeof HOLYWRENCH === 'undefined' ? null : HOLYWRENCH):
        }
      }
    }
    if (((!hasWrench) && (equip != null)))
    {
      for (const item of equip.getItems())
      {
        let type = PrayerRestoreType.getType(item.getId());
        if ((type == PrayerRestoreType.HOLYWRENCH))
        {
          (hasWrench = true);
          break;
        }
      }
    }
    let prayerLevel = this.client.getRealSkillLevel(Skill.PRAYER);
    let restored = 0;
    if (hasSanfew)
    {
      (restored = Math.max(restored, (4 + ((Math.floor((prayerLevel * (hasWrench ? 0.32 : 0.3)))) | 0))));
    }
    if (hasSuperRestore)
    {
      (restored = Math.max(restored, (8 + ((Math.floor((prayerLevel * (hasWrench ? 0.27 : 0.25)))) | 0))));
    }
    if (hasPrayerPotion)
    {
      (restored = Math.max(restored, (7 + ((Math.floor((prayerLevel * (hasWrench ? 0.27 : 0.25)))) | 0))));
    }
    this.doseOverlay.setRestoreAmount(restored);
  }

  getTickProgress() {
    let timeSinceLastTick = Duration.between(this.startOfLastTick, Instant.now()).toMillis();
    let tickProgress = ((timeSinceLastTick % Constants.GAME_TICK_LENGTH) / Constants.GAME_TICK_LENGTH);
    return (tickProgress * Math.PI);
  }

  isAnyPrayerActive() {
    for (const pray of Prayer.values())
    {
      if (this.client.isPrayerActive(pray))
      {
        return true;
      }
    }
    return false;
  }

  removeIndicators() {
    this.infoBoxManager.removeIf((entry) => (entry instanceof PrayerCounter));
  }

  removeOverheadsIndicators() {
    this.infoBoxManager.removeIf((entry) => ((entry instanceof PrayerCounter) && entry.getPrayerType().isOverhead()));
  }

  setPrayerOrbText(text) {
    let prayerOrbText = this.client.getWidget(InterfaceID.Orbs.PRAYER_TEXT);
    if ((prayerOrbText != null))
    {
      prayerOrbText.setText(text);
    }
    (prayerOrbText = this.client.getWidget(InterfaceID.OrbsNomap.PRAYER_TEXT));
    if ((prayerOrbText != null))
    {
      prayerOrbText.setText(text);
    }
  }

  static getDrainEffect(client) {
    PrayerPlugin.__clinit();
    let drainEffect = 0;
    for (const prayerType of PrayerType.values())
    {
      if (prayerType.isActive(client))
      {
        (drainEffect += prayerType.getDrainEffect());
      }
    }
    return drainEffect;
  }

  getEstimatedTimeRemaining(formatForOrb) {
    let drainEffect = PrayerPlugin.getDrainEffect(this.client);
    if ((drainEffect == 0))
    {
      return "N/A";
    }
    let drainResistance = ((2 * this.prayerBonus) + 60);
    let secondsPerPoint = (0.6 * (drainResistance / drainEffect));
    let currentPrayer = this.client.getBoostedSkillLevel(Skill.PRAYER);
    let secondsLeft = (currentPrayer * secondsPerPoint);
    let timeLeft = LocalTime.ofSecondOfDay(secondsLeft);
    if ((formatForOrb && ((timeLeft.getHour() > 0) || (timeLeft.getMinute() > 9))))
    {
      let minutes = Duration.ofSeconds(secondsLeft).toMinutes();
      return String.format("%dm", minutes);
    }
    else
    if ((timeLeft.getHour() > 0))
    {
      return timeLeft.format(DateTimeFormatter.ofPattern("H:mm:ss"));
    }
    else
    {
      return timeLeft.format(DateTimeFormatter.ofPattern("m:ss"));
    }
  }

}

