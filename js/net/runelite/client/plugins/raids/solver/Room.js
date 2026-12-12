import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class Room {
  position = 0;
  symbol;
  next;
  previous;

  static __fieldAnns = {
    position: { type: "int", anns: ["Getter"] },
    symbol: { type: "char", anns: ["Getter"] },
    next: { type: "Room", anns: ["Getter","Setter"], ctor: () => Room },
    previous: { type: "Room", anns: ["Getter","Setter"], ctor: () => Room },
  };

  static __ctorParams = {
    2: [{ type: "int" }, { type: "char" }],
  };

  constructor(position, symbol) {
    (this.position = position);
    (this.symbol = symbol);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Room.__clinitDone) return;
    Room.__clinitDone = true;
  }

}

