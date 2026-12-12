import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClockTabPanel } from './ClockTabPanel.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../../ui/ColorScheme.js';
import { FlatTextField } from '../../../ui/components/FlatTextField.js';
import { SwingUtil } from '../../../util/SwingUtil.js';
import { Exception } from '../../../../../../../tools/runtime/java/lang/Exception.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { Clock } from './Clock.js';
import { ClockManager } from './ClockManager.js';

export class ClockPanel extends JPanel {
  static __f_NAME_BOTTOM_BORDER_done = false;
  static get NAME_BOTTOM_BORDER() {
    if (!ClockPanel.__f_NAME_BOTTOM_BORDER_done) { ClockPanel.__f_NAME_BOTTOM_BORDER_done = true; ClockPanel.__f_NAME_BOTTOM_BORDER = new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 1, 0, ColorScheme.DARK_GRAY_COLOR), BorderFactory.createLineBorder(ColorScheme.DARKER_GRAY_COLOR)); }
    return ClockPanel.__f_NAME_BOTTOM_BORDER;
  }
  static set NAME_BOTTOM_BORDER(v) { ClockPanel.__f_NAME_BOTTOM_BORDER = v; ClockPanel.__f_NAME_BOTTOM_BORDER_done = true; }
  static __f_ACTIVE_CLOCK_COLOR_done = false;
  static get ACTIVE_CLOCK_COLOR() {
    if (!ClockPanel.__f_ACTIVE_CLOCK_COLOR_done) { ClockPanel.__f_ACTIVE_CLOCK_COLOR_done = true; ClockPanel.__f_ACTIVE_CLOCK_COLOR = ColorScheme.LIGHT_GRAY_COLOR.brighter(); }
    return ClockPanel.__f_ACTIVE_CLOCK_COLOR;
  }
  static set ACTIVE_CLOCK_COLOR(v) { ClockPanel.__f_ACTIVE_CLOCK_COLOR = v; ClockPanel.__f_ACTIVE_CLOCK_COLOR_done = true; }
  static __f_INACTIVE_CLOCK_COLOR_done = false;
  static get INACTIVE_CLOCK_COLOR() {
    if (!ClockPanel.__f_INACTIVE_CLOCK_COLOR_done) { ClockPanel.__f_INACTIVE_CLOCK_COLOR_done = true; ClockPanel.__f_INACTIVE_CLOCK_COLOR = ColorScheme.LIGHT_GRAY_COLOR.darker(); }
    return ClockPanel.__f_INACTIVE_CLOCK_COLOR;
  }
  static set INACTIVE_CLOCK_COLOR(v) { ClockPanel.__f_INACTIVE_CLOCK_COLOR = v; ClockPanel.__f_INACTIVE_CLOCK_COLOR_done = true; }
  static __f_INPUT_HMS_REGEX_done = false;
  static get INPUT_HMS_REGEX() {
    if (!ClockPanel.__f_INPUT_HMS_REGEX_done) { ClockPanel.__f_INPUT_HMS_REGEX_done = true; ClockPanel.__f_INPUT_HMS_REGEX = ".*[hms].*"; }
    return ClockPanel.__f_INPUT_HMS_REGEX;
  }
  static set INPUT_HMS_REGEX(v) { ClockPanel.__f_INPUT_HMS_REGEX = v; ClockPanel.__f_INPUT_HMS_REGEX_done = true; }
  static __f_WHITESPACE_REGEX_done = false;
  static get WHITESPACE_REGEX() {
    if (!ClockPanel.__f_WHITESPACE_REGEX_done) { ClockPanel.__f_WHITESPACE_REGEX_done = true; ClockPanel.__f_WHITESPACE_REGEX = "\\s+"; }
    return ClockPanel.__f_WHITESPACE_REGEX;
  }
  static set WHITESPACE_REGEX(v) { ClockPanel.__f_WHITESPACE_REGEX = v; ClockPanel.__f_WHITESPACE_REGEX_done = true; }
  contentContainer;
  leftActions;
  rightActions;
  nameInput;
  startPauseButton;
  displayInput;
  clock;
  clockType;
  editable;

  static __fieldAnns = {
    clock: { type: "Clock", anns: ["Getter"], ctor: () => Clock },
  };

  static __ctorParams = {
    4: [{ type: "ClockManager", ctor: () => ClockManager }, { type: "Clock", ctor: () => Clock }, { type: "String", ctor: () => String }, { type: "boolean" }],
  };

  constructor(clockManager, clock, clockType, editable) {
    super(...arguments);
    (this.clock = clock);
    (this.clockType = clockType);
    (this.editable = editable);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(3, 0, 0, 0));
    let nameWrapper = new JPanel(new BorderLayout());
    nameWrapper.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    nameWrapper.setBorder(ClockPanel.NAME_BOTTOM_BORDER);
    (this.nameInput = new FlatTextField());
    this.nameInput.setText(clock.getName());
    this.nameInput.setBorder(null);
    this.nameInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.nameInput.setPreferredSize(new Dimension(0, 24));
    this.nameInput.getTextField().setBorder(new EmptyBorder(0, 8, 0, 0));
    this.nameInput.addActionListener((e) => getParent().requestFocusInWindow());
    this.nameInput.getTextField().addFocusListener(new (class extends FocusListener { focusGained(e) {
      this.nameInput.getTextField().selectAll();
}
focusLost(e) {
      clock.setName(this.nameInput.getText());
      clockManager.saveToConfig();
}
 })());
    nameWrapper.add(this.nameInput, BorderLayout.CENTER);
    let mainContainer = new JPanel(new BorderLayout());
    mainContainer.setBorder(new EmptyBorder(5, 0, 0, 0));
    mainContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.contentContainer = new JPanel(new BorderLayout()));
    this.contentContainer.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.displayInput = new FlatTextField());
    this.displayInput.setEditable(editable);
    this.displayInput.setBorder(null);
    this.displayInput.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.displayInput.setPreferredSize(new Dimension(0, 24));
    this.displayInput.getTextField().setHorizontalAlignment(SwingConstants.CENTER);
    this.displayInput.addActionListener((e) => getParent().requestFocusInWindow());
    this.displayInput.getTextField().addFocusListener(new (class extends FocusListener { focusGained(e) {
      this.displayInput.getTextField().setForeground(ClockPanel.INACTIVE_CLOCK_COLOR);
      this.displayInput.getTextField().selectAll();
}
focusLost(e) {
      let duration = 0;
      try {
        (duration = ClockPanel.stringToSeconds(this.displayInput.getText()));
      }
      catch (ignored)
      {
      }
      clock.setDuration(Math.max(0, duration));
      clock.reset();
      clockManager.checkForWarnings();
      this.updateDisplayInput();
      this.updateActivityStatus();
      clockManager.saveTimers();
}
 })());
    this.updateDisplayInput();
    this.contentContainer.add(this.displayInput, BorderLayout.NORTH);
    let actionsBar = new JPanel(new BorderLayout());
    actionsBar.setBorder(new EmptyBorder(4, 0, 4, 0));
    actionsBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.leftActions = new JPanel(new FlowLayout(FlowLayout.LEFT, 6, 0)));
    this.leftActions.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    (this.startPauseButton = new JToggleButton(ClockTabPanel.START_ICON));
    this.startPauseButton.setRolloverIcon(ClockTabPanel.START_ICON_HOVER);
    this.startPauseButton.setSelectedIcon(ClockTabPanel.PAUSE_ICON);
    this.startPauseButton.setRolloverSelectedIcon(ClockTabPanel.PAUSE_ICON_HOVER);
    SwingUtil.removeButtonDecorations(this.startPauseButton);
    this.startPauseButton.setPreferredSize(new Dimension(16, 14));
    this.updateActivityStatus();
    this.startPauseButton.addActionListener((e) => {
      if ((!this.startPauseButton.isSelected()))
      {
        clock.pause();
      }
      else
      if ((!clock.start()))
      {
        return;
      }
      this.updateActivityStatus();
      clockManager.saveToConfig();
});
    let resetButton = new JButton(ClockTabPanel.RESET_ICON);
    resetButton.setRolloverIcon(ClockTabPanel.RESET_ICON_HOVER);
    SwingUtil.removeButtonDecorations(resetButton);
    resetButton.setPreferredSize(new Dimension(16, 14));
    resetButton.setToolTipText(("Reset " + clockType));
    resetButton.addActionListener((e) => {
      clock.reset();
      clockManager.checkForWarnings();
      this.reset();
      clockManager.saveToConfig();
});
    this.leftActions.add(this.startPauseButton);
    this.leftActions.add(resetButton);
    (this.rightActions = new JPanel(new FlowLayout(FlowLayout.RIGHT, 6, 0)));
    this.rightActions.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    actionsBar.add(this.leftActions, BorderLayout.WEST);
    actionsBar.add(this.rightActions, BorderLayout.EAST);
    mainContainer.add(this.contentContainer, BorderLayout.CENTER);
    mainContainer.add(actionsBar, BorderLayout.SOUTH);
    add(nameWrapper, BorderLayout.NORTH);
    add(mainContainer, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClockPanel.__clinitDone) return;
    ClockPanel.__clinitDone = true;
  }

  reset() {
    this.updateDisplayInput();
    this.updateActivityStatus();
  }

  updateDisplayInput() {
    if ((!this.displayInput.getTextField().hasFocus()))
    {
      this.displayInput.setText(ClockPanel.getFormattedDuration(this.clock.getDisplayTime()));
    }
  }

  updateActivityStatus() {
    let isActive = this.clock.isActive();
    this.displayInput.setEditable((this.editable && (!isActive)));
    this.displayInput.getTextField().setForeground(this.getColor());
    this.startPauseButton.setToolTipText((isActive ? ("Pause " + this.clockType) : ("Start " + this.clockType)));
    this.startPauseButton.setSelected(isActive);
    if (((this.editable && (this.clock.getDisplayTime() == 0)) && (!isActive)))
    {
      this.displayInput.getTextField().setForeground(ColorScheme.PROGRESS_ERROR_COLOR.darker());
    }
  }

  getColor() {
    return (this.clock.isActive() ? ClockPanel.ACTIVE_CLOCK_COLOR : ClockPanel.INACTIVE_CLOCK_COLOR);
  }

  static getFormattedDuration(duration) {
    ClockPanel.__clinit();
    let hours = (Math.trunc(duration / (60 * 60)));
    let mins = ((Math.trunc(duration / 60)) % 60);
    let seconds = (duration % 60);
    return String.format("%02d:%02d:%02d", hours, mins, seconds);
  }

  static stringToSeconds(time) {
    ClockPanel.__clinit();
    let duration = 0;
    if (time.matches(ClockPanel.INPUT_HMS_REGEX))
    {
      let textWithoutWhitespaces = time.replaceAll(ClockPanel.WHITESPACE_REGEX, "");
      (duration = (Math.trunc(Duration.parse(("PT" + textWithoutWhitespaces)).toMillis() / 1000)));
    }
    else
    {
      let parts = time.split(":");
      for (let i = (parts.length - 1), multiplier = 1; ((i >= 0) && (multiplier <= 3600)); (i--), (multiplier *= 60))
      {
        (duration += (Integer.parseInt(parts[i].trim()) * multiplier));
      }
    }
    return duration;
  }

}

