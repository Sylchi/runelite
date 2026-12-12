import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { InputStream } from '../../../../tools/runtime/java/io/InputStream.js';
import { Properties } from '../../../../tools/runtime/java/util/Properties.js';
import { Boolean } from '../../../../tools/runtime/java/lang/Boolean.js';
import { RuntimeException } from '../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../tools/runtime/java/lang/System.js';

export class RuneLiteProperties {
  static __f_RUNELITE_VERSION_done = false;
  static get RUNELITE_VERSION() {
    if (!RuneLiteProperties.__f_RUNELITE_VERSION_done) { RuneLiteProperties.__f_RUNELITE_VERSION_done = true; RuneLiteProperties.__f_RUNELITE_VERSION = "runelite.version"; }
    return RuneLiteProperties.__f_RUNELITE_VERSION;
  }
  static set RUNELITE_VERSION(v) { RuneLiteProperties.__f_RUNELITE_VERSION = v; RuneLiteProperties.__f_RUNELITE_VERSION_done = true; }
  static __f_RUNELITE_COMMIT_done = false;
  static get RUNELITE_COMMIT() {
    if (!RuneLiteProperties.__f_RUNELITE_COMMIT_done) { RuneLiteProperties.__f_RUNELITE_COMMIT_done = true; RuneLiteProperties.__f_RUNELITE_COMMIT = "runelite.commit"; }
    return RuneLiteProperties.__f_RUNELITE_COMMIT;
  }
  static set RUNELITE_COMMIT(v) { RuneLiteProperties.__f_RUNELITE_COMMIT = v; RuneLiteProperties.__f_RUNELITE_COMMIT_done = true; }
  static __f_RUNELITE_DIRTY_done = false;
  static get RUNELITE_DIRTY() {
    if (!RuneLiteProperties.__f_RUNELITE_DIRTY_done) { RuneLiteProperties.__f_RUNELITE_DIRTY_done = true; RuneLiteProperties.__f_RUNELITE_DIRTY = "runelite.dirty"; }
    return RuneLiteProperties.__f_RUNELITE_DIRTY;
  }
  static set RUNELITE_DIRTY(v) { RuneLiteProperties.__f_RUNELITE_DIRTY = v; RuneLiteProperties.__f_RUNELITE_DIRTY_done = true; }
  static __f_DISCORD_INVITE_done = false;
  static get DISCORD_INVITE() {
    if (!RuneLiteProperties.__f_DISCORD_INVITE_done) { RuneLiteProperties.__f_DISCORD_INVITE_done = true; RuneLiteProperties.__f_DISCORD_INVITE = "runelite.discord.invite"; }
    return RuneLiteProperties.__f_DISCORD_INVITE;
  }
  static set DISCORD_INVITE(v) { RuneLiteProperties.__f_DISCORD_INVITE = v; RuneLiteProperties.__f_DISCORD_INVITE_done = true; }
  static __f_LAUNCHER_VERSION_PROPERTY_done = false;
  static get LAUNCHER_VERSION_PROPERTY() {
    if (!RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY_done) { RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY_done = true; RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY = "runelite.launcher.version"; }
    return RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY;
  }
  static set LAUNCHER_VERSION_PROPERTY(v) { RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY = v; RuneLiteProperties.__f_LAUNCHER_VERSION_PROPERTY_done = true; }
  static __f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY_done = false;
  static get INSECURE_SKIP_TLS_VERIFICATION_PROPERTY() {
    if (!RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY_done) { RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY_done = true; RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY = "runelite.insecure-skip-tls-verification"; }
    return RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY;
  }
  static set INSECURE_SKIP_TLS_VERIFICATION_PROPERTY(v) { RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY = v; RuneLiteProperties.__f_INSECURE_SKIP_TLS_VERIFICATION_PROPERTY_done = true; }
  static __f_TROUBLESHOOTING_LINK_done = false;
  static get TROUBLESHOOTING_LINK() {
    if (!RuneLiteProperties.__f_TROUBLESHOOTING_LINK_done) { RuneLiteProperties.__f_TROUBLESHOOTING_LINK_done = true; RuneLiteProperties.__f_TROUBLESHOOTING_LINK = "runelite.wiki.troubleshooting.link"; }
    return RuneLiteProperties.__f_TROUBLESHOOTING_LINK;
  }
  static set TROUBLESHOOTING_LINK(v) { RuneLiteProperties.__f_TROUBLESHOOTING_LINK = v; RuneLiteProperties.__f_TROUBLESHOOTING_LINK_done = true; }
  static __f_BUILDING_LINK_done = false;
  static get BUILDING_LINK() {
    if (!RuneLiteProperties.__f_BUILDING_LINK_done) { RuneLiteProperties.__f_BUILDING_LINK_done = true; RuneLiteProperties.__f_BUILDING_LINK = "runelite.wiki.building.link"; }
    return RuneLiteProperties.__f_BUILDING_LINK;
  }
  static set BUILDING_LINK(v) { RuneLiteProperties.__f_BUILDING_LINK = v; RuneLiteProperties.__f_BUILDING_LINK_done = true; }
  static __f_DNS_CHANGE_LINK_done = false;
  static get DNS_CHANGE_LINK() {
    if (!RuneLiteProperties.__f_DNS_CHANGE_LINK_done) { RuneLiteProperties.__f_DNS_CHANGE_LINK_done = true; RuneLiteProperties.__f_DNS_CHANGE_LINK = "runelite.dnschange.link"; }
    return RuneLiteProperties.__f_DNS_CHANGE_LINK;
  }
  static set DNS_CHANGE_LINK(v) { RuneLiteProperties.__f_DNS_CHANGE_LINK = v; RuneLiteProperties.__f_DNS_CHANGE_LINK_done = true; }
  static __f_JAV_CONFIG_done = false;
  static get JAV_CONFIG() {
    if (!RuneLiteProperties.__f_JAV_CONFIG_done) { RuneLiteProperties.__f_JAV_CONFIG_done = true; RuneLiteProperties.__f_JAV_CONFIG = "runelite.jav_config"; }
    return RuneLiteProperties.__f_JAV_CONFIG;
  }
  static set JAV_CONFIG(v) { RuneLiteProperties.__f_JAV_CONFIG = v; RuneLiteProperties.__f_JAV_CONFIG_done = true; }
  static __f_JAV_CONFIG_BACKUP_done = false;
  static get JAV_CONFIG_BACKUP() {
    if (!RuneLiteProperties.__f_JAV_CONFIG_BACKUP_done) { RuneLiteProperties.__f_JAV_CONFIG_BACKUP_done = true; RuneLiteProperties.__f_JAV_CONFIG_BACKUP = "runelite.jav_config_backup"; }
    return RuneLiteProperties.__f_JAV_CONFIG_BACKUP;
  }
  static set JAV_CONFIG_BACKUP(v) { RuneLiteProperties.__f_JAV_CONFIG_BACKUP = v; RuneLiteProperties.__f_JAV_CONFIG_BACKUP_done = true; }
  static __f_PLUGINHUB_VERSION_done = false;
  static get PLUGINHUB_VERSION() {
    if (!RuneLiteProperties.__f_PLUGINHUB_VERSION_done) { RuneLiteProperties.__f_PLUGINHUB_VERSION_done = true; RuneLiteProperties.__f_PLUGINHUB_VERSION = "runelite.pluginhub.version"; }
    return RuneLiteProperties.__f_PLUGINHUB_VERSION;
  }
  static set PLUGINHUB_VERSION(v) { RuneLiteProperties.__f_PLUGINHUB_VERSION = v; RuneLiteProperties.__f_PLUGINHUB_VERSION_done = true; }
  static __f_API_BASE_done = false;
  static get API_BASE() {
    if (!RuneLiteProperties.__f_API_BASE_done) { RuneLiteProperties.__f_API_BASE_done = true; RuneLiteProperties.__f_API_BASE = "runelite.api.base"; }
    return RuneLiteProperties.__f_API_BASE;
  }
  static set API_BASE(v) { RuneLiteProperties.__f_API_BASE = v; RuneLiteProperties.__f_API_BASE_done = true; }
  static __f_RUNELITE_CONFIG_done = false;
  static get RUNELITE_CONFIG() {
    if (!RuneLiteProperties.__f_RUNELITE_CONFIG_done) { RuneLiteProperties.__f_RUNELITE_CONFIG_done = true; RuneLiteProperties.__f_RUNELITE_CONFIG = "runelite.config"; }
    return RuneLiteProperties.__f_RUNELITE_CONFIG;
  }
  static set RUNELITE_CONFIG(v) { RuneLiteProperties.__f_RUNELITE_CONFIG = v; RuneLiteProperties.__f_RUNELITE_CONFIG_done = true; }
  static __f_OSRS_TWITTER_LINK_done = false;
  static get OSRS_TWITTER_LINK() {
    if (!RuneLiteProperties.__f_OSRS_TWITTER_LINK_done) { RuneLiteProperties.__f_OSRS_TWITTER_LINK_done = true; RuneLiteProperties.__f_OSRS_TWITTER_LINK = "runelite.osrstwitter.link"; }
    return RuneLiteProperties.__f_OSRS_TWITTER_LINK;
  }
  static set OSRS_TWITTER_LINK(v) { RuneLiteProperties.__f_OSRS_TWITTER_LINK = v; RuneLiteProperties.__f_OSRS_TWITTER_LINK_done = true; }
  static __f_JAGEX_DOMAINBLOCK_done = false;
  static get JAGEX_DOMAINBLOCK() {
    if (!RuneLiteProperties.__f_JAGEX_DOMAINBLOCK_done) { RuneLiteProperties.__f_JAGEX_DOMAINBLOCK_done = true; RuneLiteProperties.__f_JAGEX_DOMAINBLOCK = "runelite.jagex.domainblock"; }
    return RuneLiteProperties.__f_JAGEX_DOMAINBLOCK;
  }
  static set JAGEX_DOMAINBLOCK(v) { RuneLiteProperties.__f_JAGEX_DOMAINBLOCK = v; RuneLiteProperties.__f_JAGEX_DOMAINBLOCK_done = true; }
  static __f_properties_done = false;
  static get properties() {
    if (!RuneLiteProperties.__f_properties_done) { RuneLiteProperties.__f_properties_done = true; RuneLiteProperties.__f_properties = new Properties(); }
    return RuneLiteProperties.__f_properties;
  }
  static set properties(v) { RuneLiteProperties.__f_properties = v; RuneLiteProperties.__f_properties_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteProperties.__clinitDone) return;
    RuneLiteProperties.__clinitDone = true;
    {
      const in_ = (RuneLiteProperties).class.getResourceAsStream("runelite.properties");
      try {
        RuneLiteProperties.properties.load(in_);
      }
      catch (ex)
      {
        throw new RuntimeException(ex);
      }
      finally
      {
        in_.close();
      }
    }
  }

  static getVersion() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.RUNELITE_VERSION);
  }

  static getCommit() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.RUNELITE_COMMIT);
  }

  static isDirty() {
    RuneLiteProperties.__clinit();
    return Boolean.parseBoolean(RuneLiteProperties.properties.getProperty(RuneLiteProperties.RUNELITE_DIRTY));
  }

  static getDiscordInvite() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.DISCORD_INVITE);
  }

  static getLauncherVersion() {
    RuneLiteProperties.__clinit();
    return System.getProperty(RuneLiteProperties.LAUNCHER_VERSION_PROPERTY);
  }

  static isInsecureSkipTlsVerification() {
    RuneLiteProperties.__clinit();
    return Boolean.getBoolean(RuneLiteProperties.INSECURE_SKIP_TLS_VERIFICATION_PROPERTY);
  }

  static getTroubleshootingLink() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.TROUBLESHOOTING_LINK);
  }

  static getBuildingLink() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.BUILDING_LINK);
  }

  static getDNSChangeLink() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.DNS_CHANGE_LINK);
  }

  static getJavConfig() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.JAV_CONFIG);
  }

  static getJavConfigBackup() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.JAV_CONFIG_BACKUP);
  }

  static getPluginHubVersion() {
    RuneLiteProperties.__clinit();
    return System.getProperty(RuneLiteProperties.PLUGINHUB_VERSION, RuneLiteProperties.properties.getProperty(RuneLiteProperties.PLUGINHUB_VERSION));
  }

  static getApiBase() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.API_BASE);
  }

  static getRuneLiteConfig() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.RUNELITE_CONFIG);
  }

  static getOSRSTwitterLink() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.OSRS_TWITTER_LINK);
  }

  static getJagexBlockedDomains() {
    RuneLiteProperties.__clinit();
    return RuneLiteProperties.properties.getProperty(RuneLiteProperties.JAGEX_DOMAINBLOCK).split(",");
  }

}

