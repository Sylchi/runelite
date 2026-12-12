import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { CharMatcher } from '../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { ImmutableSet } from '../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { BufferedReader } from '../../../../../tools/runtime/java/io/BufferedReader.js';
import { BufferedWriter } from '../../../../../tools/runtime/java/io/BufferedWriter.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OutputStreamWriter } from '../../../../../tools/runtime/java/io/OutputStreamWriter.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../../tools/runtime/java/nio/file/Path.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Locale } from '../../../../../tools/runtime/java/util/Locale.js';
import { Objects } from '../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../api/Client.js';
import { Comparable } from '../../../../../tools/runtime/java/lang/Comparable.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { IllegalStateException } from '../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Filepath {
  static __f_BAD_CHARS_done = false;
  static get BAD_CHARS() {
    if (!Filepath.__f_BAD_CHARS_done) { Filepath.__f_BAD_CHARS_done = true; Filepath.__f_BAD_CHARS = CharMatcher.inRange(0, 31).or(CharMatcher.anyOf("<>:\"/\\|?*~")); }
    return Filepath.__f_BAD_CHARS;
  }
  static set BAD_CHARS(v) { Filepath.__f_BAD_CHARS = v; Filepath.__f_BAD_CHARS_done = true; }
  static __f_DOS_DEVICES_done = false;
  static get DOS_DEVICES() {
    if (!Filepath.__f_DOS_DEVICES_done) { Filepath.__f_DOS_DEVICES_done = true; Filepath.__f_DOS_DEVICES = ImmutableSet.of_("con", "conin$", "conout$", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "com¹", "com²", "com³", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9", "lpt¹", "lpt²", "lpt³"); }
    return Filepath.__f_DOS_DEVICES;
  }
  static set DOS_DEVICES(v) { Filepath.__f_DOS_DEVICES = v; Filepath.__f_DOS_DEVICES_done = true; }
  root;
  fullPath;

  static __ctorParams = {
    2: [{ type: "Path", ctor: () => Path }, { type: "Path", ctor: () => Path }],
  };

  constructor(root, fullPath) {
    if ((root == null))
    {
      throw new IllegalArgumentException("invalid (null) root");
    }
    if ((fullPath == null))
    {
      throw new IllegalArgumentException("Path escaped its root");
    }
    if ((root.getFileSystem() != fullPath.getFileSystem()))
    {
      throw new ProviderMismatchException();
    }
    (root = root.toAbsolutePath().normalize());
    (fullPath = fullPath.toAbsolutePath().normalize());
    if ((!fullPath.startsWith(root)))
    {
      throw new IllegalArgumentException("Path escaped its root");
    }
    (this.root = root);
    (this.fullPath = fullPath);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Filepath.__clinitDone) return;
    Filepath.__clinitDone = true;
  }

  join(append, more) {
    let appendPath = this.root.getFileSystem().getPath(append, more);
    if (appendPath.isAbsolute())
    {
      throw new IllegalArgumentException("Cannot append an absolute path");
    }
    let newPath = this.fullPath.resolve(appendPath).toAbsolutePath().normalize();
    if ((!newPath.startsWith(this.root)))
    {
      throw new IllegalArgumentException("Path escaped its root");
    }
    for (let p = newPath; (!__eq(this.root, p)); (p = p.getParent()))
    {
      let name;
      if (((p == null) || ((name = p.getFileName()) == null)))
      {
        throw new IllegalArgumentException("bad path");
      }
      Filepath.checkName(name.toString());
    }
    return new Filepath(this.root, newPath);
  }

  joinSegment(append) {
    Filepath.checkName(append);
    let fp = this.join(append);
    if ((!__eq(Objects, fp.fullPath.getParent(), this.fullPath)))
    {
      throw new IllegalArgumentException(("invalid segment: " + append));
    }
    return fp;
  }

  getParent() {
    return new Filepath(this.root, this.fullPath.getParent());
  }

  isRoot() {
    return __eq(this.root, this.fullPath);
  }

  getRoot() {
    return new Filepath(this.root, this.root);
  }

  rooted() {
    return new Filepath(this.fullPath, this.fullPath);
  }

  getFileName() {
    return this.fullPath.getFileName().toString();
  }

  startsWith(other) {
    return this.fullPath.startsWith(other.fullPath);
  }

  createTempFile(prefix, suffix) {
    Filepath.checkName(((prefix + "0") + suffix));
    let path = Files.createTempFile(this.fullPath, prefix, suffix);
    return new Filepath(this.root, path);
  }

  createTempDir(prefix) {
    Filepath.checkName((prefix + "0"));
    let path = Files.createTempDirectory(this.fullPath, prefix);
    return new Filepath(this.root, path);
  }

  walk(...__args) {
    if (__args.length === 1) {
      return this.walk$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number') return this.walk$2(...__args);
    }
  }

  walk$1(options) {
    return this.walk(Integer.MAX_VALUE, options);
  }

  walk$2(maxDepth, options) {
    return Files.walk(this.fullPath, maxDepth, options).map((p) => new Filepath(this.root, p));
  }

  exists() {
    return Files.exists(this.fullPath);
  }

  isFile() {
    return Files.isRegularFile(this.fullPath);
  }

  isDirectory() {
    return Files.isDirectory(this.fullPath);
  }

  size() {
    return Files.size(this.fullPath);
  }

  getLastModifiedTime() {
    return Files.getLastModifiedTime(this.fullPath);
  }

  delete_() {
    Files.delete_(this.fullPath);
  }

  deleteIfExists() {
    Files.deleteIfExists(this.fullPath);
  }

  deleteRecursively() {
    Files.walkFileTree(this.fullPath, new (class extends SimpleFileVisitor { visitFile(file, attrs) {
      Files.delete_(file);
      return FileVisitResult.CONTINUE;
}
postVisitDirectory(dir, exc) {
      Files.delete_(dir);
      return FileVisitResult.CONTINUE;
}
 })());
  }

  createDirectory() {
    Files.createDirectory(this.fullPath);
  }

  createDirectories() {
    Files.createDirectories(this.fullPath);
  }

  copyTo(target, options) {
    Files.copy(this.fullPath, target.fullPath, options);
  }

  moveTo(target, options) {
    Files.move(this.fullPath, target.fullPath, options);
  }

  openFileChannel(options) {
    return FileChannel.open(this.fullPath, options);
  }

  openInputStream(options) {
    return Files.newInputStream(this.fullPath, options);
  }

  openOutputStream(options) {
    return Files.newOutputStream(this.fullPath, options);
  }

  openReader(options) {
    return new InputStreamReader(this.openInputStream(options), StandardCharsets.UTF_8);
  }

  openBufferedReader(options) {
    return new BufferedReader(this.openReader(options));
  }

  openWriter(options) {
    return new OutputStreamWriter(this.openOutputStream(options), StandardCharsets.UTF_8);
  }

  openBufferedWriter(options) {
    return new BufferedWriter(this.openWriter(options));
  }

  write(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number') return this.write$2(...__args);
      if (typeof __args[0] === 'string') return this.write$2(...__args);
    }
  }

  write$2(bytes, options) {
    {
      const os = this.openOutputStream(options);
      try {
        os.write(bytes);
      }
      finally
      {
        os.close();
      }
    }
  }

  write$2(string, options) {
    {
      const w = this.openWriter(options);
      try {
        w.write(string);
      }
      finally
      {
        w.close();
      }
    }
  }

  compareTo(o) {
    return __cmp(this.fullPath, o.fullPath);
  }

  toString() {
    return this.fullPath.toString();
  }

  hashCode() {
    return __hash(this.fullPath);
  }

  equals(obj) {
    if ((obj instanceof Filepath))
    {
      return __eq(obj.fullPath, this.fullPath);
    }
    return false;
  }

  static checkName(name) {
    Filepath.__clinit();
    let badChars = Filepath.BAD_CHARS.retainFrom(name);
    if ((!__isEmpty(badChars)))
    {
      throw new IllegalArgumentException(("name has disallowed characters " + badChars));
    }
    if ((name.endsWith(" ") || name.endsWith(".")))
    {
      throw new IllegalArgumentException("name cannot end with . or space");
    }
    let normName = name.toLowerCase(Locale.ROOT);
    let extIdx = normName.indexOf(46);
    if ((extIdx != (-1)))
    {
      (normName = normName.substring(0, extIdx));
    }
    if (Filepath.DOS_DEVICES.contains(normName.trim()))
    {
      throw new IllegalArgumentException("name cannot be a Windows reserved name");
    }
  }

}


