import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Animation } from '../../../api/Animation.js';
import { Client } from '../../../api/Client.js';
import { Model } from '../../../api/Model.js';
import { RuneLiteObject } from '../../../api/RuneLiteObject.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ClientThread } from '../../callback/ClientThread.js';

export class Lootbeam {
  runeLiteObject;
  client;
  clientThread;
  color;
  style;

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "Color", ctor: () => Color }, { type: "Style" }],
  };

  constructor(client, clientThread, worldPoint, color, style) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.runeLiteObject = client.createRuneLiteObject());
    (this.color = color);
    (this.style = style);
    this.update();
    this.runeLiteObject.setShouldLoop(true);
    let lp = LocalPoint.fromWorld(client, worldPoint);
    this.runeLiteObject.setLocation(lp, client.getPlane());
    this.runeLiteObject.setActive(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Lootbeam.__clinitDone) return;
    Lootbeam.__clinitDone = true;
  }

  static anim(id) {
    Lootbeam.__clinit();
    return (b) => b.client.loadAnimation(id);
  }

  getWorldView() {
    return this.runeLiteObject.getWorldView();
  }

  setColor(color) {
    if (((this.color != null) && __eq(this.color, color)))
    {
      return;
    }
    (this.color = color);
    this.update();
  }

  setStyle(style) {
    if ((this.style == style))
    {
      return;
    }
    (this.style = style);
    this.update();
  }

  update() {
    this.clientThread.invoke(() => {
      let model = this.style.modelSupplier.apply(this);
      if ((model == null))
      {
        return false;
      }
      let anim = this.style.animationSupplier.apply(this);
      this.runeLiteObject.setAnimation(anim);
      this.runeLiteObject.setModel(model);
      return true;
});
  }

  remove() {
    this.runeLiteObject.setActive(false);
  }

}


export class Style {
  static LIGHT = Object.assign(new Style(), { __enumName: "LIGHT" });
  static MODERN = Object.assign(new Style(), { __enumName: "MODERN" });
  name() { return this.__enumName; }
  static values() { return [Style.LIGHT, Style.MODERN]; }

  modelSupplier;
  animationSupplier;

  static __clinitDone = false;
  static __clinit() {
    if (Style.__clinitDone) return;
    Style.__clinitDone = true;
  }

}

