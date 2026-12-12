import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Filepath } from './Filepath.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../../tools/runtime/java/nio/file/Path.js';
import { Locale } from '../../../../../tools/runtime/java/util/Locale.js';
import { Assert } from '../../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { IllegalArgumentException } from '../../../../../tools/runtime/java/lang/IllegalArgumentException.js';

export class FilepathTest {
  temp = new TemporaryFolder();
  dotRunelite;

  static __fieldAnns = {
    temp: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FilepathTest.__clinitDone) return;
    FilepathTest.__clinitDone = true;
  }

  before() {
    (this.dotRunelite = this.temp.getRoot().toPath().resolve(".runelite").toAbsolutePath());
    Files.createDirectory(this.dotRunelite);
  }

  pluginCannotEscape() {
    Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "..");
  }

  dosDevicesAreLowercase() {
    for (const v of Filepath.DOS_DEVICES)
    {
      if ((!__eq(v.toLowerCase(Locale.ROOT), v)))
      {
        Assert.fail((v + " is not lowercase"));
      }
    }
  }

  dotRuneliteDirsAreLowercase() {
    for (const v of Filepath.Unchecked.DOT_RUNELITE_DIRS)
    {
      if ((!__eq(v.toLowerCase(Locale.ROOT), v)))
      {
        Assert.fail((v + " is not lowercase"));
      }
    }
  }

  pluginCannotUseBadName() {
    Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "../.runelite/Profiles2");
  }

  pluginCannotAbsolute() {
    Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "/home/whatever");
  }

  pluginCannotShortName() {
    Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "profil~1");
  }

  testRootUnslashed() {
    let root = Filepath.Unchecked.getRooted(this.dotRunelite.resolve("foo"));
    root.join("../foobar");
  }

  testTempDirEscape() {
    let path = Filepath.Unchecked.getRooted(this.dotRunelite);
    path.createTempDir("../foo");
  }

  testTempFileEscape() {
    let path = Filepath.Unchecked.getRooted(this.dotRunelite);
    path.createTempFile("../foo", "test");
  }

  joinAlternateStream() {
    Filepath.Unchecked.getRooted(this.dotRunelite).join("file:stream");
  }

  joinDosDevice() {
    Filepath.Unchecked.getRooted(this.dotRunelite).join("com¹ .txt");
  }

  traversal() {
    let path = Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "my-plugin");
    let subdir = path.join("../", "my-plugin/foo");
    Assert.assertEquals(subdir.getParent(), path);
    Assert.assertTrue(path.isRoot());
    Assert.assertFalse(subdir.isRoot());
    try {
      path.getParent();
      Assert.fail();
    }
    catch (ignored)
    {
    }
    try {
      subdir.getParent().getParent();
      Assert.fail();
    }
    catch (ignored)
    {
    }
    try {
      subdir.join("..", "..");
      Assert.fail();
    }
    catch (ignored)
    {
    }
  }

  testDeleteRecursive() {
    let path = Filepath.Unchecked.getLegacyPluginDirectory(this.dotRunelite, "my-plugin");
    path.createDirectory();
    path.join("test-file").write(new Int8Array(0));
    let subdir = path.join("test-dir/something/whatever");
    subdir.createDirectories();
    let file = subdir.join("file");
    file.write("Hello");
    Assert.assertTrue(file.exists());
    path.deleteRecursively();
    Assert.assertFalse(file.exists());
    Assert.assertFalse(path.exists());
  }

}

