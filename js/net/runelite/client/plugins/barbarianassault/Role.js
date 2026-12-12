import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class Role {
  static ATTACKER = Object.assign(new Role(), { __enumName: "ATTACKER" });
  static DEFENDER = Object.assign(new Role(), { __enumName: "DEFENDER" });
  static COLLECTOR = Object.assign(new Role(), { __enumName: "COLLECTOR" });
  static HEALER = Object.assign(new Role(), { __enumName: "HEALER" });
  name() { return this.__enumName; }
  static values() { return [Role.ATTACKER, Role.DEFENDER, Role.COLLECTOR, Role.HEALER]; }

  roleText = 0;
  roleSprite = 0;

  getRoleText() {
    return this.roleText;
  }

  setRoleText(v) {
    this.roleText = v;
  }

  getRoleSprite() {
    return this.roleSprite;
  }

  setRoleSprite(v) {
    this.roleSprite = v;
  }

  static __fieldAnns = {
    roleText: { type: "int", anns: ["Component"] },
    roleSprite: { type: "int", anns: ["Component"] },
  };

  constructor(a0, a1) {
    this.roleText = a0;
    this.roleSprite = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Role.__clinitDone) return;
    Role.__clinitDone = true;
  }

  toString() {
    return name();
  }

}

