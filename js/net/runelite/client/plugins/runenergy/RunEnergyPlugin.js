import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RunEnergyConfig } from './RunEnergyConfig.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { RunEnergyOverlay } from './RunEnergyOverlay.js';

export class RunEnergyPlugin extends Plugin {
  static __f_GRACEFUL_FULL_SET_BOOST_BONUS_done = false;
  static get GRACEFUL_FULL_SET_BOOST_BONUS() {
    if (!RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS_done) { RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS_done = true; RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS = 10; }
    return RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS;
  }
  static set GRACEFUL_FULL_SET_BOOST_BONUS(v) { RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS = v; RunEnergyPlugin.__f_GRACEFUL_FULL_SET_BOOST_BONUS_done = true; }
  static __f_RING_OF_ENDURANCE_PASSIVE_EFFECT_done = false;
  static get RING_OF_ENDURANCE_PASSIVE_EFFECT() {
    if (!RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT_done) { RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT_done = true; RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT = 500; }
    return RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT;
  }
  static set RING_OF_ENDURANCE_PASSIVE_EFFECT(v) { RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT = v; RunEnergyPlugin.__f_RING_OF_ENDURANCE_PASSIVE_EFFECT_done = true; }
  chatMessageManager;
  client;
  overlayManager;
  energyOverlay;
  energyConfig;
  configManager;
  lastCheckTick = 0;
  roeWarningSent;
  localPlayerRunningToDestination;
  prevLocalPlayerLocation;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    energyOverlay: { type: "RunEnergyOverlay", anns: ["Inject"], ctor: () => RunEnergyOverlay },
    energyConfig: { type: "RunEnergyConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunEnergyPlugin.__clinitDone) return;
    RunEnergyPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((RunEnergyConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.energyOverlay);
  }

  shutDown() {
    this.overlayManager.remove(this.energyOverlay);
    (this.localPlayerRunningToDestination = false);
    (this.prevLocalPlayerLocation = null);
    (this.lastCheckTick = (-1));
    (this.roeWarningSent = false);
    this.resetRunOrbText();
  }

  getRingOfEnduranceCharges() {
    return this.configManager.getRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", (Integer).class);
  }

  setRingOfEnduranceCharges(charges) {
    this.configManager.setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", charges);
  }

  isRingOfEnduranceEquipped() {
    let equipment = this.client.getItemContainer(InventoryID.WORN);
    return ((equipment != null) && (equipment.count(ItemID.RING_OF_ENDURANCE) == 1));
  }

  onGameTick(event) {
    (this.localPlayerRunningToDestination = (((this.prevLocalPlayerLocation != null) && (this.client.getLocalDestinationLocation() != null)) && (this.prevLocalPlayerLocation.distanceTo(this.client.getLocalPlayer().getWorldLocation()) > 1)));
    let local = this.client.getLocalPlayer();
    if ((local != null))
    {
      (this.prevLocalPlayerLocation = local.getWorldLocation());
    }
  }

  onScriptPostFired(scriptPostFired) {
    if (((scriptPostFired.getScriptId() == ScriptID.ORBS_UPDATE_RUNENERGY) && this.energyConfig.replaceOrbText()))
    {
      this.setRunOrbText(this.getEstimatedRunTimeRemaining(true));
    }
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), RunEnergyConfig.GROUP_NAME) && (!this.energyConfig.replaceOrbText())))
    {
      this.resetRunOrbText();
    }
  }

  onChatMessage(event) {
    if (((event.getType() != ChatMessageType.GAMEMESSAGE) && (event.getType() != ChatMessageType.SPAM)))
    {
      return;
    }
    let message = event.getMessage();
    if (__eq(message, "Your Ring of endurance doubles the duration of your stamina potion's effect."))
    {
      let charges = this.getRingOfEnduranceCharges();
      if ((charges == null))
      {
        RunEnergyPlugin.log.debug("Ring of endurance charge with no known charges");
        return;
      }
      (charges--);
      this.setRingOfEnduranceCharges(charges);
      if ((((!this.roeWarningSent) && (charges < RunEnergyPlugin.RING_OF_ENDURANCE_PASSIVE_EFFECT)) && this.energyConfig.ringOfEnduranceChargeMessage()))
      {
        let chatMessage = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append((("Your Ring of endurance now has less than " + RunEnergyPlugin.RING_OF_ENDURANCE_PASSIVE_EFFECT) + " charges. Add more charges to regain its passive stamina effect.")).build();
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(chatMessage).build());
        (this.roeWarningSent = true);
      }
    }
    else
    if ((message.startsWith("Your Ring of endurance is charged with") || message.startsWith("You load your Ring of endurance with")))
    {
      let matcher = Pattern.compile("([0-9,]+)").matcher(message);
      let charges = (-1);
      while (matcher.find())
      {
        (charges = Integer.parseInt(matcher.group(1).replace(",", "")));
      }
      this.setRingOfEnduranceCharges(charges);
      if ((charges >= RunEnergyPlugin.RING_OF_ENDURANCE_PASSIVE_EFFECT))
      {
        (this.roeWarningSent = false);
      }
    }
  }

  onScriptCallbackEvent(event) {
    if ((!__eq("destroyOnOpKey", event.getEventName())))
    {
      return;
    }
    let yesOption = this.client.getIntStack()[(this.client.getIntStackSize() - 1)];
    if ((yesOption == 1))
    {
      this.checkDestroyWidget();
    }
  }

  setRunOrbText(text) {
    let runOrbText = this.client.getWidget(InterfaceID.Orbs.RUNENERGY_TEXT);
    if ((runOrbText != null))
    {
      runOrbText.setText(text);
    }
    (runOrbText = this.client.getWidget(InterfaceID.OrbsNomap.RUNENERGY_TEXT));
    if ((runOrbText != null))
    {
      runOrbText.setText(text);
    }
  }

  resetRunOrbText() {
    this.setRunOrbText(Integer.toString((Math.trunc(this.client.getEnergy() / 100))));
  }

  getEstimatedRunTimeRemaining(inSeconds) {
    let effectiveWeight = Math.min(Math.max(this.client.getWeight(), 0), 64);
    let energyUnitsLost = ((((60 + (Math.trunc((67 * effectiveWeight) / 64))) * (1 - (this.client.getBoostedSkillLevel(Skill.AGILITY) / 300)))) | 0);
    if ((this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE) != 0))
    {
      (energyUnitsLost *= 0.3);
    }
    else
    if (this.isRingOfEnduranceEquipped())
    {
      let charges = this.getRingOfEnduranceCharges();
      if ((charges == null))
      {
        return "?";
      }
      if ((charges >= RunEnergyPlugin.RING_OF_ENDURANCE_PASSIVE_EFFECT))
      {
        (energyUnitsLost *= 0.85);
      }
    }
    let ticksLeft = Math.ceil((this.client.getEnergy() / energyUnitsLost));
    let secondsLeft = ((ticksLeft * Constants.GAME_TICK_LENGTH) / 1000);
    if (inSeconds)
    {
      return (((Math.floor(secondsLeft)) | 0) + "s");
    }
    else
    {
      let minutes = ((Math.floor((secondsLeft / 60))) | 0);
      let seconds = ((Math.floor((secondsLeft - (minutes * 60)))) | 0);
      return ((minutes + ":") + StringUtils.leftPad(Integer.toString(seconds), 2, "0"));
    }
  }

  getGracefulRecoveryBoost() {
    let equipment = this.client.getItemContainer(InventoryID.WORN);
    if ((equipment == null))
    {
      return 0;
    }
    let items = equipment.getItems();
    let boost = 0;
    for (const slot of GracefulEquipmentSlot.values())
    {
      if ((items.length <= slot.getIndex()))
      {
        continue;
      }
      let wornItem = items[slot.getIndex()];
      if (((wornItem != null) && slot.getItems().contains(wornItem.getId())))
      {
        (boost += slot.getBoost());
      }
    }
    if ((boost == GracefulEquipmentSlot.TOTAL_BOOSTS))
    {
      (boost += RunEnergyPlugin.GRACEFUL_FULL_SET_BOOST_BONUS);
    }
    return boost;
  }

  getEstimatedRecoverTimeRemaining() {
    if (this.localPlayerRunningToDestination)
    {
      return (-1);
    }
    let recoverRate = (25 + (this.client.getBoostedSkillLevel(Skill.AGILITY) / 6));
    (recoverRate *= (1 + (this.getGracefulRecoveryBoost() / 100)));
    let secondsLeft = (Math.trunc((10000 - this.client.getEnergy()) / recoverRate));
    return ((secondsLeft) | 0);
  }

  checkDestroyWidget() {
    let currentTick = this.client.getTickCount();
    if ((this.lastCheckTick == currentTick))
    {
      return;
    }
    (this.lastCheckTick = currentTick);
    let widgetDestroyItemName = this.client.getWidget(InterfaceID.Confirmdestroy.NAME);
    if ((widgetDestroyItemName == null))
    {
      return;
    }
    if (__eq(widgetDestroyItemName.getText(), "Ring of endurance"))
    {
      this.setRingOfEnduranceCharges(0);
    }
  }

}


