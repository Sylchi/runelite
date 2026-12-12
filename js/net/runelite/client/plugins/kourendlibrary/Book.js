import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { ItemManager } from '../../game/ItemManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Book {
  static RADAS_CENSUS = Object.assign(new Book(), { __enumName: "RADAS_CENSUS" });
  static RICKTORS_DIARY_7 = Object.assign(new Book(), { __enumName: "RICKTORS_DIARY_7" });
  static EATHRAM_RADA_EXTRACT = Object.assign(new Book(), { __enumName: "EATHRAM_RADA_EXTRACT" });
  static KILLING_OF_A_KING = Object.assign(new Book(), { __enumName: "KILLING_OF_A_KING" });
  static HOSIDIUS_LETTER = Object.assign(new Book(), { __enumName: "HOSIDIUS_LETTER" });
  static WINTERTODT_PARABLE = Object.assign(new Book(), { __enumName: "WINTERTODT_PARABLE" });
  static TWILL_ACCORD = Object.assign(new Book(), { __enumName: "TWILL_ACCORD" });
  static BYRNES_CORONATION_SPEECH = Object.assign(new Book(), { __enumName: "BYRNES_CORONATION_SPEECH" });
  static IDEOLOGY_OF_DARKNESS = Object.assign(new Book(), { __enumName: "IDEOLOGY_OF_DARKNESS" });
  static RADAS_JOURNEY = Object.assign(new Book(), { __enumName: "RADAS_JOURNEY" });
  static TRANSVERGENCE_THEORY = Object.assign(new Book(), { __enumName: "TRANSVERGENCE_THEORY" });
  static TRISTESSAS_TRAGEDY = Object.assign(new Book(), { __enumName: "TRISTESSAS_TRAGEDY" });
  static TREACHERY_OF_ROYALTY = Object.assign(new Book(), { __enumName: "TREACHERY_OF_ROYALTY" });
  static TRANSPORTATION_INCANTATIONS = Object.assign(new Book(), { __enumName: "TRANSPORTATION_INCANTATIONS" });
  static SOUL_JOURNEY = Object.assign(new Book(), { __enumName: "SOUL_JOURNEY" });
  static VARLAMORE_ENVOY = Object.assign(new Book(), { __enumName: "VARLAMORE_ENVOY" });
  name() { return this.__enumName; }
  static values() { return [Book.RADAS_CENSUS, Book.RICKTORS_DIARY_7, Book.EATHRAM_RADA_EXTRACT, Book.KILLING_OF_A_KING, Book.HOSIDIUS_LETTER, Book.WINTERTODT_PARABLE, Book.TWILL_ACCORD, Book.BYRNES_CORONATION_SPEECH, Book.IDEOLOGY_OF_DARKNESS, Book.RADAS_JOURNEY, Book.TRANSVERGENCE_THEORY, Book.TRISTESSAS_TRAGEDY, Book.TREACHERY_OF_ROYALTY, Book.TRANSPORTATION_INCANTATIONS, Book.SOUL_JOURNEY, Book.VARLAMORE_ENVOY]; }

  static BY_ID = Book.buildById();
  static BY_NAME = Book.buildByName();
  item = 0;
  name;
  shortName;
  icon;

  static __fieldAnns = {
    item: { type: "int", anns: ["Getter"] },
    name: { type: "String", anns: ["Getter"], ctor: () => String },
    shortName: { type: "String", anns: ["Getter"], ctor: () => String },
    icon: { type: "AsyncBufferedImage", anns: ["Getter"], ctor: () => AsyncBufferedImage },
  };

  static __ctorParams = {
    3: [{ type: "int" }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(id, shortName, name) {
    (this.item = id);
    (this.shortName = shortName);
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Book.__clinitDone) return;
    Book.__clinitDone = true;
  }

  static buildById() {
    Book.__clinit();
    let byId = new HashMap();
    for (const b of Book.values())
    {
      byId.put(b.item, b);
    }
    return Collections.unmodifiableMap(byId);
  }

  static buildByName() {
    Book.__clinit();
    let byName = new HashMap();
    for (const b of Book.values())
    {
      byName.put(b.name, b);
    }
    return Collections.unmodifiableMap(byName);
  }

  static byId(id) {
    Book.__clinit();
    return Book.BY_ID.get_(id);
  }

  static byName(name) {
    Book.__clinit();
    return Book.BY_NAME.get_(name);
  }

  static fillImages(itemManager) {
    Book.__clinit();
    for (const b of values())
    {
      (b.icon = itemManager.getImage(b.item));
    }
  }

}

export const RADAS_CENSUS = Book.RADAS_CENSUS;
export const RICKTORS_DIARY_7 = Book.RICKTORS_DIARY_7;
export const EATHRAM_RADA_EXTRACT = Book.EATHRAM_RADA_EXTRACT;
export const KILLING_OF_A_KING = Book.KILLING_OF_A_KING;
export const HOSIDIUS_LETTER = Book.HOSIDIUS_LETTER;
export const WINTERTODT_PARABLE = Book.WINTERTODT_PARABLE;
export const TWILL_ACCORD = Book.TWILL_ACCORD;
export const BYRNES_CORONATION_SPEECH = Book.BYRNES_CORONATION_SPEECH;
export const IDEOLOGY_OF_DARKNESS = Book.IDEOLOGY_OF_DARKNESS;
export const RADAS_JOURNEY = Book.RADAS_JOURNEY;
export const TRANSVERGENCE_THEORY = Book.TRANSVERGENCE_THEORY;
export const TRISTESSAS_TRAGEDY = Book.TRISTESSAS_TRAGEDY;
export const TREACHERY_OF_ROYALTY = Book.TREACHERY_OF_ROYALTY;
export const TRANSPORTATION_INCANTATIONS = Book.TRANSPORTATION_INCANTATIONS;
export const SOUL_JOURNEY = Book.SOUL_JOURNEY;
export const VARLAMORE_ENVOY = Book.VARLAMORE_ENVOY;
export const BY_ID = Book.BY_ID;
export const BY_NAME = Book.BY_NAME;
export const buildById = Book.buildById;
export const buildByName = Book.buildByName;
export const byId = Book.byId;
export const byName = Book.byName;
export const fillImages = Book.fillImages;

