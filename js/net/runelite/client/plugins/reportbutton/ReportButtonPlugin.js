import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ReportButtonConfig } from './ReportButtonConfig.js';
import { TimeFormat } from './TimeFormat.js';
import { TimeStyle } from './TimeStyle.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../tools/runtime/java/lang/Long.js';

export class ReportButtonPlugin extends Plugin {
  static __f_UTC_done = false;
  static get UTC() {
    if (!ReportButtonPlugin.__f_UTC_done) { ReportButtonPlugin.__f_UTC_done = true; ReportButtonPlugin.__f_UTC = ZoneId.of_("UTC"); }
    return ReportButtonPlugin.__f_UTC;
  }
  static set UTC(v) { ReportButtonPlugin.__f_UTC = v; ReportButtonPlugin.__f_UTC_done = true; }
  static __f_JAGEX_done = false;
  static get JAGEX() {
    if (!ReportButtonPlugin.__f_JAGEX_done) { ReportButtonPlugin.__f_JAGEX_done = true; ReportButtonPlugin.__f_JAGEX = ZoneId.of_("Europe/London"); }
    return ReportButtonPlugin.__f_JAGEX;
  }
  static set JAGEX(v) { ReportButtonPlugin.__f_JAGEX = v; ReportButtonPlugin.__f_JAGEX_done = true; }
  static __f_DATE_FORMAT_done = false;
  static get DATE_FORMAT() {
    if (!ReportButtonPlugin.__f_DATE_FORMAT_done) { ReportButtonPlugin.__f_DATE_FORMAT_done = true; ReportButtonPlugin.__f_DATE_FORMAT = new SimpleDateFormat("MMM. dd, yyyy"); }
    return ReportButtonPlugin.__f_DATE_FORMAT;
  }
  static set DATE_FORMAT(v) { ReportButtonPlugin.__f_DATE_FORMAT = v; ReportButtonPlugin.__f_DATE_FORMAT_done = true; }
  timeFormat;
  loginTime;
  ticksSinceLogin = 0;
  ready;
  client;
  clientThread;
  config;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "ReportButtonConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ReportButtonPlugin.__clinitDone) return;
    ReportButtonPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((ReportButtonConfig).class);
  }

  startUp() {
    this.clientThread.invoke(__mref(this, "updateReportButtonTime"));
    this.updateTimeFormat();
  }

  shutDown() {
    this.clientThread.invoke(() => {
      let reportButton = this.client.getWidget(InterfaceID.Chatbox.REPORTABUSE_TEXT1);
      if ((reportButton != null))
      {
        reportButton.setText("Report");
      }
});
  }

  onGameStateChanged(event) {
    let state = event.getGameState();
    switch (state) {
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  onGameTick(tick) {
    (this.ticksSinceLogin++);
    if ((this.config.time() == TimeStyle.GAME_TICKS))
    {
      this.updateReportButtonTime();
    }
  }

  onConfigChanged(event) {
    if ((__eq(event.getGroup(), "reportButton") && __eq(event.getKey(), "switchTimeFormat")))
    {
      this.updateTimeFormat();
    }
  }

  updateSchedule() {
    this.updateReportButtonTime();
  }

  updateReportButtonTime() {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    let reportButton = this.client.getWidget(InterfaceID.Chatbox.REPORTABUSE_TEXT1);
    if ((reportButton == null))
    {
      return;
    }
    switch (this.config.time()) {
      case (typeof UTC === 'undefined' ? null : UTC):
      case (typeof JAGEX === 'undefined' ? null : JAGEX):
      case (typeof LOCAL_TIME === 'undefined' ? null : LOCAL_TIME):
      case (typeof LOGIN_TIME === 'undefined' ? null : LOGIN_TIME):
      case (typeof IDLE_TIME === 'undefined' ? null : IDLE_TIME):
      case (typeof DATE === 'undefined' ? null : DATE):
      case (typeof GAME_TICKS === 'undefined' ? null : GAME_TICKS):
    }
  }

  getIdleTime() {
    let lastActivity = Long.min(this.client.getMouseIdleTicks(), this.client.getKeyboardIdleTicks());
    return DurationFormatUtils.formatDuration((lastActivity * Constants.CLIENT_TICK_LENGTH), "mm:ss");
  }

  getLoginTime() {
    if ((this.loginTime == null))
    {
      return "Report";
    }
    let duration = Duration.between(this.loginTime, Instant.now());
    let time = LocalTime.ofSecondOfDay(duration.getSeconds());
    return time.format(DateTimeFormatter.ofPattern("HH:mm:ss"));
  }

  getGameTicks() {
    return Integer.toString(this.ticksSinceLogin);
  }

  getLocalTime() {
    return LocalTime.now().format(this.timeFormat);
  }

  getUTCTime() {
    let time = LocalTime.now(ReportButtonPlugin.UTC);
    return time.format(this.timeFormat);
  }

  getJagexTime() {
    let time = LocalTime.now(ReportButtonPlugin.JAGEX);
    return time.format(this.timeFormat);
  }

  static getDate() {
    ReportButtonPlugin.__clinit();
    return ReportButtonPlugin.DATE_FORMAT.format(new Date());
  }

  updateTimeFormat() {
    if ((this.config.switchTimeFormat() == TimeFormat.TIME_24H))
    {
      (this.timeFormat = DateTimeFormatter.ofPattern("HH:mm:ss"));
    }
    else
    {
      (this.timeFormat = DateTimeFormatter.ofLocalizedTime(FormatStyle.MEDIUM));
    }
  }

}

