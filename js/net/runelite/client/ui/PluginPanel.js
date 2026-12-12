import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Activatable } from './Activatable.js';
import { ColorScheme } from './ColorScheme.js';
import { DynamicGridLayout } from './DynamicGridLayout.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { JPanel } from '../../../../../tools/runtime/javax/swing/JPanel.js';

export class PluginPanel extends JPanel {
  static __f_PANEL_WIDTH_done = false;
  static get PANEL_WIDTH() {
    if (!PluginPanel.__f_PANEL_WIDTH_done) { PluginPanel.__f_PANEL_WIDTH_done = true; PluginPanel.__f_PANEL_WIDTH = 225; }
    return PluginPanel.__f_PANEL_WIDTH;
  }
  static set PANEL_WIDTH(v) { PluginPanel.__f_PANEL_WIDTH = v; PluginPanel.__f_PANEL_WIDTH_done = true; }
  static __f_SCROLLBAR_WIDTH_done = false;
  static get SCROLLBAR_WIDTH() {
    if (!PluginPanel.__f_SCROLLBAR_WIDTH_done) { PluginPanel.__f_SCROLLBAR_WIDTH_done = true; PluginPanel.__f_SCROLLBAR_WIDTH = 17; }
    return PluginPanel.__f_SCROLLBAR_WIDTH;
  }
  static set SCROLLBAR_WIDTH(v) { PluginPanel.__f_SCROLLBAR_WIDTH = v; PluginPanel.__f_SCROLLBAR_WIDTH_done = true; }
  static __f_BORDER_OFFSET_done = false;
  static get BORDER_OFFSET() {
    if (!PluginPanel.__f_BORDER_OFFSET_done) { PluginPanel.__f_BORDER_OFFSET_done = true; PluginPanel.__f_BORDER_OFFSET = 6; }
    return PluginPanel.__f_BORDER_OFFSET;
  }
  static set BORDER_OFFSET(v) { PluginPanel.__f_BORDER_OFFSET = v; PluginPanel.__f_BORDER_OFFSET_done = true; }
  static __f_BORDER_PADDING_done = false;
  static get BORDER_PADDING() {
    if (!PluginPanel.__f_BORDER_PADDING_done) { PluginPanel.__f_BORDER_PADDING_done = true; PluginPanel.__f_BORDER_PADDING = new EmptyBorder(PluginPanel.BORDER_OFFSET, PluginPanel.BORDER_OFFSET, PluginPanel.BORDER_OFFSET, PluginPanel.BORDER_OFFSET); }
    return PluginPanel.__f_BORDER_PADDING;
  }
  static set BORDER_PADDING(v) { PluginPanel.__f_BORDER_PADDING = v; PluginPanel.__f_BORDER_PADDING_done = true; }
  static __f_OUTER_PREFERRED_SIZE_done = false;
  static get OUTER_PREFERRED_SIZE() {
    if (!PluginPanel.__f_OUTER_PREFERRED_SIZE_done) { PluginPanel.__f_OUTER_PREFERRED_SIZE_done = true; PluginPanel.__f_OUTER_PREFERRED_SIZE = new Dimension((PluginPanel.PANEL_WIDTH + PluginPanel.SCROLLBAR_WIDTH), 0); }
    return PluginPanel.__f_OUTER_PREFERRED_SIZE;
  }
  static set OUTER_PREFERRED_SIZE(v) { PluginPanel.__f_OUTER_PREFERRED_SIZE = v; PluginPanel.__f_OUTER_PREFERRED_SIZE_done = true; }
  scrollPane;
  wrappedPanel;

  static __fieldAnns = {
    scrollPane: { type: "JScrollPane", anns: ["Getter(AccessLevel.PROTECTED)"] },
    wrappedPanel: { type: "JPanel", anns: ["Getter"], ctor: () => JPanel },
  };

  static __ctorParams = {
    0: [],
    1: [{ type: "boolean" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'boolean') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
    this.__ctor1(true);
  }

  __ctor1(wrap) {
    if (wrap)
    {
      setBorder(PluginPanel.BORDER_PADDING);
      setLayout(new DynamicGridLayout(0, 1, 0, 3));
      setBackground(ColorScheme.DARK_GRAY_COLOR);
      let northPanel = new JPanel();
      northPanel.setLayout(new BorderLayout());
      northPanel.add(this, BorderLayout.NORTH);
      northPanel.setBackground(ColorScheme.DARK_GRAY_COLOR);
      (this.scrollPane = new JScrollPane(northPanel));
      this.scrollPane.setHorizontalScrollBarPolicy(ScrollPaneConstants.HORIZONTAL_SCROLLBAR_NEVER);
      (this.wrappedPanel = new JPanel());
      this.wrappedPanel.setPreferredSize(PluginPanel.OUTER_PREFERRED_SIZE);
      this.wrappedPanel.setLayout(new BorderLayout());
      this.wrappedPanel.add(this.scrollPane, BorderLayout.CENTER);
    }
    else
    {
      (this.scrollPane = null);
      (this.wrappedPanel = this);
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginPanel.__clinitDone) return;
    PluginPanel.__clinitDone = true;
  }

  getPreferredSize() {
    let width = ((this == this.wrappedPanel) ? (PluginPanel.PANEL_WIDTH + PluginPanel.SCROLLBAR_WIDTH) : PluginPanel.PANEL_WIDTH);
    return new Dimension(width, super.getPreferredSize().height);
  }

  getMinimumSize() {
    let width = ((this == this.wrappedPanel) ? (PluginPanel.PANEL_WIDTH + PluginPanel.SCROLLBAR_WIDTH) : PluginPanel.PANEL_WIDTH);
    return new Dimension(width, super.getMinimumSize().height);
  }

}

