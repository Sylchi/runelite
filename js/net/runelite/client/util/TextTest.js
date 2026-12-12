import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Text } from './Text.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';

export class TextTest {
  static __clinitDone = false;
  static __clinit() {
    if (TextTest.__clinitDone) return;
    TextTest.__clinitDone = true;
  }

  removeTags() {
    assertEquals("Test", Text.removeTags("<col=FFFFFF>Test</col>"));
    assertEquals("Test", Text.removeTags("<img=1><s>Test</s>"));
    assertEquals("Zezima  (level-126)", Text.removeTags("<col=ffffff><img=2>Zezima<col=00ffff>  (level-126)"));
    assertEquals("", Text.removeTags("<colrandomtext test>"));
    assertEquals("Not so much.", Text.removeTags("<col=FFFFFF This is a very special message.</col>Not so much."));
    assertEquals("Use Item -> Man", Text.removeTags("Use Item -> Man"));
    assertEquals("a < b", Text.removeTags("a < b"));
    assertEquals("a  b", Text.removeTags("a <lt> b"));
    assertEquals("Remove no tags", Text.removeTags("Remove no tags"));
  }

  removeFormattingTags() {
    assertEquals("Test", Text.removeFormattingTags("<col=FFFFFF>Test</col>"));
    assertEquals("Test", Text.removeFormattingTags("<img=1><s>Test</s>"));
    assertEquals("Zezima  (level-126)", Text.removeFormattingTags("<col=ffffff><img=2>Zezima<col=00ffff>  (level-126)"));
    assertEquals("", Text.removeFormattingTags("<colrandomtext test>"));
    assertEquals("Not so much.", Text.removeFormattingTags("<col=FFFFFF This is a very special message.</col>Not so much."));
    assertEquals("Use Item -> Man", Text.removeFormattingTags("Use Item -> Man"));
    assertEquals("a < b", Text.removeFormattingTags("a < b"));
    assertEquals("a <lt> b", Text.removeFormattingTags("a <lt> b"));
    assertEquals("Remove no tags", Text.removeFormattingTags("Remove no tags"));
  }

  unescapeJagex() {
    assertEquals("Test", Text.unescapeJagex("<col=FFFFFF>Test</col>"));
    assertEquals("Test", Text.unescapeJagex("<img=1><s>Test</s>"));
    assertEquals("Zezima  (level-126)", Text.unescapeJagex("<col=ffffff><img=2>Zezima<col=00ffff>  (level-126)"));
    assertEquals("", Text.unescapeJagex("<colrandomtext test>"));
    assertEquals("Not so much.", Text.unescapeJagex("<col=FFFFFF This is a very special message.</col>Not so much."));
    assertEquals("Use Item -> Man", Text.unescapeJagex("Use Item -> Man"));
    assertEquals("a < b", Text.unescapeJagex("a <lt> b"));
    assertEquals("Remove no tags", Text.unescapeJagex("Remove no tags"));
  }

  toJagexName() {
    assertEquals("lab rat", Text.toJagexName("lab rat"));
    assertEquals("lab rat", Text.toJagexName("-lab_rat"));
    assertEquals("lab rat", Text.toJagexName("  lab-rat__"));
    assertEquals("lab rat", Text.toJagexName("lab rat  "));
    assertEquals("Test Man", Text.toJagexName("蹔Test 蹔Man"));
    assertEquals("Test Boy", Text.toJagexName(" Te⓲st B⓲oy⓲ "));
    assertEquals("mR  nAmE", Text.toJagexName("mR  nAmE"));
    assertEquals("mR  nAmE", Text.toJagexName("mR__nAmE"));
    assertEquals("mR  nAmE", Text.toJagexName("mR--nAmE"));
    assertEquals("mR  nAmE", Text.toJagexName("-_ mR -nAmE _-"));
    assertEquals("mR  nAmE", Text.toJagexName("--__--mR_-nAmE__  --"));
    assertEquals("Mind    the     gap", Text.toJagexName("Mind_-_-the-- __gap"));
  }

}

