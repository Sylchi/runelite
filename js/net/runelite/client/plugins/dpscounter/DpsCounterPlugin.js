import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DpsConfig } from './DpsConfig.js';
import { DpsMember } from './DpsMember.js';
import { DpsUpdate } from './DpsUpdate.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { ConcurrentHashMap } from '../../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { PartyChanged } from '../../events/PartyChanged.js';
import { PartyMember } from '../../party/PartyMember.js';
import { PartyService } from '../../party/PartyService.js';
import { WSClient } from '../../party/WSClient.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DpsOverlay } from './DpsOverlay.js';

export class DpsCounterPlugin extends Plugin {
  static __f_BOSSES_done = false;
  static get BOSSES() {
    if (!DpsCounterPlugin.__f_BOSSES_done) { DpsCounterPlugin.__f_BOSSES_done = true; DpsCounterPlugin.__f_BOSSES = ImmutableSet.of_(NpcID.ABYSSALSIRE_SIRE_STASIS_SLEEPING, NpcID.ABYSSALSIRE_SIRE_STASIS_AWAKE, NpcID.ABYSSALSIRE_SIRE_STASIS_STUNNED, NpcID.ABYSSALSIRE_SIRE_PUPPET, NpcID.ABYSSALSIRE_SIRE_WANDERING, NpcID.ABYSSALSIRE_SIRE_PANICKING, NpcID.ABYSSALSIRE_SIRE_APOCALYPSE, NpcID.HYDRABOSS, NpcID.HYDRABOSS_P1_TRANSITION, NpcID.HYDRABOSS_P2_TRANSITION, NpcID.HYDRABOSS_P3_TRANSITION, NpcID.HYDRABOSS_4, NpcID.HYDRABOSS_3, NpcID.HYDRABOSS_2, NpcID.HYDRABOSS_FINALDEATH, NpcID.BARROWS_AHRIM, NpcID.BARROWS_DHAROK, NpcID.BARROWS_GUTHAN, NpcID.BARROWS_KARIL, NpcID.BARROWS_TORAG, NpcID.BARROWS_VERAC, NpcID.ARAXXOR, NpcID.ARAXXOR_DEAD, NpcID.GB_MOSSGIANT, NpcID.CLANCUP_CALLISTO, NpcID.CALLISTO, NpcID.CERBERUS_ATTACKING, NpcID.CERBERUS_SITTING, NpcID.CERBERUS_RESETTING, NpcID.CHAOSELEMENTAL, NpcID.CLANCUP_CHAOSELEMENTAL, NpcID.CHAOS_FANATIC, NpcID.GODWARS_SARADOMIN_AVATAR, NpcID.CLANCUP_GODWARS_SARADOMIN_AVATAR, NpcID.CORP_BEAST, NpcID.CRAZY_ARCHAEOLOGIST, NpcID.CRYSTAL_HUNLLEF_MELEE, NpcID.CRYSTAL_HUNLLEF_RANGED, NpcID.CRYSTAL_HUNLLEF_MAGIC, NpcID.CRYSTAL_HUNLLEF_DEATH, NpcID.CRYSTAL_HUNLLEF_MELEE_HM, NpcID.CRYSTAL_HUNLLEF_RANGED_HM, NpcID.CRYSTAL_HUNLLEF_MAGIC_HM, NpcID.CRYSTAL_HUNLLEF_DEATH_HM, NpcID.DAGCAVE_RANGED_BOSS, NpcID.DAGCAVE_MAGIC_BOSS, NpcID.DAGCAVE_MELEE_BOSS, NpcID.CLANCUP_DAGCAVE_RANGED_BOSS, NpcID.CLANCUP_DAGCAVE_MAGIC_BOSS, NpcID.CLANCUP_DAGCAVE_MELEE_BOSS, NpcID.GARGBOSS_DUSK_SPAWN, NpcID.GARGBOSS_DAWN_SPAWN, NpcID.GARGBOSS_DUSK_PHASE1_DEFENSIVE, NpcID.GARGBOSS_DAWN_PHASE1, NpcID.GARGBOSS_DAWN_PHASE1_TRANSITION, NpcID.GARGBOSS_DUSK_PHASE1_TRANSITION, NpcID.GARGBOSS_DUSK_PHASE1_FLYTRANSITION, NpcID.GODWARS_BANDOS_AVATAR, NpcID.CLANCUP_GODWARS_BANDOS_AVATAR, NpcID.MOLE_GIANT, NpcID.CLANCUP_MOLE_GIANT, NpcID.HESPORI, NpcID.POH_MOUNTED_KQ, NpcID.KALPHITE_QUEEN, NpcID.KALPHITE_FLYINGQUEEN, NpcID.SWAN_KALPHITE_1, NpcID.SWAN_KALPHITE_2, NpcID.CLANCUP_KALPHITE_QUEEN, NpcID.CLANCUP_KALPHITE_FLYINGQUEEN, NpcID.KING_DRAGON, NpcID.TWOCATS_KBD_CUTSCENE, NpcID.CLANCUP_KING_DRAGON, NpcID.SLAYER_KRAKEN_BOSS, NpcID.KRAKEN_PET, NpcID.POH_KRAKEN_PET, NpcID.GODWARS_ARMADYL_AVATAR, NpcID.CLANCUP_GODWARS_ARMADYL_AVATAR, NpcID.GODWARS_ZAMORAK_AVATAR, NpcID.CLANCUP_GODWARS_ZAMORAK_AVATAR, NpcID.TRAIL_MIMIC_NONCOMBAT, NpcID.TRAIL_MIMIC_COMBAT, NpcID.NEX, NpcID.NEX_SPAWNING, NpcID.NEX_SOULSPLIT, NpcID.NEX_DEFLECT, NpcID.NEX_DYING, NpcID.NIGHTMARE_DEAD, NpcID.NIGHTMARE_PHASE_02, NpcID.NIGHTMARE_PHASE_03, NpcID.NIGHTMARE_WEAK_PHASE_01, NpcID.NIGHTMARE_WEAK_PHASE_02, NpcID.NIGHTMARE_WEAK_PHASE_03, NpcID.NIGHTMARE_BLAST, NpcID.NIGHTMARE_INITIAL, NpcID.NIGHTMARE_DYING, NpcID.HILLGIANT_BOSS, NpcID.SARACHNIS, NpcID.SCORPIA, NpcID.RAT_BOSS_NORMAL, NpcID.RAT_BOSS_INSTANCE, NpcID.CATA_BOSS, NpcID.SMOKE_DEVIL_BOSS, NpcID.INFERNO_TZKALZUK_PLACEHOLDER, NpcID.TZHAAR_FIGHTCAVE_SWARM_BOSS, NpcID.CLANCUP_TZHAAR_FIGHTCAVE_SWARM_BOSS, NpcID.CLANCUP_VENENATIS, NpcID.VENENATIS, NpcID.VETION, NpcID.VETION_2, NpcID.POH_MOUNTED_VORKATH, NpcID.VORKATH_SLEEPING_NOOP, NpcID.VORKATH_SLEEPING, NpcID.VORKATH_QUEST, NpcID.VORKATH, NpcID.ZALCANO, NpcID.ZALCANO_WEAK, NpcID.SNAKEBOSS_BOSS_RANGED, NpcID.SNAKEBOSS_BOSS_MELEE, NpcID.SNAKEBOSS_BOSS_MAGIC, NpcID.YAMA, NpcID.TOB_MAIDEN_100, NpcID.TOB_MAIDEN_70, NpcID.TOB_MAIDEN_50, NpcID.TOB_MAIDEN_30, NpcID.TOB_MAIDEN_DYING_A, NpcID.TOB_MAIDEN_DYING_B, NpcID.TOB_BLOAT, NpcID.NYLOCAS_BOSS_SPAWNING, NpcID.NYLOCAS_BOSS_MELEE, NpcID.NYLOCAS_BOSS_MAGIC, NpcID.NYLOCAS_BOSS_RANGED, NpcID.TOB_SOTETSEG_NONCOMBAT, NpcID.TOB_SOTETSEG_COMBAT, NpcID.TOB_XARPUS_COMBAT, NpcID.XARPUS_DEATH, NpcID.VERZIK_PHASE1, NpcID.VERZIK_PHASE2, NpcID.VERZIK_PHASE3, NpcID.RAIDS_TEKTON_WAITING, NpcID.RAIDS_TEKTON_WALKING_STANDARD, NpcID.RAIDS_TEKTON_FIGHTING_STANDARD, NpcID.RAIDS_TEKTON_WALKING_ENRAGED, NpcID.RAIDS_TEKTON_FIGHTING_ENRAGED, NpcID.RAIDS_TEKTON_HAMMERING, NpcID.RAIDS_VESPULA_FLYING, NpcID.RAIDS_VESPULA_ENRAGED, NpcID.RAIDS_VESPULA_WALKING, NpcID.RAIDS_VESPULA_PORTAL, NpcID.RAIDS_VANGUARD_DORMANT, NpcID.RAIDS_VANGUARD_WALKING, NpcID.RAIDS_VANGUARD_MELEE, NpcID.RAIDS_VANGUARD_RANGED, NpcID.RAIDS_VANGUARD_MAGIC, NpcID.OLM_HEAD_SPAWNING, NpcID.OLM_HAND_LEFT_SPAWNING, NpcID.OLM_HAND_RIGHT, NpcID.OLM_HEAD, NpcID.OLM_HAND_LEFT, NpcID.RAIDS_TIGHTROPE_RANGER, NpcID.RAIDS_TIGHTROPE_MAGE, NpcID.RAIDS_DOGODILE_SUBMERGED, NpcID.RAIDS_DOGODILE_JUNIOR, NpcID.RAIDS_DOGODILE, NpcID.RAIDS_VASANISTIRIO_WALKING, NpcID.RAIDS_VASANISTIRIO_HEALING, NpcID.RAIDS_STONEGUARDIANS_LEFT, NpcID.RAIDS_STONEGUARDIANS_RIGHT, NpcID.RAIDS_STONEGUARDIANS_LEFT_DEAD, NpcID.RAIDS_STONEGUARDIANS_RIGHT_DEAD, NpcID.RAIDS_LIZARDSHAMAN_A, NpcID.RAIDS_LIZARDSHAMAN_B, NpcID.RAIDS_ICEDEMON_NONCOMBAT, NpcID.RAIDS_ICEDEMON_COMBAT, NpcID.RAIDS_SKELETONMYSTIC_A, NpcID.RAIDS_SKELETONMYSTIC_B, NpcID.RAIDS_SKELETONMYSTIC_C); }
    return DpsCounterPlugin.__f_BOSSES;
  }
  static set BOSSES(v) { DpsCounterPlugin.__f_BOSSES = v; DpsCounterPlugin.__f_BOSSES_done = true; }
  client;
  overlayManager;
  partyService;
  wsClient;
  dpsOverlay;
  dpsConfig;
  members = new ConcurrentHashMap();
  total = new DpsMember("Total");

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    partyService: { type: "PartyService", anns: ["Inject"], ctor: () => PartyService },
    wsClient: { type: "WSClient", anns: ["Inject"], ctor: () => WSClient },
    dpsOverlay: { type: "DpsOverlay", anns: ["Inject"], ctor: () => DpsOverlay },
    dpsConfig: { type: "DpsConfig", anns: ["Inject"] },
    members: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    total: { type: "DpsMember", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => DpsMember },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DpsCounterPlugin.__clinitDone) return;
    DpsCounterPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((DpsConfig).class);
  }

  startUp() {
    this.total.reset();
    this.overlayManager.add(this.dpsOverlay);
    this.wsClient.registerMessage((DpsUpdate).class);
  }

  shutDown() {
    this.wsClient.unregisterMessage((DpsUpdate).class);
    this.overlayManager.remove(this.dpsOverlay);
    this.members.clear();
  }

  onPartyChanged(partyChanged) {
    this.members.clear();
  }

  onHitsplatApplied(hitsplatApplied) {
    let player = this.client.getLocalPlayer();
    let actor = hitsplatApplied.getActor();
    if ((!(actor instanceof NPC)))
    {
      return;
    }
    let hitsplat = hitsplatApplied.getHitsplat();
    let npcId = actor.getId();
    let isBoss = DpsCounterPlugin.BOSSES.contains(npcId);
    if (hitsplat.isMine())
    {
      let hit = hitsplat.getAmount();
      let localMember = this.partyService.getLocalMember();
      if ((localMember != null))
      {
        let dpsUpdate = new DpsUpdate(hit, isBoss);
        this.partyService.send(dpsUpdate);
      }
      if ((this.dpsConfig.bossDamage() && (!isBoss)))
      {
        return;
      }
      let name = ((localMember == null) ? player.getName() : localMember.getDisplayName());
      let dpsMember = this.members.computeIfAbsent(name, __mref(DpsMember, "new"));
      dpsMember.addDamage(hit);
    }
    else
    if (hitsplat.isOthers())
    {
      if (((this.dpsConfig.bossDamage() || (actor != player.getInteracting())) && (!isBoss)))
      {
        return;
      }
    }
    else
    {
      return;
    }
    this.unpause();
    this.total.addDamage(hitsplat.getAmount());
  }

  onDpsUpdate(dpsUpdate) {
    if ((this.partyService.getLocalMember().getMemberId() == dpsUpdate.getMemberId()))
    {
      return;
    }
    let name = this.partyService.getMemberById(dpsUpdate.getMemberId()).getDisplayName();
    if ((name == null))
    {
      return;
    }
    if (((!dpsUpdate.isBoss()) && this.dpsConfig.bossDamage()))
    {
      return;
    }
    this.unpause();
    let dpsMember = this.members.computeIfAbsent(name, __mref(DpsMember, "new"));
    dpsMember.addDamage(dpsUpdate.getHit());
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if ((npc.isDead() && DpsCounterPlugin.BOSSES.contains(npc.getId())))
    {
      DpsCounterPlugin.log.debug("Boss has died!");
      if (this.dpsConfig.autoreset())
      {
        this.members.values().forEach(__mref(DpsMember, "reset"));
        this.total.reset();
      }
      else
      if (this.dpsConfig.autopause())
      {
        this.pause();
      }
    }
  }

  reset() {
    this.members.clear();
    this.total.reset();
  }

  pause() {
    if (this.total.isPaused())
    {
      return;
    }
    DpsCounterPlugin.log.debug("Pausing");
    for (const dpsMember of this.members.values())
    {
      dpsMember.pause();
    }
    this.total.pause();
    this.dpsOverlay.setPaused(true);
  }

  unpause() {
    if ((!this.total.isPaused()))
    {
      return;
    }
    DpsCounterPlugin.log.debug("Unpausing");
    for (const dpsMember of this.members.values())
    {
      dpsMember.unpause();
    }
    this.total.unpause();
    this.dpsOverlay.setPaused(false);
  }

}

