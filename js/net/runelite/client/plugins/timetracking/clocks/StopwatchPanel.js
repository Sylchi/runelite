import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClockPanel } from './ClockPanel.js';
import { ClockTabPanel } from './ClockTabPanel.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { FontManager } from '../../../ui/FontManager.js';
import { SwingUtil } from '../../../util/SwingUtil.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { ClockManager } from './ClockManager.js';
import { Stopwatch } from './Stopwatch.js';

export class StopwatchPanel extends ClockPanel {
  static __f_LAP_DATA_COLOR_done = false;
  static get LAP_DATA_COLOR() {
    if (!StopwatchPanel.__f_LAP_DATA_COLOR_done) { StopwatchPanel.__f_LAP_DATA_COLOR_done = true; StopwatchPanel.__f_LAP_DATA_COLOR = ColorScheme.LIGHT_GRAY_COLOR.darker(); }
    return StopwatchPanel.__f_LAP_DATA_COLOR;
  }
  static set LAP_DATA_COLOR(v) { StopwatchPanel.__f_LAP_DATA_COLOR = v; StopwatchPanel.__f_LAP_DATA_COLOR_done = true; }
  lapsContainer;
  stopwatch;

  static __ctorParams = {
    2: [{ type: "ClockManager", ctor: () => ClockManager }, { type: "Stopwatch", ctor: () => Stopwatch }],
  };

  constructor(clockManager, stopwatch) {
    super(clockManager, this.stopwatch, "stopwatch", false);
    (this.stopwatch = stopwatch);
    (this.lapsContainer = new JPanel(new GridBagLayout()));
    this.lapsContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.rebuildLapList();
    contentContainer.add(this.lapsContainer);
    let lapButton = new JButton(ClockTabPanel.LAP_ICON);
    lapButton.setRolloverIcon(ClockTabPanel.LAP_ICON_HOVER);
    SwingUtil.removeButtonDecorations(lapButton);
    lapButton.setPreferredSize(new Dimension(16, 14));
    lapButton.setToolTipText("Add lap time");
    lapButton.addActionListener((e) => {
      stopwatch.lap();
      this.rebuildLapList();
      clockManager.saveStopwatches();
});
    leftActions.add(lapButton);
    let deleteButton = new JButton(ClockTabPanel.DELETE_ICON);
    deleteButton.setRolloverIcon(ClockTabPanel.DELETE_ICON_HOVER);
    SwingUtil.removeButtonDecorations(deleteButton);
    deleteButton.setPreferredSize(new Dimension(16, 14));
    deleteButton.setToolTipText("Delete stopwatch");
    deleteButton.addActionListener((e) => clockManager.removeStopwatch(stopwatch));
    rightActions.add(deleteButton);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StopwatchPanel.__clinitDone) return;
    StopwatchPanel.__clinitDone = true;
  }

  reset() {
    super.reset();
    this.rebuildLapList();
  }

  rebuildLapList() {
    this.lapsContainer.removeAll();
    let laps = this.stopwatch.getLaps();
    if (__isEmpty(laps))
    {
      this.lapsContainer.setBorder(null);
    }
    else
    {
      this.lapsContainer.setBorder(new EmptyBorder(5, 0, 0, 0));
      let c = new GridBagConstraints();
      (c.insets = new Insets(4, 5, 3, 5));
      (c.fill = GridBagConstraints.HORIZONTAL);
      (c.weightx = 1);
      (c.gridx = 0);
      (c.gridy = 0);
      let previousLap = 0;
      for (const lap of this.stopwatch.getLaps())
      {
        (c.gridx = 0);
        this.lapsContainer.add(this.createSmallLabel(("" + (c.gridy + 1))), c);
        (c.gridx = 1);
        this.lapsContainer.add(this.createSmallLabel(getFormattedDuration((lap - previousLap))), c);
        (c.gridx = 2);
        this.lapsContainer.add(this.createSmallLabel(getFormattedDuration(lap)), c);
        (previousLap = lap);
        (c.gridy++);
      }
    }
    this.lapsContainer.revalidate();
    this.lapsContainer.repaint();
  }

  createSmallLabel(text) {
    let label = new JLabel(text, SwingConstants.CENTER);
    label.setFont(FontManager.getRunescapeSmallFont());
    label.setForeground(StopwatchPanel.LAP_DATA_COLOR);
    return label;
  }

}

