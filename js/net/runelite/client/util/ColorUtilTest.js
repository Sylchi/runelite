import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ColorUtil } from './ColorUtil.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ColorUtilTest {
  static __f_COLOR_HEXSTRING_MAP_done = false;
  static get COLOR_HEXSTRING_MAP() {
    if (!ColorUtilTest.__f_COLOR_HEXSTRING_MAP_done) { ColorUtilTest.__f_COLOR_HEXSTRING_MAP_done = true; ColorUtilTest.__f_COLOR_HEXSTRING_MAP = new ImmutableMap.Builder().put(Color.BLACK, "000000").put(new Color(1), "000001").put(new Color(1048576), "100000").put(Color.RED, "ff0000").put(Color.GREEN, "00ff00").put(Color.BLUE, "0000ff").put(new Color(10597059), "a1b2c3").put(Color.WHITE, "ffffff").build(); }
    return ColorUtilTest.__f_COLOR_HEXSTRING_MAP;
  }
  static set COLOR_HEXSTRING_MAP(v) { ColorUtilTest.__f_COLOR_HEXSTRING_MAP = v; ColorUtilTest.__f_COLOR_HEXSTRING_MAP_done = true; }
  static __f_COLOR_ALPHA_HEXSTRING_MAP_done = false;
  static get COLOR_ALPHA_HEXSTRING_MAP() {
    if (!ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP_done) { ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP_done = true; ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP = ImmutableMap.of_(new Color(0, true), "00000000", new Color(2712847316, true), "a1b2c3d4"); }
    return ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP;
  }
  static set COLOR_ALPHA_HEXSTRING_MAP(v) { ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP = v; ColorUtilTest.__f_COLOR_ALPHA_HEXSTRING_MAP_done = true; }
  static __f_INVALID_COLOR_HEXSTRING_LIST_done = false;
  static get INVALID_COLOR_HEXSTRING_LIST() {
    if (!ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST_done) { ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST_done = true; ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST = List.of_("#ffffffffffffffff", "##abcdef", "fffffg", "0xabcdefg", "0x", "#", "#######", "#########", ""); }
    return ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST;
  }
  static set INVALID_COLOR_HEXSTRING_LIST(v) { ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST = v; ColorUtilTest.__f_INVALID_COLOR_HEXSTRING_LIST_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ColorUtilTest.__clinitDone) return;
    ColorUtilTest.__clinitDone = true;
  }

  colorTag() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals((("<col=" + hex) + ">"), ColorUtil.colorTag(color));
});
  }

  prependColorTag() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals((("<col=" + hex) + ">test"), ColorUtil.prependColorTag("test", color));
      assertEquals((("<col=" + hex) + ">"), ColorUtil.prependColorTag("", color));
});
    assertEquals("<col=ff0000>94<col=ffffff>/99", ColorUtil.prependColorTag(("94" + ColorUtil.prependColorTag("/99", Color.WHITE)), Color.RED));
  }

  wrapWithColorTag() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals((("<col=" + hex) + ">test</col>"), ColorUtil.wrapWithColorTag("test", color));
      assertEquals((("<col=" + hex) + "></col>"), ColorUtil.wrapWithColorTag("", color));
});
  }

  toHexColor() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals(("#" + hex), ColorUtil.toHexColor(color));
});
  }

  colorWithAlpha() {
    let alpha = [73];
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals(new Color(color.getRed(), color.getGreen(), color.getBlue(), alpha[0]), ColorUtil.colorWithAlpha(color, alpha[0]));
      (alpha[0] += 73);
      (alpha[0] %= 255);
});
    ColorUtilTest.COLOR_ALPHA_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals(new Color(color.getRed(), color.getGreen(), color.getBlue(), alpha[0]), ColorUtil.colorWithAlpha(color, alpha[0]));
      (alpha[0] += 73);
      (alpha[0] %= 255);
});
    ColorUtilTest.COLOR_HEXSTRING_MAP.keySet().forEach((color) => {
      assertEquals(color, ColorUtil.colorWithAlpha(color, 255));
});
  }

  colorLerp() {
    assertEquals(Color.WHITE, ColorUtil.colorLerp(Color.WHITE, Color.WHITE, 0.9));
    assertEquals(new Color(128, 128, 128), ColorUtil.colorLerp(Color.BLACK, Color.WHITE, 0.5));
    assertEquals(Color.BLACK, ColorUtil.colorLerp(Color.BLACK, Color.CYAN, 0));
    assertEquals(Color.CYAN, ColorUtil.colorLerp(Color.BLACK, Color.CYAN, 1));
    assertEquals(new Color(2155872384, true), ColorUtil.colorLerp(new Color(4278190335, true), new Color(16711680, true), 0.5));
  }

  colorToHexCode() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals(hex, ColorUtil.colorToHexCode(color));
});
  }

  colorToAlphaHexCode() {
    ColorUtilTest.COLOR_ALPHA_HEXSTRING_MAP.forEach((color, hex) => {
      assertEquals(hex, ColorUtil.colorToAlphaHexCode(color));
});
  }

  isHex() {
    ColorUtilTest.COLOR_HEXSTRING_MAP.values().forEach((hex) => {
      assertTrue(ColorUtil.isHex(hex));
});
    ColorUtilTest.COLOR_ALPHA_HEXSTRING_MAP.values().forEach((hex) => {
      assertTrue(ColorUtil.isHex(hex));
});
    ColorUtilTest.INVALID_COLOR_HEXSTRING_LIST.forEach((string) => {
      assertFalse(ColorUtil.isHex(string));
});
  }

  isAlphaHex() {
    ColorUtilTest.COLOR_ALPHA_HEXSTRING_MAP.values().forEach((hex) => {
      assertTrue(ColorUtil.isAlphaHex(hex));
});
    ColorUtilTest.COLOR_HEXSTRING_MAP.values().forEach((hex) => {
      assertFalse(ColorUtil.isAlphaHex(hex));
});
    ColorUtilTest.INVALID_COLOR_HEXSTRING_LIST.forEach((string) => {
      assertFalse(ColorUtil.isAlphaHex(string));
});
  }

  fromString() {
    let WHITE_MAX_ALPHA = "-1";
    let WHITE_ZERO_ALPHA = "0xffffff";
    let TOO_LARGE = "0xffffffff";
    let INVALID_FORMAT = "ffffff";
    assertEquals(Color.WHITE, ColorUtil.fromString(WHITE_MAX_ALPHA));
    assertEquals(ColorUtil.colorWithAlpha(Color.WHITE, 0), ColorUtil.fromString(WHITE_ZERO_ALPHA));
    assertNotEquals(Color.WHITE, ColorUtil.fromString(WHITE_ZERO_ALPHA));
    assertNull(ColorUtil.fromString(TOO_LARGE));
    assertNull(ColorUtil.fromString(INVALID_FORMAT));
  }

  fromHex() {
    assertEquals(Color.BLACK, ColorUtil.fromHex("0x000000"));
    assertEquals(Color.BLACK, ColorUtil.fromHex("#000000"));
    assertEquals(Color.BLACK, ColorUtil.fromHex("000000"));
    assertEquals(Color.BLACK, ColorUtil.fromHex("0x0"));
    assertEquals(Color.BLACK, ColorUtil.fromHex("#0"));
    assertEquals(ColorUtil.colorWithAlpha(Color.BLACK, 0), ColorUtil.fromHex("0x00000000"));
    assertEquals(Color.WHITE, ColorUtil.fromHex("0xFFFFFFFF"));
    ColorUtilTest.INVALID_COLOR_HEXSTRING_LIST.forEach((string) => {
      assertNull(ColorUtil.fromHex(string));
});
  }

  fromObject() {
    let ASSORTED_OBJECTS = List.of_("Wise Old Man", 7, true, 1.337, ColorUtilTest.COLOR_ALPHA_HEXSTRING_MAP);
    ASSORTED_OBJECTS.forEach((object) => {
      assertNotNull(ColorUtil.fromObject(object));
});
  }

}

