import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PercentageInfobox } from './PercentageInfobox.js';
import { PlayerInfoDrop } from './PlayerInfoDrop.js';
import { SpecialCounter } from './SpecialCounter.js';
import { SpecialCounterConfig } from './SpecialCounterConfig.js';
import { SpecialCounterUpdate } from './SpecialCounterUpdate.js';
import { SpecialWeapon } from './SpecialWeapon.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { GameState } from '../../../api/GameState.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { WorldView } from '../../../api/WorldView.js';
import { WorldArea } from '../../../api/coords/WorldArea.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { FakeXpDrop } from '../../../api/events/FakeXpDrop.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { PartyService } from '../../party/PartyService.js';
import { WSClient } from '../../party/WSClient.js';
import { Plugin } from '../Plugin.js';
import { TONALZTICS_OF_RALOS } from './SpecialWeapon.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PlayerInfoDropOverlay } from './PlayerInfoDropOverlay.js';

export class SpecialCounterPlugin extends Plugin {
  static __f_IGNORED_NPCS_done = false;
  static get IGNORED_NPCS() {
    if (!SpecialCounterPlugin.__f_IGNORED_NPCS_done) { SpecialCounterPlugin.__f_IGNORED_NPCS_done = true; SpecialCounterPlugin.__f_IGNORED_NPCS = ImmutableSet.of_(NpcID.DARK_CORE, NpcID.VORKATH_SPAWN_QUEST, NpcID.VORKATH_SPAWN, NpcID.POH_COMBAT_DUMMY_NPC, NpcID.POH_COMBAT_DUMMY_UNDEADSLAYER_NPC, NpcID.VETION_HELLHOUND_JNR, NpcID.VETION_HELLHOUND_SNR, NpcID.ABYSSALSIRE_SPAWN, NpcID.ABYSSALSIRE_SCION); }
    return SpecialCounterPlugin.__f_IGNORED_NPCS;
  }
  static set IGNORED_NPCS(v) { SpecialCounterPlugin.__f_IGNORED_NPCS = v; SpecialCounterPlugin.__f_IGNORED_NPCS_done = true; }
  currentWorld = 0;
  specialPercentage = 0;
  lastHitPointsExperience = 0;
  lastHpChangeCycle = 0;
  specialWeapon;
  hitsplatTick = 0;
  hitsplats = new ArrayList();
  lastSpecTarget;
  lastSpecHpChange;
  interactedNpcIndexes = new HashSet();
  specialCounter = new Array(SpecialWeapon.values().length);
  percentageInfobox;
  playerInfoDrops = new ArrayList();
  client;
  clientThread;
  wsClient;
  party;
  infoBoxManager;
  itemManager;
  spriteManager;
  notifier;
  config;
  overlayManager;
  playerInfoDropOverlay;
  developerMode;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    playerInfoDrops: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    wsClient: { type: "WSClient", anns: ["Inject"], ctor: () => WSClient },
    party: { type: "PartyService", anns: ["Inject"], ctor: () => PartyService },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    config: { type: "SpecialCounterConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    playerInfoDropOverlay: { type: "PlayerInfoDropOverlay", anns: ["Inject"], ctor: () => PlayerInfoDropOverlay },
    developerMode: { type: "boolean", anns: ["Inject","Named(developerMode)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpecialCounterPlugin.__clinitDone) return;
    SpecialCounterPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((SpecialCounterConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.playerInfoDropOverlay);
    this.wsClient.registerMessage((SpecialCounterUpdate).class);
    (this.currentWorld = (-1));
    (this.specialPercentage = (-1));
    (this.lastHitPointsExperience = (-1));
    this.interactedNpcIndexes.clear();
  }

  shutDown() {
    (this.specialWeapon = null);
    (this.lastSpecTarget = null);
    this.hitsplats.clear();
    this.removeCounters();
    this.overlayManager.remove(this.playerInfoDropOverlay);
    this.wsClient.unregisterMessage((SpecialCounterUpdate).class);
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.TOB_HUD_SOTETSEG_FADE))
    {
      SpecialCounterPlugin.log.debug("Resetting spec counter as sotetseg maze script was ran");
      this.removeCounters();
    }
  }

  onFakeXpDrop(event) {
    if ((event.getSkill() == Skill.HITPOINTS))
    {
      (this.lastHpChangeCycle = this.client.getGameCycle());
    }
  }

  onStatChanged(event) {
    if ((event.getSkill() == Skill.HITPOINTS))
    {
      if ((event.getXp() > this.lastHitPointsExperience))
      {
        (this.lastHpChangeCycle = this.client.getGameCycle());
      }
      (this.lastHitPointsExperience = event.getXp());
    }
  }

  onGameTick(event) {
    if (((this.specialWeapon == null) || (this.lastSpecTarget == null)))
    {
      return;
    }
    let tickCount = this.client.getTickCount();
    if ((this.specialWeapon == SpecialWeapon.ELDER_MAUL))
    {
      this.specialAttackHit(this.specialWeapon, (this.lastSpecHpChange ? 1 : 0), this.lastSpecTarget);
      (this.specialWeapon = null);
      this.hitsplats.clear();
      (this.lastSpecTarget = null);
    }
    else
    if ((this.hitsplatTick == tickCount))
    {
      if ((this.specialWeapon == TONALZTICS_OF_RALOS))
      {
        if ((this.hitsplats.size() < 2))
        {
          SpecialCounterPlugin.log.debug("<2 hitsplats for tonalztics?");
          return;
        }
        let first = this.hitsplats.get_(0);
        let second = this.hitsplats.get_(1);
        let hit = (Math.min(first.getAmount(), 1) + Math.min(second.getAmount(), 1));
        this.specialAttackHit(this.specialWeapon, hit, this.lastSpecTarget);
      }
      else
      {
        if (__isEmpty(this.hitsplats))
        {
          return;
        }
        let delayedHit = (this.specialWeapon.getHitDelay(1) > 1);
        let hitsplat = this.hitsplats.get_((delayedHit ? 0 : (this.hitsplats.size() - 1)));
        this.specialAttackHit(this.specialWeapon, hitsplat.getAmount(), this.lastSpecTarget);
      }
      (this.specialWeapon = null);
      this.hitsplats.clear();
      (this.lastSpecTarget = null);
    }
    else
    if ((tickCount > this.hitsplatTick))
    {
      SpecialCounterPlugin.log.debug("Timeout waiting for hitsplat for {}", this.specialWeapon);
      (this.specialWeapon = null);
      this.hitsplats.clear();
      (this.lastSpecTarget = null);
    }
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOGGED_IN))
    {
      if ((this.currentWorld == (-1)))
      {
        (this.currentWorld = this.client.getWorld());
      }
      else
      if ((this.currentWorld != this.client.getWorld()))
      {
        (this.currentWorld = this.client.getWorld());
        this.removeCounters();
      }
    }
  }

  onVarbitChanged(event) {
    if ((event.getVarpId() != VarPlayerID.SA_ENERGY))
    {
      return;
    }
    let specialPercentage = event.getValue();
    if (((this.specialPercentage == (-1)) || (specialPercentage >= this.specialPercentage)))
    {
      (this.specialPercentage = specialPercentage);
      return;
    }
    (this.specialPercentage = specialPercentage);
    let serverTicks = this.client.getTickCount();
    this.clientThread.invokeLater(() => {
      (this.specialWeapon = this.usedSpecialWeapon());
      if ((this.specialWeapon == null))
      {
        return;
      }
      let target = this.client.getLocalPlayer().getInteracting();
      (this.lastSpecTarget = ((target instanceof NPC) ? target : null));
      (this.lastSpecHpChange = (this.lastHpChangeCycle == this.client.getGameCycle()));
      (this.hitsplatTick = (serverTicks + this.getHitDelay(this.specialWeapon, target)));
      SpecialCounterPlugin.log.debug("Special attack used - cycle: {} percent: {} weapon: {} server cycle {} hitsplat cycle {} hp change: {}", this.client.getGameCycle(), specialPercentage, this.specialWeapon, serverTicks, this.hitsplatTick, this.lastSpecHpChange);
      if ((this.lastSpecTarget != null))
      {
        let interactingId = this.lastSpecTarget.getId();
        let npcIndex = this.lastSpecTarget.getIndex();
        if (SpecialCounterPlugin.IGNORED_NPCS.contains(interactingId))
        {
          return;
        }
        if ((!this.interactedNpcIndexes.contains(npcIndex)))
        {
          SpecialCounterPlugin.log.debug("Removing counters due to interact change");
          this.removeCounters();
          this.interactedNpcIndexes.add(npcIndex);
        }
      }
});
  }

  onHitsplatApplied(hitsplatApplied) {
    let target = hitsplatApplied.getActor();
    let hitsplat = hitsplatApplied.getHitsplat();
    if (((!hitsplat.isMine()) || (target == this.client.getLocalPlayer())))
    {
      return;
    }
    if (((this.lastSpecTarget == null) || (target != this.lastSpecTarget)))
    {
      return;
    }
    if ((this.hitsplatTick == this.client.getTickCount()))
    {
      this.hitsplats.add(hitsplat);
    }
  }

  specialAttackHit(specialWeapon, hit, target) {
    let localPlayerId = this.client.getLocalPlayer().getId();
    let counterHit = (specialWeapon.isDamage() ? specialWeapon.computeHit(hit, target) : Math.min(hit, 1));
    let defenceDrain = specialWeapon.computeDrainPercent(hit, target);
    SpecialCounterPlugin.log.debug("Special attack hit {} hitsplat {}", specialWeapon, hit);
    if (this.config.infobox())
    {
      this.updateCounter(specialWeapon, null, counterHit, defenceDrain);
    }
    if (this.party.isInParty())
    {
      let npcIndex = target.getIndex();
      let specialCounterUpdate = new SpecialCounterUpdate(npcIndex, specialWeapon, hit, this.client.getWorld(), localPlayerId);
      this.party.send(specialCounterUpdate);
    }
    if ((((counterHit > 0) || (defenceDrain > 0)) || this.config.specDropMisses()))
    {
      this.playerInfoDrops.add(this.createSpecInfoDrop(specialWeapon, counterHit, localPlayerId));
    }
  }

  onNpcDespawned(npcDespawned) {
    let actor = npcDespawned.getNpc();
    if ((this.lastSpecTarget == actor))
    {
      (this.lastSpecTarget = null);
    }
    if ((actor.isDead() && this.interactedNpcIndexes.contains(actor.getIndex())))
    {
      this.removeCounters();
    }
  }

  onNpcChanged(npcChanged) {
    let npc = npcChanged.getNpc();
    if (((npc.getId() == NpcID.DUKE_SUCELLUS_DEAD) || (npc.getId() == NpcID.DUKE_SUCELLUS_DEAD_QUEST)))
    {
      SpecialCounterPlugin.log.debug("Duke died");
      this.removeCounters();
    }
  }

  onSpecialCounterUpdate(event) {
    if (((this.party.getLocalMember().getMemberId() == event.getMemberId()) || (event.getWorld() != this.client.getWorld())))
    {
      return;
    }
    let name = this.party.getMemberById(event.getMemberId()).getDisplayName();
    if ((name == null))
    {
      return;
    }
    this.clientThread.invoke(() => {
      let wv = this.client.getTopLevelWorldView();
      let target = wv.npcs().byIndex(event.getNpcIndex());
      let specialWeapon = event.getWeapon();
      let counterHit = (specialWeapon.isDamage() ? specialWeapon.computeHit(event.getHit(), target) : Math.min(event.getHit(), 1));
      let defenceDrain = event.getWeapon().computeDrainPercent(event.getHit(), target);
      if (__isEmpty(this.interactedNpcIndexes))
      {
        this.interactedNpcIndexes.add(event.getNpcIndex());
      }
      if (this.interactedNpcIndexes.contains(event.getNpcIndex()))
      {
        if (this.config.infobox())
        {
          this.updateCounter(event.getWeapon(), name, counterHit, defenceDrain);
        }
      }
      if ((((counterHit > 0) || (defenceDrain > 0)) || this.config.specDropMisses()))
      {
        this.playerInfoDrops.add(this.createSpecInfoDrop(event.getWeapon(), counterHit, event.getPlayerId()));
      }
});
  }

  onCommandExecuted(commandExecuted) {
    if ((this.developerMode && __eqIgnoreCase(commandExecuted.getCommand(), "spec")))
    {
      let hit = (((Math.random() * 2)) | 0);
      this.playerInfoDrops.add(this.createSpecInfoDrop(SpecialWeapon.BANDOS_GODSWORD, hit, this.client.getLocalPlayer().getId()));
    }
  }

  usedSpecialWeapon() {
    let equipment = this.client.getItemContainer(InventoryID.WORN);
    if ((equipment == null))
    {
      return null;
    }
    let weapon = equipment.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx());
    if ((weapon == null))
    {
      return null;
    }
    for (const specialWeapon of SpecialWeapon.values())
    {
      if (Arrays.stream(specialWeapon.getItemID()).anyMatch((id) => (id == weapon.getId())))
      {
        return specialWeapon;
      }
    }
    return null;
  }

  updateCounter(specialWeapon, name, hit, defenceDrain) {
    if (((defenceDrain > 0) && this.config.defenceDrainInfobox()))
    {
      if ((this.percentageInfobox == null))
      {
        (this.percentageInfobox = new PercentageInfobox(this.itemManager.getImage(specialWeapon.getItemID()[0]), this));
        this.infoBoxManager.addInfoBox(this.percentageInfobox);
      }
      this.percentageInfobox.mul(defenceDrain);
    }
    if ((hit == 0))
    {
      return;
    }
    let counter = this.specialCounter[specialWeapon.ordinal()];
    if ((counter == null))
    {
      (counter = new SpecialCounter(this.itemManager.getImage(specialWeapon.getItemID()[0]), this, this.config, hit, specialWeapon));
      this.infoBoxManager.addInfoBox(counter);
      (this.specialCounter[specialWeapon.ordinal()] = counter);
    }
    else
    {
      counter.addHits(hit);
    }
    this.sendNotification(specialWeapon, counter);
    let partySpecs = counter.getPartySpecs();
    if (this.party.isInParty())
    {
      if (partySpecs.containsKey(name))
      {
        partySpecs.put(name, (hit + partySpecs.get_(name)));
      }
      else
      {
        partySpecs.put(name, hit);
      }
    }
  }

  sendNotification(weapon, counter) {
    let threshold = weapon.getThreshold().apply(this.config);
    if (((threshold > 0) && (counter.getCount() >= threshold)))
    {
      this.notifier.notify(this.config.thresholdNotification(), (weapon.getName() + " special attack threshold reached!"));
    }
  }

  removeCounters() {
    this.interactedNpcIndexes.clear();
    for (let i = 0; (i < this.specialCounter.length); (i++))
    {
      let counter = this.specialCounter[i];
      if ((counter != null))
      {
        this.infoBoxManager.removeInfoBox(counter);
        (this.specialCounter[i] = null);
      }
    }
    this.infoBoxManager.removeInfoBox(this.percentageInfobox);
    (this.percentageInfobox = null);
  }

  createSpecInfoDrop(weapon, hit, playerId) {
    let cycle = this.client.getGameCycle();
    let image = ImageUtil.resizeImage(this.itemManager.getImage(weapon.getItemID()[0]), 24, 24);
    let background = ((hit == 0) ? this.spriteManager.getSprite(SpriteID.Hitmark.HITSPLAT_BLUE_MISS, 0) : null);
    return PlayerInfoDrop.builder().startCycle(cycle).endCycle((cycle + 100)).playerIdx(playerId).text(Integer.toString(hit)).textBackground(background).color(this.config.specDropColor()).startHeightOffset(100).endHeightOffset(400).image(image).build();
  }

  getHitDelay(specialWeapon, target) {
    if ((target == null))
    return 1;
    let player = this.client.getLocalPlayer();
    if ((player == null))
    return 1;
    let playerWp = player.getWorldLocation();
    if ((playerWp == null))
    return 1;
    let targetArea = target.getWorldArea();
    if ((targetArea == null))
    return 1;
    let distance = targetArea.distanceTo(playerWp);
    let serverCycles = specialWeapon.getHitDelay(distance);
    if ((serverCycles != 1))
    {
      SpecialCounterPlugin.log.debug("Projectile distance {} server cycles {}", distance, serverCycles);
    }
    return serverCycles;
  }

}

