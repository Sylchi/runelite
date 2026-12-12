import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { BooleanSupplier } from '../../../../../../../tools/runtime/java/util/function/BooleanSupplier.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { ColorScheme } from '../../ColorScheme.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { MaterialTabGroup } from './MaterialTabGroup.js';

export class MaterialTab extends JLabel {
  static __f_SELECTED_BORDER_done = false;
  static get SELECTED_BORDER() {
    if (!MaterialTab.__f_SELECTED_BORDER_done) { MaterialTab.__f_SELECTED_BORDER_done = true; MaterialTab.__f_SELECTED_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 1, 0, ColorScheme.BRAND_ORANGE), BorderFactory.createEmptyBorder(5, 10, 4, 10)); }
    return MaterialTab.__f_SELECTED_BORDER;
  }
  static set SELECTED_BORDER(v) { MaterialTab.__f_SELECTED_BORDER = v; MaterialTab.__f_SELECTED_BORDER_done = true; }
  static __f_UNSELECTED_BORDER_done = false;
  static get UNSELECTED_BORDER() {
    if (!MaterialTab.__f_UNSELECTED_BORDER_done) { MaterialTab.__f_UNSELECTED_BORDER_done = true; MaterialTab.__f_UNSELECTED_BORDER = BorderFactory.createEmptyBorder(5, 10, 5, 10); }
    return MaterialTab.__f_UNSELECTED_BORDER;
  }
  static set UNSELECTED_BORDER(v) { MaterialTab.__f_UNSELECTED_BORDER = v; MaterialTab.__f_UNSELECTED_BORDER_done = true; }
  content;
  onSelectEvent;
  selected;

  static __fieldAnns = {
    content: { type: "JComponent", anns: ["Getter"] },
    onSelectEvent: { type: "BooleanSupplier", anns: ["Setter"], ctor: () => BooleanSupplier },
    selected: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "MaterialTabGroup", ctor: () => MaterialTabGroup }, { type: "JComponent" }],
    3: [{ type: "ImageIcon" }, { type: "MaterialTabGroup", ctor: () => MaterialTabGroup }, { type: "JComponent" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof MaterialTabGroup) {
      super(string);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[1] instanceof MaterialTabGroup) {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(string, group, content) {
    (this.content = content);
    if (this.selected)
    {
      this.select();
    }
    else
    {
      this.unselect();
    }
    addMouseListener(new (class extends MouseAdapter { mousePressed(mouseEvent) {
      group.select(MaterialTab.this_);
}
 })());
    if ((!Strings.isNullOrEmpty(string)))
    {
      addMouseListener(new (class extends MouseAdapter { mouseEntered(e) {
        let tab = e.getSource();
        tab.setForeground(Color.WHITE);
}
mouseExited(e) {
        let tab = e.getSource();
        if ((!tab.isSelected()))
        {
          tab.setForeground(Color.GRAY);
        }
}
 })());
    }
  }

  __ctor1(icon, group, content) {
    this.__ctor0("", group, content);
    setIcon(icon);
    setOpaque(true);
    setVerticalAlignment(SwingConstants.CENTER);
    setHorizontalAlignment(SwingConstants.CENTER);
    setBackground(ColorScheme.DARKER_GRAY_COLOR);
    addMouseListener(new (class extends MouseAdapter { mouseEntered(e) {
      let tab = e.getSource();
      tab.setBackground(ColorScheme.DARKER_GRAY_HOVER_COLOR);
}
mouseExited(e) {
      let tab = e.getSource();
      tab.setBackground(ColorScheme.DARKER_GRAY_COLOR);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (MaterialTab.__clinitDone) return;
    MaterialTab.__clinitDone = true;
  }

  select() {
    if ((this.onSelectEvent != null))
    {
      if ((!this.onSelectEvent.getAsBoolean()))
      {
        return false;
      }
    }
    setBorder(MaterialTab.SELECTED_BORDER);
    setForeground(Color.WHITE);
    return (this.selected = true);
  }

  unselect() {
    setBorder(MaterialTab.UNSELECTED_BORDER);
    setForeground(Color.GRAY);
    (this.selected = false);
  }

}

