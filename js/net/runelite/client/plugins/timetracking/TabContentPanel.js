import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { Locale } from '../../../../../../tools/runtime/java/util/Locale.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { TimeFormatMode } from './TimeFormatMode.js';

export class TabContentPanel extends JPanel {
  static __f_DATETIME_FORMATTER_24H_done = false;
  static get DATETIME_FORMATTER_24H() {
    if (!TabContentPanel.__f_DATETIME_FORMATTER_24H_done) { TabContentPanel.__f_DATETIME_FORMATTER_24H_done = true; TabContentPanel.__f_DATETIME_FORMATTER_24H = DateTimeFormatter.ofPattern("HH:mm"); }
    return TabContentPanel.__f_DATETIME_FORMATTER_24H;
  }
  static set DATETIME_FORMATTER_24H(v) { TabContentPanel.__f_DATETIME_FORMATTER_24H = v; TabContentPanel.__f_DATETIME_FORMATTER_24H_done = true; }
  static __f_DATETIME_FORMATTER_12H_done = false;
  static get DATETIME_FORMATTER_12H() {
    if (!TabContentPanel.__f_DATETIME_FORMATTER_12H_done) { TabContentPanel.__f_DATETIME_FORMATTER_12H_done = true; TabContentPanel.__f_DATETIME_FORMATTER_12H = DateTimeFormatter.ofPattern("h:mm a"); }
    return TabContentPanel.__f_DATETIME_FORMATTER_12H;
  }
  static set DATETIME_FORMATTER_12H(v) { TabContentPanel.__f_DATETIME_FORMATTER_12H = v; TabContentPanel.__f_DATETIME_FORMATTER_12H_done = true; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabContentPanel.__clinitDone) return;
    TabContentPanel.__clinitDone = true;
  }

  getUpdateInterval() {
  }

  update() {
  }

  static getFormattedEstimate(remainingSeconds, mode) {
    TabContentPanel.__clinit();
    let formatter = TabContentPanel.getDateTimeFormatter(mode);
    if ((formatter == null))
    {
      let sb = new StringBuilder("in ");
      let duration = (Math.trunc((remainingSeconds + 59) / 60));
      let minutes = (duration % 60);
      let hours = ((Math.trunc(duration / 60)) % 24);
      let days = (Math.trunc(duration / (60 * 24)));
      if ((days > 0))
      {
        sb.append(days).append("d ");
      }
      if ((hours > 0))
      {
        sb.append(hours).append("h ");
      }
      if ((minutes > 0))
      {
        sb.append(minutes).append("m ");
      }
      return sb.toString();
    }
    else
    {
      try {
        let sb = new StringBuilder();
        let endTime = LocalDateTime.now().plus(remainingSeconds, ChronoUnit.SECONDS);
        let currentTime = LocalDateTime.now();
        if ((endTime.getDayOfWeek() != currentTime.getDayOfWeek()))
        {
          sb.append(endTime.getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.getDefault())).append(32);
        }
        sb.append("at ");
        sb.append(formatter.format(endTime));
        return sb.toString();
      }
      catch (e)
      {
        TabContentPanel.log.warn("error formatting absolute time: now + {}", remainingSeconds, e);
        return "Invalid";
      }
    }
  }

  static getDateTimeFormatter(mode) {
    TabContentPanel.__clinit();
    switch (mode) {
      case (typeof ABSOLUTE_12H === 'undefined' ? null : ABSOLUTE_12H):
      case (typeof ABSOLUTE_24H === 'undefined' ? null : ABSOLUTE_24H):
      default:
    }
  }

}

