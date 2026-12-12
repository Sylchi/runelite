import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ConfigProfile } from './ConfigProfile.js';
import { Profiles } from './Profiles.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../tools/runtime/java/io/FileInputStream.js';
import { FileNotFoundException } from '../../../../../tools/runtime/java/io/FileNotFoundException.js';
import { FileOutputStream } from '../../../../../tools/runtime/java/io/FileOutputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OutputStreamWriter } from '../../../../../tools/runtime/java/io/OutputStreamWriter.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { RuneLite } from '../RuneLite.js';
import { AutoCloseable } from '../../../../../tools/runtime/java/lang/AutoCloseable.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class ProfileManager {
  static __f_PROFILES_DIR_done = false;
  static get PROFILES_DIR() {
    if (!ProfileManager.__f_PROFILES_DIR_done) { ProfileManager.__f_PROFILES_DIR_done = true; ProfileManager.__f_PROFILES_DIR = new File(RuneLite.RUNELITE_DIR, "profiles2"); }
    return ProfileManager.__f_PROFILES_DIR;
  }
  static set PROFILES_DIR(v) { ProfileManager.__f_PROFILES_DIR = v; ProfileManager.__f_PROFILES_DIR_done = true; }
  static __f_PROFILES_done = false;
  static get PROFILES() {
    if (!ProfileManager.__f_PROFILES_done) { ProfileManager.__f_PROFILES_done = true; ProfileManager.__f_PROFILES = new File(ProfileManager.PROFILES_DIR, "profiles.json"); }
    return ProfileManager.__f_PROFILES;
  }
  static set PROFILES(v) { ProfileManager.__f_PROFILES = v; ProfileManager.__f_PROFILES_done = true; }
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (ProfileManager.__clinitDone) return;
    ProfileManager.__clinitDone = true;
    ProfileManager.PROFILES_DIR.mkdirs();
  }

  lock() {
    return new Lock();
  }

  static profileConfigFile(profile) {
    ProfileManager.__clinit();
    return new File(ProfileManager.PROFILES_DIR, (((profile.getName() + "-") + profile.getId()) + ".properties"));
  }

}


export class Lock {
  lockFile;
  lockOut;
  lockChannel;
  profiles;
  modified = false;

  static __ctorParams = {
    0: [],
  };

  constructor() {
    (this.lockFile = new File(PROFILES_DIR, "profiles.lck"));
    (this.lockOut = new FileOutputStream(this.lockFile));
    (this.lockChannel = this.lockOut.getChannel());
    this.lockChannel.lock();
    (this.profiles = new ArrayList(this.load()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Lock.__clinitDone) return;
    Lock.__clinitDone = true;
  }

  load() {
    {
      const in_ = new FileInputStream(PROFILES);
      try {
        return gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (Profiles).class).getProfiles();
      }
      catch (ex) {
        if (ex instanceof FileNotFoundException)
        {
          return Collections.emptyList();
        }
        else if (true)
        {
          const __e = ex;
          log.error("unable to read profiles", e);
          return Collections.emptyList();
        }
        else throw ex;
      }
      finally
      {
        in_.close();
      }
    }
  }

  close() {
    if (this.modified)
    {
      log.debug("saving {} profiles", this.profiles.size());
      let tempFile = File.createTempFile("runelite_profiles", null, PROFILES_DIR);
      {
        const out = new FileOutputStream(tempFile);
        const channel = out.getChannel();
        const writer = new OutputStreamWriter(out, StandardCharsets.UTF_8);
        try {
          let profilesData = new Profiles();
          profilesData.setProfiles(this.profiles);
          gson.toJson(profilesData, writer);
          writer.flush();
          channel.force(true);
        }
        finally
        {
          out.close();
          channel.close();
          writer.close();
        }
      }
      try {
        Files.move(tempFile.toPath(), PROFILES.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
      }
      catch (ex)
      {
        log.debug("atomic move not supported", ex);
        Files.move(tempFile.toPath(), PROFILES.toPath(), StandardCopyOption.REPLACE_EXISTING);
      }
    }
    this.lockOut.close();
    this.lockFile.delete_();
  }

  getProfiles() {
    return this.profiles;
  }

  createProfile(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number') return this.createProfile$2(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.createProfile$1(...__args);
    }
  }

  createProfile$2(name, id) {
    if ((this.findProfile(id) != null))
    {
      throw new IllegalArgumentException((("profile " + id) + " already exists"));
    }
    let profile = new ConfigProfile(id);
    profile.setName(name);
    profile.setSync(false);
    profile.setRev((-1));
    profile.setDefaultForRsProfiles(new ArrayList());
    this.profiles.add(profile);
    (this.modified = true);
    log.debug("Created profile {}", profile);
    return profile;
  }

  createProfile$1(name) {
    return this.createProfile(name, System.nanoTime());
  }

  findProfile(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.findProfile$1(...__args);
      if (typeof __args[0] === 'number') return this.findProfile$1(...__args);
      return this.findProfile$1(...__args);
    }
  }

  findProfile$1(name) {
    return this.findProfile((profile) => __eq(profile.getName(), name));
  }

  findProfile$1(id) {
    return this.findProfile((profile) => (profile.getId() == id));
  }

  findProfile$1(condition) {
    for (const configProfile of this.profiles)
    {
      if (condition.test(configProfile))
      {
        return configProfile;
      }
    }
    return null;
  }

  removeProfile(id) {
    (this.modified |= this.profiles.removeIf((p) => (p.getId() == id)));
  }

  renameProfile(profile, name) {
    let oldFile = profileConfigFile(profile);
    profile.setName(name);
    (this.modified = true);
    let newFile = profileConfigFile(profile);
    if ((!oldFile.exists()))
    {
      log.info("Old profile file {} does not exist", oldFile.getName());
      return;
    }
    try {
      Files.move(oldFile.toPath(), newFile.toPath(), StandardCopyOption.REPLACE_EXISTING);
      log.info("Renamed profile file {} to {}", oldFile.getName(), newFile.getName());
    }
    catch (e)
    {
      log.error("error renaming profile", e);
    }
  }

  dirty() {
    (this.modified = true);
  }

}

