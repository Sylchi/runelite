import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EntityHiderConfig } from './EntityHiderConfig.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Client } from '../../../api/Client.js';
import { GraphicsObject } from '../../../api/GraphicsObject.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { Projectile } from '../../../api/Projectile.js';
import { Renderable } from '../../../api/Renderable.js';
import { Scene } from '../../../api/Scene.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { Hooks } from '../../callback/Hooks.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { NpcUtil } from '../../game/NpcUtil.js';
import { PartyService } from '../../party/PartyService.js';
import { Plugin } from '../Plugin.js';

export class EntityHiderPlugin extends Plugin {
  static __f_THRALL_IDS_done = false;
  static get THRALL_IDS() {
    if (!EntityHiderPlugin.__f_THRALL_IDS_done) { EntityHiderPlugin.__f_THRALL_IDS_done = true; EntityHiderPlugin.__f_THRALL_IDS = ImmutableSet.of_(NpcID.ARCEUUS_THRALL_GHOST_LESSER, NpcID.ARCEUUS_THRALL_SKELETON_LESSER, NpcID.ARCEUUS_THRALL_ZOMBIE_LESSER, NpcID.ARCEUUS_THRALL_GHOST_SUPERIOR, NpcID.ARCEUUS_THRALL_SKELETON_SUPERIOR, NpcID.ARCEUUS_THRALL_ZOMBIE_SUPERIOR, NpcID.ARCEUUS_THRALL_GHOST_GREATER, NpcID.ARCEUUS_THRALL_SKELETON_GREATER, NpcID.ARCEUUS_THRALL_ZOMBIE_GREATER, NpcID.THRALL_IMP_MAGIC_LESSER, NpcID.THRALL_IMP_RANGED_LESSER, NpcID.THRALL_IMP_MELEE_LESSER, NpcID.THRALL_IMP_MAGIC_SUPERIOR, NpcID.THRALL_IMP_RANGED_SUPERIOR, NpcID.THRALL_IMP_MELEE_SUPERIOR, NpcID.THRALL_IMP_MAGIC_GREATER, NpcID.THRALL_IMP_RANGED_GREATER, NpcID.THRALL_IMP_MELEE_GREATER); }
    return EntityHiderPlugin.__f_THRALL_IDS;
  }
  static set THRALL_IDS(v) { EntityHiderPlugin.__f_THRALL_IDS = v; EntityHiderPlugin.__f_THRALL_IDS_done = true; }
  static __f_RANDOM_EVENT_NPC_IDS_done = false;
  static get RANDOM_EVENT_NPC_IDS() {
    if (!EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS_done) { EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS_done = true; EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS = ImmutableSet.of_(NpcID.MACRO_BEEKEEPER_INVITATION, NpcID.MACRO_COMBILOCK_PIRATE, NpcID.MACRO_JEKYLL, NpcID.MACRO_JEKYLL_UNDERWATER, NpcID.MACRO_DWARF, NpcID.PATTERN_INVITATION, NpcID.MACRO_EVIL_BOB_OUTSIDE, NpcID.MACRO_EVIL_BOB_PRISON, NpcID.PINBALL_INVITATION, NpcID.MACRO_FORESTER_INVITATION, NpcID.MACRO_FROG_CRIER, NpcID.MACRO_FROG_GENERIC, NpcID.MACRO_FROG_SULKING, NpcID.MACRO_FROG_NONCOMBAT, NpcID.MACRO_FROG_NOHAT, NpcID.MACRO_FROG_PRIN_HE, NpcID.MACRO_FROG_PRIN_SHE, NpcID.MACRO_FROG_PRIN_A, NpcID.MACRO_FROG_PRIN_B, NpcID.MACRO_GENI, NpcID.MACRO_GENI_UNDERWATER, NpcID.MACRO_GILES, NpcID.MACRO_GILES_UNDERWATER, NpcID.MACRO_GRAVEDIGGER_INVITATION, NpcID.MACRO_MILES, NpcID.MACRO_MILES_UNDERWATER, NpcID.MACRO_MYSTERIOUS_OLD_MAN, NpcID.MACRO_MYSTERIOUS_OLD_MAN_UNDERWATER, NpcID.MACRO_MAZE_INVITATION, NpcID.MACRO_MIME_INVITATION, NpcID.MACRO_NILES, NpcID.MACRO_NILES_UNDERWATER, NpcID.MACRO_PILLORY_GUARD, NpcID.GRAB_POSTMAN, NpcID.MACRO_MAGNESON_INVITATION, NpcID.MACRO_HIGHWAYMAN, NpcID.MACRO_HIGHWAYMAN_UNDERWATER, NpcID.MACRO_SANDWICH_LADY_NPC, NpcID.MACRO_DRILLDEMON_INVITATION, NpcID.MACRO_COUNTCHECK_SURFACE, NpcID.MACRO_COUNTCHECK_UNDERWATER); }
    return EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS;
  }
  static set RANDOM_EVENT_NPC_IDS(v) { EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS = v; EntityHiderPlugin.__f_RANDOM_EVENT_NPC_IDS_done = true; }
  client;
  config;
  hooks;
  npcUtil;
  partyService;
  hideOthers;
  hideOthers2D;
  hidePartyMembers;
  hideFriends;
  hideFriendsChatMembers;
  hideClanMembers;
  hideIgnoredPlayers;
  hideLocalPlayer;
  hideLocalPlayer2D;
  hideNPCs;
  hideNPCs2D;
  hideBoats;
  hideDeadNpcs;
  hidePets;
  hideThralls;
  hideRandomEvents;
  hideAttackers;
  hideProjectiles;
  drawListener = __mref(this, "shouldDraw");

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "EntityHiderConfig", anns: ["Inject"] },
    hooks: { type: "Hooks", anns: ["Inject"], ctor: () => Hooks },
    npcUtil: { type: "NpcUtil", anns: ["Inject"], ctor: () => NpcUtil },
    partyService: { type: "PartyService", anns: ["Inject"], ctor: () => PartyService },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (EntityHiderPlugin.__clinitDone) return;
    EntityHiderPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((EntityHiderConfig).class);
  }

  startUp() {
    this.updateConfig();
    this.hooks.registerRenderableDrawListener(this.drawListener);
  }

  shutDown() {
    this.hooks.unregisterRenderableDrawListener(this.drawListener);
  }

  onConfigChanged(e) {
    if (__eq(e.getGroup(), EntityHiderConfig.GROUP))
    {
      this.updateConfig();
    }
  }

  updateConfig() {
    (this.hideOthers = this.config.hideOthers());
    (this.hideOthers2D = this.config.hideOthers2D());
    (this.hidePartyMembers = this.config.hidePartyMembers());
    (this.hideFriends = this.config.hideFriends());
    (this.hideFriendsChatMembers = this.config.hideFriendsChatMembers());
    (this.hideClanMembers = this.config.hideClanChatMembers());
    (this.hideIgnoredPlayers = this.config.hideIgnores());
    (this.hideLocalPlayer = this.config.hideLocalPlayer());
    (this.hideLocalPlayer2D = this.config.hideLocalPlayer2D());
    (this.hideNPCs = this.config.hideNPCs());
    (this.hideNPCs2D = this.config.hideNPCs2D());
    (this.hideDeadNpcs = this.config.hideDeadNpcs());
    (this.hideBoats = this.config.hideWorldEntities());
    (this.hidePets = this.config.hidePets());
    (this.hideThralls = this.config.hideThralls());
    (this.hideRandomEvents = this.config.hideRandomEvents());
    (this.hideAttackers = this.config.hideAttackers());
    (this.hideProjectiles = this.config.hideProjectiles());
  }

  shouldDraw(renderable, drawingUI) {
    if ((renderable instanceof Player))
    {
      let player = renderable;
      let local = this.client.getLocalPlayer();
      if ((player.getName() == null))
      {
        return true;
      }
      if ((player == local))
      {
        return (!(drawingUI ? this.hideLocalPlayer2D : this.hideLocalPlayer));
      }
      if ((this.hideAttackers && (player.getInteracting() == local)))
      {
        return false;
      }
      if ((this.partyService.isInParty() && (this.partyService.getMemberByDisplayName(player.getName()) != null)))
      {
        return (!this.hidePartyMembers);
      }
      if (player.isFriend())
      {
        return (!this.hideFriends);
      }
      if (player.isFriendsChatMember())
      {
        return (!this.hideFriendsChatMembers);
      }
      if (player.isClanMember())
      {
        return (!this.hideClanMembers);
      }
      if ((this.client.getIgnoreContainer().findByName(player.getName()) != null))
      {
        return (!this.hideIgnoredPlayers);
      }
      return (!(drawingUI ? this.hideOthers2D : this.hideOthers));
    }
    else
    if ((renderable instanceof NPC))
    {
      let npc = renderable;
      if ((npc.getComposition().isFollower() && (npc != this.client.getFollower())))
      {
        return (!this.hidePets);
      }
      if ((this.npcUtil.isDying(npc) && this.hideDeadNpcs))
      {
        return false;
      }
      if ((npc.getInteracting() == this.client.getLocalPlayer()))
      {
        let b = this.hideAttackers;
        if ((this.hideNPCs2D || this.hideNPCs))
        {
          (b &= (drawingUI ? this.hideNPCs2D : this.hideNPCs));
        }
        return (!b);
      }
      if (EntityHiderPlugin.THRALL_IDS.contains(npc.getId()))
      {
        return (!this.hideThralls);
      }
      if (EntityHiderPlugin.RANDOM_EVENT_NPC_IDS.contains(npc.getId()))
      {
        return (!this.hideRandomEvents);
      }
      return (!(drawingUI ? this.hideNPCs2D : this.hideNPCs));
    }
    else
    if ((renderable instanceof Projectile))
    {
      return (!this.hideProjectiles);
    }
    else
    if ((renderable instanceof GraphicsObject))
    {
      if ((!this.hideDeadNpcs))
      {
        return true;
      }
      switch (renderable.getId()) {
        case SpotanimID.TOB_NYLOCAS_DEATH_MELEE_STANDARD:
        case SpotanimID.TOB_NYLOCAS_DEATH_RANGED_STANDARD:
        case SpotanimID.TOB_NYLOCAS_DEATH_MAGIC_STANDARD:
        case SpotanimID.TOB_NYLOCAS_DEATH_MELEE_DETONATE:
        case SpotanimID.TOB_NYLOCAS_DEATH_RANGED_DETONATE:
        case SpotanimID.TOB_NYLOCAS_DEATH_MAGIC_DETONATE:
        default:
      }
    }
    else
    if ((renderable instanceof Scene))
    {
      if ((!this.hideBoats))
      {
        return true;
      }
      let scene = renderable;
      let we = this.client.getTopLevelWorldView().worldEntities().byIndex(scene.getWorldViewId());
      if ((we.getOwnerType() == WorldEntity.OWNER_TYPE_OTHER_PLAYER))
      {
        return false;
      }
      return true;
    }
    return true;
  }

}

