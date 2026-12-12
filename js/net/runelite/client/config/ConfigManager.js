import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConfigData } from './ConfigData.js';
import { ConfigDescriptor } from './ConfigDescriptor.js';
import { ConfigInvocationHandler } from './ConfigInvocationHandler.js';
import { ConfigItemDescriptor } from './ConfigItemDescriptor.js';
import { ConfigSectionDescriptor } from './ConfigSectionDescriptor.js';
import { Keybind } from './Keybind.js';
import { ModifierlessKeybind } from './ModifierlessKeybind.js';
import { ProfileManager } from './ProfileManager.js';
import { RuneScapeProfile } from './RuneScapeProfile.js';
import { RuneScapeProfileType } from './RuneScapeProfileType.js';
import { MoreObjects } from '../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Duration } from '../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { WeakHashMap } from '../../../../../tools/runtime/java/util/WeakHashMap.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../api/Client.js';
import { Player } from '../../api/Player.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { AccountHashChanged } from '../../api/events/AccountHashChanged.js';
import { PlayerChanged } from '../../api/events/PlayerChanged.js';
import { WorldChanged } from '../../api/events/WorldChanged.js';
import { RuneLite } from '../RuneLite.js';
import { AccountSession } from '../account/AccountSession.js';
import { SessionManager } from '../account/SessionManager.js';
import { EventBus } from '../eventbus/EventBus.js';
import { ClientShutdown } from '../events/ClientShutdown.js';
import { ConfigChanged } from '../events/ConfigChanged.js';
import { ConfigSync } from '../events/ConfigSync.js';
import { ProfileChanged } from '../events/ProfileChanged.js';
import { RuneScapeProfileChanged } from '../events/RuneScapeProfileChanged.js';
import { SessionClose } from '../events/SessionClose.js';
import { SessionOpen } from '../events/SessionOpen.js';
import { ColorUtil } from '../util/ColorUtil.js';
import { RunnableExceptionLogger } from '../util/RunnableExceptionLogger.js';
import { Boolean } from '../../../../../tools/runtime/java/lang/Boolean.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';
import { Double } from '../../../../../tools/runtime/java/lang/Double.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { Config } from './Config.js';
import { ConfigClient } from './ConfigClient.js';
import { ConfigProfile } from './ConfigProfile.js';
import { Serializer } from './Serializer.js';

export class ConfigManager {
  static __f_RSPROFILE_GROUP_done = false;
  static get RSPROFILE_GROUP() {
    if (!ConfigManager.__f_RSPROFILE_GROUP_done) { ConfigManager.__f_RSPROFILE_GROUP_done = true; ConfigManager.__f_RSPROFILE_GROUP = "rsprofile"; }
    return ConfigManager.__f_RSPROFILE_GROUP;
  }
  static set RSPROFILE_GROUP(v) { ConfigManager.__f_RSPROFILE_GROUP = v; ConfigManager.__f_RSPROFILE_GROUP_done = true; }
  static __f_RSPROFILE_DISPLAY_NAME_done = false;
  static get RSPROFILE_DISPLAY_NAME() {
    if (!ConfigManager.__f_RSPROFILE_DISPLAY_NAME_done) { ConfigManager.__f_RSPROFILE_DISPLAY_NAME_done = true; ConfigManager.__f_RSPROFILE_DISPLAY_NAME = "displayName"; }
    return ConfigManager.__f_RSPROFILE_DISPLAY_NAME;
  }
  static set RSPROFILE_DISPLAY_NAME(v) { ConfigManager.__f_RSPROFILE_DISPLAY_NAME = v; ConfigManager.__f_RSPROFILE_DISPLAY_NAME_done = true; }
  static __f_RSPROFILE_TYPE_done = false;
  static get RSPROFILE_TYPE() {
    if (!ConfigManager.__f_RSPROFILE_TYPE_done) { ConfigManager.__f_RSPROFILE_TYPE_done = true; ConfigManager.__f_RSPROFILE_TYPE = "type"; }
    return ConfigManager.__f_RSPROFILE_TYPE;
  }
  static set RSPROFILE_TYPE(v) { ConfigManager.__f_RSPROFILE_TYPE = v; ConfigManager.__f_RSPROFILE_TYPE_done = true; }
  static __f_RSPROFILE_ACCOUNT_HASH_done = false;
  static get RSPROFILE_ACCOUNT_HASH() {
    if (!ConfigManager.__f_RSPROFILE_ACCOUNT_HASH_done) { ConfigManager.__f_RSPROFILE_ACCOUNT_HASH_done = true; ConfigManager.__f_RSPROFILE_ACCOUNT_HASH = "accountHash"; }
    return ConfigManager.__f_RSPROFILE_ACCOUNT_HASH;
  }
  static set RSPROFILE_ACCOUNT_HASH(v) { ConfigManager.__f_RSPROFILE_ACCOUNT_HASH = v; ConfigManager.__f_RSPROFILE_ACCOUNT_HASH_done = true; }
  static __f_RSPROFILE_ID_done = false;
  static get RSPROFILE_ID() {
    if (!ConfigManager.__f_RSPROFILE_ID_done) { ConfigManager.__f_RSPROFILE_ID_done = true; ConfigManager.__f_RSPROFILE_ID = (-1); }
    return ConfigManager.__f_RSPROFILE_ID;
  }
  static set RSPROFILE_ID(v) { ConfigManager.__f_RSPROFILE_ID = v; ConfigManager.__f_RSPROFILE_ID_done = true; }
  static __f_RSPROFILE_NAME_done = false;
  static get RSPROFILE_NAME() {
    if (!ConfigManager.__f_RSPROFILE_NAME_done) { ConfigManager.__f_RSPROFILE_NAME_done = true; ConfigManager.__f_RSPROFILE_NAME = "$rsprofile"; }
    return ConfigManager.__f_RSPROFILE_NAME;
  }
  static set RSPROFILE_NAME(v) { ConfigManager.__f_RSPROFILE_NAME = v; ConfigManager.__f_RSPROFILE_NAME_done = true; }
  static __f_KEY_SPLITTER_GROUP_done = false;
  static get KEY_SPLITTER_GROUP() {
    if (!ConfigManager.__f_KEY_SPLITTER_GROUP_done) { ConfigManager.__f_KEY_SPLITTER_GROUP_done = true; ConfigManager.__f_KEY_SPLITTER_GROUP = 0; }
    return ConfigManager.__f_KEY_SPLITTER_GROUP;
  }
  static set KEY_SPLITTER_GROUP(v) { ConfigManager.__f_KEY_SPLITTER_GROUP = v; ConfigManager.__f_KEY_SPLITTER_GROUP_done = true; }
  static __f_KEY_SPLITTER_PROFILE_done = false;
  static get KEY_SPLITTER_PROFILE() {
    if (!ConfigManager.__f_KEY_SPLITTER_PROFILE_done) { ConfigManager.__f_KEY_SPLITTER_PROFILE_done = true; ConfigManager.__f_KEY_SPLITTER_PROFILE = 1; }
    return ConfigManager.__f_KEY_SPLITTER_PROFILE;
  }
  static set KEY_SPLITTER_PROFILE(v) { ConfigManager.__f_KEY_SPLITTER_PROFILE = v; ConfigManager.__f_KEY_SPLITTER_PROFILE_done = true; }
  static __f_KEY_SPLITTER_KEY_done = false;
  static get KEY_SPLITTER_KEY() {
    if (!ConfigManager.__f_KEY_SPLITTER_KEY_done) { ConfigManager.__f_KEY_SPLITTER_KEY_done = true; ConfigManager.__f_KEY_SPLITTER_KEY = 2; }
    return ConfigManager.__f_KEY_SPLITTER_KEY;
  }
  static set KEY_SPLITTER_KEY(v) { ConfigManager.__f_KEY_SPLITTER_KEY = v; ConfigManager.__f_KEY_SPLITTER_KEY_done = true; }
  configProfileName;
  executor;
  eventBus;
  client;
  gson;
  configClient;
  profileManager;
  sessionManager;
  handler = new ConfigInvocationHandler(this);
  profile;
  rsProfile;
  configProfile;
  rsProfileConfigProfile;
  rsProfileKey;
  serializers = Collections.synchronizedMap(new WeakHashMap());

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    configProfileName: { type: "String", anns: ["Nullable"], ctor: () => String },
    configClient: { type: "ConfigClient", anns: ["Nonnull"], ctor: () => ConfigClient },
    profile: { type: "ConfigProfile", anns: ["Getter"], ctor: () => ConfigProfile },
    rsProfileKey: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __ctorParams = {
    8: [{ type: "String", ctor: () => String }, { type: "ScheduledExecutorService" }, { type: "EventBus", ctor: () => EventBus }, { type: "Client" }, { type: "Gson" }, { type: "ConfigClient", ctor: () => ConfigClient }, { type: "ProfileManager", ctor: () => ProfileManager }, { type: "SessionManager", ctor: () => SessionManager }],
  };

