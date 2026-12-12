import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClockPanel } from './ClockPanel.js';
import { ClockTabPanel } from './ClockTabPanel.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { SwingUtil } from '../../../util/SwingUtil.js';
import { ClockManager } from './ClockManager.js';
import { Timer } from './Timer.js';

export class TimerPanel extends ClockPanel {
  static __f_WARNING_COLOR_done = false;
  static get WARNING_COLOR() {
    if (!TimerPanel.__f_WARNING_COLOR_done) { TimerPanel.__f_WARNING_COLOR_done = true; TimerPanel.__f_WARNING_COLOR = ColorScheme.BRAND_ORANGE; }
    return TimerPanel.__f_WARNING_COLOR;
  }
  static set WARNING_COLOR(v) { TimerPanel.__f_WARNING_COLOR = v; TimerPanel.__f_WARNING_COLOR_done = true; }

  static __ctorParams = {
    2: [{ type: "ClockManager", ctor: () => ClockManager }, { type: "Timer", ctor: () => Timer }],
  };

  constructor(clockManager, timer) {
    super(clockManager, timer, "timer", true);
    let loopButton = new JToggleButton(ClockTabPanel.LOOP_ICON);
    loopButton.setRolloverIcon(ClockTabPanel.LOOP_ICON_HOVER);
    loopButton.setSelectedIcon(ClockTabPanel.LOOP_SELECTED_ICON);
    loopButton.setRolloverSelectedIcon(ClockTabPanel.LOOP_SELECTED_ICON_HOVER);
    SwingUtil.removeButtonDecorations(loopButton);
    loopButton.setPreferredSize(new Dimension(16, 14));
    loopButton.setToolTipText("Loop timer");
    loopButton.addActionListener((e) => timer.setLoop((!timer.isLoop())));
    loopButton.setSelected(timer.isLoop());
    leftActions.add(loopButton);
    let deleteButton = new JButton(ClockTabPanel.DELETE_ICON);
    SwingUtil.removeButtonDecorations(deleteButton);
    deleteButton.setRolloverIcon(ClockTabPanel.DELETE_ICON_HOVER);
    deleteButton.setPreferredSize(new Dimension(16, 14));
    deleteButton.setToolTipText("Delete timer");
    deleteButton.addActionListener((e) => clockManager.removeTimer(timer));
    rightActions.add(deleteButton);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimerPanel.__clinitDone) return;
    TimerPanel.__clinitDone = true;
  }

  updateDisplayInput() {
    super.updateDisplayInput();
    let timer = getClock();
    if (timer.isWarning())
    {
      displayInput.getTextField().setForeground(this.getColor());
    }
  }

  getColor() {
    let timer = getClock();
    let warningColor = (timer.isActive() ? TimerPanel.WARNING_COLOR : TimerPanel.WARNING_COLOR.darker());
    return (timer.isWarning() ? warningColor : super.getColor());
  }

}

