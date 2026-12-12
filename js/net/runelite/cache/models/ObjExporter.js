import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { JagexColor } from './JagexColor.js';
import { PrintWriter } from '../../../../../tools/runtime/java/io/PrintWriter.js';
import { TextureManager } from '../TextureManager.js';
import { ModelDefinition } from '../definitions/ModelDefinition.js';
import { TextureDefinition } from '../definitions/TextureDefinition.js';
import { VertexNormal } from './VertexNormal.js';

export class ObjExporter {
  static __f_BRIGHTNESS_done = false;
  static get BRIGHTNESS() {
    if (!ObjExporter.__f_BRIGHTNESS_done) { ObjExporter.__f_BRIGHTNESS_done = true; ObjExporter.__f_BRIGHTNESS = JagexColor.BRIGHTNESS_MIN; }
    return ObjExporter.__f_BRIGHTNESS;
  }
  static set BRIGHTNESS(v) { ObjExporter.__f_BRIGHTNESS = v; ObjExporter.__f_BRIGHTNESS_done = true; }
  textureManager;
  model;

  static __ctorParams = {
    2: [{ type: "TextureManager", ctor: () => TextureManager }, { type: "ModelDefinition", ctor: () => ModelDefinition }],
  };

  constructor(textureManager, model) {
    (this.textureManager = textureManager);
    (this.model = model);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjExporter.__clinitDone) return;
    ObjExporter.__clinitDone = true;
  }

  export_(objWriter, mtlWriter) {
    this.model.computeNormals();
    this.model.computeTextureUVCoordinates();
    objWriter.println((("mtllib " + this.model.id) + ".mtl"));
    objWriter.println("o runescapemodel");
    for (let i = 0; (i < this.model.vertexCount); (i++))
    {
      objWriter.println(((((("v " + this.model.vertexX[i]) + " ") + (this.model.vertexY[i] * (-1))) + " ") + (this.model.vertexZ[i] * (-1))));
    }
    if ((this.model.faceTextures != null))
    {
      let u = this.model.faceTextureUCoordinates;
      let v = this.model.faceTextureVCoordinates;
      for (let i = 0; (i < this.model.faceCount); (i++))
      {
        objWriter.println(((("vt " + u[i][0]) + " ") + v[i][0]));
        objWriter.println(((("vt " + u[i][1]) + " ") + v[i][1]));
        objWriter.println(((("vt " + u[i][2]) + " ") + v[i][2]));
      }
    }
    for (const normal of this.model.vertexNormals)
    {
      objWriter.println(((((("vn " + normal.x) + " ") + normal.y) + " ") + normal.z));
    }
    for (let i = 0; (i < this.model.faceCount); (i++))
    {
      let x = (this.model.faceIndices1[i] + 1);
      let y = (this.model.faceIndices2[i] + 1);
      let z = (this.model.faceIndices3[i] + 1);
      objWriter.println(("usemtl m" + i));
      if ((this.model.faceTextures != null))
      {
        objWriter.println(((((((((((("f " + x) + "/") + ((i * 3) + 1)) + " ") + y) + "/") + ((i * 3) + 2)) + " ") + z) + "/") + ((i * 3) + 3)));
      }
      else
      {
        objWriter.println(((((("f " + x) + " ") + y) + " ") + z));
      }
      objWriter.println("");
    }
    for (let i = 0; (i < this.model.faceCount); (i++))
    {
      let textureId = (-1);
      if ((this.model.faceTextures != null))
      {
        (textureId = this.model.faceTextures[i]);
      }
      mtlWriter.println(("newmtl m" + i));
      if ((textureId == (-1)))
      {
        let rgb = JagexColor.HSLtoRGB(this.model.faceColors[i], ObjExporter.BRIGHTNESS);
        let r = (((rgb >> 16) & 255) / 255);
        let g = (((rgb >> 8) & 255) / 255);
        let b = ((rgb & 255) / 255);
        mtlWriter.println(((((("Kd " + r) + " ") + g) + " ") + b));
      }
      else
      {
        let texture = this.textureManager.findTexture(textureId);
        (texture != null);
        mtlWriter.println((("map_Kd sprite/" + texture.getFileIds()[0]) + "-0.png"));
      }
      let alpha = 0;
      if ((this.model.faceTransparencies != null))
      {
        (alpha = (this.model.faceTransparencies[i] & 255));
      }
      if ((alpha != 0))
      {
        mtlWriter.println(("d " + (alpha / 255)));
      }
    }
  }

}

