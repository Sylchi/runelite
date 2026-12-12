import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { Strings } from '../../../../tools/runtime/com/google/common/base/Strings.js';
import { Instant } from '../../../../tools/runtime/java/time/Instant.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { FatalErrorDialog } from './ui/FatalErrorDialog.js';
import { LinkBrowser } from './util/LinkBrowser.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class RuntimeConfig {
  props = Collections.emptyMap();
  sysProps = Collections.emptyMap();
  compilerControl;
  outageMessage;
  outageLinks;
  outageStart;
  outageEnd;
  ignoreDeadNpcs;
  forceDeadNpcs;
  resetDeadOnChangeNpcs;
  forceDeadAnimations;
  healthCheckDeadNpcs;
  outdatedClientVersions;
  outdatedPluginVersions;
  updateLauncherWinVers;
  updateRollout;

  getProps() {
    return this.props;
  }

  setProps(v) {
    this.props = v;
  }

  getSysProps() {
    return this.sysProps;
  }

  setSysProps(v) {
    this.sysProps = v;
  }

  getCompilerControl() {
    return this.compilerControl;
  }

  setCompilerControl(v) {
    this.compilerControl = v;
  }

  getOutageMessage() {
    return this.outageMessage;
  }

  setOutageMessage(v) {
    this.outageMessage = v;
  }

  getOutageLinks() {
    return this.outageLinks;
  }

  setOutageLinks(v) {
    this.outageLinks = v;
  }

  getOutageStart() {
    return this.outageStart;
  }

  setOutageStart(v) {
    this.outageStart = v;
  }

  getOutageEnd() {
    return this.outageEnd;
  }

  setOutageEnd(v) {
    this.outageEnd = v;
  }

  getIgnoreDeadNpcs() {
    return this.ignoreDeadNpcs;
  }

  setIgnoreDeadNpcs(v) {
    this.ignoreDeadNpcs = v;
  }

  getForceDeadNpcs() {
    return this.forceDeadNpcs;
  }

  setForceDeadNpcs(v) {
    this.forceDeadNpcs = v;
  }

  getResetDeadOnChangeNpcs() {
    return this.resetDeadOnChangeNpcs;
  }

  setResetDeadOnChangeNpcs(v) {
    this.resetDeadOnChangeNpcs = v;
  }

  getForceDeadAnimations() {
    return this.forceDeadAnimations;
  }

  setForceDeadAnimations(v) {
    this.forceDeadAnimations = v;
  }

  getHealthCheckDeadNpcs() {
    return this.healthCheckDeadNpcs;
  }

  setHealthCheckDeadNpcs(v) {
    this.healthCheckDeadNpcs = v;
  }

  getOutdatedClientVersions() {
    return this.outdatedClientVersions;
  }

  setOutdatedClientVersions(v) {
    this.outdatedClientVersions = v;
  }

  getOutdatedPluginVersions() {
    return this.outdatedPluginVersions;
  }

  setOutdatedPluginVersions(v) {
    this.outdatedPluginVersions = v;
  }

  getUpdateLauncherWinVers() {
    return this.updateLauncherWinVers;
  }

  setUpdateLauncherWinVers(v) {
    this.updateLauncherWinVers = v;
  }

  getUpdateRollout() {
    return this.updateRollout;
  }

  setUpdateRollout(v) {
    this.updateRollout = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuntimeConfig.__clinitDone) return;
    RuntimeConfig.__clinitDone = true;
  }

  showOutageMessage() {
    if (((Strings.isNullOrEmpty(getOutageMessage()) || ((this.outageStart != null) && Instant.now().isBefore(this.outageStart))) || ((this.outageEnd != null) && Instant.now().isAfter(this.outageEnd))))
    {
      return false;
    }
    SwingUtilities.invokeLater(() => {
      let fed = new FatalErrorDialog(getOutageMessage());
      if ((getOutageLinks() != null))
      {
        for (const e of getOutageLinks().entrySet())
        {
          fed.addButton(e.getKey(), () => LinkBrowser.browse(e.getValue()));
        }
      }
      else
      {
        fed.addButton("OSRS Twitter", () => LinkBrowser.browse(RuneLiteProperties.getOSRSTwitterLink()));
      }
      fed.open();
});
    return true;
  }

  refresh(config) {
    (this.ignoreDeadNpcs = config.ignoreDeadNpcs);
    (this.forceDeadNpcs = config.forceDeadNpcs);
    (this.resetDeadOnChangeNpcs = config.resetDeadOnChangeNpcs);
    (this.forceDeadAnimations = config.forceDeadAnimations);
    (this.healthCheckDeadNpcs = config.healthCheckDeadNpcs);
    (this.outdatedClientVersions = config.outdatedClientVersions);
    (this.outdatedPluginVersions = config.outdatedPluginVersions);
  }

}