  constructor(profile, scheduledExecutorService, eventBus, client, gson, configClient, profileManager, sessionManager) {
    (this.configProfileName = profile);
    (this.executor = scheduledExecutorService);
    (this.eventBus = eventBus);
    (this.client = client);
    (this.gson = gson);
    (this.configClient = configClient);
    (this.profileManager = profileManager);
    (this.sessionManager = sessionManager);
    scheduledExecutorService.scheduleWithFixedDelay(RunnableExceptionLogger.wrap(__mref(this, "sendConfig")), (30 + ((((5 * 60) * Math.random())) | 0)), (5 * 60), TimeUnit.SECONDS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConfigManager.__clinitDone) return;
    ConfigManager.__clinitDone = true;
  }

  switchProfile(newProfile) {
    if ((newProfile.getId() == profile.getId()))
    {
      ConfigManager.log.warn("switching to already-active profile!");
      return;
    }
    this.sendConfig();
    ConfigManager.log.info("Switching profile to: {} ({})", newProfile.getName(), newProfile.getId());
    if (((this.sessionManager.getAccountSession() != null) && newProfile.isSync()))
    {
      {
        const lock = this.profileManager.lock();
        try {
          let profile = lock.findProfile(newProfile.getId());
          if ((profile == null))
          {
            ConfigManager.log.warn("lost profile while switching!");
            return;
          }
          let profiles = this.configClient.profiles();
          if ((profiles != null))
          {
            this.syncRemote(lock, profile, profiles);
          }
        }
        catch (ex)
        {
          ConfigManager.log.error("error fetching remote profile", ex);
        }
        finally
        {
          lock.close();
        }
      }
    }
    let newData = new ConfigData(ProfileManager.profileConfigFile(newProfile));
    let allKeys = new HashSet(newData.keySet());
    let oldData;
    {
      this.handler.invalidate();
      (oldData = this.configProfile);
      (profile = newProfile);
      (this.configProfile = newData);
    }
    allKeys.addAll(oldData.keySet());
    for (const wholeKey of allKeys)
    {
      let split = ConfigManager.splitKey(wholeKey);
      if ((split == null))
      {
        continue;
      }
      let groupName = split[ConfigManager.KEY_SPLITTER_GROUP];
      let profile = split[ConfigManager.KEY_SPLITTER_PROFILE];
      let key = split[ConfigManager.KEY_SPLITTER_KEY];
      let oldValue = oldData.getProperty(wholeKey);
      let newValue = newData.getProperty(wholeKey);
      if (__eq(Objects, oldValue, newValue))
      {
        continue;
      }
      ConfigManager.log.debug("Loading configuration value {}: {}", wholeKey, newValue);
      let configChanged = new ConfigChanged();
      configChanged.setGroup(groupName);
      configChanged.setProfile(profile);
      configChanged.setKey(key);
      configChanged.setOldValue(oldValue);
      configChanged.setNewValue(newValue);
      this.eventBus.post(configChanged);
    }
    this.eventBus.post(new ProfileChanged());
  }

  getRSProfileKey() {
    return this.rsProfileKey;
  }

  onSessionOpen(sessionOpen) {
    let session = this.sessionManager.getAccountSession();
    this.configClient.setUuid(session.getUuid());
    try {
      let profiles = this.configClient.profiles();
      if ((profiles != null))
      {
        this.mergeRemoteProfiles(profiles);
      }
    }
    catch (e)
    {
      ConfigManager.log.error("error syncing remote profiles", e);
    }
    let patch = ConfigManager.buildConfigPatch(this.rsProfile.getName(), this.rsProfileConfigProfile.get_());
    this.configClient.patch(patch, this.rsProfile.getId());
    ConfigManager.log.debug("patched remote {}", ConfigManager.RSPROFILE_NAME);
  }

  onSessionClose(sessionClose) {
    this.configClient.setUuid(null);
    {
      const lock = this.profileManager.lock();
      try {
        (this.profile = ConfigManager.updateProfile(lock, this.profile));
        (this.rsProfile = ConfigManager.updateProfile(lock, this.rsProfile));
        lock.getProfiles().removeIf((p) => (((p != this.profile) && (!p.isInternal())) && p.isSync()));
        if (this.profile.isSync())
        {
          ConfigManager.log.info("Active remote profile '{}' lost due to session close, converting to a local profile.", this.profile.getName());
          this.profile.setSync(false);
          this.profile.setRev((-1));
        }
        lock.dirty();
      }
      finally
      {
        lock.close();
      }
    }
  }

