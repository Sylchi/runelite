import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';

export class Boss {
  static GENERAL_GRAARDOR = Object.assign(new Boss(), { __enumName: "GENERAL_GRAARDOR" });
  static KRIL_TSUTSAROTH = Object.assign(new Boss(), { __enumName: "KRIL_TSUTSAROTH" });
  static KREEARRA = Object.assign(new Boss(), { __enumName: "KREEARRA" });
  static COMMANDER_ZILYANA = Object.assign(new Boss(), { __enumName: "COMMANDER_ZILYANA" });
  static CALLISTO = Object.assign(new Boss(), { __enumName: "CALLISTO" });
  static ARTIO = Object.assign(new Boss(), { __enumName: "ARTIO" });
  static CHAOS_ELEMENTAL = Object.assign(new Boss(), { __enumName: "CHAOS_ELEMENTAL" });
  static CHAOS_FANATIC = Object.assign(new Boss(), { __enumName: "CHAOS_FANATIC" });
  static CRAZY_ARCHAEOLOGIST = Object.assign(new Boss(), { __enumName: "CRAZY_ARCHAEOLOGIST" });
  static KING_BLACK_DRAGON = Object.assign(new Boss(), { __enumName: "KING_BLACK_DRAGON" });
  static SCORPIA = Object.assign(new Boss(), { __enumName: "SCORPIA" });
  static SCURRIUS = Object.assign(new Boss(), { __enumName: "SCURRIUS" });
  static SCURRIUS_PRIVATE = Object.assign(new Boss(), { __enumName: "SCURRIUS_PRIVATE" });
  static VENENATIS = Object.assign(new Boss(), { __enumName: "VENENATIS" });
  static SPINDEL = Object.assign(new Boss(), { __enumName: "SPINDEL" });
  static VETION = Object.assign(new Boss(), { __enumName: "VETION" });
  static CALVARION = Object.assign(new Boss(), { __enumName: "CALVARION" });
  static DAGANNOTH_PRIME = Object.assign(new Boss(), { __enumName: "DAGANNOTH_PRIME" });
  static DAGANNOTH_REX = Object.assign(new Boss(), { __enumName: "DAGANNOTH_REX" });
  static DAGANNOTH_SUPREME = Object.assign(new Boss(), { __enumName: "DAGANNOTH_SUPREME" });
  static CORPOREAL_BEAST = Object.assign(new Boss(), { __enumName: "CORPOREAL_BEAST" });
  static GIANT_MOLE = Object.assign(new Boss(), { __enumName: "GIANT_MOLE" });
  static DERANGED_ARCHAEOLOGIST = Object.assign(new Boss(), { __enumName: "DERANGED_ARCHAEOLOGIST" });
  static CERBERUS = Object.assign(new Boss(), { __enumName: "CERBERUS" });
  static THERMONUCLEAR_SMOKE_DEVIL = Object.assign(new Boss(), { __enumName: "THERMONUCLEAR_SMOKE_DEVIL" });
  static KRAKEN = Object.assign(new Boss(), { __enumName: "KRAKEN" });
  static KALPHITE_QUEEN = Object.assign(new Boss(), { __enumName: "KALPHITE_QUEEN" });
  static DUSK = Object.assign(new Boss(), { __enumName: "DUSK" });
  static ALCHEMICAL_HYDRA = Object.assign(new Boss(), { __enumName: "ALCHEMICAL_HYDRA" });
  static SARACHNIS = Object.assign(new Boss(), { __enumName: "SARACHNIS" });
  static ZALCANO = Object.assign(new Boss(), { __enumName: "ZALCANO" });
  static PHANTOM_MUSPAH = Object.assign(new Boss(), { __enumName: "PHANTOM_MUSPAH" });
  static THE_LEVIATHAN = Object.assign(new Boss(), { __enumName: "THE_LEVIATHAN" });
  static ARAXXOR = Object.assign(new Boss(), { __enumName: "ARAXXOR" });
  static AMOXLIATL = Object.assign(new Boss(), { __enumName: "AMOXLIATL" });
  static HUEYCOATL = Object.assign(new Boss(), { __enumName: "HUEYCOATL" });
  static SHELLBANE_GRYPHON = Object.assign(new Boss(), { __enumName: "SHELLBANE_GRYPHON" });
  static BRUTUS = Object.assign(new Boss(), { __enumName: "BRUTUS" });
  static MAD_ANGEL = Object.assign(new Boss(), { __enumName: "MAD_ANGEL" });
  name() { return this.__enumName; }
  static values() { return [Boss.GENERAL_GRAARDOR, Boss.KRIL_TSUTSAROTH, Boss.KREEARRA, Boss.COMMANDER_ZILYANA, Boss.CALLISTO, Boss.ARTIO, Boss.CHAOS_ELEMENTAL, Boss.CHAOS_FANATIC, Boss.CRAZY_ARCHAEOLOGIST, Boss.KING_BLACK_DRAGON, Boss.SCORPIA, Boss.SCURRIUS, Boss.SCURRIUS_PRIVATE, Boss.VENENATIS, Boss.SPINDEL, Boss.VETION, Boss.CALVARION, Boss.DAGANNOTH_PRIME, Boss.DAGANNOTH_REX, Boss.DAGANNOTH_SUPREME, Boss.CORPOREAL_BEAST, Boss.GIANT_MOLE, Boss.DERANGED_ARCHAEOLOGIST, Boss.CERBERUS, Boss.THERMONUCLEAR_SMOKE_DEVIL, Boss.KRAKEN, Boss.KALPHITE_QUEEN, Boss.DUSK, Boss.ALCHEMICAL_HYDRA, Boss.SARACHNIS, Boss.ZALCANO, Boss.PHANTOM_MUSPAH, Boss.THE_LEVIATHAN, Boss.ARAXXOR, Boss.AMOXLIATL, Boss.HUEYCOATL, Boss.SHELLBANE_GRYPHON, Boss.BRUTUS, Boss.MAD_ANGEL]; }

  static bosses;
  id = 0;
  spawnTime;
  itemSpriteId = 0;
  ignoreDead;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getSpawnTime() {
    return this.spawnTime;
  }

  setSpawnTime(v) {
    this.spawnTime = v;
  }

  getItemSpriteId() {
    return this.itemSpriteId;
  }

  setItemSpriteId(v) {
    this.itemSpriteId = v;
  }

  isIgnoreDead() {
    return this.ignoreDead;
  }

  setIgnoreDead(v) {
    this.ignoreDead = v;
  }

  static __ctorParams = {
    4: [{ type: "int" }, { type: "long" }, { type: "TemporalUnit" }, { type: "int" }],
    5: [{ type: "int" }, { type: "long" }, { type: "TemporalUnit" }, { type: "int" }, { type: "boolean" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'boolean') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(id, period, unit, itemSpriteId) {
    this.__ctor1(id, period, unit, itemSpriteId, false);
  }

  __ctor1(id, period, unit, itemSpriteId, ignoreDead) {
    (this.id = id);
    (this.spawnTime = Duration.of_(period, unit));
    (this.itemSpriteId = itemSpriteId);
    (this.ignoreDead = ignoreDead);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Boss.__clinitDone) return;
    Boss.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const boss of values())
    {
      builder.put(boss.getId(), boss);
    }
    (Boss.bosses = builder.build());
  }

  static find(id) {
    Boss.__clinit();
    return Boss.bosses.get_(id);
  }

}