export class Chooser {
  chooser = new JFileChooser();
  defaultExtension;
  open = false;

  static __clinitDone = false;
  static __clinit() {
    if (Chooser.__clinitDone) return;
    Chooser.__clinitDone = true;
  }

  setIsOpen() {
    if ((!this.open))
    {
      this.chooser.setDialogType(JFileChooser.OPEN_DIALOG);
    }
    return this;
  }

  setIsSave() {
    if ((!this.open))
    {
      this.chooser.setDialogType(JFileChooser.SAVE_DIALOG);
    }
    return this;
  }

  setAcceptsFiles() {
    if ((!this.open))
    {
      this.chooser.setFileSelectionMode(JFileChooser.FILES_ONLY);
    }
    return this;
  }

  setAcceptsDirectories() {
    if ((!this.open))
    {
      this.chooser.setFileSelectionMode(JFileChooser.DIRECTORIES_ONLY);
    }
    return this;
  }

  setDialogTitle(title) {
    if ((!this.open))
    {
      this.chooser.setDialogTitle(title);
    }
    return this;
  }

  setCurrentDirectory(filepath) {
    if ((!this.open))
    {
      this.chooser.setCurrentDirectory(Unchecked.getFile(filepath));
    }
    return this;
  }

  setFileHidingEnabled(useFileHiding) {
    if ((!this.open))
    {
      this.chooser.setFileHidingEnabled(useFileHiding);
    }
    return this;
  }

