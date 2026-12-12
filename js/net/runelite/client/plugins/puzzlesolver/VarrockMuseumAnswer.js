import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class VarrockMuseumAnswer {
  static LIZARD_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_1" });
  static LIZARD_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_2" });
  static LIZARD_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_3" });
  static LIZARD_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_4" });
  static LIZARD_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_5" });
  static LIZARD_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LIZARD_6" });
  static TORTOISE_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_1" });
  static TORTOISE_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_2" });
  static TORTOISE_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_3" });
  static TORTOISE_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_4" });
  static TORTOISE_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_5" });
  static TORTOISE_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TORTOISE_6" });
  static DRAGON_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_1" });
  static DRAGON_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_2" });
  static DRAGON_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_3" });
  static DRAGON_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_4" });
  static DRAGON_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_5" });
  static DRAGON_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "DRAGON_6" });
  static WYVERN_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_1" });
  static WYVERN_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_2" });
  static WYVERN_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_3" });
  static WYVERN_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_4" });
  static WYVERN_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_5" });
  static WYVERN_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "WYVERN_6" });
  static SNAIL_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_1" });
  static SNAIL_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_2" });
  static SNAIL_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_3" });
  static SNAIL_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_4" });
  static SNAIL_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_5" });
  static SNAIL_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAIL_6" });
  static SNAKE_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_1" });
  static SNAKE_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_2" });
  static SNAKE_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_3" });
  static SNAKE_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_4" });
  static SNAKE_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_5" });
  static SNAKE_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SNAKE_6" });
  static SLUG_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_1" });
  static SLUG_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_2" });
  static SLUG_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_3" });
  static SLUG_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_4" });
  static SLUG_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_5" });
  static SLUG_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "SLUG_6" });
  static MONKEY_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_1" });
  static MONKEY_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_2" });
  static MONKEY_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_3" });
  static MONKEY_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_4" });
  static MONKEY_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_5" });
  static MONKEY_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MONKEY_6" });
  static KALPHITE_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_1" });
  static KALPHITE_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_2" });
  static KALPHITE_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_3" });
  static KALPHITE_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_4" });
  static KALPHITE_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_5" });
  static KALPHITE_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "KALPHITE_6" });
  static TERRORBIRD_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_1" });
  static TERRORBIRD_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_2" });
  static TERRORBIRD_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_3" });
  static TERRORBIRD_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_4" });
  static TERRORBIRD_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_5" });
  static TERRORBIRD_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "TERRORBIRD_6" });
  static PENGUIN_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_1" });
  static PENGUIN_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_2" });
  static PENGUIN_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_3" });
  static PENGUIN_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_4" });
  static PENGUIN_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_5" });
  static PENGUIN_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "PENGUIN_6" });
  static MOLE_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_1" });
  static MOLE_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_2" });
  static MOLE_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_3" });
  static MOLE_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_4" });
  static MOLE_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_5" });
  static MOLE_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "MOLE_6" });
  static CAMEL_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_1" });
  static CAMEL_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_2" });
  static CAMEL_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_3" });
  static CAMEL_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_4" });
  static CAMEL_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_5" });
  static CAMEL_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "CAMEL_6" });
  static LEECH_1 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_1" });
  static LEECH_2 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_2" });
  static LEECH_3 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_3" });
  static LEECH_4 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_4" });
  static LEECH_5 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_5" });
  static LEECH_6 = Object.assign(new VarrockMuseumAnswer(), { __enumName: "LEECH_6" });
  name() { return this.__enumName; }
  static values() { return [VarrockMuseumAnswer.LIZARD_1, VarrockMuseumAnswer.LIZARD_2, VarrockMuseumAnswer.LIZARD_3, VarrockMuseumAnswer.LIZARD_4, VarrockMuseumAnswer.LIZARD_5, VarrockMuseumAnswer.LIZARD_6, VarrockMuseumAnswer.TORTOISE_1, VarrockMuseumAnswer.TORTOISE_2, VarrockMuseumAnswer.TORTOISE_3, VarrockMuseumAnswer.TORTOISE_4, VarrockMuseumAnswer.TORTOISE_5, VarrockMuseumAnswer.TORTOISE_6, VarrockMuseumAnswer.DRAGON_1, VarrockMuseumAnswer.DRAGON_2, VarrockMuseumAnswer.DRAGON_3, VarrockMuseumAnswer.DRAGON_4, VarrockMuseumAnswer.DRAGON_5, VarrockMuseumAnswer.DRAGON_6, VarrockMuseumAnswer.WYVERN_1, VarrockMuseumAnswer.WYVERN_2, VarrockMuseumAnswer.WYVERN_3, VarrockMuseumAnswer.WYVERN_4, VarrockMuseumAnswer.WYVERN_5, VarrockMuseumAnswer.WYVERN_6, VarrockMuseumAnswer.SNAIL_1, VarrockMuseumAnswer.SNAIL_2, VarrockMuseumAnswer.SNAIL_3, VarrockMuseumAnswer.SNAIL_4, VarrockMuseumAnswer.SNAIL_5, VarrockMuseumAnswer.SNAIL_6, VarrockMuseumAnswer.SNAKE_1, VarrockMuseumAnswer.SNAKE_2, VarrockMuseumAnswer.SNAKE_3, VarrockMuseumAnswer.SNAKE_4, VarrockMuseumAnswer.SNAKE_5, VarrockMuseumAnswer.SNAKE_6, VarrockMuseumAnswer.SLUG_1, VarrockMuseumAnswer.SLUG_2, VarrockMuseumAnswer.SLUG_3, VarrockMuseumAnswer.SLUG_4, VarrockMuseumAnswer.SLUG_5, VarrockMuseumAnswer.SLUG_6, VarrockMuseumAnswer.MONKEY_1, VarrockMuseumAnswer.MONKEY_2, VarrockMuseumAnswer.MONKEY_3, VarrockMuseumAnswer.MONKEY_4, VarrockMuseumAnswer.MONKEY_5, VarrockMuseumAnswer.MONKEY_6, VarrockMuseumAnswer.KALPHITE_1, VarrockMuseumAnswer.KALPHITE_2, VarrockMuseumAnswer.KALPHITE_3, VarrockMuseumAnswer.KALPHITE_4, VarrockMuseumAnswer.KALPHITE_5, VarrockMuseumAnswer.KALPHITE_6, VarrockMuseumAnswer.TERRORBIRD_1, VarrockMuseumAnswer.TERRORBIRD_2, VarrockMuseumAnswer.TERRORBIRD_3, VarrockMuseumAnswer.TERRORBIRD_4, VarrockMuseumAnswer.TERRORBIRD_5, VarrockMuseumAnswer.TERRORBIRD_6, VarrockMuseumAnswer.PENGUIN_1, VarrockMuseumAnswer.PENGUIN_2, VarrockMuseumAnswer.PENGUIN_3, VarrockMuseumAnswer.PENGUIN_4, VarrockMuseumAnswer.PENGUIN_5, VarrockMuseumAnswer.PENGUIN_6, VarrockMuseumAnswer.MOLE_1, VarrockMuseumAnswer.MOLE_2, VarrockMuseumAnswer.MOLE_3, VarrockMuseumAnswer.MOLE_4, VarrockMuseumAnswer.MOLE_5, VarrockMuseumAnswer.MOLE_6, VarrockMuseumAnswer.CAMEL_1, VarrockMuseumAnswer.CAMEL_2, VarrockMuseumAnswer.CAMEL_3, VarrockMuseumAnswer.CAMEL_4, VarrockMuseumAnswer.CAMEL_5, VarrockMuseumAnswer.CAMEL_6, VarrockMuseumAnswer.LEECH_1, VarrockMuseumAnswer.LEECH_2, VarrockMuseumAnswer.LEECH_3, VarrockMuseumAnswer.LEECH_4, VarrockMuseumAnswer.LEECH_5, VarrockMuseumAnswer.LEECH_6]; }

  static MATCHES;
  question;
  answer;

  getQuestion() {
    return this.question;
  }

  setQuestion(v) {
    this.question = v;
  }

  getAnswer() {
    return this.answer;
  }

  setAnswer(v) {
    this.answer = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (VarrockMuseumAnswer.__clinitDone) return;
    VarrockMuseumAnswer.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const varrockMuseumAnswer of VarrockMuseumAnswer.values())
    {
      builder.put(varrockMuseumAnswer.question, varrockMuseumAnswer.answer);
    }
    (VarrockMuseumAnswer.MATCHES = builder.build());
  }

  static findCorrect(client, question, widgets) {
    VarrockMuseumAnswer.__clinit();
    let s = VarrockMuseumAnswer.MATCHES.get_(question);
    for (const widgetInfo of widgets)
    {
      let widget = client.getWidget(widgetInfo);
      if (((widget != null) && __eq(widget.getText(), s)))
      {
        return widget;
      }
    }
    return null;
  }

}