  toggleSync(profile, sync) {
    ConfigManager.log.debug("Setting sync for {}: {}", profile.getName(), sync);
    this.sendConfig();
    {
      const lock = this.profileManager.lock();
      try {
        (profile = lock.findProfile(profile.getId()));
        if (((profile == null) || (profile.isSync() == sync)))
        {
          return;
        }
        profile.setSync(sync);
        lock.dirty();
        if (sync)
        {
          let from = ProfileManager.profileConfigFile(profile);
          let data = new ConfigData(from);
          let patch = ConfigManager.buildConfigPatch(profile.getName(), data.get_());
          this.configClient.patch(patch, profile.getId());
        }
        else
        {
          this.configClient.delete_(profile.getId());
        }
      }
      finally
      {
        lock.close();
      }
    }
  }

  renameProfile(profile, name) {
    if ((profile.isSync() && (this.sessionManager.getAccountSession() != null)))
    {
      this.configClient.rename(profile.getId(), name);
    }
  }

  migrate() {
    {
      const lock = this.profileManager.lock();
      try {
        let profiles = lock.getProfiles();
        let configFile = new File(RuneLite.RUNELITE_DIR, "settings.properties");
        if ((__isEmpty(profiles) && configFile.exists()))
        {
          let targetProfileName = "default";
          ConfigManager.log.info("Performing migration of config from {} to profile '{}'", configFile.getName(), targetProfileName);
          let targetProfile = lock.createProfile(targetProfileName);
          profiles.forEach((p) => p.setActive(false));
          targetProfile.setActive(true);
          if ((this.rsProfile == null))
          {
            (this.rsProfile = lock.findProfile(ConfigManager.RSPROFILE_NAME));
            if ((this.rsProfile == null))
            {
              (this.rsProfile = lock.createProfile(ConfigManager.RSPROFILE_NAME, ConfigManager.RSPROFILE_ID));
            }
            this.rsProfile.setSync(true);
          }
          if ((this.rsProfileConfigProfile == null))
          {
            (this.rsProfileConfigProfile = new ConfigData(ProfileManager.profileConfigFile(this.rsProfile)));
          }
          this.importAndMigrate(lock, configFile, targetProfile);
        }
      }
      finally
      {
        lock.close();
      }
    }
  }

  importAndMigrate(lock, from, targetProfile) {
    let migratingData = new ConfigData(from);
    let configData = new ConfigData(ProfileManager.profileConfigFile(targetProfile));
    ConfigManager.log.debug("Importing profile from {}", from);
    let rsProfileKeys = new HashSet();
    let rsProfileEntries = new ArrayList();
    let keys = 0;
    for (const entry of migratingData.get_().entrySet())
    {
      let split = ConfigManager.splitKey(entry.getKey());
      if ((split == null))
      {
        continue;
      }
      let profile = split[ConfigManager.KEY_SPLITTER_PROFILE];
      if ((profile != null))
      {
        rsProfileKeys.add(profile);
        rsProfileEntries.add(entry);
      }
      else
      {
        configData.setProperty(entry.getKey(), entry.getValue());
        (keys++);
      }
    }
    if ((rsProfileKeys.size() > 0))
    {
      let oldToNewRSProfile = new HashMap();
      let existingProfiles = this.getRSProfiles();
      for (const oldKey of rsProfileKeys)
      {
        try {
          let strHash = migratingData.getProperty(ConfigManager.getWholeKey(ConfigManager.RSPROFILE_GROUP, oldKey, ConfigManager.RSPROFILE_ACCOUNT_HASH));
          let strType = migratingData.getProperty(ConfigManager.getWholeKey(ConfigManager.RSPROFILE_GROUP, oldKey, ConfigManager.RSPROFILE_TYPE));
          if (((!Strings.isNullOrEmpty(strHash)) && (!Strings.isNullOrEmpty(strType))))
          {
            let accHash = Long.parseLong(strHash);
            let type = RuneScapeProfileType.valueOf(strType);
            let newProfile = this.findRSProfile(existingProfiles, accHash, type, null, true);
            if ((newProfile != null))
            {
              existingProfiles.add(newProfile);
              oldToNewRSProfile.put(oldKey, newProfile.getKey());
              ConfigManager.log.info("importing rsprofile \"{}\" as \"{}\"", oldKey, newProfile.getKey());
              continue;
            }
          }
          ConfigManager.log.info("not importing rsprofile key \"{}\" (hash={} type={})", oldKey, strHash, strType);
        }
        catch (e)
        {
          ConfigManager.log.info("failed to unmarshal imported rsprofile data for key \"{}\"", oldKey, e);
        }
      }
      for (const entry of rsProfileEntries)
      {
        let split = ConfigManager.splitKey(entry.getKey());
        (split != null);
        let profile = split[ConfigManager.KEY_SPLITTER_PROFILE];
        (profile = oldToNewRSProfile.get_(profile));
        if (((profile != null) && (this.getConfiguration(split[ConfigManager.KEY_SPLITTER_GROUP], profile, split[ConfigManager.KEY_SPLITTER_KEY]) == null)))
        {
          this.setConfiguration(split[ConfigManager.KEY_SPLITTER_GROUP], profile, split[ConfigManager.KEY_SPLITTER_KEY], entry.getValue());
        }
      }
    }
    configData.patch(configData.swapChanges());
    (this.rsProfile = ConfigManager.updateProfile(lock, this.rsProfile));
    this.saveConfiguration(lock, this.rsProfile, this.rsProfileConfigProfile);
    ConfigManager.log.info("Finished importing {} keys", keys);
  }

  static removeDuplicateProfiles(lock) {
    ConfigManager.__clinit();
    let seen = new HashMap();
    for (let it = lock.getProfiles().iterator(); it.hasNext(); )
    {
      let profile = it.next();
      if (seen.containsKey(profile.getId()))
      {
        let existing = seen.get_(profile.getId());
        ConfigManager.log.warn("Duplicate profiles detected: {} and {}. Removing the latter.", existing, profile);
        it.remove();
        lock.dirty();
        continue;
      }
      seen.put(profile.getId(), profile);
    }
  }

