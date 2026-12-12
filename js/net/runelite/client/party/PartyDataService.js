import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PartyDataType } from './PartyDataType.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { EnumSet } from '../../../../../tools/runtime/java/util/EnumSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../api/Client.js';
import { EnumComposition } from '../../api/EnumComposition.js';
import { EnumID } from '../../api/EnumID.js';
import { GameState } from '../../api/GameState.js';
import { Item } from '../../api/Item.js';
import { ItemContainer } from '../../api/ItemContainer.js';
import { Player } from '../../api/Player.js';
import { Prayer } from '../../api/Prayer.js';
import { Skill } from '../../api/Skill.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { GameTick } from '../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../api/events/ItemContainerChanged.js';
import { StatChanged } from '../../api/events/StatChanged.js';
import { VarbitChanged } from '../../api/events/VarbitChanged.js';
import { InventoryID } from '../../api/gameval/InventoryID.js';
import { VarPlayerID } from '../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../api/gameval/VarbitID.js';
import { ClientThread } from '../callback/ClientThread.js';
import { EventBus } from '../eventbus/EventBus.js';
import { PartyData } from './messages/PartyData.js';
import { UserSync } from './messages/UserSync.js';
import { Plugin } from '../plugins/Plugin.js';
import { Scheduler } from '../task/Scheduler.js';
import { Text } from '../util/Text.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';
import { PartyMember } from './PartyMember.js';
import { PartyService } from './PartyService.js';
import { WSClient } from './WSClient.js';

export class PartyDataService {
  static __f_DIRTY_INV_done = false;
  static get DIRTY_INV() {
    if (!PartyDataService.__f_DIRTY_INV_done) { PartyDataService.__f_DIRTY_INV_done = true; PartyDataService.__f_DIRTY_INV = 1; }
    return PartyDataService.__f_DIRTY_INV;
  }
  static set DIRTY_INV(v) { PartyDataService.__f_DIRTY_INV = v; PartyDataService.__f_DIRTY_INV_done = true; }
  static __f_DIRTY_WORN_done = false;
  static get DIRTY_WORN() {
    if (!PartyDataService.__f_DIRTY_WORN_done) { PartyDataService.__f_DIRTY_WORN_done = true; PartyDataService.__f_DIRTY_WORN = 2; }
    return PartyDataService.__f_DIRTY_WORN;
  }
  static set DIRTY_WORN(v) { PartyDataService.__f_DIRTY_WORN = v; PartyDataService.__f_DIRTY_WORN_done = true; }
  static __f_DIRTY_RUNEPOUCH_done = false;
  static get DIRTY_RUNEPOUCH() {
    if (!PartyDataService.__f_DIRTY_RUNEPOUCH_done) { PartyDataService.__f_DIRTY_RUNEPOUCH_done = true; PartyDataService.__f_DIRTY_RUNEPOUCH = 4; }
    return PartyDataService.__f_DIRTY_RUNEPOUCH;
  }
  static set DIRTY_RUNEPOUCH(v) { PartyDataService.__f_DIRTY_RUNEPOUCH = v; PartyDataService.__f_DIRTY_RUNEPOUCH_done = true; }
  static __f_DIRTY_QUIVER_done = false;
  static get DIRTY_QUIVER() {
    if (!PartyDataService.__f_DIRTY_QUIVER_done) { PartyDataService.__f_DIRTY_QUIVER_done = true; PartyDataService.__f_DIRTY_QUIVER = 8; }
    return PartyDataService.__f_DIRTY_QUIVER;
  }
  static set DIRTY_QUIVER(v) { PartyDataService.__f_DIRTY_QUIVER = v; PartyDataService.__f_DIRTY_QUIVER_done = true; }
  static __f_DIRTY_VENGEANCE_done = false;
  static get DIRTY_VENGEANCE() {
    if (!PartyDataService.__f_DIRTY_VENGEANCE_done) { PartyDataService.__f_DIRTY_VENGEANCE_done = true; PartyDataService.__f_DIRTY_VENGEANCE = 16; }
    return PartyDataService.__f_DIRTY_VENGEANCE;
  }
  static set DIRTY_VENGEANCE(v) { PartyDataService.__f_DIRTY_VENGEANCE = v; PartyDataService.__f_DIRTY_VENGEANCE_done = true; }
  client;
  clientThread;
  partyService;
  subscriptions = new ArrayList(2);
  subscriptionMask = 0;
  statMask = 0;
  lastCharacterName;
  lastRunEnergy = 0;
  lastSpecEnergy = 0;
  lastPrayer0 = 0;
  lastPrayer0 = 0;
  lastPrayer0 = 0;
  lastStat = new Int32Array(Skill.values().length);
  lastStatBoost = new Int32Array(Skill.values().length);
  lastLocation;
  updateTicks = 0;
  dirtyMask = 0;
  statDirty = 0;
  statDirty = 0;

