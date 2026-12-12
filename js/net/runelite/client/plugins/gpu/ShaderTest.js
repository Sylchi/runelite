import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GpuPlugin } from './GpuPlugin.js';
import { TextureManager } from './TextureManager.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { File } from '../../../../../../tools/runtime/java/io/File.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../../tools/runtime/java/nio/file/Files.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ColorBlindMode } from './config/ColorBlindMode.js';
import { UIScalingMode } from './config/UIScalingMode.js';
import { Template } from './template/Template.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { Assume } from '../../../../../../tools/runtime/org/junit/Assume.js';
import { TemporaryFolder } from '../../../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { Shader } from './Shader.js';

export class ShaderTest {
  temp = new TemporaryFolder();

  static __fieldAnns = {
    temp: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ShaderTest.__clinitDone) return;
    ShaderTest.__clinitDone = true;
  }

  testShaders() {
    let verifier = System.getProperty("glslang.path");
    Assume.assumeFalse("glslang.path is not set", Strings.isNullOrEmpty(verifier));
    let templates = [new Template().addInclude((GpuPlugin).class).add((key) => {
      if (__eq("texture_config", key))
      {
        return (("#define TEXTURE_COUNT " + TextureManager.TEXTURE_COUNT) + "\n");
      }
      if (__eq("sampling_mode", key))
      {
        return (("#define SAMPLING_MODE " + UIScalingMode.XBR.ordinal()) + "\n");
      }
      if (__eq("colorblind_mode", key))
      {
        return (("#define COLORBLIND_MODE " + ColorBlindMode.DEUTERANOPE.ordinal()) + "\n");
      }
      return null;
})];
    let shaders = [GpuPlugin.PROGRAM, GpuPlugin.UI_PROGRAM];
    for (const t of templates)
    {
      for (const s of shaders)
      {
        this.verify(t, s);
      }
    }
  }

  verify(template, shader) {
    let folder = this.temp.newFolder();
    let args = new ArrayList();
    args.add(System.getProperty("glslang.path"));
    args.add("-l");
    for (const u of shader.units)
    {
      let contents = template.load(u.getFilename());
      let ext;
      switch (u.getType()) {
        case GL43C.GL_VERTEX_SHADER:
        case GL43C.GL_TESS_CONTROL_SHADER:
        case GL43C.GL_TESS_EVALUATION_SHADER:
        case GL43C.GL_GEOMETRY_SHADER:
        case GL43C.GL_FRAGMENT_SHADER:
        case GL43C.GL_COMPUTE_SHADER:
        default:
      }
      let file = new File(folder, ((u.getFilename() + ".") + ext));
      Files.write(file.toPath(), __getBytes(contents));
      args.add(file.getAbsolutePath());
    }
    let pb = new ProcessBuilder(args.toArray(new Array(0)));
    pb.inheritIO();
    let proc = pb.start();
    if ((proc.waitFor() != 0))
    {
      Assert.fail();
    }
  }

}

