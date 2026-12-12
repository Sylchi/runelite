import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldHopperPlugin } from './WorldHopperPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WorldTableHeader extends JPanel {
  static __f_ARROW_UP;
  static get ARROW_UP() {
    WorldTableHeader.__clinit();
    return WorldTableHeader.__f_ARROW_UP;
  }
  static set ARROW_UP(v) { WorldTableHeader.__clinit(); WorldTableHeader.__f_ARROW_UP = v; }
  static __f_HIGHLIGHT_ARROW_DOWN;
  static get HIGHLIGHT_ARROW_DOWN() {
    WorldTableHeader.__clinit();
    return WorldTableHeader.__f_HIGHLIGHT_ARROW_DOWN;
  }
  static set HIGHLIGHT_ARROW_DOWN(v) { WorldTableHeader.__clinit(); WorldTableHeader.__f_HIGHLIGHT_ARROW_DOWN = v; }
  static __f_HIGHLIGHT_ARROW_UP;
  static get HIGHLIGHT_ARROW_UP() {
    WorldTableHeader.__clinit();
    return WorldTableHeader.__f_HIGHLIGHT_ARROW_UP;
  }
  static set HIGHLIGHT_ARROW_UP(v) { WorldTableHeader.__clinit(); WorldTableHeader.__f_HIGHLIGHT_ARROW_UP = v; }
  static __f_ARROW_COLOR_done = false;
  static get ARROW_COLOR() {
    if (!WorldTableHeader.__f_ARROW_COLOR_done) { WorldTableHeader.__f_ARROW_COLOR_done = true; WorldTableHeader.__f_ARROW_COLOR = ColorScheme.LIGHT_GRAY_COLOR; }
    return WorldTableHeader.__f_ARROW_COLOR;
  }
  static set ARROW_COLOR(v) { WorldTableHeader.__f_ARROW_COLOR = v; WorldTableHeader.__f_ARROW_COLOR_done = true; }
  static __f_HIGHLIGHT_COLOR_done = false;
  static get HIGHLIGHT_COLOR() {
    if (!WorldTableHeader.__f_HIGHLIGHT_COLOR_done) { WorldTableHeader.__f_HIGHLIGHT_COLOR_done = true; WorldTableHeader.__f_HIGHLIGHT_COLOR = ColorScheme.BRAND_ORANGE; }
    return WorldTableHeader.__f_HIGHLIGHT_COLOR;
  }
  static set HIGHLIGHT_COLOR(v) { WorldTableHeader.__f_HIGHLIGHT_COLOR = v; WorldTableHeader.__f_HIGHLIGHT_COLOR_done = true; }
  textLabel = new JLabel();
  arrowLabel = new JLabel();
  ordering = false;

  static __ctorParams = {
    4: [{ type: "String", ctor: () => String }, { type: "boolean" }, { type: "boolean" }, { type: "Runnable", ctor: () => Runnable }],
  };

  constructor(title, ordered, ascending, onRefresh) {
    super(...arguments);
    setLayout(new BorderLayout(5, 0));
    setBorder(new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 0, 1, ColorScheme.MEDIUM_GRAY_COLOR), new EmptyBorder(0, 5, 0, 2)));
    setBackground(ColorScheme.SCROLL_TRACK_COLOR);
    this.addMouseListener(new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      this.textLabel.setForeground(WorldTableHeader.HIGHLIGHT_COLOR);
      if ((!this.ordering))
      {
        this.arrowLabel.setIcon(WorldTableHeader.HIGHLIGHT_ARROW_UP);
      }
}
mouseExited(mouseEvent) {
      if ((!this.ordering))
      {
        this.textLabel.setForeground(WorldTableHeader.ARROW_COLOR);
        this.arrowLabel.setIcon(WorldTableHeader.ARROW_UP);
      }
}
 })());
    this.textLabel.setText(title);
    this.textLabel.setFont(FontManager.getRunescapeSmallFont());
    let refresh = new JMenuItem("Refresh worlds");
    refresh.addActionListener((e) => {
      onRefresh.run();
});
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    popupMenu.add(refresh);
    this.textLabel.setComponentPopupMenu(popupMenu);
    setComponentPopupMenu(popupMenu);
    this.highlight(ordered, ascending);
    add(this.textLabel, BorderLayout.WEST);
    add(this.arrowLabel, BorderLayout.EAST);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldTableHeader.__clinitDone) return;
    WorldTableHeader.__clinitDone = true;
    let arrowDown = ImageUtil.loadImageResource((WorldHopperPlugin).class, "arrow_down.png");
    let arrowUp = ImageUtil.rotateImage(arrowDown, Math.PI);
    let arrowUpFaded = ImageUtil.luminanceOffset(arrowUp, (-80));
    (WorldTableHeader.ARROW_UP = new ImageIcon(arrowUpFaded));
    let highlightArrowDown = ImageUtil.fillImage(arrowDown, WorldTableHeader.HIGHLIGHT_COLOR);
    let highlightArrowUp = ImageUtil.fillImage(arrowUp, WorldTableHeader.HIGHLIGHT_COLOR);
    (WorldTableHeader.HIGHLIGHT_ARROW_DOWN = new ImageIcon(highlightArrowDown));
    (WorldTableHeader.HIGHLIGHT_ARROW_UP = new ImageIcon(highlightArrowUp));
  }

  addMouseListener(mouseListener) {
    super.addMouseListener(mouseListener);
    this.textLabel.addMouseListener(mouseListener);
    this.arrowLabel.addMouseListener(mouseListener);
  }

  highlight(on, ascending) {
    (this.ordering = on);
    this.arrowLabel.setIcon((on ? (ascending ? WorldTableHeader.HIGHLIGHT_ARROW_DOWN : WorldTableHeader.HIGHLIGHT_ARROW_UP) : WorldTableHeader.ARROW_UP));
    this.textLabel.setForeground((on ? WorldTableHeader.HIGHLIGHT_COLOR : WorldTableHeader.ARROW_COLOR));
  }

}