  static fixRsProfileName(lock) {
    ConfigManager.__clinit();
    let rsProfile = lock.findProfile(ConfigManager.RSPROFILE_ID);
    if (((rsProfile != null) && (!__eq(rsProfile.getName(), ConfigManager.RSPROFILE_NAME))))
    {
      ConfigManager.log.warn("renaming {} to {}", rsProfile, ConfigManager.RSPROFILE_NAME);
      rsProfile.setName(ConfigManager.RSPROFILE_NAME);
      lock.dirty();
    }
  }

  load() {
    let session = this.sessionManager.getAccountSession();
    let remoteProfiles = Collections.emptyList();
    if ((session != null))
    {
      this.configClient.setUuid(session.getUuid());
      try {
        let profiles = this.configClient.profiles();
        if ((profiles != null))
        {
          (remoteProfiles = profiles);
          this.mergeRemoteProfiles(remoteProfiles);
        }
      }
      catch (ex)
      {
        ConfigManager.log.error("error loading remote profiles", ex);
      }
    }
    this.migrate();
    {
      const lock = this.profileManager.lock();
      try {
        ConfigManager.removeDuplicateProfiles(lock);
        ConfigManager.fixRsProfileName(lock);
        let profile = null;
        let rsProfile = null;
        for (const p of lock.getProfiles())
        {
          if (p.isInternal())
          {
            ConfigManager.log.debug("Profile '{}' (sync: {}, active: {}, id: {}, internal)", p.getName(), p.isSync(), p.getId(), p.isActive());
            if (__eq(p.getName(), ConfigManager.RSPROFILE_NAME))
            {
              (rsProfile = p);
            }
            continue;
          }
          ConfigManager.log.info("Profile '{}' (sync: {}, active: {}, id: {})", p.getName(), p.isSync(), p.isActive(), p.getId());
        }
        if ((rsProfile == null))
        {
          (rsProfile = lock.createProfile(ConfigManager.RSPROFILE_NAME, ConfigManager.RSPROFILE_ID));
        }
        rsProfile.setSync(true);
        this.syncRemote(lock, rsProfile, remoteProfiles);
        (this.rsProfile = rsProfile);
        (this.rsProfileConfigProfile = new ConfigData(ProfileManager.profileConfigFile(rsProfile)));
        let launcherDisplayName = this.client.getLauncherDisplayName();
        if ((this.configProfileName != null))
        {
          (profile = lock.findProfile((p) => ((!p.isInternal()) && __eq(this.configProfileName, p.getName()))));
        }
        else
        {
          if ((launcherDisplayName != null))
          {
            (profile = lock.findProfile((p) => {
              if (p.isInternal())
              {
                return false;
              }
              let defaultRsProfilesForProfile = p.getDefaultForRsProfiles();
              if ((defaultRsProfilesForProfile == null))
              {
                return false;
              }
              for (const defaultRsProfile of defaultRsProfilesForProfile)
              {
                let rsProfileType = this.getConfiguration(ConfigManager.RSPROFILE_GROUP, defaultRsProfile, ConfigManager.RSPROFILE_TYPE, (RuneScapeProfileType).class);
                if ((rsProfileType != RuneScapeProfileType.STANDARD))
                {
                  continue;
                }
                let profileDisplayName = this.getConfiguration(ConfigManager.RSPROFILE_GROUP, defaultRsProfile, ConfigManager.RSPROFILE_DISPLAY_NAME);
                if (__eq(launcherDisplayName, profileDisplayName))
                {
                  return true;
                }
              }
              return false;
}));
          }
          if ((profile == null))
          {
            (profile = lock.findProfile((p) => ((!p.isInternal()) && p.isActive())));
          }
          if ((profile == null))
          {
            (profile = lock.findProfile((p) => (!p.isInternal())));
          }
        }
        if ((profile != null))
        {
          ConfigManager.log.info("Using profile: {} ({})", profile.getName(), profile.getId());
        }
        else
        {
          (profile = lock.createProfile(((this.configProfileName != null) ? this.configProfileName : "default")));
          if ((this.configProfileName == null))
          {
            lock.getProfiles().forEach((p) => p.setActive(false));
            profile.setActive(true);
          }
          ConfigManager.log.info("Creating profile: {} ({})", profile.getName(), profile.getId());
        }
        this.syncRemote(lock, profile, remoteProfiles);
        (this.profile = profile);
        (this.configProfile = new ConfigData(ProfileManager.profileConfigFile(profile)));
      }
      finally
      {
        lock.close();
      }
    }
    this.eventBus.post(new ProfileChanged());
  }

  mergeRemoteProfiles(remoteProfiles) {
    {
      const lock = this.profileManager.lock();
      try {
        let migrating = __isEmpty(lock.getProfiles());
        outer:
        for (const remoteProfile of remoteProfiles)
        {
          for (const profile of lock.getProfiles())
          {
            if ((profile.getId() == remoteProfile.getId()))
            {
              ConfigManager.log.debug("Found local profile {} for remote {}", profile, remoteProfile);
              profile.setName(MoreObjects.firstNonNull(remoteProfile.getName(), ""));
              profile.setSync(true);
              lock.dirty();
              continue;
              outer;
            }
          }
          ConfigManager.log.debug("Creating local profile for remote {}", remoteProfile);
          let profile = lock.createProfile(MoreObjects.firstNonNull(remoteProfile.getName(), ""), remoteProfile.getId());
          profile.setSync(true);
          if ((migrating && (remoteProfile.getId() == 0)))
          {
            ConfigManager.log.info("Using remote profile {} as the active profile", profile.getName());
            profile.setActive(true);
          }
        }
        outer2:
        for (const localProfile of lock.getProfiles())
        {
          for (const remoteProfile of remoteProfiles)
          {
            if ((localProfile.getId() == remoteProfile.getId()))
            {
              continue;
              outer2;
            }
          }
          ConfigManager.log.debug("Found local profile {}", localProfile);
          if (((!localProfile.isSync()) || localProfile.isInternal()))
          {
            continue;
          }
          ConfigManager.log.warn("Lost remote profile for '{}'", localProfile.getName());
          localProfile.setSync(false);
          localProfile.setRev((-1));
          lock.dirty();
        }
      }
      finally
      {
        lock.close();
      }
    }
  }

