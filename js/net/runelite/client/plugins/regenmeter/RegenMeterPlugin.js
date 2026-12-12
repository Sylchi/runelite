import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RegenMeterConfig } from './RegenMeterConfig.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Prayer } from '../../../api/Prayer.js';
import { Skill } from '../../../api/Skill.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { RegenMeterOverlay } from './RegenMeterOverlay.js';

export class RegenMeterPlugin extends Plugin {
  static __f_SPEC_REGEN_TICKS_done = false;
  static get SPEC_REGEN_TICKS() {
    if (!RegenMeterPlugin.__f_SPEC_REGEN_TICKS_done) { RegenMeterPlugin.__f_SPEC_REGEN_TICKS_done = true; RegenMeterPlugin.__f_SPEC_REGEN_TICKS = 50; }
    return RegenMeterPlugin.__f_SPEC_REGEN_TICKS;
  }
  static set SPEC_REGEN_TICKS(v) { RegenMeterPlugin.__f_SPEC_REGEN_TICKS = v; RegenMeterPlugin.__f_SPEC_REGEN_TICKS_done = true; }
  static __f_NORMAL_HP_REGEN_TICKS_done = false;
  static get NORMAL_HP_REGEN_TICKS() {
    if (!RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS_done) { RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS_done = true; RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS = 100; }
    return RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS;
  }
  static set NORMAL_HP_REGEN_TICKS(v) { RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS = v; RegenMeterPlugin.__f_NORMAL_HP_REGEN_TICKS_done = true; }
  client;
  overlayManager;
  notifier;
  overlay;
  config;
  hitpointsPercentage;
  specialPercentage;
  ticksSinceSpecRegen = 0;
  ticksSinceHPRegen = 0;
  wearingLightbearer;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    overlay: { type: "RegenMeterOverlay", anns: ["Inject"], ctor: () => RegenMeterOverlay },
    config: { type: "RegenMeterConfig", anns: ["Inject"] },
    hitpointsPercentage: { type: "double", anns: ["Getter"] },
    specialPercentage: { type: "double", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RegenMeterPlugin.__clinitDone) return;
    RegenMeterPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((RegenMeterConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

  onGameStateChanged(ev) {
    if (((ev.getGameState() == GameState.HOPPING) || (ev.getGameState() == GameState.LOGIN_SCREEN)))
    {
      (this.ticksSinceHPRegen = (-2));
      (this.ticksSinceSpecRegen = 0);
    }
  }

  onItemContainerChanged(event) {
    if ((event.getContainerId() != InventoryID.WORN))
    {
      return;
    }
    let equipment = event.getItemContainer();
    let hasLightbearer = equipment.contains(ItemID.LIGHTBEARER);
    if ((hasLightbearer == this.wearingLightbearer))
    {
      return;
    }
    (this.ticksSinceSpecRegen = Math.max(0, (this.ticksSinceSpecRegen - 25)));
    (this.wearingLightbearer = hasLightbearer);
  }

  onVarbitChanged(ev) {
    if ((ev.getVarbitId() == VarbitID.PRAYER_RAPIDHEAL))
    {
      (this.ticksSinceHPRegen = 0);
    }
  }

  onGameTick(event) {
    let ticksPerSpecRegen = (this.wearingLightbearer ? (Math.trunc(RegenMeterPlugin.SPEC_REGEN_TICKS / 2)) : RegenMeterPlugin.SPEC_REGEN_TICKS);
    if ((this.client.getVarpValue(VarPlayerID.SA_ENERGY) == 1000))
    {
      (this.ticksSinceSpecRegen = 0);
    }
    else
    {
      (this.ticksSinceSpecRegen = ((this.ticksSinceSpecRegen + 1) % ticksPerSpecRegen));
    }
    (this.specialPercentage = (this.ticksSinceSpecRegen / ticksPerSpecRegen));
    let ticksPerHPRegen = RegenMeterPlugin.NORMAL_HP_REGEN_TICKS;
    if (this.client.isPrayerActive(Prayer.RAPID_HEAL))
    {
      (ticksPerHPRegen /= 2);
    }
    (this.ticksSinceHPRegen = ((this.ticksSinceHPRegen + 1) % ticksPerHPRegen));
    (this.hitpointsPercentage = (this.ticksSinceHPRegen / ticksPerHPRegen));
    let currentHP = this.client.getBoostedSkillLevel(Skill.HITPOINTS);
    let maxHP = this.client.getRealSkillLevel(Skill.HITPOINTS);
    if (((currentHP == maxHP) && (!this.config.showWhenNoChange())))
    {
      (this.hitpointsPercentage = 0);
    }
    else
    if ((currentHP > maxHP))
    {
      (this.hitpointsPercentage = (1 - this.hitpointsPercentage));
    }
    if ((((this.config.getNotifyBeforeHpRegenSeconds() > 0) && (currentHP < maxHP)) && this.shouldNotifyHpRegenThisTick(ticksPerHPRegen)))
    {
      this.notifier.notify("Your next hitpoint will regenerate soon!");
    }
  }

  shouldNotifyHpRegenThisTick(ticksPerHPRegen) {
    let ticksBeforeHPRegen = (ticksPerHPRegen - this.ticksSinceHPRegen);
    let notifyTick = ((Math.ceil((Math.trunc((this.config.getNotifyBeforeHpRegenSeconds() * 1000) / Constants.GAME_TICK_LENGTH)))) | 0);
    return (ticksBeforeHPRegen == notifyTick);
  }

}

