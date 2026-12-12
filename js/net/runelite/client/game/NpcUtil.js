import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../../api/Actor.js';
import { NPC } from '../../api/NPC.js';
import { NPCComposition } from '../../api/NPCComposition.js';
import { ParamID } from '../../api/ParamID.js';
import { AnimationChanged } from '../../api/events/AnimationChanged.js';
import { NpcChanged } from '../../api/events/NpcChanged.js';
import { AnimationID } from '../../api/gameval/AnimationID.js';
import { NpcID } from '../../api/gameval/NpcID.js';
import { RuntimeConfig } from '../RuntimeConfig.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ArrayUtils } from '../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';

export class NpcUtil {
  runtimeConfig;

  static __ctorParams = {
    2: [{ type: "RuntimeConfig", ctor: () => RuntimeConfig }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(runtimeConfig, eventBus) {
    (this.runtimeConfig = runtimeConfig);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcUtil.__clinitDone) return;
    NpcUtil.__clinitDone = true;
  }

  isDying(npc) {
    let id = npc.getId();
    if ((this.runtimeConfig != null))
    {
      let ignoredNpcs = this.runtimeConfig.getIgnoreDeadNpcs();
      if (((ignoredNpcs != null) && ignoredNpcs.contains(id)))
      {
        return false;
      }
      let forceDeadNpcs = this.runtimeConfig.getForceDeadNpcs();
      if (((forceDeadNpcs != null) && forceDeadNpcs.contains(id)))
      {
        return true;
      }
      let healthCheckDeadNpcs = this.runtimeConfig.getHealthCheckDeadNpcs();
      if (((healthCheckDeadNpcs != null) && healthCheckDeadNpcs.contains(id)))
      {
        return (npc.getHealthRatio() == 0);
      }
    }
    switch (id) {
      case NpcID.SLAYER_GARGOYLE_1:
      case NpcID.SLAYER_CAVE_GARGOYLE:
      case NpcID.SUPERIOR_GARGOYLE:
      case NpcID.GARGBOSS_DAWN_PHASE3:
      case NpcID.GARGBOSS_DUSK_PHASE4:
      case NpcID.SLAYER_MUTATED_ZYGOMITE_ADOLESCENT:
      case NpcID.SLAYER_MUTATED_ZYGOMITE_ADULT:
      case NpcID.FOSSIL_ZYGOMITE:
      case NpcID.SLAYER_ROCKSLUG:
      case NpcID.SLAYER_ROCKSLUG_BABY:
      case NpcID.SUPERIOR_ROCKSLUG:
      case NpcID.SLAYER_LIZARD_LARGE1_GREEN:
      case NpcID.SLAYER_LIZARD_LARGE2_SANDY:
      case NpcID.SLAYER_LIZARD_LARGE3_SANDY:
      case NpcID.SLAYER_LIZARD_MASSIVE:
      case NpcID.SLAYER_LIZARD_SMALL1_GREEN:
      case NpcID.SLAYER_LIZARD_SMALL2_SANDY:
      case NpcID.GB_GROWTHLING:
      case NpcID.COLOSSEUM_MODIFIER_BEES:
      case NpcID.KALPHITE_QUEEN:
      case NpcID.VETION:
      case NpcID.VETION_SINGLE:
      case NpcID.SHAPESHIFTERGLOB:
      case NpcID.NZONE_SHAPESHIFTERGLOB_NORMAL:
      case NpcID.NZONE_SHAPESHIFTERGLOB_HARD:
      case NpcID.SHAPESHIFTERSPIDER:
      case NpcID.NZONE_SHAPESHIFTERSPIDER_NORMAL:
      case NpcID.NZONE_SHAPESHIFTERSPIDER_HARD:
      case NpcID.SHAPESHIFTERBEAR:
      case NpcID.NZONE_SHAPESHIFTERBEAR_NORMAL:
      case NpcID.NZONE_SHAPESHIFTERBEAR_HARD:
      case NpcID.ZQ_MAINZOMBIE1:
      case NpcID.ZQ_MAINZOMBIE2:
      case NpcID.NZONE_ZQ_MAINZOMBIE1_NORMAL:
      case NpcID.NZONE_ZQ_MAINZOMBIE2_NORMAL:
      case NpcID.NZONE_ZQ_MAINZOMBIE1_HARD:
      case NpcID.NZONE_ZQ_MAINZOMBIE2_HARD:
      case NpcID.KOLHUMAN:
      case NpcID.KOLOGRE:
      case NpcID.KOLSPIDER:
      case NpcID.KOLETHEREAL:
      case NpcID.LOTR_TRAN_RAZORLOR_MUTANT:
      case NpcID.AKD_XAMPHUR_COMBAT:
      case NpcID.AKD_XAMPHUR_COMBAT_NOHANDS:
      case NpcID.VIKING_ENEMY1:
      case NpcID.VIKING_ENEMY2:
      case NpcID.VIKING_ENEMY3:
      case NpcID.FD_DAMIS_NORMAL:
      case NpcID.NZONE_FD_DAMIS_NORMAL_NORMAL:
      case NpcID.NZONE_FD_DAMIS_NORMAL_HARD:
      case NpcID.CHOMPYBIRD:
      case NpcID._100_JUBBLY_BIRD:
      case NpcID.WILDERNESS_ENT:
      case NpcID.WCGUILD_ENT:
      case NpcID.SOULBANE_HOPE_MONST3:
      case NpcID.SOULBANE_HOPE_MONST2:
      case NpcID.BURGH_GADDERANKS_ATTACKABLE:
      case NpcID.SWAMP_WALLBEAST_COMBAT:
      case NpcID.WILDERNESS_RUNE_GOLEM:
      case NpcID.WILDERNESS_GOLEM_RUNE_ROCK:
      case NpcID.MUSPAH_FINAL_QUEST:
      case NpcID.SHADOW_MAJ_BOUNCER:
      case NpcID.NEWBIEGIANTRAT:
      case NpcID.AGRITH_NAAR:
      case NpcID.DRAKE_DEATH:
      case NpcID.SUPERIOR_DRAKE_DEATH:
      case NpcID.HYDRABOSS_FINALDEATH:
      case NpcID.XARPUS_DEATH:
      case NpcID.XARPUS_DEATH_STORY:
      case NpcID.XARPUS_DEATH_HARD:
      case NpcID.NIGHTMARE_DYING:
      case NpcID.NIGHTMARE_CHALLENGE_DYING:
      case NpcID.SLAYER_GARGOYLE_DEAD:
      case NpcID.SUPERIOR_GARGOYLE_DEAD:
      case NpcID.GARGBOSS_DAWN_DEATH:
      case NpcID.GARGBOSS_DUSK_DEATH:
      case NpcID.ZALCANO_WEAK:
      case NpcID.AMOXLIATL:
      default:
    }
  }

  onNpcChanged(e) {
    let npc = e.getNpc();
    let id = npc.getId();
    switch (id) {
      case NpcID.KALPHITE_FLYINGQUEEN:
      case NpcID.VETION_TRANS:
      case NpcID.VETION_TRANS_SINGLE:
      case NpcID.SHAPESHIFTERWOLF:
      case NpcID.NZONE_SHAPESHIFTERWOLF_NORMAL:
      case NpcID.NZONE_SHAPESHIFTERWOLF_HARD:
      case NpcID.ZQ_MAINZOMBIE3:
      case NpcID.NZONE_ZQ_MAINZOMBIE3_NORMAL:
      case NpcID.NZONE_ZQ_MAINZOMBIE3_HARD:
      case NpcID.KOLDEMON:
      case NpcID.LOTR_TRAN_RAZORLOR_GHOST:
      case NpcID.VIKING_ENEMY4:
      case NpcID.FD_DAMIS_TOUGHER:
      case NpcID.NZONE_FD_DAMIS_TOUGHER_NORMAL:
      case NpcID.NZONE_FD_DAMIS_TOUGHER_HARD:
      case NpcID.SOULBANE_HOPE_MONST1:
      case NpcID.BURGH_GADDERANKS_WOUNDED:
      case NpcID.NIGHTMARE_DEAD:
      case NpcID.NIGHTMARE_CHALLENGE_DEAD:
      case NpcID.CATA_BOSS_ALTAR_OPEN_N:
      case NpcID.CATA_BOSS_ALTAR_OPEN_E:
      case NpcID.CATA_BOSS_ALTAR_OPEN_S:
      case NpcID.CATA_BOSS_ALTAR_OPEN_W:
      case NpcID.SHADOW_MAJ_BOUNCER_CUTSCENE:
      default:
    }
  }

  onAnimationChanged(animationChanged) {
    let actor = animationChanged.getActor();
    let anim = actor.getAnimation();
    switch (anim) {
      case AnimationID.CORPBEAST_DEATH:
      case AnimationID.GRYPHON_BOSS_DEATH01:
      case AnimationID.TOP_SPIDER_MAGIC_DEATH_DETONATE:
      case AnimationID.TOP_SPIDER_RANGED_DEATH_DETONATE:
      case AnimationID.TOP_SPIDER_MELEE_DEATH_DETONATE:
      case AnimationID.TOB_SPIDER_TANK_DEATH:
      case AnimationID.ELEMENTAL_DEATH:
      default:
    }
  }

}