  syncRemote(lock, profile, remoteProfiles) {
    if ((!profile.isSync()))
    {
      return;
    }
    let id = profile.getId();
    let remoteProfile = remoteProfiles.stream().filter((p) => (p.getId() == id)).findFirst().orElse(null);
    if ((remoteProfile == null))
    {
      if ((!profile.isInternal()))
      {
        ConfigManager.log.warn("synced profile {} has no remote!", profile);
      }
      return;
    }
    if ((profile.getRev() == remoteProfile.getRev()))
    {
      ConfigManager.log.info("Profile '{}' is up to date", profile.getName());
    }
    else
    {
      ConfigManager.log.info("Loading remote configuration for profile '{}'", profile.getName());
      try {
        let remoteConfiguration = this.configClient.get_(profile.getId());
        if ((((remoteConfiguration == null) || (remoteConfiguration.getConfig() == null)) || __isEmpty(remoteConfiguration.getConfig())))
        {
          ConfigManager.log.debug("no remote configuration for {}", profile);
          return;
        }
        let configFile = ProfileManager.profileConfigFile(profile);
        configFile.delete_();
        let configData = new ConfigData(configFile);
        configData.putAll(remoteConfiguration.getConfig());
        configData.patch(configData.swapChanges());
        ConfigManager.log.debug("synced remote profile {} rev {} to disk", profile, remoteConfiguration.getRev());
        profile.setRev(remoteConfiguration.getRev());
        lock.dirty();
      }
      catch (ex)
      {
        ConfigManager.log.error("unable to load remote configuration for {}", profile, ex);
      }
    }
  }

  getConfig(clazz) {
    if ((!Modifier.isPublic(clazz.getModifiers())))
    {
      throw new RuntimeException("Non-public configuration classes can't have default methods invoked");
    }
    let t = Proxy.newProxyInstance(clazz.getClassLoader(), [clazz], this.handler);
    return t;
  }

  getConfigurationKeys(prefix) {
    return this.configProfile.keySet().stream().filter((k) => k.startsWith(prefix)).collect(Collectors.toList());
  }

  getRSProfileConfigurationKeys(group, profile, keyPrefix) {
    if ((profile == null))
    {
      return Collections.emptyList();
    }
    profile.startsWith(ConfigManager.RSPROFILE_GROUP);
    let prefix = ((((group + ".") + profile) + ".") + keyPrefix);
    return this.rsProfileConfigProfile.keySet().stream().filter((k) => k.startsWith(prefix)).map((k) => ConfigManager.splitKey(k)[ConfigManager.KEY_SPLITTER_KEY]).collect(Collectors.toList());
  }

  static getWholeKey(groupName, profile, key) {
    ConfigManager.__clinit();
    if ((profile == null))
    {
      return ((groupName + ".") + key);
    }
    else
    {
      return ((((groupName + ".") + profile) + ".") + key);
    }
  }

