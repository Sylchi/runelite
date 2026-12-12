import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KourendLibraryPlugin } from './KourendLibraryPlugin.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { Book } from './Book.js';

export class Bookcase {
  location;
  index;
  isBookSet;
  book;
  possibleBooks = new HashSet();

  static __fieldAnns = {
    location: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    index: { type: "List", anns: ["Getter"], ctor: () => List },
    isBookSet: { type: "boolean", anns: ["Getter"] },
    book: { type: "Book", anns: ["Getter"], ctor: () => Book },
    possibleBooks: { type: "Set", anns: ["Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(location) {
    (this.location = location);
    (this.index = new ArrayList());
  }

  static __clinitDone = false;
  static __clinit() {
    if (Bookcase.__clinitDone) return;
    Bookcase.__clinitDone = true;
  }

  clearBook() {
    (this.book = null);
    (this.isBookSet = false);
  }

  setBook(book) {
    (this.book = book);
    (this.isBookSet = true);
  }

  getLocationString() {
    let b = new StringBuilder();
    let north = (this.location.getY() > 3815);
    let west = (this.location.getX() < 1625);
    if ((this.location.getPlane() == 0))
    {
      (north = (this.location.getY() > 3813));
      (west = (this.location.getX() < 1627));
    }
    if ((north && west))
    {
      b.append("Northwest");
    }
    else
    if (north)
    {
      b.append("Northeast");
    }
    else
    if (west)
    {
      b.append("Southwest");
    }
    else
    {
      b.append("Center");
    }
    b.append(32);
    switch (this.location.getPlane()) {
      case 0:
      case 1:
      case 2:
    }
    if (KourendLibraryPlugin.debug)
    {
      b.append(32).append(this.index.stream().map(__mref(Object, "toString")).collect(Collectors.joining(", ")));
    }
    return b.toString();
  }

}

