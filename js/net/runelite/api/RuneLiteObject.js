import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { AnimationController } from './AnimationController.js';
import { Perspective } from './Perspective.js';
import { RuneLiteObjectController } from './RuneLiteObjectController.js';
import { LocalPoint } from './coords/LocalPoint.js';
import { Boolean } from '../../../../tools/runtime/java/lang/Boolean.js';
import { Animation } from './Animation.js';
import { Client } from './Client.js';
import { Model } from './Model.js';

export class RuneLiteObject extends RuneLiteObjectController {
  client;
  baseModel;
  animationController;
  poseAnimationController;
  startCycle = 0;
  shouldLoop;

  static __fieldAnns = {
    baseModel: { type: "Model", anns: ["Getter"], ctor: () => Model },
    animationController: { type: "AnimationController", anns: ["Getter","Nullable"], ctor: () => AnimationController },
    poseAnimationController: { type: "AnimationController", anns: ["Setter","Getter","Nullable"], ctor: () => AnimationController },
    startCycle: { type: "int", anns: ["Getter","Setter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteObject.__clinitDone) return;
    RuneLiteObject.__clinitDone = true;
  }

  setShouldLoop(shouldLoop) {
    (this.shouldLoop = shouldLoop);
    this.updateAnimationControllerLooping();
  }

  setModel(baseModel) {
    (this.baseModel = baseModel);
  }

  setLocation(point, level) {
    let needReregister = (this.isActive() && (point.getWorldView() != getWorldView()));
    if (needReregister)
    {
      this.setActive(false);
    }
    super.setLocation(point, level);
    setZ(Perspective.getTileHeight(this.client, point, level));
    if (needReregister)
    {
      this.setActive(true);
    }
  }

  setAnimation(animation) {
    this.setAnimationController(new AnimationController(this.client, animation));
  }

  setAnimationController(animationController) {
    (this.animationController = animationController);
    this.updateAnimationControllerLooping();
  }

  setActive(active) {
    if (active)
    {
      this.client.registerRuneLiteObject(this);
    }
    else
    {
      this.client.removeRuneLiteObject(this);
    }
  }

  isActive() {
    return this.client.isRuneLiteObjectRegistered(this);
  }

  tick(ticksSinceLastFrame) {
    if ((this.animationController != null))
    {
      this.animationController.tick(ticksSinceLastFrame);
    }
  }

  getModel() {
    if ((this.animationController != null))
    {
      return this.animationController.animate(this.baseModel, this.poseAnimationController);
    }
    else
    if ((this.poseAnimationController != null))
    {
      return this.poseAnimationController.animate(this.baseModel);
    }
    else
    {
      return this.baseModel;
    }
  }

  finished() {
    return (!this.isActive());
  }

  setFinished(finished) {
    if (finished)
    {
      this.setActive(false);
    }
  }

  getAnimation() {
    if ((this.animationController != null))
    {
      return this.animationController.getAnimation();
    }
    if ((this.poseAnimationController != null))
    {
      return this.poseAnimationController.getAnimation();
    }
    return null;
  }

  getAnimationFrame() {
    if ((this.animationController != null))
    {
      return this.animationController.getFrame();
    }
    if ((this.poseAnimationController != null))
    {
      return this.poseAnimationController.getFrame();
    }
    return (-1);
  }

  updateAnimationControllerLooping() {
    if (((this.shouldLoop != null) && (this.animationController != null)))
    {
      if (this.shouldLoop)
      {
        this.animationController.setOnFinished(__mref(AnimationController, "loop"));
      }
      else
      {
        this.animationController.setOnFinished((_ac) => this.setActive(false));
      }
    }
  }

}

