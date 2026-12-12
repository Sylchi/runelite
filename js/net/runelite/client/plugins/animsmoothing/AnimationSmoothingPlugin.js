import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { Plugin } from '../Plugin.js';

export class AnimationSmoothingPlugin extends Plugin {
  client;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AnimationSmoothingPlugin.__clinitDone) return;
    AnimationSmoothingPlugin.__clinitDone = true;
  }

  startUp() {
    this.update();
  }

  shutDown() {
    this.client.setAnimationInterpolationFilter(null);
  }

  update() {
    this.client.setAnimationInterpolationFilter(__mref(AnimationSmoothingPlugin, "isAnimationInterpolatable"));
  }

  static isAnimationInterpolatable(animId) {
    AnimationSmoothingPlugin.__clinit();
    switch (animId) {
      case AnimationID.DOG_UPDATE_JACKAL_DEFEND:
      case AnimationID.WYRM_WALK:
      case AnimationID.WYRM_READY:
      case AnimationID.WYRM_ATTACK_MELEE:
      case AnimationID.WYRM_ATTACK_MAGIC:
      case AnimationID.GIANT_UPDATE_BASIC_ATTACK:
      case AnimationID.GHOST_UPDATE_NORMAL_READY:
      case AnimationID.GHOST_UPDATE_NORMAL_WALK:
      case AnimationID.ZOMBIE_UPDATE_SIGN_WALK:
      case AnimationID.DUCK_REWORK_UNDERWATER_READY_AND_EXTRA:
      case AnimationID.WILD_CAVE_CHAINMACE_READY:
      case AnimationID.ELEMENTAL_WHEEL_SPIN:
      case AnimationID.BRAIN_MILL_SAIL_ROTATE:
      case AnimationID.FAI_VARROCK_MILLSAIL:
      case AnimationID.DS2_LITHKREN_GENERATOR_WHEEL:
      case AnimationID.WATERWHEEL_CHUTE:
      case AnimationID.HUMAN_SPELLCAST_DEMONBANE:
      case AnimationID.POH_NEXUS:
      case AnimationID.BURGH_BUCKET_DRIP:
      case AnimationID.KEYKEEPER:
      case AnimationID.TOA_SOT_CAST_B:
      case AnimationID.BASILISK_KNIGHT_MELEE:
      case AnimationID.WGS_HEROIC_CLIMB_SUCCESS_TWO:
      default:
    }
  }

}