  addExtensionFilter(description, extensions) {
    if ((!this.open))
    {
      this.chooser.addChoosableFileFilter(new FileNameExtensionFilter(description, extensions));
    }
    return this;
  }

  setDefaultExtension(defaultExtension) {
    if ((!this.open))
    {
      if ((defaultExtension != null))
      {
        checkName(("." + defaultExtension));
      }
      (this.defaultExtension = defaultExtension);
    }
    return this;
  }

  setFileName(name) {
    if ((!this.open))
    {
      checkName(name);
      this.chooser.setSelectedFile(new File(this.chooser.getCurrentDirectory(), name));
    }
    return this;
  }

  setMultiSelectionEnabled(multiSelectionEnabled) {
    if ((!this.open))
    {
      this.chooser.setMultiSelectionEnabled(multiSelectionEnabled);
    }
    return this;
  }

  showDialog(...__args) {
    if (__args.length === 1) {
      return this.showDialog$1(...__args);
      if (__args[0] instanceof Component) return this.showDialog$1(...__args);
    }
  }

  showDialog$1(parent) {
    return this.showDialog(parent);
  }

  showDialog$1(parent) {
    if ((!SwingUtilities.isEventDispatchThread()))
    {
      throw new IllegalStateException("must be on the EDT");
    }
    {
      if (this.open)
      {
        throw new IllegalStateException("Choosers cannot be re-used");
      }
      (this.open = true);
    }
    let result = this.chooser.showDialog(parent, null);
    if ((result != JFileChooser.APPROVE_OPTION))
    {
      return null;
    }
    return this.getFiles();
  }

  getFiles() {
    let selection;
    if (this.chooser.isMultiSelectionEnabled())
    {
      (selection = Arrays.stream(this.chooser.getSelectedFiles()));
    }
    else
    {
      (selection = Stream.of_(this.chooser.getSelectedFile()));
    }
    return selection.filter(__mref(Objects, "nonNull")).map((f) => {
      let path = f.toPath().toAbsolutePath().normalize();
      if ((((this.defaultExtension != null) && (path.getParent() != null)) && (!path.getFileName().toString().contains("."))))
      {
        let parent = path.getParent();
        (path = parent.resolve(((path.getFileName() + ".") + this.defaultExtension)));
        if ((!__eq(parent, path.getParent())))
        {
          throw new IllegalStateException("Invalid defaultExtension");
        }
      }
      return Unchecked.getRooted(path);
}).collect(Collectors.toList());
  }

}


export class Unchecked {
  static __f_DOT_RUNELITE_DIRS_done = false;
  static get DOT_RUNELITE_DIRS() {
    if (!Unchecked.__f_DOT_RUNELITE_DIRS_done) { Unchecked.__f_DOT_RUNELITE_DIRS_done = true; Unchecked.__f_DOT_RUNELITE_DIRS = ImmutableSet.of_("", "cache", "credentials.properties", "cursor.png", "fonts", "icon.png", "jagexcache", "launcher", "login.png", "logs", "notification.wav", "notifications", "plugin-data", "plugins", "profiles", "profiles2", "random.dat", "repository", "repository2", "screenshots", "session", "settings.properties", "sideloaded-plugins"); }
    return Unchecked.__f_DOT_RUNELITE_DIRS;
  }
  static set DOT_RUNELITE_DIRS(v) { Unchecked.__f_DOT_RUNELITE_DIRS = v; Unchecked.__f_DOT_RUNELITE_DIRS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Unchecked.__clinitDone) return;
    Unchecked.__clinitDone = true;
  }

  static getLegacyPluginDirectory(dotRuneLite, dirName) {
    Unchecked.__clinit();
    let path = Unchecked.getRooted(dotRuneLite).joinSegment(dirName).rooted();
    if (Unchecked.DOT_RUNELITE_DIRS.contains(path.getFileName().toLowerCase(Locale.ROOT)))
    {
      throw new IllegalArgumentException(("Legacy plugin directory cannot be " + dirName));
    }
    return path;
  }

  static getRooted(path) {
    Unchecked.__clinit();
    return new Filepath(path, path);
  }

  static getPath(fp) {
    Unchecked.__clinit();
    return fp.fullPath;
  }

  static getFile(fp) {
    Unchecked.__clinit();
    return fp.fullPath.toFile();
  }

}

