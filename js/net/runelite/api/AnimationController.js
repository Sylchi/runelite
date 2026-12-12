import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';
import { Animation } from './Animation.js';
import { Client } from './Client.js';
import { Model } from './Model.js';

export class AnimationController {
  client;
  animation;
  onFinished = __mref(AnimationController, "loop");
  frame = 0;
  elapsedTicks = 0;

  static __fieldAnns = {
    animation: { type: "Animation", anns: ["Getter","Nullable"], ctor: () => Animation },
    onFinished: { type: "Consumer", anns: ["Setter","NonNull"] },
    frame: { type: "int", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    2: [{ type: "Client", ctor: () => Client }, { type: "int" }],
    2: [{ type: "Client", ctor: () => Client }, { type: "Animation", ctor: () => Animation }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Client && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Client && __args[1] instanceof Animation) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(client, animationID) {
    this.__ctor0(client, client.loadAnimation(animationID));
  }

  __ctor1(client, animation) {
    (this.client = client);
    this.setAnimation(animation);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AnimationController.__clinitDone) return;
    AnimationController.__clinitDone = true;
  }

  setAnimation(animation) {
    (this.animation = animation);
    this.reset();
  }

  reset() {
    (this.frame = 0);
    (this.elapsedTicks = 0);
  }

  loop() {
    if ((this.animation == null))
    {
      return;
    }
    (this.frame -= this.animation.getFrameStep());
    if (((this.frame < 0) || (this.frame >= this.animation.getDuration())))
    {
      (this.frame = 0);
    }
  }

  tick(ticks) {
    if ((this.animation == null))
    {
      return;
    }
    if (this.animation.isMayaAnim())
    {
      (this.frame += ticks);
      if ((this.frame >= this.animation.getDuration()))
      {
        this.onFinished.accept(this);
        if ((((this.frame < 0) || (this.animation == null)) || (this.frame >= this.animation.getDuration())))
        {
          (this.animation = null);
        }
      }
    }
    else
    {
      (this.elapsedTicks += ticks);
      let frameLengths = this.animation.getFrameLengths();
      while ((this.elapsedTicks > frameLengths[this.frame]))
      {
        (this.elapsedTicks -= frameLengths[this.frame]);
        (this.frame++);
        if ((this.frame >= frameLengths.length))
        {
          this.onFinished.accept(this);
          if ((((this.frame < 0) || (this.animation == null)) || (this.frame >= frameLengths.length)))
          {
            (this.animation = null);
            return;
          }
        }
      }
    }
  }

  animate(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Model) return this.animate$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Model) return this.animate$2(...__args);
    }
  }

  animate$1(model) {
    return this.animate(model, null);
  }

  animate$2(model, other) {
    if ((other != null))
    {
      return this.client.applyTransformations(model, this.animation, this.getPackedFrame(), other.animation, other.getPackedFrame());
    }
    else
    {
      return this.client.applyTransformations(model, this.animation, this.getPackedFrame(), null, 0);
    }
  }

  getPackedFrame() {
    if ((this.animation == null))
    {
      return 0;
    }
    let interpFilter = this.client.getAnimationInterpolationFilter();
    if (((interpFilter == null) || (!interpFilter.test(this.animation.getId()))))
    {
      return this.frame;
    }
    return ((Integer.MIN_VALUE | (this.elapsedTicks << 16)) | this.frame);
  }

}

