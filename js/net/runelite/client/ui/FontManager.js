import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ImmutableList } from '../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../../tools/runtime/java/io/InputStream.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../../tools/runtime/java/nio/file/Path.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { Stream } from '../../../../../tools/runtime/java/util/stream/Stream.js';
import { RuneLite } from '../RuneLite.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class FontManager {
  static __f_customFontFamilies_done = false;
  static get customFontFamilies() {
    if (!FontManager.__f_customFontFamilies_done) { FontManager.__f_customFontFamilies_done = true; FontManager.__f_customFontFamilies = new ArrayList(); }
    return FontManager.__f_customFontFamilies;
  }
  static set customFontFamilies(v) { FontManager.__f_customFontFamilies = v; FontManager.__f_customFontFamilies_done = true; }
  static __f_runescapeFont;
  static get runescapeFont() {
    FontManager.__clinit();
    return FontManager.__f_runescapeFont;
  }
  static set runescapeFont(v) { FontManager.__clinit(); FontManager.__f_runescapeFont = v; }
  static __f_runescapeSmallFont;
  static get runescapeSmallFont() {
    FontManager.__clinit();
    return FontManager.__f_runescapeSmallFont;
  }
  static set runescapeSmallFont(v) { FontManager.__clinit(); FontManager.__f_runescapeSmallFont = v; }
  static __f_runescapeBoldFont;
  static get runescapeBoldFont() {
    FontManager.__clinit();
    return FontManager.__f_runescapeBoldFont;
  }
  static set runescapeBoldFont(v) { FontManager.__clinit(); FontManager.__f_runescapeBoldFont = v; }
  static __f_defaultFont;
  static get defaultFont() {
    FontManager.__clinit();
    return FontManager.__f_defaultFont;
  }
  static set defaultFont(v) { FontManager.__clinit(); FontManager.__f_defaultFont = v; }
  static __f_defaultBoldFont;
  static get defaultBoldFont() {
    FontManager.__clinit();
    return FontManager.__f_defaultBoldFont;
  }
  static set defaultBoldFont(v) { FontManager.__clinit(); FontManager.__f_defaultBoldFont = v; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (FontManager.__clinitDone) return;
    FontManager.__clinitDone = true;
    let ge = GraphicsEnvironment.getLocalGraphicsEnvironment();
    {
      const inRunescape = (FontManager).class.getResourceAsStream("runescape.ttf");
      const inRunescapeBold = (FontManager).class.getResourceAsStream("runescape_bold.ttf");
      const inRunescapeSmall = (FontManager).class.getResourceAsStream("runescape_small.ttf");
      try {
        let font = Font.createFont(Font.TRUETYPE_FONT, inRunescape);
        let boldFont = Font.createFont(Font.TRUETYPE_FONT, inRunescapeBold);
        let smallFont = Font.createFont(Font.TRUETYPE_FONT, inRunescapeSmall);
        ge.registerFont(font);
        ge.registerFont(boldFont);
        ge.registerFont(smallFont);
        (FontManager.runescapeFont = FontManager.getFallbackFont(font.getFamily(), Font.PLAIN, 16));
        (FontManager.runescapeBoldFont = FontManager.getFallbackFont(boldFont.getFamily(), Font.BOLD, 16));
        (FontManager.runescapeSmallFont = FontManager.getFallbackFont(smallFont.getFamily(), Font.PLAIN, 16));
      }
      catch (ex) {
        if (ex instanceof FontFormatException)
        {
          throw new RuntimeException("Font loaded, but format incorrect.", ex);
        }
        else if (ex instanceof IOException)
        {
          throw new RuntimeException("Font file not found.", ex);
        }
        else throw ex;
      }
      finally
      {
        inRunescape.close();
        inRunescapeBold.close();
        inRunescapeSmall.close();
      }
    }
    FontManager.loadCustomFonts(ge);
    (FontManager.defaultFont = new Font(Font.DIALOG, Font.PLAIN, 16));
    (FontManager.defaultBoldFont = new Font(Font.DIALOG, Font.BOLD, 16));
    RuneLite.FONTS_DIR.mkdirs();
  }

  static loadCustomFonts(ge) {
    FontManager.__clinit();
    let customFontsPath = RuneLite.FONTS_DIR.toPath();
    if (Files.isDirectory(customFontsPath))
    {
      {
        const paths = Files.list(customFontsPath);
        try {
          paths.filter(__mref(Files, "isRegularFile")).filter((path) => {
            let name = path.getFileName().toString().toLowerCase();
            return (name.endsWith(".ttf") || name.endsWith(".otf"));
}).map((path) => {
            {
              const inFont = Files.newInputStream(path);
              try {
                return Font.createFont(Font.TRUETYPE_FONT, inFont);
              }
              catch (__e)
              {
                FontManager.log.error("Error loading custom font: {}", path, ex);
                return null;
              }
              finally
              {
                inFont.close();
              }
            }
}).filter(__mref(Objects, "nonNull")).filter((font) => (!FontManager.customFontFamilies.contains(font.getFamily()))).peek((font) => FontManager.log.info("Loaded custom font: {}", font.getFamily())).forEach((font) => {
            ge.registerFont(font);
            FontManager.customFontFamilies.add(font.getFamily());
});
        }
        catch (ex)
        {
          FontManager.log.error("Error loading fonts from: {}", customFontsPath, ex);
        }
        finally
        {
          paths.close();
        }
      }
    }
  }

  static getBuiltInFonts() {
    FontManager.__clinit();
    return ImmutableList.of_(FontManager.runescapeFont.getFamily(), FontManager.runescapeSmallFont.getFamily());
  }

  static getSystemFonts() {
    FontManager.__clinit();
    let ge = GraphicsEnvironment.getLocalGraphicsEnvironment();
    let families = new ArrayList(Arrays.asList(ge.getAvailableFontFamilyNames()));
    families.remove(FontManager.runescapeFont.getFamily());
    families.remove(FontManager.runescapeSmallFont.getFamily());
    families.removeAll(FontManager.customFontFamilies);
    return families;
  }

  static getCustomFonts() {
    FontManager.__clinit();
    let ge = GraphicsEnvironment.getLocalGraphicsEnvironment();
    FontManager.loadCustomFonts(ge);
    return Collections.unmodifiableList(FontManager.customFontFamilies);
  }

  static getFallbackFont(family, style, size) {
    FontManager.__clinit();
    return StyleContext.getDefaultStyleContext().getFont(family, style, size);
  }

}