export class GracefulEquipmentSlot {
  static HEAD = Object.assign(new GracefulEquipmentSlot(), { __enumName: "HEAD" });
  static BODY = Object.assign(new GracefulEquipmentSlot(), { __enumName: "BODY" });
  static LEGS = Object.assign(new GracefulEquipmentSlot(), { __enumName: "LEGS" });
  static GLOVES = Object.assign(new GracefulEquipmentSlot(), { __enumName: "GLOVES" });
  static BOOTS = Object.assign(new GracefulEquipmentSlot(), { __enumName: "BOOTS" });
  static CAPE = Object.assign(new GracefulEquipmentSlot(), { __enumName: "CAPE" });
  name() { return this.__enumName; }
  static values() { return [GracefulEquipmentSlot.HEAD, GracefulEquipmentSlot.BODY, GracefulEquipmentSlot.LEGS, GracefulEquipmentSlot.GLOVES, GracefulEquipmentSlot.BOOTS, GracefulEquipmentSlot.CAPE]; }

  index = 0;
  boost = 0;
  items;
  static TOTAL_BOOSTS = Arrays.stream(values()).mapToInt(__mref(GracefulEquipmentSlot, "getBoost")).sum();

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(index, boost, baseItems) {
    (this.index = index);
    (this.boost = boost);
    let itemsBuilder = ImmutableSet.builder();
    for (const item of baseItems)
    {
      itemsBuilder.addAll(ItemVariationMapping.getVariations(item));
    }
    (this.items = itemsBuilder.build());
  }

  static __clinitDone = false;
  static __clinit() {
    if (GracefulEquipmentSlot.__clinitDone) return;
    GracefulEquipmentSlot.__clinitDone = true;
  }

}

