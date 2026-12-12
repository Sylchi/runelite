import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { StopwatchPanel } from './StopwatchPanel.js';
import { TimerPanel } from './TimerPanel.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { TabContentPanel } from '../TabContentPanel.js';
import { TimeTrackingPlugin } from '../TimeTrackingPlugin.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../../ui/DynamicGridLayout.js';
import { FontManager } from '../../../ui/FontManager.js';
import { JShadowedLabel } from '../../../ui/components/shadowlabel/JShadowedLabel.js';
import { ImageUtil } from '../../../util/ImageUtil.js';
import { SwingUtil } from '../../../util/SwingUtil.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { ClockManager } from './ClockManager.js';
import { ClockPanel } from './ClockPanel.js';
import { Stopwatch } from './Stopwatch.js';
import { Timer } from './Timer.js';

export class ClockTabPanel extends TabContentPanel {
  static __f_DELETE_ICON;
  static get DELETE_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_DELETE_ICON;
  }
  static set DELETE_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_DELETE_ICON = v; }
  static __f_DELETE_ICON_HOVER;
  static get DELETE_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_DELETE_ICON_HOVER;
  }
  static set DELETE_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_DELETE_ICON_HOVER = v; }
  static __f_LAP_ICON;
  static get LAP_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LAP_ICON;
  }
  static set LAP_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LAP_ICON = v; }
  static __f_LAP_ICON_HOVER;
  static get LAP_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LAP_ICON_HOVER;
  }
  static set LAP_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LAP_ICON_HOVER = v; }
  static __f_PAUSE_ICON;
  static get PAUSE_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_PAUSE_ICON;
  }
  static set PAUSE_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_PAUSE_ICON = v; }
  static __f_PAUSE_ICON_HOVER;
  static get PAUSE_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_PAUSE_ICON_HOVER;
  }
  static set PAUSE_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_PAUSE_ICON_HOVER = v; }
  static __f_RESET_ICON;
  static get RESET_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_RESET_ICON;
  }
  static set RESET_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_RESET_ICON = v; }
  static __f_RESET_ICON_HOVER;
  static get RESET_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_RESET_ICON_HOVER;
  }
  static set RESET_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_RESET_ICON_HOVER = v; }
  static __f_START_ICON;
  static get START_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_START_ICON;
  }
  static set START_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_START_ICON = v; }
  static __f_START_ICON_HOVER;
  static get START_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_START_ICON_HOVER;
  }
  static set START_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_START_ICON_HOVER = v; }
  static __f_LOOP_ICON;
  static get LOOP_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LOOP_ICON;
  }
  static set LOOP_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LOOP_ICON = v; }
  static __f_LOOP_ICON_HOVER;
  static get LOOP_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LOOP_ICON_HOVER;
  }
  static set LOOP_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LOOP_ICON_HOVER = v; }
  static __f_LOOP_SELECTED_ICON;
  static get LOOP_SELECTED_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LOOP_SELECTED_ICON;
  }
  static set LOOP_SELECTED_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LOOP_SELECTED_ICON = v; }
  static __f_LOOP_SELECTED_ICON_HOVER;
  static get LOOP_SELECTED_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_LOOP_SELECTED_ICON_HOVER;
  }
  static set LOOP_SELECTED_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_LOOP_SELECTED_ICON_HOVER = v; }
  static __f_ADD_ICON;
  static get ADD_ICON() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_ADD_ICON;
  }
  static set ADD_ICON(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_ADD_ICON = v; }
  static __f_ADD_ICON_HOVER;
  static get ADD_ICON_HOVER() {
    ClockTabPanel.__clinit();
    return ClockTabPanel.__f_ADD_ICON_HOVER;
  }
  static set ADD_ICON_HOVER(v) { ClockTabPanel.__clinit(); ClockTabPanel.__f_ADD_ICON_HOVER = v; }
  clockManager;
  clockPanels = new ArrayList();

  static __ctorParams = {
    1: [{ type: "ClockManager", ctor: () => ClockManager }],
  };

  constructor(clockManager) {
    super(...arguments);
    (this.clockManager = clockManager);
    setLayout(new DynamicGridLayout(0, 1, 0, 4));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.rebuild();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClockTabPanel.__clinitDone) return;
    ClockTabPanel.__clinitDone = true;
    let deleteIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "delete_icon.png");
    let lapIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "lap_icon.png");
    let pauseIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "pause_icon.png");
    let resetIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "reset_icon.png");
    let startIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "start_icon.png");
    let addIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "add_icon.png");
    let loopIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "loop_icon.png");
    let loopSelectedIcon = ImageUtil.loadImageResource((TimeTrackingPlugin).class, "loop_selected_icon.png");
    (ClockTabPanel.DELETE_ICON = new ImageIcon(deleteIcon));
    (ClockTabPanel.DELETE_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(deleteIcon, (-80))));
    (ClockTabPanel.LAP_ICON = new ImageIcon(lapIcon));
    (ClockTabPanel.LAP_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(lapIcon, (-80))));
    (ClockTabPanel.PAUSE_ICON = new ImageIcon(pauseIcon));
    (ClockTabPanel.PAUSE_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(pauseIcon, (-80))));
    (ClockTabPanel.RESET_ICON = new ImageIcon(resetIcon));
    (ClockTabPanel.RESET_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(resetIcon, (-80))));
    (ClockTabPanel.START_ICON = new ImageIcon(startIcon));
    (ClockTabPanel.START_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(startIcon, (-80))));
    (ClockTabPanel.ADD_ICON = new ImageIcon(addIcon));
    (ClockTabPanel.ADD_ICON_HOVER = new ImageIcon(ImageUtil.alphaOffset(addIcon, 0.53)));
    (ClockTabPanel.LOOP_ICON = new ImageIcon(loopIcon));
    (ClockTabPanel.LOOP_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(loopIcon, (-80))));
    (ClockTabPanel.LOOP_SELECTED_ICON = new ImageIcon(loopSelectedIcon));
    (ClockTabPanel.LOOP_SELECTED_ICON_HOVER = new ImageIcon(ImageUtil.luminanceOffset(loopSelectedIcon, (-80))));
  }

  rebuild() {
    removeAll();
    this.clockPanels.clear();
    add(this.createHeaderPanel("Timers", "timer", false, (e) => this.clockManager.addTimer()));
    for (const timer of this.clockManager.getTimers())
    {
      let panel = new TimerPanel(this.clockManager, timer);
      this.clockPanels.add(panel);
      add(panel);
    }
    if (__isEmpty(this.clockManager.getTimers()))
    {
      add(this.createInfoPanel("Click the + button to add a timer."));
    }
    add(this.createHeaderPanel("Stopwatches", "stopwatch", true, (e) => this.clockManager.addStopwatch()));
    for (const stopwatch of this.clockManager.getStopwatches())
    {
      let panel = new StopwatchPanel(this.clockManager, stopwatch);
      this.clockPanels.add(panel);
      add(panel);
    }
    if (__isEmpty(this.clockManager.getStopwatches()))
    {
      add(this.createInfoPanel("Click the + button to add a stopwatch."));
    }
    revalidate();
  }

  createHeaderPanel(title, type, largePadding, actionListener) {
    let panel = new JPanel(new BorderLayout());
    panel.setBorder(new EmptyBorder((largePadding ? 11 : 0), 0, 0, 0));
    panel.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let headerLabel = new JLabel(title);
    headerLabel.setForeground(Color.WHITE);
    headerLabel.setFont(FontManager.getRunescapeSmallFont());
    panel.add(headerLabel, BorderLayout.CENTER);
    let addButton = new JButton(ClockTabPanel.ADD_ICON);
    addButton.setRolloverIcon(ClockTabPanel.ADD_ICON_HOVER);
    SwingUtil.removeButtonDecorations(addButton);
    addButton.setPreferredSize(new Dimension(14, 14));
    addButton.setToolTipText(("Add a " + type));
    addButton.addActionListener(actionListener);
    panel.add(addButton, BorderLayout.EAST);
    return panel;
  }

  createInfoPanel(text) {
    let panel = new JPanel(new BorderLayout());
    panel.setBorder(new EmptyBorder(7, 8, 6, 8));
    panel.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let infoLabel = new JShadowedLabel(text);
    infoLabel.setForeground(ColorScheme.LIGHT_GRAY_COLOR.darker());
    infoLabel.setFont(FontManager.getRunescapeSmallFont());
    panel.add(infoLabel);
    return panel;
  }

  getUpdateInterval() {
    return 1;
  }

  update() {
    for (const panel of this.clockPanels)
    {
      if (panel.getClock().isActive())
      {
        panel.updateDisplayInput();
      }
    }
  }

}

