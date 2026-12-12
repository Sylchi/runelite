import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ShaderException } from './ShaderException.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Template } from './template/Template.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Shader {
  units = new ArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    units: { type: "List", anns: ["VisibleForTesting"], ctor: () => List },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Shader.__clinitDone) return;
    Shader.__clinitDone = true;
  }

  add(type, name) {
    this.units.add(new Unit(type, name));
    return this;
  }

  compile(template) {
    let program = glCreateProgram();
    let shaders = new Int32Array(this.units.size());
    let i = 0;
    let ok = false;
    try {
      while ((i < shaders.length))
      {
        let unit = this.units.get_(i);
        let shader = glCreateShader(unit.type);
        if ((shader == 0))
        {
          throw new ShaderException(("Unable to create shader of type " + unit.type));
        }
        let source = template.load(unit.filename);
        glShaderSource(shader, source);
        glCompileShader(shader);
        if ((glGetShaderi(shader, GL_COMPILE_STATUS) != GL_TRUE))
        {
          let err = glGetShaderInfoLog(shader);
          glDeleteShader(shader);
          Shader.logShaderSource(source);
          throw new ShaderException(err);
        }
        glAttachShader(program, shader);
        (shaders[(i++)] = shader);
      }
      glLinkProgram(program);
      if ((glGetProgrami(program, GL_LINK_STATUS) == GL_FALSE))
      {
        let err = glGetProgramInfoLog(program);
        throw new ShaderException(err);
      }
      glValidateProgram(program);
      if ((glGetProgrami(program, GL_VALIDATE_STATUS) == GL_FALSE))
      {
        let err = glGetProgramInfoLog(program);
        throw new ShaderException(err);
      }
      (ok = true);
    }
    finally
    {
      while ((i > 0))
      {
        let shader = shaders[(i--)];
        glDetachShader(program, shader);
        glDeleteShader(shader);
      }
      if ((!ok))
      {
        glDeleteProgram(program);
      }
    }
    return program;
  }

  static logShaderSource(source) {
    Shader.__clinit();
    let lineNum = 1;
    for (const line of source.split("\n"))
    {
      Shader.log.error("{}: {}", (lineNum++), line);
    }
  }

}


export class Unit {
  type = 0;
  filename;

  static __fieldAnns = {
    type: { type: "int", anns: ["Getter"] },
    filename: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Unit.__clinitDone) return;
    Unit.__clinitDone = true;
  }

}

