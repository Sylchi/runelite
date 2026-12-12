import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Emoji {
  static SLIGHT_SMILE = Object.assign(new Emoji(), { __enumName: "SLIGHT_SMILE" });
  static JOY = Object.assign(new Emoji(), { __enumName: "JOY" });
  static COWBOY = Object.assign(new Emoji(), { __enumName: "COWBOY" });
  static BLUSH = Object.assign(new Emoji(), { __enumName: "BLUSH" });
  static SMILE = Object.assign(new Emoji(), { __enumName: "SMILE" });
  static GRINNING = Object.assign(new Emoji(), { __enumName: "GRINNING" });
  static WINK = Object.assign(new Emoji(), { __enumName: "WINK" });
  static STUCK_OUT_TONGUE_CLOSED_EYES = Object.assign(new Emoji(), { __enumName: "STUCK_OUT_TONGUE_CLOSED_EYES" });
  static STUCK_OUT_TONGUE = Object.assign(new Emoji(), { __enumName: "STUCK_OUT_TONGUE" });
  static YUM = Object.assign(new Emoji(), { __enumName: "YUM" });
  static HUGGING = Object.assign(new Emoji(), { __enumName: "HUGGING" });
  static TRIUMPH = Object.assign(new Emoji(), { __enumName: "TRIUMPH" });
  static THINKING = Object.assign(new Emoji(), { __enumName: "THINKING" });
  static CONFUSED = Object.assign(new Emoji(), { __enumName: "CONFUSED" });
  static NEUTRAL_FACE = Object.assign(new Emoji(), { __enumName: "NEUTRAL_FACE" });
  static EXPRESSIONLESS = Object.assign(new Emoji(), { __enumName: "EXPRESSIONLESS" });
  static UNAMUSED = Object.assign(new Emoji(), { __enumName: "UNAMUSED" });
  static SLIGHT_FROWN = Object.assign(new Emoji(), { __enumName: "SLIGHT_FROWN" });
  static FROWNING2 = Object.assign(new Emoji(), { __enumName: "FROWNING2" });
  static CRY = Object.assign(new Emoji(), { __enumName: "CRY" });
  static SOB = Object.assign(new Emoji(), { __enumName: "SOB" });
  static FLUSHED = Object.assign(new Emoji(), { __enumName: "FLUSHED" });
  static ZIPPER_MOUTH = Object.assign(new Emoji(), { __enumName: "ZIPPER_MOUTH" });
  static PERSEVERE = Object.assign(new Emoji(), { __enumName: "PERSEVERE" });
  static SUNGLASSES = Object.assign(new Emoji(), { __enumName: "SUNGLASSES" });
  static INNOCENT = Object.assign(new Emoji(), { __enumName: "INNOCENT" });
  static SMILING_IMP = Object.assign(new Emoji(), { __enumName: "SMILING_IMP" });
  static RAGE = Object.assign(new Emoji(), { __enumName: "RAGE" });
  static HUSHED = Object.assign(new Emoji(), { __enumName: "HUSHED" });
  static OPEN_MOUTH = Object.assign(new Emoji(), { __enumName: "OPEN_MOUTH" });
  static SCREAM = Object.assign(new Emoji(), { __enumName: "SCREAM" });
  static SEE_NO_EVIL = Object.assign(new Emoji(), { __enumName: "SEE_NO_EVIL" });
  static DANCER = Object.assign(new Emoji(), { __enumName: "DANCER" });
  static OK_HAND = Object.assign(new Emoji(), { __enumName: "OK_HAND" });
  static THUMBSUP = Object.assign(new Emoji(), { __enumName: "THUMBSUP" });
  static THUMBSDOWN = Object.assign(new Emoji(), { __enumName: "THUMBSDOWN" });
  static HEARTS = Object.assign(new Emoji(), { __enumName: "HEARTS" });
  static BROKEN_HEART = Object.assign(new Emoji(), { __enumName: "BROKEN_HEART" });
  static ZZZ = Object.assign(new Emoji(), { __enumName: "ZZZ" });
  static FISH = Object.assign(new Emoji(), { __enumName: "FISH" });
  static CAT = Object.assign(new Emoji(), { __enumName: "CAT" });
  static DOG = Object.assign(new Emoji(), { __enumName: "DOG" });
  static CRAB = Object.assign(new Emoji(), { __enumName: "CRAB" });
  static FORK_AND_KNIFE = Object.assign(new Emoji(), { __enumName: "FORK_AND_KNIFE" });
  static COOKING = Object.assign(new Emoji(), { __enumName: "COOKING" });
  static PARTY_POPPER = Object.assign(new Emoji(), { __enumName: "PARTY_POPPER" });
  static EYES = Object.assign(new Emoji(), { __enumName: "EYES" });
  static SWEAT = Object.assign(new Emoji(), { __enumName: "SWEAT" });
  static PILE_OF_POO = Object.assign(new Emoji(), { __enumName: "PILE_OF_POO" });
  static FIRE = Object.assign(new Emoji(), { __enumName: "FIRE" });
  static ALIEN = Object.assign(new Emoji(), { __enumName: "ALIEN" });
  static EGGPLANT = Object.assign(new Emoji(), { __enumName: "EGGPLANT" });
  static WAVE = Object.assign(new Emoji(), { __enumName: "WAVE" });
  static HEART_EYES = Object.assign(new Emoji(), { __enumName: "HEART_EYES" });
  static FACEPALM = Object.assign(new Emoji(), { __enumName: "FACEPALM" });
  static PENSIVE = Object.assign(new Emoji(), { __enumName: "PENSIVE" });
  static ACORN = Object.assign(new Emoji(), { __enumName: "ACORN" });
  static GORILLA = Object.assign(new Emoji(), { __enumName: "GORILLA" });
  static PLEADING = Object.assign(new Emoji(), { __enumName: "PLEADING" });
  static XD = Object.assign(new Emoji(), { __enumName: "XD" });
  static SPOON = Object.assign(new Emoji(), { __enumName: "SPOON" });
  static WEARY_FACE = Object.assign(new Emoji(), { __enumName: "WEARY_FACE" });
  static ROCKETSHIP = Object.assign(new Emoji(), { __enumName: "ROCKETSHIP" });
  static CLOWN = Object.assign(new Emoji(), { __enumName: "CLOWN" });
  static COW = Object.assign(new Emoji(), { __enumName: "COW" });
  static HANDSHAKE = Object.assign(new Emoji(), { __enumName: "HANDSHAKE" });
  static RABBIT = Object.assign(new Emoji(), { __enumName: "RABBIT" });
  name() { return this.__enumName; }
  static values() { return [Emoji.SLIGHT_SMILE, Emoji.JOY, Emoji.COWBOY, Emoji.BLUSH, Emoji.SMILE, Emoji.GRINNING, Emoji.WINK, Emoji.STUCK_OUT_TONGUE_CLOSED_EYES, Emoji.STUCK_OUT_TONGUE, Emoji.YUM, Emoji.HUGGING, Emoji.TRIUMPH, Emoji.THINKING, Emoji.CONFUSED, Emoji.NEUTRAL_FACE, Emoji.EXPRESSIONLESS, Emoji.UNAMUSED, Emoji.SLIGHT_FROWN, Emoji.FROWNING2, Emoji.CRY, Emoji.SOB, Emoji.FLUSHED, Emoji.ZIPPER_MOUTH, Emoji.PERSEVERE, Emoji.SUNGLASSES, Emoji.INNOCENT, Emoji.SMILING_IMP, Emoji.RAGE, Emoji.HUSHED, Emoji.OPEN_MOUTH, Emoji.SCREAM, Emoji.SEE_NO_EVIL, Emoji.DANCER, Emoji.OK_HAND, Emoji.THUMBSUP, Emoji.THUMBSDOWN, Emoji.HEARTS, Emoji.BROKEN_HEART, Emoji.ZZZ, Emoji.FISH, Emoji.CAT, Emoji.DOG, Emoji.CRAB, Emoji.FORK_AND_KNIFE, Emoji.COOKING, Emoji.PARTY_POPPER, Emoji.EYES, Emoji.SWEAT, Emoji.PILE_OF_POO, Emoji.FIRE, Emoji.ALIEN, Emoji.EGGPLANT, Emoji.WAVE, Emoji.HEART_EYES, Emoji.FACEPALM, Emoji.PENSIVE, Emoji.ACORN, Emoji.GORILLA, Emoji.PLEADING, Emoji.XD, Emoji.SPOON, Emoji.WEARY_FACE, Emoji.ROCKETSHIP, Emoji.CLOWN, Emoji.COW, Emoji.HANDSHAKE, Emoji.RABBIT]; }

  static emojiMap;
  trigger;
  codepoint = 0;

  static __ctorParams = {
    2: [{ type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(codepoint, shortName) {
    (this.trigger = shortName);
    (this.codepoint = codepoint);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Emoji.__clinitDone) return;
    Emoji.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const emoji of values())
    {
      builder.put(emoji.trigger, emoji);
    }
    (Emoji.emojiMap = builder.build());
  }

  static getEmoji(trigger) {
    Emoji.__clinit();
    return Emoji.emojiMap.get_(trigger);
  }

}

