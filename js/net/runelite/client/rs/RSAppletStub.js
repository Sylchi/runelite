import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClientConfiguration } from '../../api/ClientConfiguration.js';
import { RuntimeConfig } from '../RuntimeConfig.js';
import { RuntimeConfigLoader } from '../RuntimeConfigLoader.js';
import { FatalErrorDialog } from '../ui/FatalErrorDialog.js';
import { LinkBrowser } from '../util/LinkBrowser.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { RSConfig } from './RSConfig.js';

export class RSAppletStub {
  config;
  runtimeConfigLoader;

  static __clinitDone = false;
  static __clinit() {
    if (RSAppletStub.__clinitDone) return;
    RSAppletStub.__clinitDone = true;
  }

  getCodeBase() {
    try {
      return new URL(this.config.getCodeBase());
    }
    catch (ex)
    {
      return null;
    }
  }

  getParameter(name) {
    return this.config.getAppletProperties().get_(name);
  }

  onError(code) {
    try {
      let rtc = this.runtimeConfigLoader.get_();
      if (rtc.showOutageMessage())
      {
        return;
      }
    }
    catch (e)
    {
    }
    if (__eq(code, "error_game_js5connect"))
    {
      SwingUtilities.invokeLater(() => new FatalErrorDialog("RuneLite is unable to connect to the RuneScape update server. RuneScape might be offline for an update, check the game status page. If the game is online, then either a firewall is blocking RuneLite, or you don't have internet access.").setTitle("RuneLite", "Unable to connect to update server").addButton("Game Status", () => LinkBrowser.browse("https://secure.runescape.com/m=news/game-status-information-centre?oldschool=1")).open());
    }
    else
    if (__eq(code, "error_game_js5io"))
    {
      SwingUtilities.invokeLater(() => new FatalErrorDialog("OldSchool RuneScape is unable to retrieve updates from its update server. This is likely due to a firewall blocking the RuneScape server. Try disabling your firewall, or use a different network.").setTitle("RuneLite", "Unable to connect to update server").addHelpButtons().open());
    }
    else
    if (__eq(code, "error_game_crash"))
    {
      SwingUtilities.invokeLater(() => new FatalErrorDialog("OldSchool RuneScape has crashed. Crashes are most commonly caused by plugin hub plugins, but can also be caused by RuneLite or Jagex client bugs. If you receive this message commonly, try playing in safe mode to eliminate the potential of plugins causing the crash. The client log file will contain additional information about the crash.").setTitle("RuneLite", "OldSchool RuneScape has crashed").addHelpButtons().open());
    }
    else
    {
      SwingUtilities.invokeLater(() => new FatalErrorDialog(("OldSchool RuneScape has crashed with the message: " + code)).setTitle("RuneLite", "OldSchool RuneScape has crashed").addHelpButtons().open());
    }
  }

}