  static __ctorParams = {
    6: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "PartyService", ctor: () => PartyService }, { type: "WSClient", ctor: () => WSClient }, { type: "EventBus", ctor: () => EventBus }, { type: "Scheduler", ctor: () => Scheduler }],
  };

  constructor(client, clientThread, partyService, wsClient, eventBus, scheduler) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.partyService = partyService);
    eventBus.register(this);
    scheduler.register(this);
    wsClient.registerMessage((PartyData).class);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyDataService.__clinitDone) return;
    PartyDataService.__clinitDone = true;
  }

  getOrCreateSubscription(plugin) {
    let opt = this.subscriptions.stream().filter((s) => (s.p == plugin)).findFirst();
    if (opt.isPresent())
    {
      return opt.get_();
    }
    let sub = new Subscription();
    (sub.p = plugin);
    this.subscriptions.add(sub);
    return sub;
  }

  subscribe(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Plugin && __args[1] instanceof PartyDataType) return this.subscribe$2(...__args);
      if (__args[0] instanceof Plugin && __args[1] instanceof Skill) return this.subscribe$2(...__args);
    }
  }

  subscribe$2(plugin, types) {
    let sub = this.getOrCreateSubscription(plugin);
    (sub.types |= PartyDataService.enumMask(types));
    this.recomputeMasks();
  }

  subscribe$2(plugin, skills) {
    let sub = this.getOrCreateSubscription(plugin);
    (sub.skills |= PartyDataService.enumMask(skills));
    this.recomputeMasks();
  }

  unsubscribe(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Plugin && __args[1] instanceof PartyDataType) return this.unsubscribe$2(...__args);
      if (__args[0] instanceof Plugin && __args[1] instanceof Skill) return this.unsubscribe$2(...__args);
      if (__args[0] instanceof Plugin) return this.unsubscribe$2(...__args);
    }
  }

  unsubscribe$2(plugin, types) {
    this.unsubscribe(plugin, (sub) => (sub.types &= (~PartyDataService.enumMask(types))));
  }

  unsubscribe$2(plugin, skills) {
    this.unsubscribe(plugin, (sub) => (sub.skills &= (~PartyDataService.enumMask(skills))));
  }

  unsubscribe$2(plugin, c) {
    let opt = this.subscriptions.stream().filter((s) => (s.p == plugin)).findFirst();
    if (opt.isPresent())
    {
      let sub = opt.get_();
      c.accept(sub);
      if (((sub.types == 0) && (sub.skills == 0)))
      {
        this.subscriptions.remove(sub);
      }
      this.recomputeMasks();
    }
  }

  isSubscribed(type) {
    return ((this.subscriptionMask & (1 << type.ordinal())) != 0);
  }

  static enumMask(types) {
    PartyDataService.__clinit();
    let mask = 0;
    for (const type of types)
    {
      (mask |= (1 << type.ordinal()));
    }
    return mask;
  }

  recomputeMasks() {
    (this.subscriptionMask = 0);
    (this.statMask = 0);
    for (const sub of this.subscriptions)
    {
      (this.subscriptionMask |= sub.types);
      (this.statMask |= sub.skills);
    }
  }

  onGameTick(event) {
    this.checkStateChanged(false);
  }

  onUserSync(event) {
    this.clientThread.invokeLater(() => this.checkStateChanged(true));
  }

  onItemContainerChanged(event) {
    switch (event.getContainerId()) {
      case InventoryID.INV:
      case InventoryID.WORN:
    }
  }

  onVarbitChanged(event) {
    switch (event.getVarpId()) {
      case VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO:
      case VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO_AMOUNT:
    }
    switch (event.getVarbitId()) {
      case VarbitID.RUNE_POUCH_QUANTITY_1:
      case VarbitID.RUNE_POUCH_QUANTITY_2:
      case VarbitID.RUNE_POUCH_QUANTITY_3:
      case VarbitID.RUNE_POUCH_QUANTITY_4:
      case VarbitID.RUNE_POUCH_QUANTITY_5:
      case VarbitID.RUNE_POUCH_QUANTITY_6:
      case VarbitID.RUNE_POUCH_TYPE_1:
      case VarbitID.RUNE_POUCH_TYPE_2:
      case VarbitID.RUNE_POUCH_TYPE_3:
      case VarbitID.RUNE_POUCH_TYPE_4:
      case VarbitID.RUNE_POUCH_TYPE_5:
      case VarbitID.RUNE_POUCH_TYPE_6:
      case VarbitID.VENGEANCE_REBOUND:
    }
  }

  onStatChanged(event) {
    let skill = event.getSkill();
    let idx = skill.ordinal();
    if ((this.lastStat[idx] != event.getLevel()))
    {
      (this.statDirty |= (1 << skill.ordinal()));
      (this.lastStat[idx] = event.getLevel());
    }
    if ((this.lastStatBoost[idx] != event.getBoostedLevel()))
    {
      (statBoostDirty |= (1 << skill.ordinal()));
      (this.lastStatBoost[idx] = event.getBoostedLevel());
    }
  }

  checkStateChanged(forceSend) {
    /* unhandled stmt postinc */;
    this.updateTicks;
    let runEnergy = (((Math.ceil((this.client.getEnergy() / 1000))) | 0) * 10);
    let specEnergy = (Math.trunc(this.client.getVarpValue(VarPlayerID.SA_ENERGY) / 10));
    let prayer0 = this.client.getVarpValue(VarPlayerID.PRAYER0);
    let prayerAllActiveAlternate0 = this.client.getVarpValue(VarPlayerID.PRAYER_ALLACTIVE_ALTERNATE_0);
    let prayerRuinous0 = this.client.getVarpValue(VarPlayerID.PRAYER_RUINOUS_0);
    let localPlayer = this.client.getLocalPlayer();
    let characterName = Strings.nullToEmpty((((localPlayer != null) && (this.client.getGameState().getState() >= GameState.LOADING.getState())) ? localPlayer.getName() : null));
    let location = ((localPlayer == null) ? null : localPlayer.getWorldLocation());
    let update = new PartyData();
    let hasChange = false;
    let canDelay = (!forceSend);
    if ((this.isSubscribed(PartyDataType.CHARACTER_NAME) && (forceSend || (!__eq(characterName, this.lastCharacterName)))))
    {
      (hasChange = true);
      update.setCharacterName(characterName);
    }
    if (((this.isSubscribed(PartyDataType.COORD) && (this.lastLocation != null)) && (forceSend || (!__eq(this.lastLocation, location)))))
    {
      (hasChange |= (this.updateTicks > 16));
      update.setCoord(PartyDataService.serializeCoord(this.lastLocation));
    }
    if ((this.isSubscribed(PartyDataType.ENERGY) && (forceSend || (runEnergy != this.lastRunEnergy))))
    {
      (hasChange = true);
      update.setRunEnergy(runEnergy);
    }
    if ((this.isSubscribed(PartyDataType.SPEC) && (forceSend || (specEnergy != this.lastSpecEnergy))))
    {
      (hasChange = true);
      (canDelay = ((!forceSend) && ((specEnergy - this.lastSpecEnergy) == 10)));
      update.setSpecEnergy(specEnergy);
    }
    if ((this.isSubscribed(PartyDataType.VENGEANCE) && (forceSend || ((this.dirtyMask & PartyDataService.DIRTY_VENGEANCE) != 0))))
    {
      (hasChange = true);
      let vengActive = (this.client.getVarbitValue(VarbitID.VENGEANCE_REBOUND) == 1);
      update.setVengeanceActive(vengActive);
    }
    if ((this.isSubscribed(PartyDataType.INV) && (forceSend || ((this.dirtyMask & PartyDataService.DIRTY_INV) != 0))))
    {
      (hasChange = true);
      update.setInv(PartyDataService.serializeInv(this.client.getItemContainer(InventoryID.INV)));
    }
    if ((this.isSubscribed(PartyDataType.WORN) && (forceSend || ((this.dirtyMask & PartyDataService.DIRTY_WORN) != 0))))
    {
      (hasChange = true);
      update.setWorn(PartyDataService.serializeInv(this.client.getItemContainer(InventoryID.WORN)));
    }
    if ((this.isSubscribed(PartyDataType.ACTIVE_PRAYERS) && (((forceSend || (prayer0 != this.lastPrayer0)) || (prayerAllActiveAlternate0 != lastPrayerAllActiveAlternate0)) || (prayerRuinous0 != lastPrayerRuinous0))))
    {
      (hasChange = true);
      update.setPrayers(this.serializePrayers());
    }
    if (((this.statMask != 0) && (forceSend || ((this.statMask & this.statDirty) != 0))))
    {
      (hasChange = true);
      update.setStatBase(this.serializeStats(__mref(this.client, "getRealSkillLevel")));
    }
    if (((this.statMask != 0) && (forceSend || ((this.statMask & statBoostDirty) != 0))))
    {
      (hasChange = true);
      update.setStatBoost(this.serializeStats(__mref(this.client, "getBoostedSkillLevel")));
    }
    if ((this.isSubscribed(PartyDataType.RUNE_POUCH) && (forceSend || ((this.dirtyMask & PartyDataService.DIRTY_RUNEPOUCH) != 0))))
    {
      (hasChange = true);
      update.setRunePouch(this.serializeRunepouch());
    }
    if ((this.isSubscribed(PartyDataType.QUIVER) && (forceSend || ((this.dirtyMask & PartyDataService.DIRTY_QUIVER) != 0))))
    {
      (hasChange = true);
      update.setQuiver(this.serializeQuiver());
    }
    if ((canDelay && ((this.client.getTickCount() % PartyDataService.messageFreq(this.partyService.getMembers().size())) != 0)))
    {
      return;
    }
    if (hasChange)
    {
      (this.lastCharacterName = characterName);
      (this.lastRunEnergy = runEnergy);
      (this.lastSpecEnergy = specEnergy);
      (this.lastPrayer0 = prayer0);
      (lastPrayerAllActiveAlternate0 = prayerAllActiveAlternate0);
      (lastPrayerRuinous0 = prayerRuinous0);
      (this.updateTicks = 0);
      (this.dirtyMask = 0);
      (this.statDirty = (statBoostDirty = 0));
      (this.lastLocation = location);
      this.partyService.send(update);
    }
  }

  onPartyData(event) {
    let member = this.partyService.getMemberById(event.getMemberId());
    if ((member == null))
    {
      return;
    }
    if ((event.getCharacterName() != null))
    {
      let name = Text.removeTags(Text.toJagexName(event.getCharacterName()));
      if ((!__isEmpty(name)))
      {
        (member.displayName = name);
        (member.loggedIn = true);
      }
      else
      {
        (member.loggedIn = false);
      }
    }
    if ((event.getCoord() != null))
    {
      (member.coord = WorldPoint.fromCoord(event.getCoord()));
    }
    if ((event.getRunEnergy() != null))
    {
      (member.runEnergy = event.getRunEnergy());
    }
    if ((event.getSpecEnergy() != null))
    {
      (member.specEnergy = event.getSpecEnergy());
    }
    if ((event.getVengeanceActive() != null))
    {
      (member.vengeanceActive = event.getVengeanceActive());
    }
    if ((event.getInv() != null))
    {
      (member.inv = PartyDataService.deserializeInv(event.getInv()));
    }
    if ((event.getWorn() != null))
    {
      (member.worn = PartyDataService.deserializeInv(event.getWorn()));
    }
    if ((event.getPrayers() != null))
    {
      (member.prayers = PartyDataService.deserializePrayers(event.getPrayers()));
    }
    if ((event.getStatBase() != null))
    {
      System.arraycopy(event.getStatBase(), 0, member.statBase, 0, event.getStatBase().length);
    }
    if ((event.getStatBoost() != null))
    {
      System.arraycopy(event.getStatBoost(), 0, member.statBoost, 0, event.getStatBoost().length);
    }
    if ((event.getRunePouch() != null))
    {
      (member.runepouch = PartyDataService.deserializeInv(event.getRunePouch()));
    }
    if ((event.getQuiver() != null))
    {
      let items = PartyDataService.deserializeInv(event.getQuiver());
      (member.quiver = ((items.length > 0) ? items[0] : null));
    }
  }

  static messageFreq(partySize) {
    PartyDataService.__clinit();
    return Math.max(1, (partySize - 6));
  }

  static serializeInv(inv) {
    PartyDataService.__clinit();
    if ((inv == null))
    {
      return null;
    }
    let size = inv.size();
    let s = new Int32Array((size << 1));
    for (let i = 0; (i < size); (i++))
    {
      let item = inv.getItem(i);
      if ((item == null))
      {
        (s[(i << 1)] = (-1));
      }
      else
      {
        (s[(i << 1)] = item.getId());
        (s[((i << 1) | 1)] = item.getQuantity());
      }
    }
    return s;
  }

  static deserializeInv(s) {
    PartyDataService.__clinit();
    let items = new Array((s.length >> 1));
    for (let i = 0; (i < items.length); (i++))
    {
      let itemId = s[(i << 1)];
      let quantity = s[((i << 1) | 1)];
      if (((itemId > (-1)) && (quantity > 0)))
      {
        (items[i] = new Item(itemId, quantity));
      }
    }
    return items;
  }

  serializePrayers() {
    let s = 0;
    for (const p of Prayer.values())
    {
      if ((this.client.getVarbitValue(p.getVarbit()) == 1))
      {
        (s |= (1 << p.ordinal()));
      }
    }
    return s;
  }

  static deserializePrayers(s) {
    PartyDataService.__clinit();
    let prayers = EnumSet.noneOf((Prayer).class);
    for (const p of Prayer.values())
    {
      if (((s & (1 << p.ordinal())) != 0))
      {
        prayers.add(p);
      }
    }
    return prayers;
  }

  serializeStats(f) {
    let sz = (32 - Integer.numberOfLeadingZeros(this.statMask));
    if ((sz == 0))
    {
      return null;
    }
    let s = new Int32Array(sz);
    for (let i = 0; (i < sz); (i++))
    {
      if (((this.statMask & (1 << i)) != 0))
      {
        let skill = Skill.values()[i];
        (s[i] = f.applyAsInt(skill));
      }
    }
    return s;
  }

  serializeRunepouch() {
    let s = new Int32Array(12);
    let runepouchEnum = this.client.getEnum(EnumID.RUNEPOUCH_RUNE);
    let runepouchTypes = [VarbitID.RUNE_POUCH_TYPE_1, VarbitID.RUNE_POUCH_TYPE_2, VarbitID.RUNE_POUCH_TYPE_3, VarbitID.RUNE_POUCH_TYPE_4, VarbitID.RUNE_POUCH_TYPE_5, VarbitID.RUNE_POUCH_TYPE_6];
    let runepouchQuantity = [VarbitID.RUNE_POUCH_QUANTITY_1, VarbitID.RUNE_POUCH_QUANTITY_2, VarbitID.RUNE_POUCH_QUANTITY_3, VarbitID.RUNE_POUCH_QUANTITY_4, VarbitID.RUNE_POUCH_QUANTITY_5, VarbitID.RUNE_POUCH_QUANTITY_6];
    for (let i = 0; (i < runepouchTypes.length); (i++))
    {
      let type = this.client.getVarbitValue(runepouchTypes[i]);
      let quantity = this.client.getVarbitValue(runepouchQuantity[i]);
      let itemId = runepouchEnum.getIntValue(type);
      (s[(i << 1)] = itemId);
      (s[((i << 1) + 1)] = quantity);
    }
    return s;
  }

  serializeQuiver() {
    let quiverAmmoId = this.client.getVarpValue(VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO);
    let quiverAmmoCount = this.client.getVarpValue(VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO_AMOUNT);
    if (((quiverAmmoId == (-1)) || (quiverAmmoCount == 0)))
    {
      return new Int32Array(0);
    }
    return [quiverAmmoId, quiverAmmoCount];
  }

  static serializeCoord(point) {
    PartyDataService.__clinit();
    return (((point.getPlane() << 28) | (point.getX() << 14)) | point.getY());
  }

}


export class Subscription {
  p;
  types = 0;
  skills = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Subscription.__clinitDone) return;
    Subscription.__clinitDone = true;
  }

}