  getConfiguration(...__args) {
    if (__args.length === 4) {
      if (__args[0] instanceof ConfigData && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return this.getConfiguration$4(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.getConfiguration$4(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.getConfiguration$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.getConfiguration$3(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.getConfiguration$3(...__args);
    }
  }

  getConfiguration$4(configData, groupName, rsProfile, key) {
    return configData.getProperty(ConfigManager.getWholeKey(groupName, rsProfile, key));
  }

  getConfiguration$2(groupName, key) {
    return this.getConfiguration(this.configProfile, groupName, null, key);
  }

  getConfiguration$3(groupName, profile, key) {
    if ((profile != null))
    {
      return this.getConfiguration(this.rsProfileConfigProfile, groupName, profile, key);
    }
    else
    {
      return this.getConfiguration(this.configProfile, groupName, null, key);
    }
  }

  getConfiguration$3(groupName, key, clazz) {
    return this.getConfiguration(groupName, null, key, clazz);
  }

  getConfiguration$4(groupName, profile, key, type) {
    let value_ = this.getConfiguration(groupName, profile, key);
    if ((!Strings.isNullOrEmpty(value_)))
    {
      try {
        return this.stringToObject(value_, type);
      }
      catch (e)
      {
        ConfigManager.log.warn("Unable to unmarshal {} ", ConfigManager.getWholeKey(groupName, profile, key), e);
      }
    }
    return null;
  }

  getRSProfileConfiguration(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.getRSProfileConfiguration$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.getRSProfileConfiguration$3(...__args);
    }
  }

  getRSProfileConfiguration$2(groupName, key) {
    let rsProfileKey = this.rsProfileKey;
    if ((rsProfileKey == null))
    {
      return null;
    }
    return this.getConfiguration(this.rsProfileConfigProfile, groupName, rsProfileKey, key);
  }

  getRSProfileConfiguration$3(groupName, key, clazz) {
    let rsProfileKey = this.rsProfileKey;
    if ((rsProfileKey == null))
    {
      return null;
    }
    return this.getConfiguration(groupName, rsProfileKey, key, clazz);
  }

  setConfiguration(...__args) {
    if (__args.length === 5) {
      if (__args[0] instanceof ConfigData && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string' && typeof __args[4] === 'string') return this.setConfiguration$5(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return this.setConfiguration$4(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.setConfiguration$4(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.setConfiguration$3(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.setConfiguration$3(...__args);
    }
  }

  setConfiguration$5(configData, groupName, profile, key, value_) {
    if ((((Strings.isNullOrEmpty(groupName) || Strings.isNullOrEmpty(key)) || (key.indexOf(58) != (-1))) || key.startsWith("$")))
    {
      throw new IllegalArgumentException();
    }
    (!key.startsWith((ConfigManager.RSPROFILE_GROUP + ".")));
    let wholeKey = ConfigManager.getWholeKey(groupName, profile, key);
    let oldValue = configData.setProperty(wholeKey, value_);
    if (__eq(Objects, oldValue, value_))
    {
      return;
    }
    ConfigManager.log.debug("Setting configuration value for {} to {}", wholeKey, value_);
    this.handler.invalidate();
    let configChanged = new ConfigChanged();
    configChanged.setGroup(groupName);
    configChanged.setProfile(profile);
    configChanged.setKey(key);
    configChanged.setOldValue(oldValue);
    configChanged.setNewValue(value_);
    this.eventBus.post(configChanged);
  }

  setConfiguration$4(groupName, profile, key, value_) {
    if ((profile != null))
    {
      this.setConfiguration(this.rsProfileConfigProfile, groupName, profile, key, value_);
    }
    else
    {
      this.setConfiguration(this.configProfile, groupName, null, key, value_);
    }
  }

  setConfiguration$3(groupName, key, value_) {
    this.setConfiguration(this.configProfile, groupName, null, key, value_);
  }

  setConfiguration$4(groupName, profile, key, value_) {
    this.setConfiguration(groupName, profile, key, this.objectToString(value_));
  }

  setConfiguration$3(groupName, key, value_) {
    this.setConfiguration(groupName, null, key, value_);
  }

  setRSProfileConfiguration(groupName, key, value_) {
    let rsProfileKey = this.rsProfileKey;
    if ((rsProfileKey == null))
    {
      if ((this.client == null))
      {
        ConfigManager.log.warn("trying to use profile without injected client");
        return;
      }
      let displayName = null;
      let p = this.client.getLocalPlayer();
      if ((p == null))
      {
        ConfigManager.log.warn("trying to create profile without display name");
      }
      else
      {
        (displayName = p.getName());
      }
      let prof = this.findRSProfile(this.getRSProfiles(), this.client.getAccountHash(), RuneScapeProfileType.getCurrent(this.client), displayName, true);
      if ((prof == null))
      {
        ConfigManager.log.warn("trying to create a profile while not logged in");
        return;
      }
      (rsProfileKey = prof.getKey());
      let previousProfile = this.rsProfileKey;
      (this.rsProfileKey = rsProfileKey);
      ConfigManager.log.debug("RS profile changed to {}", rsProfileKey);
      this.eventBus.post(new RuneScapeProfileChanged(previousProfile, rsProfileKey));
    }
    this.setConfiguration(groupName, rsProfileKey, key, value_);
  }

  unsetConfiguration(...__args) {
    if (__args.length === 4) {
      if (__args[0] instanceof ConfigData && typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return this.unsetConfiguration$4(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string' && typeof __args[2] === 'string') return this.unsetConfiguration$3(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.unsetConfiguration$2(...__args);
    }
  }

  unsetConfiguration$4(configData, groupName, profile, key) {
    (!key.startsWith((ConfigManager.RSPROFILE_GROUP + ".")));
    let wholeKey = ConfigManager.getWholeKey(groupName, profile, key);
    let oldValue = configData.unset(wholeKey);
    if ((oldValue == null))
    {
      return;
    }
    ConfigManager.log.debug("Unsetting configuration value for {}", wholeKey);
    this.handler.invalidate();
    let configChanged = new ConfigChanged();
    configChanged.setGroup(groupName);
    configChanged.setProfile(profile);
    configChanged.setKey(key);
    configChanged.setOldValue(oldValue);
    this.eventBus.post(configChanged);
  }

  unsetConfiguration$3(groupName, profile, key) {
    if ((profile != null))
    {
      this.unsetConfiguration(this.rsProfileConfigProfile, groupName, profile, key);
    }
    else
    {
      this.unsetConfiguration(this.configProfile, groupName, null, key);
    }
  }

  unsetConfiguration$2(groupName, key) {
    this.unsetConfiguration(this.configProfile, groupName, null, key);
  }

  unsetRSProfileConfiguration(groupName, key) {
    let rsProfileKey = this.rsProfileKey;
    if ((rsProfileKey == null))
    {
      return;
    }
    this.unsetConfiguration(this.rsProfileConfigProfile, groupName, rsProfileKey, key);
  }

  getConfigDescriptor(configurationProxy) {
    let inter = configurationProxy.getClass().getInterfaces()[0];
    let group = inter.getAnnotation((ConfigGroup).class);
    if ((group == null))
    {
      throw new IllegalArgumentException("Not a config group");
    }
    let sections = Arrays.stream(inter.getDeclaredFields()).filter((m) => (m.isAnnotationPresent((ConfigSection).class) && (m.getType() == (String).class))).map((m) => {
      try {
        return new ConfigSectionDescriptor(String.valueOf(m.get_(inter)), m.getDeclaredAnnotation((ConfigSection).class));
      }
      catch (e)
      {
        ConfigManager.log.warn("Unable to load section {}::{}", inter.getSimpleName(), m.getName());
        return null;
      }
}).filter(__mref(Objects, "nonNull")).sorted((a, b) => ComparisonChain.start().compare(a.getSection().position(), b.getSection().position()).compare(a.getSection().name(), b.getSection().name()).result()).collect(Collectors.toList());
    let items = Arrays.stream(inter.getMethods()).filter((m) => ((m.getParameterCount() == 0) && m.isAnnotationPresent((ConfigItem).class))).map((m) => new ConfigItemDescriptor(m.getDeclaredAnnotation((ConfigItem).class), m.getGenericReturnType(), m.getDeclaredAnnotation((Range).class), m.getDeclaredAnnotation((Alpha).class), m.getDeclaredAnnotation((Units).class))).sorted((a, b) => ComparisonChain.start().compare(a.getItem().position(), b.getItem().position()).compare(a.getItem().name(), b.getItem().name()).result()).collect(Collectors.toList());
    return new ConfigDescriptor(group, sections, items);
  }

  setDefaultConfiguration(proxy, override) {
    let clazz = proxy.getClass().getInterfaces()[0];
    let group = clazz.getAnnotation((ConfigGroup).class);
    if ((group == null))
    {
      return;
    }
    for (const method of clazz.getDeclaredMethods())
    {
      let item = method.getAnnotation((ConfigItem).class);
      if (((item == null) || (method.getParameterCount() != 0)))
      {
        continue;
      }
      if ((!method.isDefault()))
      {
        if (override)
        {
          let current = this.getConfiguration(group.value_(), item.keyName());
          if ((current != null))
          {
            this.unsetConfiguration(group.value_(), item.keyName());
          }
        }
        continue;
      }
      if ((!override))
      {
        let current = this.getConfiguration(group.value_(), item.keyName(), method.getGenericReturnType());
        if ((current != null))
        {
          continue;
        }
      }
      let defaultValue;
      try {
        (defaultValue = ConfigInvocationHandler.callDefaultMethod(proxy, method, null));
      }
      catch (ex)
      {
        ConfigManager.log.warn(null, ex);
        continue;
      }
      let current = this.getConfiguration(group.value_(), item.keyName());
      let valueString = this.objectToString(defaultValue);
      if ((__eq(Objects, current, valueString) || (Strings.isNullOrEmpty(current) && Strings.isNullOrEmpty(valueString))))
      {
        continue;
      }
      ConfigManager.log.debug("Setting default configuration value for {}.{} to {}", group.value_(), item.keyName(), defaultValue);
      if (Strings.isNullOrEmpty(valueString))
      {
        this.unsetConfiguration(group.value_(), item.keyName());
      }
      else
      {
        this.setConfiguration(group.value_(), item.keyName(), valueString);
      }
    }
  }

  stringToObject(str, type) {
    if (((type == (boolean_).class) || (type == (Boolean).class)))
    {
      return Boolean.parseBoolean(str);
    }
    if (((type == (int_).class) || (type == (Integer).class)))
    {
      return Integer.parseInt(str);
    }
    if (((type == (long_).class) || (type == (Long).class)))
    {
      return Long.parseLong(str);
    }
    if (((type == (double_).class) || (type == (Double).class)))
    {
      return Double.parseDouble(str);
    }
    if ((type == (Color).class))
    {
      return ColorUtil.fromString(str);
    }
    if ((type == (Dimension).class))
    {
      let splitStr = str.split("x");
      let width = Integer.parseInt(splitStr[0]);
      let height = Integer.parseInt(splitStr[1]);
      return new Dimension(width, height);
    }
    if ((type == (Point).class))
    {
      let splitStr = str.split(":");
      let width = Integer.parseInt(splitStr[0]);
      let height = Integer.parseInt(splitStr[1]);
      return new Point(width, height);
    }
    if ((type == (Rectangle).class))
    {
      let splitStr = str.split(":");
      let x = Integer.parseInt(splitStr[0]);
      let y = Integer.parseInt(splitStr[1]);
      let width = Integer.parseInt(splitStr[2]);
      let height = Integer.parseInt(splitStr[3]);
      return new Rectangle(x, y, width, height);
    }
    if (((type instanceof Class) && type.isEnum()))
    {
      return Enum.valueOf(type, str);
    }
    if ((type == (Instant).class))
    {
      return Instant.parse(str);
    }
    if (((type == (Keybind).class) || (type == (ModifierlessKeybind).class)))
    {
      let splitStr = str.split(":");
      let code = Integer.parseInt(splitStr[0]);
      let mods = Integer.parseInt(splitStr[1]);
      if ((type == (ModifierlessKeybind).class))
      {
        return new ModifierlessKeybind(code, mods);
      }
      return new Keybind(code, mods);
    }
    if ((type == (WorldPoint).class))
    {
      let splitStr = str.split(":");
      let x = Integer.parseInt(splitStr[0]);
      let y = Integer.parseInt(splitStr[1]);
      let plane = Integer.parseInt(splitStr[2]);
      return new WorldPoint(x, y, plane);
    }
    if ((type == (Duration).class))
    {
      return Duration.ofMillis(Long.parseLong(str));
    }
    if ((type == (byte_).class))
    {
      return Base64.getUrlDecoder().decode(str);
    }
    if ((type instanceof ParameterizedType))
    {
      let parameterizedType = type;
      if ((parameterizedType.getRawType() == (Set).class))
      {
        return this.gson.fromJson(str, parameterizedType);
      }
    }
    if ((type instanceof Class))
    {
      let clazz = type;
      let configSerializer = clazz.getAnnotation((ConfigSerializer).class);
      if ((configSerializer != null))
      {
        let serializerClass = configSerializer.value_();
        let serializer = this.serializers.get_(type);
        if ((serializer == null))
        {
          (serializer = RuneLite.getInjector().createChildInjector().getInstance(serializerClass));
          this.serializers.put(type, serializer);
        }
        return serializer.deserialize(str);
      }
    }
    return str;
  }

  objectToString(object) {
    if ((object instanceof Color))
    {
      return String.valueOf(object.getRGB());
    }
    if ((object instanceof Enum))
    {
      return object.name();
    }
    if ((object instanceof Dimension))
    {
      let d = object;
      return ((d.width + "x") + d.height);
    }
    if ((object instanceof Point))
    {
      let p = object;
      return ((p.x + ":") + p.y);
    }
    if ((object instanceof Rectangle))
    {
      let r = object;
      return ((((((r.x + ":") + r.y) + ":") + r.width) + ":") + r.height);
    }
    if ((object instanceof Instant))
    {
      return object.toString();
    }
    if ((object instanceof Keybind))
    {
      let k = object;
      return ((k.getKeyCode() + ":") + k.getModifiers());
    }
    if ((object instanceof WorldPoint))
    {
      let wp = object;
      return ((((wp.getX() + ":") + wp.getY()) + ":") + wp.getPlane());
    }
    if ((object instanceof Duration))
    {
      return Long.toString(object.toMillis());
    }
    if ((object instanceof byte_))
    {
      return Base64.getUrlEncoder().encodeToString((((object) << 24) >> 24));
    }
    if ((object instanceof Set))
    {
      return this.gson.toJson(object, (Set).class);
    }
    if ((object != null))
    {
      let configSerializer = object.getClass().getAnnotation((ConfigSerializer).class);
      if ((configSerializer != null))
      {
        let serializerClass = configSerializer.value_();
        let serializer = this.serializers.get_(serializerClass);
        if ((serializer == null))
        {
          (serializer = RuneLite.getInjector().createChildInjector().getInstance(serializerClass));
          this.serializers.put(serializerClass, serializer);
        }
        return serializer.serialize(object);
      }
    }
    return ((object == null) ? null : object.toString());
  }

  onClientShutdown(e) {
    this.sendConfig();
  }

  sendConfig() {
    this.eventBus.post(new ConfigSync());
    {
      const lock = this.profileManager.lock();
      try {
        (this.profile = ConfigManager.updateProfile(lock, this.profile));
        (this.rsProfile = ConfigManager.updateProfile(lock, this.rsProfile));
        this.saveConfiguration(lock, this.profile, this.configProfile);
        this.saveConfiguration(lock, this.rsProfile, this.rsProfileConfigProfile);
      }
      finally
      {
        lock.close();
      }
    }
  }

  static updateProfile(lock, profile) {
    ConfigManager.__clinit();
    let p = lock.findProfile(profile.getId());
    if ((p == null))
    {
      ConfigManager.log.warn("Lost active profile {}!", profile.getName());
      (p = lock.createProfile(profile.getName(), profile.getId()));
      p.setActive(profile.isActive());
    }
    else
    if ((profile.getRev() != p.getRev()))
    {
      ConfigManager.log.debug("Profile {} changed on disk", p.getName());
    }
    return p;
  }

  saveConfiguration(lock, profile, data) {
    let patch = data.swapChanges();
    if (__isEmpty(patch))
    {
      return;
    }
    ConfigManager.log.debug("Saving profile {} (patch size: {})", profile.getName(), patch.size());
    if ((profile.isSync() && (this.sessionManager.getAccountSession() != null)))
    {
      try {
        let patchResult = this.configClient.patch(ConfigManager.buildConfigPatch((profile.isInternal() ? profile.getName() : null), patch), profile.getId()).get_();
        if ((patchResult == null))
        {
          profile.setRev((-1));
        }
        else
        {
          let oldRev = (patchResult.getRev() - 1);
          let newRev = patchResult.getRev();
          if ((oldRev == profile.getRev()))
          {
            profile.setRev(newRev);
            ConfigManager.log.debug("incremental patch applied {} -> {}", oldRev, newRev);
          }
          else
          {
            ConfigManager.log.debug("rev mismatch {} != {}, invalidating", oldRev, newRev);
            profile.setRev((-1));
          }
        }
        lock.dirty();
      }
      catch (__e)
      {
        profile.setRev((-1));
        lock.dirty();
        ConfigManager.log.error("error applying incremental patch", e);
      }
    }
    data.patch(patch);
  }

  static buildConfigPatch(profileName, patchChanges) {
    ConfigManager.__clinit();
    let patch = new ConfigPatch();
    patch.setProfileName(profileName);
    for (const entry of patchChanges.entrySet())
    {
      let key = entry.getKey();
      let value_ = entry.getValue();
      if ((value_ == null))
      {
        patch.getUnset().add(key);
      }
      else
      {
        patch.getEdit().put(key, value_);
      }
    }
    return patch;
  }

  getRSProfiles() {
    let prefix = (((ConfigManager.RSPROFILE_GROUP + ".") + ConfigManager.RSPROFILE_GROUP) + ".");
    let profileKeys = new HashSet();
    for (const key of this.rsProfileConfigProfile.keySet())
    {
      if ((!key.startsWith(prefix)))
      {
        continue;
      }
      let split = ConfigManager.splitKey(key);
      if ((split == null))
      {
        continue;
      }
      profileKeys.add(split[ConfigManager.KEY_SPLITTER_PROFILE]);
    }
    return profileKeys.stream().map((key) => {
      let accid = this.getConfiguration(ConfigManager.RSPROFILE_GROUP, key, ConfigManager.RSPROFILE_ACCOUNT_HASH, (long_).class);
      let prof = new RuneScapeProfile(this.getConfiguration(ConfigManager.RSPROFILE_GROUP, key, ConfigManager.RSPROFILE_DISPLAY_NAME), this.getConfiguration(ConfigManager.RSPROFILE_GROUP, key, ConfigManager.RSPROFILE_TYPE, (RuneScapeProfileType).class), ((accid == null) ? RuneScapeProfile.ACCOUNT_HASH_INVALID : accid), key);
      return prof;
}).sorted(Comparator.comparing(__mref(RuneScapeProfile, "getKey"))).collect(Collectors.toCollection(__mref(ArrayList, "new")));
  }

  findRSProfile(profiles, accountHash, type, displayName, create) {
    if ((accountHash == RuneScapeProfile.ACCOUNT_HASH_INVALID))
    {
      return null;
    }
    let matches = profiles.stream().filter((p) => ((p.getType() == type) && (accountHash == p.getAccountHash()))).collect(Collectors.toList());
    if ((matches.size() > 1))
    {
      ConfigManager.log.warn("multiple matching profiles, choosing {}, ignoring {}", matches.get_(0), matches.subList(1, matches.size()));
    }
    if ((matches.size() >= 1))
    {
      return matches.get_(0);
    }
    if ((!create))
    {
      return null;
    }
    let keys = profiles.stream().map(__mref(RuneScapeProfile, "getKey")).collect(Collectors.toSet());
    let key = [(((accountHash) << 24) >> 24), ((((accountHash >> 8)) << 24) >> 24), ((((accountHash >> 16)) << 24) >> 24), ((((accountHash >> 24)) << 24) >> 24), ((((accountHash >> 32)) << 24) >> 24), ((((accountHash >> 40)) << 24) >> 24)];
    (key[0] += type.ordinal());
    for (let i = 0; (i < 255); (i++), (key[1]++))
    {
      let keyStr = ((ConfigManager.RSPROFILE_GROUP + ".") + Base64.getUrlEncoder().encodeToString(key));
      if ((!keys.contains(keyStr)))
      {
        ConfigManager.log.info("creating new profile {} for account hash {} ({})", keyStr, accountHash, type);
        this.setConfiguration(ConfigManager.RSPROFILE_GROUP, keyStr, ConfigManager.RSPROFILE_ACCOUNT_HASH, accountHash);
        this.setConfiguration(ConfigManager.RSPROFILE_GROUP, keyStr, ConfigManager.RSPROFILE_TYPE, type);
        if ((displayName != null))
        {
          this.setConfiguration(ConfigManager.RSPROFILE_GROUP, keyStr, ConfigManager.RSPROFILE_DISPLAY_NAME, displayName);
        }
        return new RuneScapeProfile(displayName, type, accountHash, keyStr);
      }
    }
    throw new RuntimeException("too many rs profiles");
  }

  updateRSProfile() {
    if ((this.client == null))
    {
      return;
    }
    let profiles = this.getRSProfiles();
    let prof = this.findRSProfile(profiles, this.client.getAccountHash(), RuneScapeProfileType.getCurrent(this.client), null, false);
    let key = ((prof == null) ? null : prof.getKey());
    if (__eq(Objects, key, this.rsProfileKey))
    {
      return;
    }
    let previousProfile = this.rsProfileKey;
    (this.rsProfileKey = key);
    ConfigManager.log.debug("RS profile changed to {}", key);
    this.eventBus.post(new RuneScapeProfileChanged(previousProfile, key));
  }

  onAccountHashChanged(ev) {
    this.updateRSProfile();
  }

  onWorldChanged(ev) {
    this.updateRSProfile();
  }

  onPlayerChanged(ev) {
    if ((ev.getPlayer() == this.client.getLocalPlayer()))
    {
      let name = ev.getPlayer().getName();
      this.setRSProfileConfiguration(ConfigManager.RSPROFILE_GROUP, ConfigManager.RSPROFILE_DISPLAY_NAME, name);
    }
  }

  onRuneScapeProfileChanged(ev) {
    {
      const lock = this.profileManager.lock();
      try {
        for (const profile of lock.getProfiles())
        {
          let get_ = profile.getDefaultForRsProfiles();
          if (((get_ != null) && get_.contains(this.rsProfileKey)))
          {
            lock.getProfiles().forEach((p) => p.setActive(false));
            profile.setActive(true);
            lock.dirty();
            ConfigManager.log.debug("Switching to default profile {} for rsprofile {}", profile.getName(), this.rsProfileKey);
            this.executor.submit(() => this.switchProfile(profile));
            break;
          }
        }
      }
      finally
      {
        lock.close();
      }
    }
  }

  static splitKey(key) {
    ConfigManager.__clinit();
    let i = key.indexOf(46);
    if ((i == (-1)))
    {
      return null;
    }
    let group = key.substring(0, i);
    let profile = null;
    (key = key.substring((i + 1)));
    if (key.startsWith((ConfigManager.RSPROFILE_GROUP + ".")))
    {
      (i = key.indexOf(46, (ConfigManager.RSPROFILE_GROUP.length + 2)));
      (profile = key.substring(0, i));
      (key = key.substring((i + 1)));
    }
    return [group, profile, key];
  }

}

