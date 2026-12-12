import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class InventoryID {
  static __f_TRAWLER_REWARDINV_done = false;
  static get TRAWLER_REWARDINV() {
    if (!InventoryID.__f_TRAWLER_REWARDINV_done) { InventoryID.__f_TRAWLER_REWARDINV_done = true; InventoryID.__f_TRAWLER_REWARDINV = 0; }
    return InventoryID.__f_TRAWLER_REWARDINV;
  }
  static set TRAWLER_REWARDINV(v) { InventoryID.__f_TRAWLER_REWARDINV = v; InventoryID.__f_TRAWLER_REWARDINV_done = true; }
  static __f_AXESHOP_done = false;
  static get AXESHOP() {
    if (!InventoryID.__f_AXESHOP_done) { InventoryID.__f_AXESHOP_done = true; InventoryID.__f_AXESHOP = 1; }
    return InventoryID.__f_AXESHOP;
  }
  static set AXESHOP(v) { InventoryID.__f_AXESHOP = v; InventoryID.__f_AXESHOP_done = true; }
  static __f_ARMOURSHOP_done = false;
  static get ARMOURSHOP() {
    if (!InventoryID.__f_ARMOURSHOP_done) { InventoryID.__f_ARMOURSHOP_done = true; InventoryID.__f_ARMOURSHOP = 2; }
    return InventoryID.__f_ARMOURSHOP;
  }
  static set ARMOURSHOP(v) { InventoryID.__f_ARMOURSHOP = v; InventoryID.__f_ARMOURSHOP_done = true; }
  static __f_GENERALSHOP1_done = false;
  static get GENERALSHOP1() {
    if (!InventoryID.__f_GENERALSHOP1_done) { InventoryID.__f_GENERALSHOP1_done = true; InventoryID.__f_GENERALSHOP1 = 3; }
    return InventoryID.__f_GENERALSHOP1;
  }
  static set GENERALSHOP1(v) { InventoryID.__f_GENERALSHOP1 = v; InventoryID.__f_GENERALSHOP1_done = true; }
  static __f_GENERALSHOP2_done = false;
  static get GENERALSHOP2() {
    if (!InventoryID.__f_GENERALSHOP2_done) { InventoryID.__f_GENERALSHOP2_done = true; InventoryID.__f_GENERALSHOP2 = 4; }
    return InventoryID.__f_GENERALSHOP2;
  }
  static set GENERALSHOP2(v) { InventoryID.__f_GENERALSHOP2 = v; InventoryID.__f_GENERALSHOP2_done = true; }
  static __f_RUNESHOP_done = false;
  static get RUNESHOP() {
    if (!InventoryID.__f_RUNESHOP_done) { InventoryID.__f_RUNESHOP_done = true; InventoryID.__f_RUNESHOP = 5; }
    return InventoryID.__f_RUNESHOP;
  }
  static set RUNESHOP(v) { InventoryID.__f_RUNESHOP = v; InventoryID.__f_RUNESHOP_done = true; }
  static __f_SWORDSHOP_done = false;
  static get SWORDSHOP() {
    if (!InventoryID.__f_SWORDSHOP_done) { InventoryID.__f_SWORDSHOP_done = true; InventoryID.__f_SWORDSHOP = 6; }
    return InventoryID.__f_SWORDSHOP;
  }
  static set SWORDSHOP(v) { InventoryID.__f_SWORDSHOP = v; InventoryID.__f_SWORDSHOP_done = true; }
  static __f_ARCHERYSHOP_done = false;
  static get ARCHERYSHOP() {
    if (!InventoryID.__f_ARCHERYSHOP_done) { InventoryID.__f_ARCHERYSHOP_done = true; InventoryID.__f_ARCHERYSHOP = 7; }
    return InventoryID.__f_ARCHERYSHOP;
  }
  static set ARCHERYSHOP(v) { InventoryID.__f_ARCHERYSHOP = v; InventoryID.__f_ARCHERYSHOP_done = true; }
  static __f_CLOTHESHOP_done = false;
  static get CLOTHESHOP() {
    if (!InventoryID.__f_CLOTHESHOP_done) { InventoryID.__f_CLOTHESHOP_done = true; InventoryID.__f_CLOTHESHOP = 8; }
    return InventoryID.__f_CLOTHESHOP;
  }
  static set CLOTHESHOP(v) { InventoryID.__f_CLOTHESHOP = v; InventoryID.__f_CLOTHESHOP_done = true; }
  static __f_STAFFSHOP_done = false;
  static get STAFFSHOP() {
    if (!InventoryID.__f_STAFFSHOP_done) { InventoryID.__f_STAFFSHOP_done = true; InventoryID.__f_STAFFSHOP = 9; }
    return InventoryID.__f_STAFFSHOP;
  }
  static set STAFFSHOP(v) { InventoryID.__f_STAFFSHOP = v; InventoryID.__f_STAFFSHOP_done = true; }
  static __f_HELMETSHOP_done = false;
  static get HELMETSHOP() {
    if (!InventoryID.__f_HELMETSHOP_done) { InventoryID.__f_HELMETSHOP_done = true; InventoryID.__f_HELMETSHOP = 10; }
    return InventoryID.__f_HELMETSHOP;
  }
  static set HELMETSHOP(v) { InventoryID.__f_HELMETSHOP = v; InventoryID.__f_HELMETSHOP_done = true; }
  static __f_SCIMITARSHOP_done = false;
  static get SCIMITARSHOP() {
    if (!InventoryID.__f_SCIMITARSHOP_done) { InventoryID.__f_SCIMITARSHOP_done = true; InventoryID.__f_SCIMITARSHOP = 11; }
    return InventoryID.__f_SCIMITARSHOP;
  }
  static set SCIMITARSHOP(v) { InventoryID.__f_SCIMITARSHOP = v; InventoryID.__f_SCIMITARSHOP_done = true; }
  static __f_LEGSSHOP_done = false;
  static get LEGSSHOP() {
    if (!InventoryID.__f_LEGSSHOP_done) { InventoryID.__f_LEGSSHOP_done = true; InventoryID.__f_LEGSSHOP = 12; }
    return InventoryID.__f_LEGSSHOP;
  }
  static set LEGSSHOP(v) { InventoryID.__f_LEGSSHOP = v; InventoryID.__f_LEGSSHOP_done = true; }
  static __f_GENERALSHOP3_done = false;
  static get GENERALSHOP3() {
    if (!InventoryID.__f_GENERALSHOP3_done) { InventoryID.__f_GENERALSHOP3_done = true; InventoryID.__f_GENERALSHOP3 = 13; }
    return InventoryID.__f_GENERALSHOP3;
  }
  static set GENERALSHOP3(v) { InventoryID.__f_GENERALSHOP3 = v; InventoryID.__f_GENERALSHOP3_done = true; }
  static __f_MININGSTORE_done = false;
  static get MININGSTORE() {
    if (!InventoryID.__f_MININGSTORE_done) { InventoryID.__f_MININGSTORE_done = true; InventoryID.__f_MININGSTORE = 14; }
    return InventoryID.__f_MININGSTORE;
  }
  static set MININGSTORE(v) { InventoryID.__f_MININGSTORE = v; InventoryID.__f_MININGSTORE_done = true; }
  static __f_SHIELDSHOP_done = false;
  static get SHIELDSHOP() {
    if (!InventoryID.__f_SHIELDSHOP_done) { InventoryID.__f_SHIELDSHOP_done = true; InventoryID.__f_SHIELDSHOP = 15; }
    return InventoryID.__f_SHIELDSHOP;
  }
  static set SHIELDSHOP(v) { InventoryID.__f_SHIELDSHOP = v; InventoryID.__f_SHIELDSHOP_done = true; }
  static __f_SKIRTSHOP_done = false;
  static get SKIRTSHOP() {
    if (!InventoryID.__f_SKIRTSHOP_done) { InventoryID.__f_SKIRTSHOP_done = true; InventoryID.__f_SKIRTSHOP = 16; }
    return InventoryID.__f_SKIRTSHOP;
  }
  static set SKIRTSHOP(v) { InventoryID.__f_SKIRTSHOP = v; InventoryID.__f_SKIRTSHOP_done = true; }
  static __f_GENERALSHOP4_done = false;
  static get GENERALSHOP4() {
    if (!InventoryID.__f_GENERALSHOP4_done) { InventoryID.__f_GENERALSHOP4_done = true; InventoryID.__f_GENERALSHOP4 = 17; }
    return InventoryID.__f_GENERALSHOP4;
  }
  static set GENERALSHOP4(v) { InventoryID.__f_GENERALSHOP4 = v; InventoryID.__f_GENERALSHOP4_done = true; }
  static __f_CHAMPIONSHOP_done = false;
  static get CHAMPIONSHOP() {
    if (!InventoryID.__f_CHAMPIONSHOP_done) { InventoryID.__f_CHAMPIONSHOP_done = true; InventoryID.__f_CHAMPIONSHOP = 18; }
    return InventoryID.__f_CHAMPIONSHOP;
  }
  static set CHAMPIONSHOP(v) { InventoryID.__f_CHAMPIONSHOP = v; InventoryID.__f_CHAMPIONSHOP_done = true; }
  static __f_MACESHOP_done = false;
  static get MACESHOP() {
    if (!InventoryID.__f_MACESHOP_done) { InventoryID.__f_MACESHOP_done = true; InventoryID.__f_MACESHOP = 19; }
    return InventoryID.__f_MACESHOP;
  }
  static set MACESHOP(v) { InventoryID.__f_MACESHOP = v; InventoryID.__f_MACESHOP_done = true; }
  static __f_FOODSHOP_done = false;
  static get FOODSHOP() {
    if (!InventoryID.__f_FOODSHOP_done) { InventoryID.__f_FOODSHOP_done = true; InventoryID.__f_FOODSHOP = 20; }
    return InventoryID.__f_FOODSHOP;
  }
  static set FOODSHOP(v) { InventoryID.__f_FOODSHOP = v; InventoryID.__f_FOODSHOP_done = true; }
  static __f_BATTLEAXESHOP_done = false;
  static get BATTLEAXESHOP() {
    if (!InventoryID.__f_BATTLEAXESHOP_done) { InventoryID.__f_BATTLEAXESHOP_done = true; InventoryID.__f_BATTLEAXESHOP = 21; }
    return InventoryID.__f_BATTLEAXESHOP;
  }
  static set BATTLEAXESHOP(v) { InventoryID.__f_BATTLEAXESHOP = v; InventoryID.__f_BATTLEAXESHOP_done = true; }
  static __f_CHAINMAILSHOP_done = false;
  static get CHAINMAILSHOP() {
    if (!InventoryID.__f_CHAINMAILSHOP_done) { InventoryID.__f_CHAINMAILSHOP_done = true; InventoryID.__f_CHAINMAILSHOP = 22; }
    return InventoryID.__f_CHAINMAILSHOP;
  }
  static set CHAINMAILSHOP(v) { InventoryID.__f_CHAINMAILSHOP = v; InventoryID.__f_CHAINMAILSHOP_done = true; }
  static __f_GENERALDWARF_done = false;
  static get GENERALDWARF() {
    if (!InventoryID.__f_GENERALDWARF_done) { InventoryID.__f_GENERALDWARF_done = true; InventoryID.__f_GENERALDWARF = 23; }
    return InventoryID.__f_GENERALDWARF;
  }
  static set GENERALDWARF(v) { InventoryID.__f_GENERALDWARF = v; InventoryID.__f_GENERALDWARF_done = true; }
  static __f_GENERALSHOP5_done = false;
  static get GENERALSHOP5() {
    if (!InventoryID.__f_GENERALSHOP5_done) { InventoryID.__f_GENERALSHOP5_done = true; InventoryID.__f_GENERALSHOP5 = 24; }
    return InventoryID.__f_GENERALSHOP5;
  }
  static set GENERALSHOP5(v) { InventoryID.__f_GENERALSHOP5 = v; InventoryID.__f_GENERALSHOP5_done = true; }
  static __f_MAGICSHOP_done = false;
  static get MAGICSHOP() {
    if (!InventoryID.__f_MAGICSHOP_done) { InventoryID.__f_MAGICSHOP_done = true; InventoryID.__f_MAGICSHOP = 25; }
    return InventoryID.__f_MAGICSHOP;
  }
  static set MAGICSHOP(v) { InventoryID.__f_MAGICSHOP = v; InventoryID.__f_MAGICSHOP_done = true; }
  static __f_GEMSHOP_done = false;
  static get GEMSHOP() {
    if (!InventoryID.__f_GEMSHOP_done) { InventoryID.__f_GEMSHOP_done = true; InventoryID.__f_GEMSHOP = 26; }
    return InventoryID.__f_GEMSHOP;
  }
  static set GEMSHOP(v) { InventoryID.__f_GEMSHOP = v; InventoryID.__f_GEMSHOP_done = true; }
  static __f_CRAFTINGSHOP_done = false;
  static get CRAFTINGSHOP() {
    if (!InventoryID.__f_CRAFTINGSHOP_done) { InventoryID.__f_CRAFTINGSHOP_done = true; InventoryID.__f_CRAFTINGSHOP = 27; }
    return InventoryID.__f_CRAFTINGSHOP;
  }
  static set CRAFTINGSHOP(v) { InventoryID.__f_CRAFTINGSHOP = v; InventoryID.__f_CRAFTINGSHOP_done = true; }
  static __f_GOLDSHOP_done = false;
  static get GOLDSHOP() {
    if (!InventoryID.__f_GOLDSHOP_done) { InventoryID.__f_GOLDSHOP_done = true; InventoryID.__f_GOLDSHOP = 28; }
    return InventoryID.__f_GOLDSHOP;
  }
  static set GOLDSHOP(v) { InventoryID.__f_GOLDSHOP = v; InventoryID.__f_GOLDSHOP_done = true; }
  static __f_BOOZESHOP_done = false;
  static get BOOZESHOP() {
    if (!InventoryID.__f_BOOZESHOP_done) { InventoryID.__f_BOOZESHOP_done = true; InventoryID.__f_BOOZESHOP = 29; }
    return InventoryID.__f_BOOZESHOP;
  }
  static set BOOZESHOP(v) { InventoryID.__f_BOOZESHOP = v; InventoryID.__f_BOOZESHOP_done = true; }
  static __f_FISHINGSHOP_done = false;
  static get FISHINGSHOP() {
    if (!InventoryID.__f_FISHINGSHOP_done) { InventoryID.__f_FISHINGSHOP_done = true; InventoryID.__f_FISHINGSHOP = 30; }
    return InventoryID.__f_FISHINGSHOP;
  }
  static set FISHINGSHOP(v) { InventoryID.__f_FISHINGSHOP = v; InventoryID.__f_FISHINGSHOP_done = true; }
  static __f_GENERALSHOP6_done = false;
  static get GENERALSHOP6() {
    if (!InventoryID.__f_GENERALSHOP6_done) { InventoryID.__f_GENERALSHOP6_done = true; InventoryID.__f_GENERALSHOP6 = 31; }
    return InventoryID.__f_GENERALSHOP6;
  }
  static set GENERALSHOP6(v) { InventoryID.__f_GENERALSHOP6 = v; InventoryID.__f_GENERALSHOP6_done = true; }
  static __f_CRAFTINGSHOP2_done = false;
  static get CRAFTINGSHOP2() {
    if (!InventoryID.__f_CRAFTINGSHOP2_done) { InventoryID.__f_CRAFTINGSHOP2_done = true; InventoryID.__f_CRAFTINGSHOP2 = 32; }
    return InventoryID.__f_CRAFTINGSHOP2;
  }
  static set CRAFTINGSHOP2(v) { InventoryID.__f_CRAFTINGSHOP2 = v; InventoryID.__f_CRAFTINGSHOP2_done = true; }
  static __f_RUNITESHOP_done = false;
  static get RUNITESHOP() {
    if (!InventoryID.__f_RUNITESHOP_done) { InventoryID.__f_RUNITESHOP_done = true; InventoryID.__f_RUNITESHOP = 33; }
    return InventoryID.__f_RUNITESHOP;
  }
  static set RUNITESHOP(v) { InventoryID.__f_RUNITESHOP = v; InventoryID.__f_RUNITESHOP_done = true; }
  static __f_GENERALSHOP7_done = false;
  static get GENERALSHOP7() {
    if (!InventoryID.__f_GENERALSHOP7_done) { InventoryID.__f_GENERALSHOP7_done = true; InventoryID.__f_GENERALSHOP7 = 34; }
    return InventoryID.__f_GENERALSHOP7;
  }
  static set GENERALSHOP7(v) { InventoryID.__f_GENERALSHOP7 = v; InventoryID.__f_GENERALSHOP7_done = true; }
  static __f_RUNEPLATESHOP_done = false;
  static get RUNEPLATESHOP() {
    if (!InventoryID.__f_RUNEPLATESHOP_done) { InventoryID.__f_RUNEPLATESHOP_done = true; InventoryID.__f_RUNEPLATESHOP = 35; }
    return InventoryID.__f_RUNEPLATESHOP;
  }
  static set RUNEPLATESHOP(v) { InventoryID.__f_RUNEPLATESHOP = v; InventoryID.__f_RUNEPLATESHOP_done = true; }
  static __f_DRAGONSWORDSHOP_done = false;
  static get DRAGONSWORDSHOP() {
    if (!InventoryID.__f_DRAGONSWORDSHOP_done) { InventoryID.__f_DRAGONSWORDSHOP_done = true; InventoryID.__f_DRAGONSWORDSHOP = 36; }
    return InventoryID.__f_DRAGONSWORDSHOP;
  }
  static set DRAGONSWORDSHOP(v) { InventoryID.__f_DRAGONSWORDSHOP = v; InventoryID.__f_DRAGONSWORDSHOP_done = true; }
  static __f_CHEAPRINGSHOP_done = false;
  static get CHEAPRINGSHOP() {
    if (!InventoryID.__f_CHEAPRINGSHOP_done) { InventoryID.__f_CHEAPRINGSHOP_done = true; InventoryID.__f_CHEAPRINGSHOP = 37; }
    return InventoryID.__f_CHEAPRINGSHOP;
  }
  static set CHEAPRINGSHOP(v) { InventoryID.__f_CHEAPRINGSHOP = v; InventoryID.__f_CHEAPRINGSHOP_done = true; }
  static __f_GENERALSHOP8_done = false;
  static get GENERALSHOP8() {
    if (!InventoryID.__f_GENERALSHOP8_done) { InventoryID.__f_GENERALSHOP8_done = true; InventoryID.__f_GENERALSHOP8 = 38; }
    return InventoryID.__f_GENERALSHOP8;
  }
  static set GENERALSHOP8(v) { InventoryID.__f_GENERALSHOP8 = v; InventoryID.__f_GENERALSHOP8_done = true; }
  static __f__2HANDEDSHOP_done = false;
  static get _2HANDEDSHOP() {
    if (!InventoryID.__f__2HANDEDSHOP_done) { InventoryID.__f__2HANDEDSHOP_done = true; InventoryID.__f__2HANDEDSHOP = 39; }
    return InventoryID.__f__2HANDEDSHOP;
  }
  static set _2HANDEDSHOP(v) { InventoryID.__f__2HANDEDSHOP = v; InventoryID.__f__2HANDEDSHOP_done = true; }
  static __f_HERBLORESHOP_done = false;
  static get HERBLORESHOP() {
    if (!InventoryID.__f_HERBLORESHOP_done) { InventoryID.__f_HERBLORESHOP_done = true; InventoryID.__f_HERBLORESHOP = 40; }
    return InventoryID.__f_HERBLORESHOP;
  }
  static set HERBLORESHOP(v) { InventoryID.__f_HERBLORESHOP = v; InventoryID.__f_HERBLORESHOP_done = true; }
  static __f_TAXFREE_done = false;
  static get TAXFREE() {
    if (!InventoryID.__f_TAXFREE_done) { InventoryID.__f_TAXFREE_done = true; InventoryID.__f_TAXFREE = 41; }
    return InventoryID.__f_TAXFREE;
  }
  static set TAXFREE(v) { InventoryID.__f_TAXFREE = v; InventoryID.__f_TAXFREE_done = true; }
  static __f_PIZZABASESHOP_done = false;
  static get PIZZABASESHOP() {
    if (!InventoryID.__f_PIZZABASESHOP_done) { InventoryID.__f_PIZZABASESHOP_done = true; InventoryID.__f_PIZZABASESHOP = 42; }
    return InventoryID.__f_PIZZABASESHOP;
  }
  static set PIZZABASESHOP(v) { InventoryID.__f_PIZZABASESHOP = v; InventoryID.__f_PIZZABASESHOP_done = true; }
  static __f_FISHINGSHOP2_done = false;
  static get FISHINGSHOP2() {
    if (!InventoryID.__f_FISHINGSHOP2_done) { InventoryID.__f_FISHINGSHOP2_done = true; InventoryID.__f_FISHINGSHOP2 = 43; }
    return InventoryID.__f_FISHINGSHOP2;
  }
  static set FISHINGSHOP2(v) { InventoryID.__f_FISHINGSHOP2 = v; InventoryID.__f_FISHINGSHOP2_done = true; }
  static __f_FISHRESTAURANT_done = false;
  static get FISHRESTAURANT() {
    if (!InventoryID.__f_FISHRESTAURANT_done) { InventoryID.__f_FISHRESTAURANT_done = true; InventoryID.__f_FISHRESTAURANT = 44; }
    return InventoryID.__f_FISHRESTAURANT;
  }
  static set FISHRESTAURANT(v) { InventoryID.__f_FISHRESTAURANT = v; InventoryID.__f_FISHRESTAURANT_done = true; }
  static __f_DRAGONAXESHOP_done = false;
  static get DRAGONAXESHOP() {
    if (!InventoryID.__f_DRAGONAXESHOP_done) { InventoryID.__f_DRAGONAXESHOP_done = true; InventoryID.__f_DRAGONAXESHOP = 45; }
    return InventoryID.__f_DRAGONAXESHOP;
  }
  static set DRAGONAXESHOP(v) { InventoryID.__f_DRAGONAXESHOP = v; InventoryID.__f_DRAGONAXESHOP_done = true; }
  static __f_AMULETSHOP_done = false;
  static get AMULETSHOP() {
    if (!InventoryID.__f_AMULETSHOP_done) { InventoryID.__f_AMULETSHOP_done = true; InventoryID.__f_AMULETSHOP = 46; }
    return InventoryID.__f_AMULETSHOP;
  }
  static set AMULETSHOP(v) { InventoryID.__f_AMULETSHOP = v; InventoryID.__f_AMULETSHOP_done = true; }
  static __f_ARHEINSTORE_done = false;
  static get ARHEINSTORE() {
    if (!InventoryID.__f_ARHEINSTORE_done) { InventoryID.__f_ARHEINSTORE_done = true; InventoryID.__f_ARHEINSTORE = 47; }
    return InventoryID.__f_ARHEINSTORE;
  }
  static set ARHEINSTORE(v) { InventoryID.__f_ARHEINSTORE = v; InventoryID.__f_ARHEINSTORE_done = true; }
  static __f_CANDLESHOP_done = false;
  static get CANDLESHOP() {
    if (!InventoryID.__f_CANDLESHOP_done) { InventoryID.__f_CANDLESHOP_done = true; InventoryID.__f_CANDLESHOP = 48; }
    return InventoryID.__f_CANDLESHOP;
  }
  static set CANDLESHOP(v) { InventoryID.__f_CANDLESHOP = v; InventoryID.__f_CANDLESHOP_done = true; }
  static __f_ARCHERYSHOP2_done = false;
  static get ARCHERYSHOP2() {
    if (!InventoryID.__f_ARCHERYSHOP2_done) { InventoryID.__f_ARCHERYSHOP2_done = true; InventoryID.__f_ARCHERYSHOP2 = 49; }
    return InventoryID.__f_ARCHERYSHOP2;
  }
  static set ARCHERYSHOP2(v) { InventoryID.__f_ARCHERYSHOP2 = v; InventoryID.__f_ARCHERYSHOP2_done = true; }
  static __f_HERBLORESHOP2_done = false;
  static get HERBLORESHOP2() {
    if (!InventoryID.__f_HERBLORESHOP2_done) { InventoryID.__f_HERBLORESHOP2_done = true; InventoryID.__f_HERBLORESHOP2 = 50; }
    return InventoryID.__f_HERBLORESHOP2;
  }
  static set HERBLORESHOP2(v) { InventoryID.__f_HERBLORESHOP2 = v; InventoryID.__f_HERBLORESHOP2_done = true; }
  static __f_MEMBERSTAFFSHOP_done = false;
  static get MEMBERSTAFFSHOP() {
    if (!InventoryID.__f_MEMBERSTAFFSHOP_done) { InventoryID.__f_MEMBERSTAFFSHOP_done = true; InventoryID.__f_MEMBERSTAFFSHOP = 51; }
    return InventoryID.__f_MEMBERSTAFFSHOP;
  }
  static set MEMBERSTAFFSHOP(v) { InventoryID.__f_MEMBERSTAFFSHOP = v; InventoryID.__f_MEMBERSTAFFSHOP_done = true; }
  static __f_GEMSHOP2_done = false;
  static get GEMSHOP2() {
    if (!InventoryID.__f_GEMSHOP2_done) { InventoryID.__f_GEMSHOP2_done = true; InventoryID.__f_GEMSHOP2 = 52; }
    return InventoryID.__f_GEMSHOP2;
  }
  static set GEMSHOP2(v) { InventoryID.__f_GEMSHOP2 = v; InventoryID.__f_GEMSHOP2_done = true; }
  static __f_TOPSHOP_done = false;
  static get TOPSHOP() {
    if (!InventoryID.__f_TOPSHOP_done) { InventoryID.__f_TOPSHOP_done = true; InventoryID.__f_TOPSHOP = 53; }
    return InventoryID.__f_TOPSHOP;
  }
  static set TOPSHOP(v) { InventoryID.__f_TOPSHOP = v; InventoryID.__f_TOPSHOP_done = true; }
  static __f_BAKERY_done = false;
  static get BAKERY() {
    if (!InventoryID.__f_BAKERY_done) { InventoryID.__f_BAKERY_done = true; InventoryID.__f_BAKERY = 54; }
    return InventoryID.__f_BAKERY;
  }
  static set BAKERY(v) { InventoryID.__f_BAKERY = v; InventoryID.__f_BAKERY_done = true; }
  static __f_SILVERSHOP_done = false;
  static get SILVERSHOP() {
    if (!InventoryID.__f_SILVERSHOP_done) { InventoryID.__f_SILVERSHOP_done = true; InventoryID.__f_SILVERSHOP = 55; }
    return InventoryID.__f_SILVERSHOP;
  }
  static set SILVERSHOP(v) { InventoryID.__f_SILVERSHOP = v; InventoryID.__f_SILVERSHOP_done = true; }
  static __f_GEMSHOP3_done = false;
  static get GEMSHOP3() {
    if (!InventoryID.__f_GEMSHOP3_done) { InventoryID.__f_GEMSHOP3_done = true; InventoryID.__f_GEMSHOP3 = 56; }
    return InventoryID.__f_GEMSHOP3;
  }
  static set GEMSHOP3(v) { InventoryID.__f_GEMSHOP3 = v; InventoryID.__f_GEMSHOP3_done = true; }
  static __f_ADVENTURERSHOP_done = false;
  static get ADVENTURERSHOP() {
    if (!InventoryID.__f_ADVENTURERSHOP_done) { InventoryID.__f_ADVENTURERSHOP_done = true; InventoryID.__f_ADVENTURERSHOP = 57; }
    return InventoryID.__f_ADVENTURERSHOP;
  }
  static set ADVENTURERSHOP(v) { InventoryID.__f_ADVENTURERSHOP = v; InventoryID.__f_ADVENTURERSHOP_done = true; }
  static __f_SPICESHOP_done = false;
  static get SPICESHOP() {
    if (!InventoryID.__f_SPICESHOP_done) { InventoryID.__f_SPICESHOP_done = true; InventoryID.__f_SPICESHOP = 58; }
    return InventoryID.__f_SPICESHOP;
  }
  static set SPICESHOP(v) { InventoryID.__f_SPICESHOP = v; InventoryID.__f_SPICESHOP_done = true; }
  static __f_FURSHOP_done = false;
  static get FURSHOP() {
    if (!InventoryID.__f_FURSHOP_done) { InventoryID.__f_FURSHOP_done = true; InventoryID.__f_FURSHOP = 59; }
    return InventoryID.__f_FURSHOP;
  }
  static set FURSHOP(v) { InventoryID.__f_FURSHOP = v; InventoryID.__f_FURSHOP_done = true; }
  static __f_FISHINGGUILD_done = false;
  static get FISHINGGUILD() {
    if (!InventoryID.__f_FISHINGGUILD_done) { InventoryID.__f_FISHINGGUILD_done = true; InventoryID.__f_FISHINGGUILD = 60; }
    return InventoryID.__f_FISHINGGUILD;
  }
  static set FISHINGGUILD(v) { InventoryID.__f_FISHINGGUILD = v; InventoryID.__f_FISHINGGUILD_done = true; }
  static __f_KHAZARDSHOP_done = false;
  static get KHAZARDSHOP() {
    if (!InventoryID.__f_KHAZARDSHOP_done) { InventoryID.__f_KHAZARDSHOP_done = true; InventoryID.__f_KHAZARDSHOP = 61; }
    return InventoryID.__f_KHAZARDSHOP;
  }
  static set KHAZARDSHOP(v) { InventoryID.__f_KHAZARDSHOP = v; InventoryID.__f_KHAZARDSHOP_done = true; }
  static __f_GNOMESHOP_done = false;
  static get GNOMESHOP() {
    if (!InventoryID.__f_GNOMESHOP_done) { InventoryID.__f_GNOMESHOP_done = true; InventoryID.__f_GNOMESHOP = 62; }
    return InventoryID.__f_GNOMESHOP;
  }
  static set GNOMESHOP(v) { InventoryID.__f_GNOMESHOP = v; InventoryID.__f_GNOMESHOP_done = true; }
  static __f_FANCYCLOTHESSTORE_done = false;
  static get FANCYCLOTHESSTORE() {
    if (!InventoryID.__f_FANCYCLOTHESSTORE_done) { InventoryID.__f_FANCYCLOTHESSTORE_done = true; InventoryID.__f_FANCYCLOTHESSTORE = 63; }
    return InventoryID.__f_FANCYCLOTHESSTORE;
  }
  static set FANCYCLOTHESSTORE(v) { InventoryID.__f_FANCYCLOTHESSTORE = v; InventoryID.__f_FANCYCLOTHESSTORE_done = true; }
  static __f_MAGICGUILDSHOP_done = false;
  static get MAGICGUILDSHOP() {
    if (!InventoryID.__f_MAGICGUILDSHOP_done) { InventoryID.__f_MAGICGUILDSHOP_done = true; InventoryID.__f_MAGICGUILDSHOP = 64; }
    return InventoryID.__f_MAGICGUILDSHOP;
  }
  static set MAGICGUILDSHOP(v) { InventoryID.__f_MAGICGUILDSHOP = v; InventoryID.__f_MAGICGUILDSHOP_done = true; }
  static __f_JUNGLESTORE_done = false;
  static get JUNGLESTORE() {
    if (!InventoryID.__f_JUNGLESTORE_done) { InventoryID.__f_JUNGLESTORE_done = true; InventoryID.__f_JUNGLESTORE = 65; }
    return InventoryID.__f_JUNGLESTORE;
  }
  static set JUNGLESTORE(v) { InventoryID.__f_JUNGLESTORE = v; InventoryID.__f_JUNGLESTORE_done = true; }
  static __f_LATHASTRAININGSTORE_done = false;
  static get LATHASTRAININGSTORE() {
    if (!InventoryID.__f_LATHASTRAININGSTORE_done) { InventoryID.__f_LATHASTRAININGSTORE_done = true; InventoryID.__f_LATHASTRAININGSTORE = 66; }
    return InventoryID.__f_LATHASTRAININGSTORE;
  }
  static set LATHASTRAININGSTORE(v) { InventoryID.__f_LATHASTRAININGSTORE = v; InventoryID.__f_LATHASTRAININGSTORE_done = true; }
  static __f_COOKERYSHOP_done = false;
  static get COOKERYSHOP() {
    if (!InventoryID.__f_COOKERYSHOP_done) { InventoryID.__f_COOKERYSHOP_done = true; InventoryID.__f_COOKERYSHOP = 67; }
    return InventoryID.__f_COOKERYSHOP;
  }
  static set COOKERYSHOP(v) { InventoryID.__f_COOKERYSHOP = v; InventoryID.__f_COOKERYSHOP_done = true; }
  static __f_PICKAXESHOP_done = false;
  static get PICKAXESHOP() {
    if (!InventoryID.__f_PICKAXESHOP_done) { InventoryID.__f_PICKAXESHOP_done = true; InventoryID.__f_PICKAXESHOP = 68; }
    return InventoryID.__f_PICKAXESHOP;
  }
  static set PICKAXESHOP(v) { InventoryID.__f_PICKAXESHOP = v; InventoryID.__f_PICKAXESHOP_done = true; }
  static __f_TEASHOP_done = false;
  static get TEASHOP() {
    if (!InventoryID.__f_TEASHOP_done) { InventoryID.__f_TEASHOP_done = true; InventoryID.__f_TEASHOP = 69; }
    return InventoryID.__f_TEASHOP;
  }
  static set TEASHOP(v) { InventoryID.__f_TEASHOP = v; InventoryID.__f_TEASHOP_done = true; }
  static __f_GENERALSHOPOGRE_done = false;
  static get GENERALSHOPOGRE() {
    if (!InventoryID.__f_GENERALSHOPOGRE_done) { InventoryID.__f_GENERALSHOPOGRE_done = true; InventoryID.__f_GENERALSHOPOGRE = 70; }
    return InventoryID.__f_GENERALSHOPOGRE;
  }
  static set GENERALSHOPOGRE(v) { InventoryID.__f_GENERALSHOPOGRE = v; InventoryID.__f_GENERALSHOPOGRE_done = true; }
  static __f_HERBLORESHOPOGRE_done = false;
  static get HERBLORESHOPOGRE() {
    if (!InventoryID.__f_HERBLORESHOPOGRE_done) { InventoryID.__f_HERBLORESHOPOGRE_done = true; InventoryID.__f_HERBLORESHOPOGRE = 71; }
    return InventoryID.__f_HERBLORESHOPOGRE;
  }
  static set HERBLORESHOPOGRE(v) { InventoryID.__f_HERBLORESHOPOGRE = v; InventoryID.__f_HERBLORESHOPOGRE_done = true; }
  static __f_SILVERSTALL_done = false;
  static get SILVERSTALL() {
    if (!InventoryID.__f_SILVERSTALL_done) { InventoryID.__f_SILVERSTALL_done = true; InventoryID.__f_SILVERSTALL = 72; }
    return InventoryID.__f_SILVERSTALL;
  }
  static set SILVERSTALL(v) { InventoryID.__f_SILVERSTALL = v; InventoryID.__f_SILVERSTALL_done = true; }
  static __f_ARDOUGNEGEMSTALL_done = false;
  static get ARDOUGNEGEMSTALL() {
    if (!InventoryID.__f_ARDOUGNEGEMSTALL_done) { InventoryID.__f_ARDOUGNEGEMSTALL_done = true; InventoryID.__f_ARDOUGNEGEMSTALL = 73; }
    return InventoryID.__f_ARDOUGNEGEMSTALL;
  }
  static set ARDOUGNEGEMSTALL(v) { InventoryID.__f_ARDOUGNEGEMSTALL = v; InventoryID.__f_ARDOUGNEGEMSTALL_done = true; }
  static __f_SPICESTALL_done = false;
  static get SPICESTALL() {
    if (!InventoryID.__f_SPICESTALL_done) { InventoryID.__f_SPICESTALL_done = true; InventoryID.__f_SPICESTALL = 74; }
    return InventoryID.__f_SPICESTALL;
  }
  static set SPICESTALL(v) { InventoryID.__f_SPICESTALL = v; InventoryID.__f_SPICESTALL_done = true; }
  static __f_FURSTALL_done = false;
  static get FURSTALL() {
    if (!InventoryID.__f_FURSTALL_done) { InventoryID.__f_FURSTALL_done = true; InventoryID.__f_FURSTALL = 75; }
    return InventoryID.__f_FURSTALL;
  }
  static set FURSTALL(v) { InventoryID.__f_FURSTALL = v; InventoryID.__f_FURSTALL_done = true; }
  static __f_WYDINSTORE_done = false;
  static get WYDINSTORE() {
    if (!InventoryID.__f_WYDINSTORE_done) { InventoryID.__f_WYDINSTORE_done = true; InventoryID.__f_WYDINSTORE = 76; }
    return InventoryID.__f_WYDINSTORE;
  }
  static set WYDINSTORE(v) { InventoryID.__f_WYDINSTORE = v; InventoryID.__f_WYDINSTORE_done = true; }
  static __f_BEDABINCAMPSHOP_done = false;
  static get BEDABINCAMPSHOP() {
    if (!InventoryID.__f_BEDABINCAMPSHOP_done) { InventoryID.__f_BEDABINCAMPSHOP_done = true; InventoryID.__f_BEDABINCAMPSHOP = 77; }
    return InventoryID.__f_BEDABINCAMPSHOP;
  }
  static set BEDABINCAMPSHOP(v) { InventoryID.__f_BEDABINCAMPSHOP = v; InventoryID.__f_BEDABINCAMPSHOP_done = true; }
  static __f_SHANTAYSHOP_done = false;
  static get SHANTAYSHOP() {
    if (!InventoryID.__f_SHANTAYSHOP_done) { InventoryID.__f_SHANTAYSHOP_done = true; InventoryID.__f_SHANTAYSHOP = 78; }
    return InventoryID.__f_SHANTAYSHOP;
  }
  static set SHANTAYSHOP(v) { InventoryID.__f_SHANTAYSHOP = v; InventoryID.__f_SHANTAYSHOP_done = true; }
  static __f_MCANNONSHOP_done = false;
  static get MCANNONSHOP() {
    if (!InventoryID.__f_MCANNONSHOP_done) { InventoryID.__f_MCANNONSHOP_done = true; InventoryID.__f_MCANNONSHOP = 79; }
    return InventoryID.__f_MCANNONSHOP;
  }
  static set MCANNONSHOP(v) { InventoryID.__f_MCANNONSHOP = v; InventoryID.__f_MCANNONSHOP_done = true; }
  static __f_RANGING_GUILD_BOWSHOP_done = false;
  static get RANGING_GUILD_BOWSHOP() {
    if (!InventoryID.__f_RANGING_GUILD_BOWSHOP_done) { InventoryID.__f_RANGING_GUILD_BOWSHOP_done = true; InventoryID.__f_RANGING_GUILD_BOWSHOP = 80; }
    return InventoryID.__f_RANGING_GUILD_BOWSHOP;
  }
  static set RANGING_GUILD_BOWSHOP(v) { InventoryID.__f_RANGING_GUILD_BOWSHOP = v; InventoryID.__f_RANGING_GUILD_BOWSHOP_done = true; }
  static __f_RANGING_GUILD_ARMOURSHOP_done = false;
  static get RANGING_GUILD_ARMOURSHOP() {
    if (!InventoryID.__f_RANGING_GUILD_ARMOURSHOP_done) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP_done = true; InventoryID.__f_RANGING_GUILD_ARMOURSHOP = 81; }
    return InventoryID.__f_RANGING_GUILD_ARMOURSHOP;
  }
  static set RANGING_GUILD_ARMOURSHOP(v) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP = v; InventoryID.__f_RANGING_GUILD_ARMOURSHOP_done = true; }
  static __f_RANGING_GUILD_TRIBALSHOP_done = false;
  static get RANGING_GUILD_TRIBALSHOP() {
    if (!InventoryID.__f_RANGING_GUILD_TRIBALSHOP_done) { InventoryID.__f_RANGING_GUILD_TRIBALSHOP_done = true; InventoryID.__f_RANGING_GUILD_TRIBALSHOP = 82; }
    return InventoryID.__f_RANGING_GUILD_TRIBALSHOP;
  }
  static set RANGING_GUILD_TRIBALSHOP(v) { InventoryID.__f_RANGING_GUILD_TRIBALSHOP = v; InventoryID.__f_RANGING_GUILD_TRIBALSHOP_done = true; }
  static __f_GENERALLEGENDS_done = false;
  static get GENERALLEGENDS() {
    if (!InventoryID.__f_GENERALLEGENDS_done) { InventoryID.__f_GENERALLEGENDS_done = true; InventoryID.__f_GENERALLEGENDS = 83; }
    return InventoryID.__f_GENERALLEGENDS;
  }
  static set GENERALLEGENDS(v) { InventoryID.__f_GENERALLEGENDS = v; InventoryID.__f_GENERALLEGENDS_done = true; }
  static __f_LEGENDSGUILDSHOP_done = false;
  static get LEGENDSGUILDSHOP() {
    if (!InventoryID.__f_LEGENDSGUILDSHOP_done) { InventoryID.__f_LEGENDSGUILDSHOP_done = true; InventoryID.__f_LEGENDSGUILDSHOP = 84; }
    return InventoryID.__f_LEGENDSGUILDSHOP;
  }
  static set LEGENDSGUILDSHOP(v) { InventoryID.__f_LEGENDSGUILDSHOP = v; InventoryID.__f_LEGENDSGUILDSHOP_done = true; }
  static __f_SHILOFISHINGSHOP_done = false;
  static get SHILOFISHINGSHOP() {
    if (!InventoryID.__f_SHILOFISHINGSHOP_done) { InventoryID.__f_SHILOFISHINGSHOP_done = true; InventoryID.__f_SHILOFISHINGSHOP = 85; }
    return InventoryID.__f_SHILOFISHINGSHOP;
  }
  static set SHILOFISHINGSHOP(v) { InventoryID.__f_SHILOFISHINGSHOP = v; InventoryID.__f_SHILOFISHINGSHOP_done = true; }
  static __f_GNOMESHOP_ROMETTI_done = false;
  static get GNOMESHOP_ROMETTI() {
    if (!InventoryID.__f_GNOMESHOP_ROMETTI_done) { InventoryID.__f_GNOMESHOP_ROMETTI_done = true; InventoryID.__f_GNOMESHOP_ROMETTI = 86; }
    return InventoryID.__f_GNOMESHOP_ROMETTI;
  }
  static set GNOMESHOP_ROMETTI(v) { InventoryID.__f_GNOMESHOP_ROMETTI = v; InventoryID.__f_GNOMESHOP_ROMETTI_done = true; }
  static __f_GNOMESHOP_GULLUCK_done = false;
  static get GNOMESHOP_GULLUCK() {
    if (!InventoryID.__f_GNOMESHOP_GULLUCK_done) { InventoryID.__f_GNOMESHOP_GULLUCK_done = true; InventoryID.__f_GNOMESHOP_GULLUCK = 87; }
    return InventoryID.__f_GNOMESHOP_GULLUCK;
  }
  static set GNOMESHOP_GULLUCK(v) { InventoryID.__f_GNOMESHOP_GULLUCK = v; InventoryID.__f_GNOMESHOP_GULLUCK_done = true; }
  static __f_GNOMESHOP_HECK_done = false;
  static get GNOMESHOP_HECK() {
    if (!InventoryID.__f_GNOMESHOP_HECK_done) { InventoryID.__f_GNOMESHOP_HECK_done = true; InventoryID.__f_GNOMESHOP_HECK = 88; }
    return InventoryID.__f_GNOMESHOP_HECK;
  }
  static set GNOMESHOP_HECK(v) { InventoryID.__f_GNOMESHOP_HECK = v; InventoryID.__f_GNOMESHOP_HECK_done = true; }
  static __f_GNOMESHOP_HUDO_done = false;
  static get GNOMESHOP_HUDO() {
    if (!InventoryID.__f_GNOMESHOP_HUDO_done) { InventoryID.__f_GNOMESHOP_HUDO_done = true; InventoryID.__f_GNOMESHOP_HUDO = 89; }
    return InventoryID.__f_GNOMESHOP_HUDO;
  }
  static set GNOMESHOP_HUDO(v) { InventoryID.__f_GNOMESHOP_HUDO = v; InventoryID.__f_GNOMESHOP_HUDO_done = true; }
  static __f_TRADEOFFER_done = false;
  static get TRADEOFFER() {
    if (!InventoryID.__f_TRADEOFFER_done) { InventoryID.__f_TRADEOFFER_done = true; InventoryID.__f_TRADEOFFER = 90; }
    return InventoryID.__f_TRADEOFFER;
  }
  static set TRADEOFFER(v) { InventoryID.__f_TRADEOFFER = v; InventoryID.__f_TRADEOFFER_done = true; }
  static __f_PARTYROOM_DROPINV_done = false;
  static get PARTYROOM_DROPINV() {
    if (!InventoryID.__f_PARTYROOM_DROPINV_done) { InventoryID.__f_PARTYROOM_DROPINV_done = true; InventoryID.__f_PARTYROOM_DROPINV = 91; }
    return InventoryID.__f_PARTYROOM_DROPINV;
  }
  static set PARTYROOM_DROPINV(v) { InventoryID.__f_PARTYROOM_DROPINV = v; InventoryID.__f_PARTYROOM_DROPINV_done = true; }
  static __f_PARTYROOM_TEMPINV_done = false;
  static get PARTYROOM_TEMPINV() {
    if (!InventoryID.__f_PARTYROOM_TEMPINV_done) { InventoryID.__f_PARTYROOM_TEMPINV_done = true; InventoryID.__f_PARTYROOM_TEMPINV = 92; }
    return InventoryID.__f_PARTYROOM_TEMPINV;
  }
  static set PARTYROOM_TEMPINV(v) { InventoryID.__f_PARTYROOM_TEMPINV = v; InventoryID.__f_PARTYROOM_TEMPINV_done = true; }
  static __f_INV_done = false;
  static get INV() {
    if (!InventoryID.__f_INV_done) { InventoryID.__f_INV_done = true; InventoryID.__f_INV = 93; }
    return InventoryID.__f_INV;
  }
  static set INV(v) { InventoryID.__f_INV = v; InventoryID.__f_INV_done = true; }
  static __f_WORN_done = false;
  static get WORN() {
    if (!InventoryID.__f_WORN_done) { InventoryID.__f_WORN_done = true; InventoryID.__f_WORN = 94; }
    return InventoryID.__f_WORN;
  }
  static set WORN(v) { InventoryID.__f_WORN = v; InventoryID.__f_WORN_done = true; }
  static __f_BANK_done = false;
  static get BANK() {
    if (!InventoryID.__f_BANK_done) { InventoryID.__f_BANK_done = true; InventoryID.__f_BANK = 95; }
    return InventoryID.__f_BANK;
  }
  static set BANK(v) { InventoryID.__f_BANK = v; InventoryID.__f_BANK_done = true; }
  static __f_CRAFTING_MAKE_RINGS_done = false;
  static get CRAFTING_MAKE_RINGS() {
    if (!InventoryID.__f_CRAFTING_MAKE_RINGS_done) { InventoryID.__f_CRAFTING_MAKE_RINGS_done = true; InventoryID.__f_CRAFTING_MAKE_RINGS = 96; }
    return InventoryID.__f_CRAFTING_MAKE_RINGS;
  }
  static set CRAFTING_MAKE_RINGS(v) { InventoryID.__f_CRAFTING_MAKE_RINGS = v; InventoryID.__f_CRAFTING_MAKE_RINGS_done = true; }
  static __f_CRAFTING_MAKE_NECKLACES_done = false;
  static get CRAFTING_MAKE_NECKLACES() {
    if (!InventoryID.__f_CRAFTING_MAKE_NECKLACES_done) { InventoryID.__f_CRAFTING_MAKE_NECKLACES_done = true; InventoryID.__f_CRAFTING_MAKE_NECKLACES = 97; }
    return InventoryID.__f_CRAFTING_MAKE_NECKLACES;
  }
  static set CRAFTING_MAKE_NECKLACES(v) { InventoryID.__f_CRAFTING_MAKE_NECKLACES = v; InventoryID.__f_CRAFTING_MAKE_NECKLACES_done = true; }
  static __f_CRAFTING_MAKE_AMULETS_done = false;
  static get CRAFTING_MAKE_AMULETS() {
    if (!InventoryID.__f_CRAFTING_MAKE_AMULETS_done) { InventoryID.__f_CRAFTING_MAKE_AMULETS_done = true; InventoryID.__f_CRAFTING_MAKE_AMULETS = 98; }
    return InventoryID.__f_CRAFTING_MAKE_AMULETS;
  }
  static set CRAFTING_MAKE_AMULETS(v) { InventoryID.__f_CRAFTING_MAKE_AMULETS = v; InventoryID.__f_CRAFTING_MAKE_AMULETS_done = true; }
  static __f_BLURBERRYBAR_done = false;
  static get BLURBERRYBAR() {
    if (!InventoryID.__f_BLURBERRYBAR_done) { InventoryID.__f_BLURBERRYBAR_done = true; InventoryID.__f_BLURBERRYBAR = 99; }
    return InventoryID.__f_BLURBERRYBAR;
  }
  static set BLURBERRYBAR(v) { InventoryID.__f_BLURBERRYBAR = v; InventoryID.__f_BLURBERRYBAR_done = true; }
  static __f_GIANNERESTAURANT_done = false;
  static get GIANNERESTAURANT() {
    if (!InventoryID.__f_GIANNERESTAURANT_done) { InventoryID.__f_GIANNERESTAURANT_done = true; InventoryID.__f_GIANNERESTAURANT = 100; }
    return InventoryID.__f_GIANNERESTAURANT;
  }
  static set GIANNERESTAURANT(v) { InventoryID.__f_GIANNERESTAURANT = v; InventoryID.__f_GIANNERESTAURANT_done = true; }
  static __f_SMITHING_BRONZE1_done = false;
  static get SMITHING_BRONZE1() {
    if (!InventoryID.__f_SMITHING_BRONZE1_done) { InventoryID.__f_SMITHING_BRONZE1_done = true; InventoryID.__f_SMITHING_BRONZE1 = 101; }
    return InventoryID.__f_SMITHING_BRONZE1;
  }
  static set SMITHING_BRONZE1(v) { InventoryID.__f_SMITHING_BRONZE1 = v; InventoryID.__f_SMITHING_BRONZE1_done = true; }
  static __f_SMITHING_BRONZE2_done = false;
  static get SMITHING_BRONZE2() {
    if (!InventoryID.__f_SMITHING_BRONZE2_done) { InventoryID.__f_SMITHING_BRONZE2_done = true; InventoryID.__f_SMITHING_BRONZE2 = 102; }
    return InventoryID.__f_SMITHING_BRONZE2;
  }
  static set SMITHING_BRONZE2(v) { InventoryID.__f_SMITHING_BRONZE2 = v; InventoryID.__f_SMITHING_BRONZE2_done = true; }
  static __f_SMITHING_BRONZE3_done = false;
  static get SMITHING_BRONZE3() {
    if (!InventoryID.__f_SMITHING_BRONZE3_done) { InventoryID.__f_SMITHING_BRONZE3_done = true; InventoryID.__f_SMITHING_BRONZE3 = 103; }
    return InventoryID.__f_SMITHING_BRONZE3;
  }
  static set SMITHING_BRONZE3(v) { InventoryID.__f_SMITHING_BRONZE3 = v; InventoryID.__f_SMITHING_BRONZE3_done = true; }
  static __f_SMITHING_BRONZE4_done = false;
  static get SMITHING_BRONZE4() {
    if (!InventoryID.__f_SMITHING_BRONZE4_done) { InventoryID.__f_SMITHING_BRONZE4_done = true; InventoryID.__f_SMITHING_BRONZE4 = 104; }
    return InventoryID.__f_SMITHING_BRONZE4;
  }
  static set SMITHING_BRONZE4(v) { InventoryID.__f_SMITHING_BRONZE4 = v; InventoryID.__f_SMITHING_BRONZE4_done = true; }
  static __f_SMITHING_BRONZE5_done = false;
  static get SMITHING_BRONZE5() {
    if (!InventoryID.__f_SMITHING_BRONZE5_done) { InventoryID.__f_SMITHING_BRONZE5_done = true; InventoryID.__f_SMITHING_BRONZE5 = 105; }
    return InventoryID.__f_SMITHING_BRONZE5;
  }
  static set SMITHING_BRONZE5(v) { InventoryID.__f_SMITHING_BRONZE5 = v; InventoryID.__f_SMITHING_BRONZE5_done = true; }
  static __f_SMITHING_IRON1_done = false;
  static get SMITHING_IRON1() {
    if (!InventoryID.__f_SMITHING_IRON1_done) { InventoryID.__f_SMITHING_IRON1_done = true; InventoryID.__f_SMITHING_IRON1 = 106; }
    return InventoryID.__f_SMITHING_IRON1;
  }
  static set SMITHING_IRON1(v) { InventoryID.__f_SMITHING_IRON1 = v; InventoryID.__f_SMITHING_IRON1_done = true; }
  static __f_SMITHING_IRON2_done = false;
  static get SMITHING_IRON2() {
    if (!InventoryID.__f_SMITHING_IRON2_done) { InventoryID.__f_SMITHING_IRON2_done = true; InventoryID.__f_SMITHING_IRON2 = 107; }
    return InventoryID.__f_SMITHING_IRON2;
  }
  static set SMITHING_IRON2(v) { InventoryID.__f_SMITHING_IRON2 = v; InventoryID.__f_SMITHING_IRON2_done = true; }
  static __f_SMITHING_IRON3_done = false;
  static get SMITHING_IRON3() {
    if (!InventoryID.__f_SMITHING_IRON3_done) { InventoryID.__f_SMITHING_IRON3_done = true; InventoryID.__f_SMITHING_IRON3 = 108; }
    return InventoryID.__f_SMITHING_IRON3;
  }
  static set SMITHING_IRON3(v) { InventoryID.__f_SMITHING_IRON3 = v; InventoryID.__f_SMITHING_IRON3_done = true; }
  static __f_SMITHING_IRON4_done = false;
  static get SMITHING_IRON4() {
    if (!InventoryID.__f_SMITHING_IRON4_done) { InventoryID.__f_SMITHING_IRON4_done = true; InventoryID.__f_SMITHING_IRON4 = 109; }
    return InventoryID.__f_SMITHING_IRON4;
  }
  static set SMITHING_IRON4(v) { InventoryID.__f_SMITHING_IRON4 = v; InventoryID.__f_SMITHING_IRON4_done = true; }
  static __f_SMITHING_IRON5_done = false;
  static get SMITHING_IRON5() {
    if (!InventoryID.__f_SMITHING_IRON5_done) { InventoryID.__f_SMITHING_IRON5_done = true; InventoryID.__f_SMITHING_IRON5 = 110; }
    return InventoryID.__f_SMITHING_IRON5;
  }
  static set SMITHING_IRON5(v) { InventoryID.__f_SMITHING_IRON5 = v; InventoryID.__f_SMITHING_IRON5_done = true; }
  static __f_SMITHING_STEEL1_done = false;
  static get SMITHING_STEEL1() {
    if (!InventoryID.__f_SMITHING_STEEL1_done) { InventoryID.__f_SMITHING_STEEL1_done = true; InventoryID.__f_SMITHING_STEEL1 = 111; }
    return InventoryID.__f_SMITHING_STEEL1;
  }
  static set SMITHING_STEEL1(v) { InventoryID.__f_SMITHING_STEEL1 = v; InventoryID.__f_SMITHING_STEEL1_done = true; }
  static __f_SMITHING_STEEL2_done = false;
  static get SMITHING_STEEL2() {
    if (!InventoryID.__f_SMITHING_STEEL2_done) { InventoryID.__f_SMITHING_STEEL2_done = true; InventoryID.__f_SMITHING_STEEL2 = 112; }
    return InventoryID.__f_SMITHING_STEEL2;
  }
  static set SMITHING_STEEL2(v) { InventoryID.__f_SMITHING_STEEL2 = v; InventoryID.__f_SMITHING_STEEL2_done = true; }
  static __f_SMITHING_STEEL3_done = false;
  static get SMITHING_STEEL3() {
    if (!InventoryID.__f_SMITHING_STEEL3_done) { InventoryID.__f_SMITHING_STEEL3_done = true; InventoryID.__f_SMITHING_STEEL3 = 113; }
    return InventoryID.__f_SMITHING_STEEL3;
  }
  static set SMITHING_STEEL3(v) { InventoryID.__f_SMITHING_STEEL3 = v; InventoryID.__f_SMITHING_STEEL3_done = true; }
  static __f_SMITHING_STEEL4_done = false;
  static get SMITHING_STEEL4() {
    if (!InventoryID.__f_SMITHING_STEEL4_done) { InventoryID.__f_SMITHING_STEEL4_done = true; InventoryID.__f_SMITHING_STEEL4 = 114; }
    return InventoryID.__f_SMITHING_STEEL4;
  }
  static set SMITHING_STEEL4(v) { InventoryID.__f_SMITHING_STEEL4 = v; InventoryID.__f_SMITHING_STEEL4_done = true; }
  static __f_SMITHING_STEEL5_done = false;
  static get SMITHING_STEEL5() {
    if (!InventoryID.__f_SMITHING_STEEL5_done) { InventoryID.__f_SMITHING_STEEL5_done = true; InventoryID.__f_SMITHING_STEEL5 = 115; }
    return InventoryID.__f_SMITHING_STEEL5;
  }
  static set SMITHING_STEEL5(v) { InventoryID.__f_SMITHING_STEEL5 = v; InventoryID.__f_SMITHING_STEEL5_done = true; }
  static __f_SMITHING_MITHRIL1_done = false;
  static get SMITHING_MITHRIL1() {
    if (!InventoryID.__f_SMITHING_MITHRIL1_done) { InventoryID.__f_SMITHING_MITHRIL1_done = true; InventoryID.__f_SMITHING_MITHRIL1 = 116; }
    return InventoryID.__f_SMITHING_MITHRIL1;
  }
  static set SMITHING_MITHRIL1(v) { InventoryID.__f_SMITHING_MITHRIL1 = v; InventoryID.__f_SMITHING_MITHRIL1_done = true; }
  static __f_SMITHING_MITHRIL2_done = false;
  static get SMITHING_MITHRIL2() {
    if (!InventoryID.__f_SMITHING_MITHRIL2_done) { InventoryID.__f_SMITHING_MITHRIL2_done = true; InventoryID.__f_SMITHING_MITHRIL2 = 117; }
    return InventoryID.__f_SMITHING_MITHRIL2;
  }
  static set SMITHING_MITHRIL2(v) { InventoryID.__f_SMITHING_MITHRIL2 = v; InventoryID.__f_SMITHING_MITHRIL2_done = true; }
  static __f_SMITHING_MITHRIL3_done = false;
  static get SMITHING_MITHRIL3() {
    if (!InventoryID.__f_SMITHING_MITHRIL3_done) { InventoryID.__f_SMITHING_MITHRIL3_done = true; InventoryID.__f_SMITHING_MITHRIL3 = 118; }
    return InventoryID.__f_SMITHING_MITHRIL3;
  }
  static set SMITHING_MITHRIL3(v) { InventoryID.__f_SMITHING_MITHRIL3 = v; InventoryID.__f_SMITHING_MITHRIL3_done = true; }
  static __f_SMITHING_MITHRIL4_done = false;
  static get SMITHING_MITHRIL4() {
    if (!InventoryID.__f_SMITHING_MITHRIL4_done) { InventoryID.__f_SMITHING_MITHRIL4_done = true; InventoryID.__f_SMITHING_MITHRIL4 = 119; }
    return InventoryID.__f_SMITHING_MITHRIL4;
  }
  static set SMITHING_MITHRIL4(v) { InventoryID.__f_SMITHING_MITHRIL4 = v; InventoryID.__f_SMITHING_MITHRIL4_done = true; }
  static __f_SMITHING_MITHRIL5_done = false;
  static get SMITHING_MITHRIL5() {
    if (!InventoryID.__f_SMITHING_MITHRIL5_done) { InventoryID.__f_SMITHING_MITHRIL5_done = true; InventoryID.__f_SMITHING_MITHRIL5 = 120; }
    return InventoryID.__f_SMITHING_MITHRIL5;
  }
  static set SMITHING_MITHRIL5(v) { InventoryID.__f_SMITHING_MITHRIL5 = v; InventoryID.__f_SMITHING_MITHRIL5_done = true; }
  static __f_SMITHING_ADAMANT1_done = false;
  static get SMITHING_ADAMANT1() {
    if (!InventoryID.__f_SMITHING_ADAMANT1_done) { InventoryID.__f_SMITHING_ADAMANT1_done = true; InventoryID.__f_SMITHING_ADAMANT1 = 121; }
    return InventoryID.__f_SMITHING_ADAMANT1;
  }
  static set SMITHING_ADAMANT1(v) { InventoryID.__f_SMITHING_ADAMANT1 = v; InventoryID.__f_SMITHING_ADAMANT1_done = true; }
  static __f_SMITHING_ADAMANT2_done = false;
  static get SMITHING_ADAMANT2() {
    if (!InventoryID.__f_SMITHING_ADAMANT2_done) { InventoryID.__f_SMITHING_ADAMANT2_done = true; InventoryID.__f_SMITHING_ADAMANT2 = 122; }
    return InventoryID.__f_SMITHING_ADAMANT2;
  }
  static set SMITHING_ADAMANT2(v) { InventoryID.__f_SMITHING_ADAMANT2 = v; InventoryID.__f_SMITHING_ADAMANT2_done = true; }
  static __f_SMITHING_ADAMANT3_done = false;
  static get SMITHING_ADAMANT3() {
    if (!InventoryID.__f_SMITHING_ADAMANT3_done) { InventoryID.__f_SMITHING_ADAMANT3_done = true; InventoryID.__f_SMITHING_ADAMANT3 = 123; }
    return InventoryID.__f_SMITHING_ADAMANT3;
  }
  static set SMITHING_ADAMANT3(v) { InventoryID.__f_SMITHING_ADAMANT3 = v; InventoryID.__f_SMITHING_ADAMANT3_done = true; }
  static __f_SMITHING_ADAMANT4_done = false;
  static get SMITHING_ADAMANT4() {
    if (!InventoryID.__f_SMITHING_ADAMANT4_done) { InventoryID.__f_SMITHING_ADAMANT4_done = true; InventoryID.__f_SMITHING_ADAMANT4 = 124; }
    return InventoryID.__f_SMITHING_ADAMANT4;
  }
  static set SMITHING_ADAMANT4(v) { InventoryID.__f_SMITHING_ADAMANT4 = v; InventoryID.__f_SMITHING_ADAMANT4_done = true; }
  static __f_SMITHING_ADAMANT5_done = false;
  static get SMITHING_ADAMANT5() {
    if (!InventoryID.__f_SMITHING_ADAMANT5_done) { InventoryID.__f_SMITHING_ADAMANT5_done = true; InventoryID.__f_SMITHING_ADAMANT5 = 125; }
    return InventoryID.__f_SMITHING_ADAMANT5;
  }
  static set SMITHING_ADAMANT5(v) { InventoryID.__f_SMITHING_ADAMANT5 = v; InventoryID.__f_SMITHING_ADAMANT5_done = true; }
  static __f_SMITHING_RUNE1_done = false;
  static get SMITHING_RUNE1() {
    if (!InventoryID.__f_SMITHING_RUNE1_done) { InventoryID.__f_SMITHING_RUNE1_done = true; InventoryID.__f_SMITHING_RUNE1 = 126; }
    return InventoryID.__f_SMITHING_RUNE1;
  }
  static set SMITHING_RUNE1(v) { InventoryID.__f_SMITHING_RUNE1 = v; InventoryID.__f_SMITHING_RUNE1_done = true; }
  static __f_SMITHING_RUNE2_done = false;
  static get SMITHING_RUNE2() {
    if (!InventoryID.__f_SMITHING_RUNE2_done) { InventoryID.__f_SMITHING_RUNE2_done = true; InventoryID.__f_SMITHING_RUNE2 = 127; }
    return InventoryID.__f_SMITHING_RUNE2;
  }
  static set SMITHING_RUNE2(v) { InventoryID.__f_SMITHING_RUNE2 = v; InventoryID.__f_SMITHING_RUNE2_done = true; }
  static __f_SMITHING_RUNE3_done = false;
  static get SMITHING_RUNE3() {
    if (!InventoryID.__f_SMITHING_RUNE3_done) { InventoryID.__f_SMITHING_RUNE3_done = true; InventoryID.__f_SMITHING_RUNE3 = 128; }
    return InventoryID.__f_SMITHING_RUNE3;
  }
  static set SMITHING_RUNE3(v) { InventoryID.__f_SMITHING_RUNE3 = v; InventoryID.__f_SMITHING_RUNE3_done = true; }
  static __f_SMITHING_RUNE4_done = false;
  static get SMITHING_RUNE4() {
    if (!InventoryID.__f_SMITHING_RUNE4_done) { InventoryID.__f_SMITHING_RUNE4_done = true; InventoryID.__f_SMITHING_RUNE4 = 129; }
    return InventoryID.__f_SMITHING_RUNE4;
  }
  static set SMITHING_RUNE4(v) { InventoryID.__f_SMITHING_RUNE4 = v; InventoryID.__f_SMITHING_RUNE4_done = true; }
  static __f_SMITHING_RUNE5_done = false;
  static get SMITHING_RUNE5() {
    if (!InventoryID.__f_SMITHING_RUNE5_done) { InventoryID.__f_SMITHING_RUNE5_done = true; InventoryID.__f_SMITHING_RUNE5 = 130; }
    return InventoryID.__f_SMITHING_RUNE5;
  }
  static set SMITHING_RUNE5(v) { InventoryID.__f_SMITHING_RUNE5 = v; InventoryID.__f_SMITHING_RUNE5_done = true; }
  static __f_MAGEARENA_RUNESHOP_done = false;
  static get MAGEARENA_RUNESHOP() {
    if (!InventoryID.__f_MAGEARENA_RUNESHOP_done) { InventoryID.__f_MAGEARENA_RUNESHOP_done = true; InventoryID.__f_MAGEARENA_RUNESHOP = 131; }
    return InventoryID.__f_MAGEARENA_RUNESHOP;
  }
  static set MAGEARENA_RUNESHOP(v) { InventoryID.__f_MAGEARENA_RUNESHOP = v; InventoryID.__f_MAGEARENA_RUNESHOP_done = true; }
  static __f_MAGEARENA_STAFFSHOP_done = false;
  static get MAGEARENA_STAFFSHOP() {
    if (!InventoryID.__f_MAGEARENA_STAFFSHOP_done) { InventoryID.__f_MAGEARENA_STAFFSHOP_done = true; InventoryID.__f_MAGEARENA_STAFFSHOP = 132; }
    return InventoryID.__f_MAGEARENA_STAFFSHOP;
  }
  static set MAGEARENA_STAFFSHOP(v) { InventoryID.__f_MAGEARENA_STAFFSHOP = v; InventoryID.__f_MAGEARENA_STAFFSHOP_done = true; }
  static __f_DEATHKEEP_done = false;
  static get DEATHKEEP() {
    if (!InventoryID.__f_DEATHKEEP_done) { InventoryID.__f_DEATHKEEP_done = true; InventoryID.__f_DEATHKEEP = 133; }
    return InventoryID.__f_DEATHKEEP;
  }
  static set DEATHKEEP(v) { InventoryID.__f_DEATHKEEP = v; InventoryID.__f_DEATHKEEP_done = true; }
  static __f_DUELOFFER_done = false;
  static get DUELOFFER() {
    if (!InventoryID.__f_DUELOFFER_done) { InventoryID.__f_DUELOFFER_done = true; InventoryID.__f_DUELOFFER = 134; }
    return InventoryID.__f_DUELOFFER;
  }
  static set DUELOFFER(v) { InventoryID.__f_DUELOFFER = v; InventoryID.__f_DUELOFFER_done = true; }
  static __f_DUEL_ROTTENFRUITSHOP_done = false;
  static get DUEL_ROTTENFRUITSHOP() {
    if (!InventoryID.__f_DUEL_ROTTENFRUITSHOP_done) { InventoryID.__f_DUEL_ROTTENFRUITSHOP_done = true; InventoryID.__f_DUEL_ROTTENFRUITSHOP = 135; }
    return InventoryID.__f_DUEL_ROTTENFRUITSHOP;
  }
  static set DUEL_ROTTENFRUITSHOP(v) { InventoryID.__f_DUEL_ROTTENFRUITSHOP = v; InventoryID.__f_DUEL_ROTTENFRUITSHOP_done = true; }
  static __f_DUELWINNINGS_done = false;
  static get DUELWINNINGS() {
    if (!InventoryID.__f_DUELWINNINGS_done) { InventoryID.__f_DUELWINNINGS_done = true; InventoryID.__f_DUELWINNINGS = 136; }
    return InventoryID.__f_DUELWINNINGS;
  }
  static set DUELWINNINGS(v) { InventoryID.__f_DUELWINNINGS = v; InventoryID.__f_DUELWINNINGS_done = true; }
  static __f_APRILFOOLSHORSESHOP_done = false;
  static get APRILFOOLSHORSESHOP() {
    if (!InventoryID.__f_APRILFOOLSHORSESHOP_done) { InventoryID.__f_APRILFOOLSHORSESHOP_done = true; InventoryID.__f_APRILFOOLSHORSESHOP = 137; }
    return InventoryID.__f_APRILFOOLSHORSESHOP;
  }
  static set APRILFOOLSHORSESHOP(v) { InventoryID.__f_APRILFOOLSHORSESHOP = v; InventoryID.__f_APRILFOOLSHORSESHOP_done = true; }
  static __f_SHILOJUNGLESTORE_done = false;
  static get SHILOJUNGLESTORE() {
    if (!InventoryID.__f_SHILOJUNGLESTORE_done) { InventoryID.__f_SHILOJUNGLESTORE_done = true; InventoryID.__f_SHILOJUNGLESTORE = 138; }
    return InventoryID.__f_SHILOJUNGLESTORE;
  }
  static set SHILOJUNGLESTORE(v) { InventoryID.__f_SHILOJUNGLESTORE = v; InventoryID.__f_SHILOJUNGLESTORE_done = true; }
  static __f_UPASSGENERALSHOP_done = false;
  static get UPASSGENERALSHOP() {
    if (!InventoryID.__f_UPASSGENERALSHOP_done) { InventoryID.__f_UPASSGENERALSHOP_done = true; InventoryID.__f_UPASSGENERALSHOP = 139; }
    return InventoryID.__f_UPASSGENERALSHOP;
  }
  static set UPASSGENERALSHOP(v) { InventoryID.__f_UPASSGENERALSHOP = v; InventoryID.__f_UPASSGENERALSHOP_done = true; }
  static __f_TRAIL_PUZZLEINV_done = false;
  static get TRAIL_PUZZLEINV() {
    if (!InventoryID.__f_TRAIL_PUZZLEINV_done) { InventoryID.__f_TRAIL_PUZZLEINV_done = true; InventoryID.__f_TRAIL_PUZZLEINV = 140; }
    return InventoryID.__f_TRAIL_PUZZLEINV;
  }
  static set TRAIL_PUZZLEINV(v) { InventoryID.__f_TRAIL_PUZZLEINV = v; InventoryID.__f_TRAIL_PUZZLEINV_done = true; }
  static __f_TRAIL_REWARDINV_done = false;
  static get TRAIL_REWARDINV() {
    if (!InventoryID.__f_TRAIL_REWARDINV_done) { InventoryID.__f_TRAIL_REWARDINV_done = true; InventoryID.__f_TRAIL_REWARDINV = 141; }
    return InventoryID.__f_TRAIL_REWARDINV;
  }
  static set TRAIL_REWARDINV(v) { InventoryID.__f_TRAIL_REWARDINV = v; InventoryID.__f_TRAIL_REWARDINV_done = true; }
  static __f_DUELARROWS_done = false;
  static get DUELARROWS() {
    if (!InventoryID.__f_DUELARROWS_done) { InventoryID.__f_DUELARROWS_done = true; InventoryID.__f_DUELARROWS = 142; }
    return InventoryID.__f_DUELARROWS;
  }
  static set DUELARROWS(v) { InventoryID.__f_DUELARROWS = v; InventoryID.__f_DUELARROWS_done = true; }
  static __f_WEREWOLFSTORE1_done = false;
  static get WEREWOLFSTORE1() {
    if (!InventoryID.__f_WEREWOLFSTORE1_done) { InventoryID.__f_WEREWOLFSTORE1_done = true; InventoryID.__f_WEREWOLFSTORE1 = 143; }
    return InventoryID.__f_WEREWOLFSTORE1;
  }
  static set WEREWOLFSTORE1(v) { InventoryID.__f_WEREWOLFSTORE1 = v; InventoryID.__f_WEREWOLFSTORE1_done = true; }
  static __f_WEREWOLFSTORE2_done = false;
  static get WEREWOLFSTORE2() {
    if (!InventoryID.__f_WEREWOLFSTORE2_done) { InventoryID.__f_WEREWOLFSTORE2_done = true; InventoryID.__f_WEREWOLFSTORE2 = 144; }
    return InventoryID.__f_WEREWOLFSTORE2;
  }
  static set WEREWOLFSTORE2(v) { InventoryID.__f_WEREWOLFSTORE2 = v; InventoryID.__f_WEREWOLFSTORE2_done = true; }
  static __f_WEREWOLFGENERALSTORE_done = false;
  static get WEREWOLFGENERALSTORE() {
    if (!InventoryID.__f_WEREWOLFGENERALSTORE_done) { InventoryID.__f_WEREWOLFGENERALSTORE_done = true; InventoryID.__f_WEREWOLFGENERALSTORE = 145; }
    return InventoryID.__f_WEREWOLFGENERALSTORE;
  }
  static set WEREWOLFGENERALSTORE(v) { InventoryID.__f_WEREWOLFGENERALSTORE = v; InventoryID.__f_WEREWOLFGENERALSTORE_done = true; }
  static __f_CRAFTINGSHOP_FREE_done = false;
  static get CRAFTINGSHOP_FREE() {
    if (!InventoryID.__f_CRAFTINGSHOP_FREE_done) { InventoryID.__f_CRAFTINGSHOP_FREE_done = true; InventoryID.__f_CRAFTINGSHOP_FREE = 146; }
    return InventoryID.__f_CRAFTINGSHOP_FREE;
  }
  static set CRAFTINGSHOP_FREE(v) { InventoryID.__f_CRAFTINGSHOP_FREE = v; InventoryID.__f_CRAFTINGSHOP_FREE_done = true; }
  static __f_CRAFTINGSHOP2_FREE_done = false;
  static get CRAFTINGSHOP2_FREE() {
    if (!InventoryID.__f_CRAFTINGSHOP2_FREE_done) { InventoryID.__f_CRAFTINGSHOP2_FREE_done = true; InventoryID.__f_CRAFTINGSHOP2_FREE = 147; }
    return InventoryID.__f_CRAFTINGSHOP2_FREE;
  }
  static set CRAFTINGSHOP2_FREE(v) { InventoryID.__f_CRAFTINGSHOP2_FREE = v; InventoryID.__f_CRAFTINGSHOP2_FREE_done = true; }
  static __f_DEATH_GENERALSHOP_done = false;
  static get DEATH_GENERALSHOP() {
    if (!InventoryID.__f_DEATH_GENERALSHOP_done) { InventoryID.__f_DEATH_GENERALSHOP_done = true; InventoryID.__f_DEATH_GENERALSHOP = 148; }
    return InventoryID.__f_DEATH_GENERALSHOP;
  }
  static set DEATH_GENERALSHOP(v) { InventoryID.__f_DEATH_GENERALSHOP = v; InventoryID.__f_DEATH_GENERALSHOP_done = true; }
  static __f_DEATH_PUB_done = false;
  static get DEATH_PUB() {
    if (!InventoryID.__f_DEATH_PUB_done) { InventoryID.__f_DEATH_PUB_done = true; InventoryID.__f_DEATH_PUB = 149; }
    return InventoryID.__f_DEATH_PUB;
  }
  static set DEATH_PUB(v) { InventoryID.__f_DEATH_PUB = v; InventoryID.__f_DEATH_PUB_done = true; }
  static __f_SMITHING_BRONZE_CLAWS_done = false;
  static get SMITHING_BRONZE_CLAWS() {
    if (!InventoryID.__f_SMITHING_BRONZE_CLAWS_done) { InventoryID.__f_SMITHING_BRONZE_CLAWS_done = true; InventoryID.__f_SMITHING_BRONZE_CLAWS = 150; }
    return InventoryID.__f_SMITHING_BRONZE_CLAWS;
  }
  static set SMITHING_BRONZE_CLAWS(v) { InventoryID.__f_SMITHING_BRONZE_CLAWS = v; InventoryID.__f_SMITHING_BRONZE_CLAWS_done = true; }
  static __f_SMITHING_IRON_CLAWS_done = false;
  static get SMITHING_IRON_CLAWS() {
    if (!InventoryID.__f_SMITHING_IRON_CLAWS_done) { InventoryID.__f_SMITHING_IRON_CLAWS_done = true; InventoryID.__f_SMITHING_IRON_CLAWS = 151; }
    return InventoryID.__f_SMITHING_IRON_CLAWS;
  }
  static set SMITHING_IRON_CLAWS(v) { InventoryID.__f_SMITHING_IRON_CLAWS = v; InventoryID.__f_SMITHING_IRON_CLAWS_done = true; }
  static __f_SMITHING_STEEL_CLAWS_done = false;
  static get SMITHING_STEEL_CLAWS() {
    if (!InventoryID.__f_SMITHING_STEEL_CLAWS_done) { InventoryID.__f_SMITHING_STEEL_CLAWS_done = true; InventoryID.__f_SMITHING_STEEL_CLAWS = 152; }
    return InventoryID.__f_SMITHING_STEEL_CLAWS;
  }
  static set SMITHING_STEEL_CLAWS(v) { InventoryID.__f_SMITHING_STEEL_CLAWS = v; InventoryID.__f_SMITHING_STEEL_CLAWS_done = true; }
  static __f_SMITHING_MITHRIL_CLAWS_done = false;
  static get SMITHING_MITHRIL_CLAWS() {
    if (!InventoryID.__f_SMITHING_MITHRIL_CLAWS_done) { InventoryID.__f_SMITHING_MITHRIL_CLAWS_done = true; InventoryID.__f_SMITHING_MITHRIL_CLAWS = 153; }
    return InventoryID.__f_SMITHING_MITHRIL_CLAWS;
  }
  static set SMITHING_MITHRIL_CLAWS(v) { InventoryID.__f_SMITHING_MITHRIL_CLAWS = v; InventoryID.__f_SMITHING_MITHRIL_CLAWS_done = true; }
  static __f_SMITHING_ADAMANT_CLAWS_done = false;
  static get SMITHING_ADAMANT_CLAWS() {
    if (!InventoryID.__f_SMITHING_ADAMANT_CLAWS_done) { InventoryID.__f_SMITHING_ADAMANT_CLAWS_done = true; InventoryID.__f_SMITHING_ADAMANT_CLAWS = 154; }
    return InventoryID.__f_SMITHING_ADAMANT_CLAWS;
  }
  static set SMITHING_ADAMANT_CLAWS(v) { InventoryID.__f_SMITHING_ADAMANT_CLAWS = v; InventoryID.__f_SMITHING_ADAMANT_CLAWS_done = true; }
  static __f_SMITHING_RUNE_CLAWS_done = false;
  static get SMITHING_RUNE_CLAWS() {
    if (!InventoryID.__f_SMITHING_RUNE_CLAWS_done) { InventoryID.__f_SMITHING_RUNE_CLAWS_done = true; InventoryID.__f_SMITHING_RUNE_CLAWS = 155; }
    return InventoryID.__f_SMITHING_RUNE_CLAWS;
  }
  static set SMITHING_RUNE_CLAWS(v) { InventoryID.__f_SMITHING_RUNE_CLAWS = v; InventoryID.__f_SMITHING_RUNE_CLAWS_done = true; }
  static __f_TBWT_TIADECHE_FINAL_INVENTORY_done = false;
  static get TBWT_TIADECHE_FINAL_INVENTORY() {
    if (!InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY_done) { InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY_done = true; InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY = 156; }
    return InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY;
  }
  static set TBWT_TIADECHE_FINAL_INVENTORY(v) { InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY = v; InventoryID.__f_TBWT_TIADECHE_FINAL_INVENTORY_done = true; }
  static __f_KARAMJA_FISHRESTAURANT_done = false;
  static get KARAMJA_FISHRESTAURANT() {
    if (!InventoryID.__f_KARAMJA_FISHRESTAURANT_done) { InventoryID.__f_KARAMJA_FISHRESTAURANT_done = true; InventoryID.__f_KARAMJA_FISHRESTAURANT = 157; }
    return InventoryID.__f_KARAMJA_FISHRESTAURANT;
  }
  static set KARAMJA_FISHRESTAURANT(v) { InventoryID.__f_KARAMJA_FISHRESTAURANT = v; InventoryID.__f_KARAMJA_FISHRESTAURANT_done = true; }
  static __f_TBWT_TAMAYU_FINAL_INVENTORY_done = false;
  static get TBWT_TAMAYU_FINAL_INVENTORY() {
    if (!InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY_done) { InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY_done = true; InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY = 158; }
    return InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY;
  }
  static set TBWT_TAMAYU_FINAL_INVENTORY(v) { InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY = v; InventoryID.__f_TBWT_TAMAYU_FINAL_INVENTORY_done = true; }
  static __f_REGICIDE_GENERAL_SHOP_done = false;
  static get REGICIDE_GENERAL_SHOP() {
    if (!InventoryID.__f_REGICIDE_GENERAL_SHOP_done) { InventoryID.__f_REGICIDE_GENERAL_SHOP_done = true; InventoryID.__f_REGICIDE_GENERAL_SHOP = 159; }
    return InventoryID.__f_REGICIDE_GENERAL_SHOP;
  }
  static set REGICIDE_GENERAL_SHOP(v) { InventoryID.__f_REGICIDE_GENERAL_SHOP = v; InventoryID.__f_REGICIDE_GENERAL_SHOP_done = true; }
  static __f_REGICIDE_GENERAL_SHOP_2_done = false;
  static get REGICIDE_GENERAL_SHOP_2() {
    if (!InventoryID.__f_REGICIDE_GENERAL_SHOP_2_done) { InventoryID.__f_REGICIDE_GENERAL_SHOP_2_done = true; InventoryID.__f_REGICIDE_GENERAL_SHOP_2 = 160; }
    return InventoryID.__f_REGICIDE_GENERAL_SHOP_2;
  }
  static set REGICIDE_GENERAL_SHOP_2(v) { InventoryID.__f_REGICIDE_GENERAL_SHOP_2 = v; InventoryID.__f_REGICIDE_GENERAL_SHOP_2_done = true; }
  static __f_SKILL_GUIDE_FIREMAKING_done = false;
  static get SKILL_GUIDE_FIREMAKING() {
    if (!InventoryID.__f_SKILL_GUIDE_FIREMAKING_done) { InventoryID.__f_SKILL_GUIDE_FIREMAKING_done = true; InventoryID.__f_SKILL_GUIDE_FIREMAKING = 161; }
    return InventoryID.__f_SKILL_GUIDE_FIREMAKING;
  }
  static set SKILL_GUIDE_FIREMAKING(v) { InventoryID.__f_SKILL_GUIDE_FIREMAKING = v; InventoryID.__f_SKILL_GUIDE_FIREMAKING_done = true; }
  static __f_SKILL_GUIDE_AGILITY_done = false;
  static get SKILL_GUIDE_AGILITY() {
    if (!InventoryID.__f_SKILL_GUIDE_AGILITY_done) { InventoryID.__f_SKILL_GUIDE_AGILITY_done = true; InventoryID.__f_SKILL_GUIDE_AGILITY = 162; }
    return InventoryID.__f_SKILL_GUIDE_AGILITY;
  }
  static set SKILL_GUIDE_AGILITY(v) { InventoryID.__f_SKILL_GUIDE_AGILITY = v; InventoryID.__f_SKILL_GUIDE_AGILITY_done = true; }
  static __f_SKILL_GUIDE_COMBAT_WEAPONS_done = false;
  static get SKILL_GUIDE_COMBAT_WEAPONS() {
    if (!InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS_done) { InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS_done = true; InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS = 163; }
    return InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS;
  }
  static set SKILL_GUIDE_COMBAT_WEAPONS(v) { InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS = v; InventoryID.__f_SKILL_GUIDE_COMBAT_WEAPONS_done = true; }
  static __f_SKILL_GUIDE_COMBAT_ARMOURS_done = false;
  static get SKILL_GUIDE_COMBAT_ARMOURS() {
    if (!InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS_done) { InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS_done = true; InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS = 164; }
    return InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS;
  }
  static set SKILL_GUIDE_COMBAT_ARMOURS(v) { InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS = v; InventoryID.__f_SKILL_GUIDE_COMBAT_ARMOURS_done = true; }
  static __f_SKILL_GUIDE_COOKING_OVERALL_done = false;
  static get SKILL_GUIDE_COOKING_OVERALL() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL_done) { InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL = 165; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL;
  }
  static set SKILL_GUIDE_COOKING_OVERALL(v) { InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL = v; InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL_done = true; }
  static __f_SKILL_GUIDE_COOKING_OVERALL2_done = false;
  static get SKILL_GUIDE_COOKING_OVERALL2() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2_done) { InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2 = 166; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2;
  }
  static set SKILL_GUIDE_COOKING_OVERALL2(v) { InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2 = v; InventoryID.__f_SKILL_GUIDE_COOKING_OVERALL2_done = true; }
  static __f_SKILL_GUIDE_COOKING_MEAT_done = false;
  static get SKILL_GUIDE_COOKING_MEAT() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_MEAT_done) { InventoryID.__f_SKILL_GUIDE_COOKING_MEAT_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_MEAT = 167; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_MEAT;
  }
  static set SKILL_GUIDE_COOKING_MEAT(v) { InventoryID.__f_SKILL_GUIDE_COOKING_MEAT = v; InventoryID.__f_SKILL_GUIDE_COOKING_MEAT_done = true; }
  static __f_SKILL_GUIDE_COOKING_BREAD_done = false;
  static get SKILL_GUIDE_COOKING_BREAD() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_BREAD_done) { InventoryID.__f_SKILL_GUIDE_COOKING_BREAD_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_BREAD = 168; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_BREAD;
  }
  static set SKILL_GUIDE_COOKING_BREAD(v) { InventoryID.__f_SKILL_GUIDE_COOKING_BREAD = v; InventoryID.__f_SKILL_GUIDE_COOKING_BREAD_done = true; }
  static __f_SKILL_GUIDE_COOKING_CAKES_done = false;
  static get SKILL_GUIDE_COOKING_CAKES() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_CAKES_done) { InventoryID.__f_SKILL_GUIDE_COOKING_CAKES_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_CAKES = 169; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_CAKES;
  }
  static set SKILL_GUIDE_COOKING_CAKES(v) { InventoryID.__f_SKILL_GUIDE_COOKING_CAKES = v; InventoryID.__f_SKILL_GUIDE_COOKING_CAKES_done = true; }
  static __f_SKILL_GUIDE_COOKING_PIZZAS_done = false;
  static get SKILL_GUIDE_COOKING_PIZZAS() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS_done) { InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS = 170; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS;
  }
  static set SKILL_GUIDE_COOKING_PIZZAS(v) { InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS = v; InventoryID.__f_SKILL_GUIDE_COOKING_PIZZAS_done = true; }
  static __f_SKILL_GUIDE_COOKING_PIES_done = false;
  static get SKILL_GUIDE_COOKING_PIES() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_PIES_done) { InventoryID.__f_SKILL_GUIDE_COOKING_PIES_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_PIES = 171; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_PIES;
  }
  static set SKILL_GUIDE_COOKING_PIES(v) { InventoryID.__f_SKILL_GUIDE_COOKING_PIES = v; InventoryID.__f_SKILL_GUIDE_COOKING_PIES_done = true; }
  static __f_SKILL_GUIDE_COOKING_STEWS_done = false;
  static get SKILL_GUIDE_COOKING_STEWS() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_STEWS_done) { InventoryID.__f_SKILL_GUIDE_COOKING_STEWS_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_STEWS = 172; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_STEWS;
  }
  static set SKILL_GUIDE_COOKING_STEWS(v) { InventoryID.__f_SKILL_GUIDE_COOKING_STEWS = v; InventoryID.__f_SKILL_GUIDE_COOKING_STEWS_done = true; }
  static __f_SKILL_GUIDE_COOKING_WINE_done = false;
  static get SKILL_GUIDE_COOKING_WINE() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_WINE_done) { InventoryID.__f_SKILL_GUIDE_COOKING_WINE_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_WINE = 173; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_WINE;
  }
  static set SKILL_GUIDE_COOKING_WINE(v) { InventoryID.__f_SKILL_GUIDE_COOKING_WINE = v; InventoryID.__f_SKILL_GUIDE_COOKING_WINE_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_LEATHER_done = false;
  static get SKILL_GUIDE_CRAFTING_LEATHER() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER = 174; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER;
  }
  static set SKILL_GUIDE_CRAFTING_LEATHER(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_LEATHER_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_SPINNING_done = false;
  static get SKILL_GUIDE_CRAFTING_SPINNING() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING = 175; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING;
  }
  static set SKILL_GUIDE_CRAFTING_SPINNING(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_SPINNING_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_POTTERY_done = false;
  static get SKILL_GUIDE_CRAFTING_POTTERY() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY = 176; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY;
  }
  static set SKILL_GUIDE_CRAFTING_POTTERY(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_POTTERY_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_GLASS_done = false;
  static get SKILL_GUIDE_CRAFTING_GLASS() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS = 177; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS;
  }
  static set SKILL_GUIDE_CRAFTING_GLASS(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_GLASS_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_JEWELLERY_done = false;
  static get SKILL_GUIDE_CRAFTING_JEWELLERY() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY = 178; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY;
  }
  static set SKILL_GUIDE_CRAFTING_JEWELLERY(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_JEWELLERY_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_STAFFS_done = false;
  static get SKILL_GUIDE_CRAFTING_STAFFS() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS = 179; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS;
  }
  static set SKILL_GUIDE_CRAFTING_STAFFS(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_STAFFS_done = true; }
  static __f_SKILL_GUIDE_FISHING_done = false;
  static get SKILL_GUIDE_FISHING() {
    if (!InventoryID.__f_SKILL_GUIDE_FISHING_done) { InventoryID.__f_SKILL_GUIDE_FISHING_done = true; InventoryID.__f_SKILL_GUIDE_FISHING = 180; }
    return InventoryID.__f_SKILL_GUIDE_FISHING;
  }
  static set SKILL_GUIDE_FISHING(v) { InventoryID.__f_SKILL_GUIDE_FISHING = v; InventoryID.__f_SKILL_GUIDE_FISHING_done = true; }
  static __f_SKILL_GUIDE_FLETCHING_BOWS_done = false;
  static get SKILL_GUIDE_FLETCHING_BOWS() {
    if (!InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS_done) { InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS_done = true; InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS = 181; }
    return InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS;
  }
  static set SKILL_GUIDE_FLETCHING_BOWS(v) { InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS = v; InventoryID.__f_SKILL_GUIDE_FLETCHING_BOWS_done = true; }
  static __f_SKILL_GUIDE_FLETCHING_ARROWS_done = false;
  static get SKILL_GUIDE_FLETCHING_ARROWS() {
    if (!InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS_done) { InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS_done = true; InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS = 182; }
    return InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS;
  }
  static set SKILL_GUIDE_FLETCHING_ARROWS(v) { InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS = v; InventoryID.__f_SKILL_GUIDE_FLETCHING_ARROWS_done = true; }
  static __f_SKILL_GUIDE_FLETCHING_DARTS_done = false;
  static get SKILL_GUIDE_FLETCHING_DARTS() {
    if (!InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS_done) { InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS_done = true; InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS = 183; }
    return InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS;
  }
  static set SKILL_GUIDE_FLETCHING_DARTS(v) { InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS = v; InventoryID.__f_SKILL_GUIDE_FLETCHING_DARTS_done = true; }
  static __f_SKILL_GUIDE_FLETCHING_BOLTS_done = false;
  static get SKILL_GUIDE_FLETCHING_BOLTS() {
    if (!InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS_done) { InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS_done = true; InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS = 184; }
    return InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS;
  }
  static set SKILL_GUIDE_FLETCHING_BOLTS(v) { InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS = v; InventoryID.__f_SKILL_GUIDE_FLETCHING_BOLTS_done = true; }
  static __f_SKILL_GUIDE_HERBLORE_HERBS_done = false;
  static get SKILL_GUIDE_HERBLORE_HERBS() {
    if (!InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS_done) { InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS_done = true; InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS = 185; }
    return InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS;
  }
  static set SKILL_GUIDE_HERBLORE_HERBS(v) { InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS = v; InventoryID.__f_SKILL_GUIDE_HERBLORE_HERBS_done = true; }
  static __f_SKILL_GUIDE_HERBLORE_POTIONS_done = false;
  static get SKILL_GUIDE_HERBLORE_POTIONS() {
    if (!InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS_done) { InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS_done = true; InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS = 186; }
    return InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS;
  }
  static set SKILL_GUIDE_HERBLORE_POTIONS(v) { InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS = v; InventoryID.__f_SKILL_GUIDE_HERBLORE_POTIONS_done = true; }
  static __f_SKILL_GUIDE_MINING_ORES_done = false;
  static get SKILL_GUIDE_MINING_ORES() {
    if (!InventoryID.__f_SKILL_GUIDE_MINING_ORES_done) { InventoryID.__f_SKILL_GUIDE_MINING_ORES_done = true; InventoryID.__f_SKILL_GUIDE_MINING_ORES = 187; }
    return InventoryID.__f_SKILL_GUIDE_MINING_ORES;
  }
  static set SKILL_GUIDE_MINING_ORES(v) { InventoryID.__f_SKILL_GUIDE_MINING_ORES = v; InventoryID.__f_SKILL_GUIDE_MINING_ORES_done = true; }
  static __f_SKILL_GUIDE_MINING_PICKAXES_done = false;
  static get SKILL_GUIDE_MINING_PICKAXES() {
    if (!InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES_done) { InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES_done = true; InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES = 188; }
    return InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES;
  }
  static set SKILL_GUIDE_MINING_PICKAXES(v) { InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES = v; InventoryID.__f_SKILL_GUIDE_MINING_PICKAXES_done = true; }
  static __f_SKILL_GUIDE_RANGED_BOWS_done = false;
  static get SKILL_GUIDE_RANGED_BOWS() {
    if (!InventoryID.__f_SKILL_GUIDE_RANGED_BOWS_done) { InventoryID.__f_SKILL_GUIDE_RANGED_BOWS_done = true; InventoryID.__f_SKILL_GUIDE_RANGED_BOWS = 189; }
    return InventoryID.__f_SKILL_GUIDE_RANGED_BOWS;
  }
  static set SKILL_GUIDE_RANGED_BOWS(v) { InventoryID.__f_SKILL_GUIDE_RANGED_BOWS = v; InventoryID.__f_SKILL_GUIDE_RANGED_BOWS_done = true; }
  static __f_SKILL_GUIDE_RANGED_THROWN_done = false;
  static get SKILL_GUIDE_RANGED_THROWN() {
    if (!InventoryID.__f_SKILL_GUIDE_RANGED_THROWN_done) { InventoryID.__f_SKILL_GUIDE_RANGED_THROWN_done = true; InventoryID.__f_SKILL_GUIDE_RANGED_THROWN = 190; }
    return InventoryID.__f_SKILL_GUIDE_RANGED_THROWN;
  }
  static set SKILL_GUIDE_RANGED_THROWN(v) { InventoryID.__f_SKILL_GUIDE_RANGED_THROWN = v; InventoryID.__f_SKILL_GUIDE_RANGED_THROWN_done = true; }
  static __f_SKILL_GUIDE_RANGED_ARMOUR_done = false;
  static get SKILL_GUIDE_RANGED_ARMOUR() {
    if (!InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR_done) { InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR_done = true; InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR = 191; }
    return InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR;
  }
  static set SKILL_GUIDE_RANGED_ARMOUR(v) { InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR = v; InventoryID.__f_SKILL_GUIDE_RANGED_ARMOUR_done = true; }
  static __f_SKILL_GUIDE_RUNECRAFTING_done = false;
  static get SKILL_GUIDE_RUNECRAFTING() {
    if (!InventoryID.__f_SKILL_GUIDE_RUNECRAFTING_done) { InventoryID.__f_SKILL_GUIDE_RUNECRAFTING_done = true; InventoryID.__f_SKILL_GUIDE_RUNECRAFTING = 192; }
    return InventoryID.__f_SKILL_GUIDE_RUNECRAFTING;
  }
  static set SKILL_GUIDE_RUNECRAFTING(v) { InventoryID.__f_SKILL_GUIDE_RUNECRAFTING = v; InventoryID.__f_SKILL_GUIDE_RUNECRAFTING_done = true; }
  static __f_SKILL_GUIDE_SMITHING_SMELTING_done = false;
  static get SKILL_GUIDE_SMITHING_SMELTING() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING = 193; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING;
  }
  static set SKILL_GUIDE_SMITHING_SMELTING(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING = v; InventoryID.__f_SKILL_GUIDE_SMITHING_SMELTING_done = true; }
  static __f_SKILL_GUIDE_SMITHING_BRONZE_done = false;
  static get SKILL_GUIDE_SMITHING_BRONZE() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE = 194; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE;
  }
  static set SKILL_GUIDE_SMITHING_BRONZE(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE = v; InventoryID.__f_SKILL_GUIDE_SMITHING_BRONZE_done = true; }
  static __f_SKILL_GUIDE_SMITHING_IRON_done = false;
  static get SKILL_GUIDE_SMITHING_IRON() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_IRON_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_IRON_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_IRON = 195; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_IRON;
  }
  static set SKILL_GUIDE_SMITHING_IRON(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_IRON = v; InventoryID.__f_SKILL_GUIDE_SMITHING_IRON_done = true; }
  static __f_SKILL_GUIDE_SMITHING_STEEL_done = false;
  static get SKILL_GUIDE_SMITHING_STEEL() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL = 196; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL;
  }
  static set SKILL_GUIDE_SMITHING_STEEL(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL = v; InventoryID.__f_SKILL_GUIDE_SMITHING_STEEL_done = true; }
  static __f_SKILL_GUIDE_SMITHING_MITHRIL_done = false;
  static get SKILL_GUIDE_SMITHING_MITHRIL() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL = 197; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL;
  }
  static set SKILL_GUIDE_SMITHING_MITHRIL(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL = v; InventoryID.__f_SKILL_GUIDE_SMITHING_MITHRIL_done = true; }
  static __f_SKILL_GUIDE_SMITHING_ADAMANT_done = false;
  static get SKILL_GUIDE_SMITHING_ADAMANT() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT = 198; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT;
  }
  static set SKILL_GUIDE_SMITHING_ADAMANT(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT = v; InventoryID.__f_SKILL_GUIDE_SMITHING_ADAMANT_done = true; }
  static __f_SKILL_GUIDE_SMITHING_RUNE_done = false;
  static get SKILL_GUIDE_SMITHING_RUNE() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE = 199; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE;
  }
  static set SKILL_GUIDE_SMITHING_RUNE(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE = v; InventoryID.__f_SKILL_GUIDE_SMITHING_RUNE_done = true; }
  static __f_SKILL_GUIDE_THIEVING_STALLS_done = false;
  static get SKILL_GUIDE_THIEVING_STALLS() {
    if (!InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS_done) { InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS_done = true; InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS = 200; }
    return InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS;
  }
  static set SKILL_GUIDE_THIEVING_STALLS(v) { InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS = v; InventoryID.__f_SKILL_GUIDE_THIEVING_STALLS_done = true; }
  static __f_SKILL_GUIDE_THIEVING_PICKPOCKET_done = false;
  static get SKILL_GUIDE_THIEVING_PICKPOCKET() {
    if (!InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET_done) { InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET_done = true; InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET = 201; }
    return InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET;
  }
  static set SKILL_GUIDE_THIEVING_PICKPOCKET(v) { InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET = v; InventoryID.__f_SKILL_GUIDE_THIEVING_PICKPOCKET_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_ARMOUR_done = false;
  static get SKILL_GUIDE_CRAFTING_ARMOUR() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR = 202; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR;
  }
  static set SKILL_GUIDE_CRAFTING_ARMOUR(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_ARMOUR_done = true; }
  static __f_SKILL_GUIDE_WOODCUTTING_done = false;
  static get SKILL_GUIDE_WOODCUTTING() {
    if (!InventoryID.__f_SKILL_GUIDE_WOODCUTTING_done) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING_done = true; InventoryID.__f_SKILL_GUIDE_WOODCUTTING = 203; }
    return InventoryID.__f_SKILL_GUIDE_WOODCUTTING;
  }
  static set SKILL_GUIDE_WOODCUTTING(v) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING = v; InventoryID.__f_SKILL_GUIDE_WOODCUTTING_done = true; }
  static __f_RAZMIREGENERALSTORE_done = false;
  static get RAZMIREGENERALSTORE() {
    if (!InventoryID.__f_RAZMIREGENERALSTORE_done) { InventoryID.__f_RAZMIREGENERALSTORE_done = true; InventoryID.__f_RAZMIREGENERALSTORE = 204; }
    return InventoryID.__f_RAZMIREGENERALSTORE;
  }
  static set RAZMIREGENERALSTORE(v) { InventoryID.__f_RAZMIREGENERALSTORE = v; InventoryID.__f_RAZMIREGENERALSTORE_done = true; }
  static __f_RAZMIREBUILDINGSTORE_done = false;
  static get RAZMIREBUILDINGSTORE() {
    if (!InventoryID.__f_RAZMIREBUILDINGSTORE_done) { InventoryID.__f_RAZMIREBUILDINGSTORE_done = true; InventoryID.__f_RAZMIREBUILDINGSTORE = 205; }
    return InventoryID.__f_RAZMIREBUILDINGSTORE;
  }
  static set RAZMIREBUILDINGSTORE(v) { InventoryID.__f_RAZMIREBUILDINGSTORE = v; InventoryID.__f_RAZMIREBUILDINGSTORE_done = true; }
  static __f_SKILL_GUIDE_MAGIC_ARMOUR_done = false;
  static get SKILL_GUIDE_MAGIC_ARMOUR() {
    if (!InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR_done) { InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR_done = true; InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR = 206; }
    return InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR;
  }
  static set SKILL_GUIDE_MAGIC_ARMOUR(v) { InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR = v; InventoryID.__f_SKILL_GUIDE_MAGIC_ARMOUR_done = true; }
  static __f_TRAIL_PUZZLEHINTINV_done = false;
  static get TRAIL_PUZZLEHINTINV() {
    if (!InventoryID.__f_TRAIL_PUZZLEHINTINV_done) { InventoryID.__f_TRAIL_PUZZLEHINTINV_done = true; InventoryID.__f_TRAIL_PUZZLEHINTINV = 207; }
    return InventoryID.__f_TRAIL_PUZZLEHINTINV;
  }
  static set TRAIL_PUZZLEHINTINV(v) { InventoryID.__f_TRAIL_PUZZLEHINTINV = v; InventoryID.__f_TRAIL_PUZZLEHINTINV_done = true; }
  static __f_VIKING_CLOTHES_SHOP_done = false;
  static get VIKING_CLOTHES_SHOP() {
    if (!InventoryID.__f_VIKING_CLOTHES_SHOP_done) { InventoryID.__f_VIKING_CLOTHES_SHOP_done = true; InventoryID.__f_VIKING_CLOTHES_SHOP = 208; }
    return InventoryID.__f_VIKING_CLOTHES_SHOP;
  }
  static set VIKING_CLOTHES_SHOP(v) { InventoryID.__f_VIKING_CLOTHES_SHOP = v; InventoryID.__f_VIKING_CLOTHES_SHOP_done = true; }
  static __f_VIKING_BAR_done = false;
  static get VIKING_BAR() {
    if (!InventoryID.__f_VIKING_BAR_done) { InventoryID.__f_VIKING_BAR_done = true; InventoryID.__f_VIKING_BAR = 209; }
    return InventoryID.__f_VIKING_BAR;
  }
  static set VIKING_BAR(v) { InventoryID.__f_VIKING_BAR = v; InventoryID.__f_VIKING_BAR_done = true; }
  static __f_VIKING_WEAPONS_SHOP_done = false;
  static get VIKING_WEAPONS_SHOP() {
    if (!InventoryID.__f_VIKING_WEAPONS_SHOP_done) { InventoryID.__f_VIKING_WEAPONS_SHOP_done = true; InventoryID.__f_VIKING_WEAPONS_SHOP = 210; }
    return InventoryID.__f_VIKING_WEAPONS_SHOP;
  }
  static set VIKING_WEAPONS_SHOP(v) { InventoryID.__f_VIKING_WEAPONS_SHOP = v; InventoryID.__f_VIKING_WEAPONS_SHOP_done = true; }
  static __f_VIKING_GENERAL_STORE_done = false;
  static get VIKING_GENERAL_STORE() {
    if (!InventoryID.__f_VIKING_GENERAL_STORE_done) { InventoryID.__f_VIKING_GENERAL_STORE_done = true; InventoryID.__f_VIKING_GENERAL_STORE = 211; }
    return InventoryID.__f_VIKING_GENERAL_STORE;
  }
  static set VIKING_GENERAL_STORE(v) { InventoryID.__f_VIKING_GENERAL_STORE = v; InventoryID.__f_VIKING_GENERAL_STORE_done = true; }
  static __f_VIKING_FISHMONGER_done = false;
  static get VIKING_FISHMONGER() {
    if (!InventoryID.__f_VIKING_FISHMONGER_done) { InventoryID.__f_VIKING_FISHMONGER_done = true; InventoryID.__f_VIKING_FISHMONGER = 212; }
    return InventoryID.__f_VIKING_FISHMONGER;
  }
  static set VIKING_FISHMONGER(v) { InventoryID.__f_VIKING_FISHMONGER = v; InventoryID.__f_VIKING_FISHMONGER_done = true; }
  static __f_VIKING_FURSHOP_done = false;
  static get VIKING_FURSHOP() {
    if (!InventoryID.__f_VIKING_FURSHOP_done) { InventoryID.__f_VIKING_FURSHOP_done = true; InventoryID.__f_VIKING_FURSHOP = 213; }
    return InventoryID.__f_VIKING_FURSHOP;
  }
  static set VIKING_FURSHOP(v) { InventoryID.__f_VIKING_FURSHOP = v; InventoryID.__f_VIKING_FURSHOP_done = true; }
  static __f_LIGHTHOUSESHOP_done = false;
  static get LIGHTHOUSESHOP() {
    if (!InventoryID.__f_LIGHTHOUSESHOP_done) { InventoryID.__f_LIGHTHOUSESHOP_done = true; InventoryID.__f_LIGHTHOUSESHOP = 214; }
    return InventoryID.__f_LIGHTHOUSESHOP;
  }
  static set LIGHTHOUSESHOP(v) { InventoryID.__f_LIGHTHOUSESHOP = v; InventoryID.__f_LIGHTHOUSESHOP_done = true; }
  static __f_BOARDGAMES_BOARDINV_done = false;
  static get BOARDGAMES_BOARDINV() {
    if (!InventoryID.__f_BOARDGAMES_BOARDINV_done) { InventoryID.__f_BOARDGAMES_BOARDINV_done = true; InventoryID.__f_BOARDGAMES_BOARDINV = 215; }
    return InventoryID.__f_BOARDGAMES_BOARDINV;
  }
  static set BOARDGAMES_BOARDINV(v) { InventoryID.__f_BOARDGAMES_BOARDINV = v; InventoryID.__f_BOARDGAMES_BOARDINV_done = true; }
  static __f_BOARDGAMES_SIDEINV_done = false;
  static get BOARDGAMES_SIDEINV() {
    if (!InventoryID.__f_BOARDGAMES_SIDEINV_done) { InventoryID.__f_BOARDGAMES_SIDEINV_done = true; InventoryID.__f_BOARDGAMES_SIDEINV = 216; }
    return InventoryID.__f_BOARDGAMES_SIDEINV;
  }
  static set BOARDGAMES_SIDEINV(v) { InventoryID.__f_BOARDGAMES_SIDEINV = v; InventoryID.__f_BOARDGAMES_SIDEINV_done = true; }
  static __f_MISC_FISHMONGER_done = false;
  static get MISC_FISHMONGER() {
    if (!InventoryID.__f_MISC_FISHMONGER_done) { InventoryID.__f_MISC_FISHMONGER_done = true; InventoryID.__f_MISC_FISHMONGER = 217; }
    return InventoryID.__f_MISC_FISHMONGER;
  }
  static set MISC_FISHMONGER(v) { InventoryID.__f_MISC_FISHMONGER = v; InventoryID.__f_MISC_FISHMONGER_done = true; }
  static __f_MISC_GREENGROCER_done = false;
  static get MISC_GREENGROCER() {
    if (!InventoryID.__f_MISC_GREENGROCER_done) { InventoryID.__f_MISC_GREENGROCER_done = true; InventoryID.__f_MISC_GREENGROCER = 218; }
    return InventoryID.__f_MISC_GREENGROCER;
  }
  static set MISC_GREENGROCER(v) { InventoryID.__f_MISC_GREENGROCER = v; InventoryID.__f_MISC_GREENGROCER_done = true; }
  static __f_ETC_FISHMONGER_done = false;
  static get ETC_FISHMONGER() {
    if (!InventoryID.__f_ETC_FISHMONGER_done) { InventoryID.__f_ETC_FISHMONGER_done = true; InventoryID.__f_ETC_FISHMONGER = 219; }
    return InventoryID.__f_ETC_FISHMONGER;
  }
  static set ETC_FISHMONGER(v) { InventoryID.__f_ETC_FISHMONGER = v; InventoryID.__f_ETC_FISHMONGER_done = true; }
  static __f_ETC_GREENGROCER_done = false;
  static get ETC_GREENGROCER() {
    if (!InventoryID.__f_ETC_GREENGROCER_done) { InventoryID.__f_ETC_GREENGROCER_done = true; InventoryID.__f_ETC_GREENGROCER = 220; }
    return InventoryID.__f_ETC_GREENGROCER;
  }
  static set ETC_GREENGROCER(v) { InventoryID.__f_ETC_GREENGROCER = v; InventoryID.__f_ETC_GREENGROCER_done = true; }
  static __f_REINITIALISATION_INV_done = false;
  static get REINITIALISATION_INV() {
    if (!InventoryID.__f_REINITIALISATION_INV_done) { InventoryID.__f_REINITIALISATION_INV_done = true; InventoryID.__f_REINITIALISATION_INV = 221; }
    return InventoryID.__f_REINITIALISATION_INV;
  }
  static set REINITIALISATION_INV(v) { InventoryID.__f_REINITIALISATION_INV = v; InventoryID.__f_REINITIALISATION_INV_done = true; }
  static __f_REINITIALISATION_INV_INACTIVE_done = false;
  static get REINITIALISATION_INV_INACTIVE() {
    if (!InventoryID.__f_REINITIALISATION_INV_INACTIVE_done) { InventoryID.__f_REINITIALISATION_INV_INACTIVE_done = true; InventoryID.__f_REINITIALISATION_INV_INACTIVE = 222; }
    return InventoryID.__f_REINITIALISATION_INV_INACTIVE;
  }
  static set REINITIALISATION_INV_INACTIVE(v) { InventoryID.__f_REINITIALISATION_INV_INACTIVE = v; InventoryID.__f_REINITIALISATION_INV_INACTIVE_done = true; }
  static __f_MM_MAGIC_SHOP_done = false;
  static get MM_MAGIC_SHOP() {
    if (!InventoryID.__f_MM_MAGIC_SHOP_done) { InventoryID.__f_MM_MAGIC_SHOP_done = true; InventoryID.__f_MM_MAGIC_SHOP = 223; }
    return InventoryID.__f_MM_MAGIC_SHOP;
  }
  static set MM_MAGIC_SHOP(v) { InventoryID.__f_MM_MAGIC_SHOP = v; InventoryID.__f_MM_MAGIC_SHOP_done = true; }
  static __f_MM_SCIMITAR_SHOP_done = false;
  static get MM_SCIMITAR_SHOP() {
    if (!InventoryID.__f_MM_SCIMITAR_SHOP_done) { InventoryID.__f_MM_SCIMITAR_SHOP_done = true; InventoryID.__f_MM_SCIMITAR_SHOP = 224; }
    return InventoryID.__f_MM_SCIMITAR_SHOP;
  }
  static set MM_SCIMITAR_SHOP(v) { InventoryID.__f_MM_SCIMITAR_SHOP = v; InventoryID.__f_MM_SCIMITAR_SHOP_done = true; }
  static __f_MM_FOOD_SHOP_done = false;
  static get MM_FOOD_SHOP() {
    if (!InventoryID.__f_MM_FOOD_SHOP_done) { InventoryID.__f_MM_FOOD_SHOP_done = true; InventoryID.__f_MM_FOOD_SHOP = 225; }
    return InventoryID.__f_MM_FOOD_SHOP;
  }
  static set MM_FOOD_SHOP(v) { InventoryID.__f_MM_FOOD_SHOP = v; InventoryID.__f_MM_FOOD_SHOP_done = true; }
  static __f_MM_CRAFTING_SHOP_done = false;
  static get MM_CRAFTING_SHOP() {
    if (!InventoryID.__f_MM_CRAFTING_SHOP_done) { InventoryID.__f_MM_CRAFTING_SHOP_done = true; InventoryID.__f_MM_CRAFTING_SHOP = 226; }
    return InventoryID.__f_MM_CRAFTING_SHOP;
  }
  static set MM_CRAFTING_SHOP(v) { InventoryID.__f_MM_CRAFTING_SHOP = v; InventoryID.__f_MM_CRAFTING_SHOP_done = true; }
  static __f_MM_GENERAL_SHOP_done = false;
  static get MM_GENERAL_SHOP() {
    if (!InventoryID.__f_MM_GENERAL_SHOP_done) { InventoryID.__f_MM_GENERAL_SHOP_done = true; InventoryID.__f_MM_GENERAL_SHOP = 227; }
    return InventoryID.__f_MM_GENERAL_SHOP;
  }
  static set MM_GENERAL_SHOP(v) { InventoryID.__f_MM_GENERAL_SHOP = v; InventoryID.__f_MM_GENERAL_SHOP_done = true; }
  static __f_RANGINGGUILD_TRADE_TICKETS_done = false;
  static get RANGINGGUILD_TRADE_TICKETS() {
    if (!InventoryID.__f_RANGINGGUILD_TRADE_TICKETS_done) { InventoryID.__f_RANGINGGUILD_TRADE_TICKETS_done = true; InventoryID.__f_RANGINGGUILD_TRADE_TICKETS = 228; }
    return InventoryID.__f_RANGINGGUILD_TRADE_TICKETS;
  }
  static set RANGINGGUILD_TRADE_TICKETS(v) { InventoryID.__f_RANGINGGUILD_TRADE_TICKETS = v; InventoryID.__f_RANGINGGUILD_TRADE_TICKETS_done = true; }
  static __f_SKILL_GUIDE_SLAYER_MONSTERS_done = false;
  static get SKILL_GUIDE_SLAYER_MONSTERS() {
    if (!InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS_done) { InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS_done = true; InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS = 229; }
    return InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS;
  }
  static set SKILL_GUIDE_SLAYER_MONSTERS(v) { InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS = v; InventoryID.__f_SKILL_GUIDE_SLAYER_MONSTERS_done = true; }
  static __f_SKILL_GUIDE_SLAYER_EQUIPMENT_done = false;
  static get SKILL_GUIDE_SLAYER_EQUIPMENT() {
    if (!InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT_done) { InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT_done = true; InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT = 230; }
    return InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT;
  }
  static set SKILL_GUIDE_SLAYER_EQUIPMENT(v) { InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT = v; InventoryID.__f_SKILL_GUIDE_SLAYER_EQUIPMENT_done = true; }
  static __f_SLAYERSHOP_done = false;
  static get SLAYERSHOP() {
    if (!InventoryID.__f_SLAYERSHOP_done) { InventoryID.__f_SLAYERSHOP_done = true; InventoryID.__f_SLAYERSHOP = 231; }
    return InventoryID.__f_SLAYERSHOP;
  }
  static set SLAYERSHOP(v) { InventoryID.__f_SLAYERSHOP = v; InventoryID.__f_SLAYERSHOP_done = true; }
  static __f_MAGICGUILDSHOP2_done = false;
  static get MAGICGUILDSHOP2() {
    if (!InventoryID.__f_MAGICGUILDSHOP2_done) { InventoryID.__f_MAGICGUILDSHOP2_done = true; InventoryID.__f_MAGICGUILDSHOP2 = 232; }
    return InventoryID.__f_MAGICGUILDSHOP2;
  }
  static set MAGICGUILDSHOP2(v) { InventoryID.__f_MAGICGUILDSHOP2 = v; InventoryID.__f_MAGICGUILDSHOP2_done = true; }
  static __f_GENERALSHOP_PHASMATYS_done = false;
  static get GENERALSHOP_PHASMATYS() {
    if (!InventoryID.__f_GENERALSHOP_PHASMATYS_done) { InventoryID.__f_GENERALSHOP_PHASMATYS_done = true; InventoryID.__f_GENERALSHOP_PHASMATYS = 233; }
    return InventoryID.__f_GENERALSHOP_PHASMATYS;
  }
  static set GENERALSHOP_PHASMATYS(v) { InventoryID.__f_GENERALSHOP_PHASMATYS = v; InventoryID.__f_GENERALSHOP_PHASMATYS_done = true; }
  static __f_SKILL_GUIDE_COOKING_HOTDRINKS_done = false;
  static get SKILL_GUIDE_COOKING_HOTDRINKS() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS_done) { InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS = 234; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS;
  }
  static set SKILL_GUIDE_COOKING_HOTDRINKS(v) { InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS = v; InventoryID.__f_SKILL_GUIDE_COOKING_HOTDRINKS_done = true; }
  static __f_AHOY_GENERALSHOP_done = false;
  static get AHOY_GENERALSHOP() {
    if (!InventoryID.__f_AHOY_GENERALSHOP_done) { InventoryID.__f_AHOY_GENERALSHOP_done = true; InventoryID.__f_AHOY_GENERALSHOP = 235; }
    return InventoryID.__f_AHOY_GENERALSHOP;
  }
  static set AHOY_GENERALSHOP(v) { InventoryID.__f_AHOY_GENERALSHOP = v; InventoryID.__f_AHOY_GENERALSHOP_done = true; }
  static __f_WILDERNESSCAPESHOP1_done = false;
  static get WILDERNESSCAPESHOP1() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP1_done) { InventoryID.__f_WILDERNESSCAPESHOP1_done = true; InventoryID.__f_WILDERNESSCAPESHOP1 = 236; }
    return InventoryID.__f_WILDERNESSCAPESHOP1;
  }
  static set WILDERNESSCAPESHOP1(v) { InventoryID.__f_WILDERNESSCAPESHOP1 = v; InventoryID.__f_WILDERNESSCAPESHOP1_done = true; }
  static __f_WILDERNESSCAPESHOP2_done = false;
  static get WILDERNESSCAPESHOP2() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP2_done) { InventoryID.__f_WILDERNESSCAPESHOP2_done = true; InventoryID.__f_WILDERNESSCAPESHOP2 = 237; }
    return InventoryID.__f_WILDERNESSCAPESHOP2;
  }
  static set WILDERNESSCAPESHOP2(v) { InventoryID.__f_WILDERNESSCAPESHOP2 = v; InventoryID.__f_WILDERNESSCAPESHOP2_done = true; }
  static __f_WILDERNESSCAPESHOP3_done = false;
  static get WILDERNESSCAPESHOP3() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP3_done) { InventoryID.__f_WILDERNESSCAPESHOP3_done = true; InventoryID.__f_WILDERNESSCAPESHOP3 = 238; }
    return InventoryID.__f_WILDERNESSCAPESHOP3;
  }
  static set WILDERNESSCAPESHOP3(v) { InventoryID.__f_WILDERNESSCAPESHOP3 = v; InventoryID.__f_WILDERNESSCAPESHOP3_done = true; }
  static __f_WILDERNESSCAPESHOP4_done = false;
  static get WILDERNESSCAPESHOP4() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP4_done) { InventoryID.__f_WILDERNESSCAPESHOP4_done = true; InventoryID.__f_WILDERNESSCAPESHOP4 = 239; }
    return InventoryID.__f_WILDERNESSCAPESHOP4;
  }
  static set WILDERNESSCAPESHOP4(v) { InventoryID.__f_WILDERNESSCAPESHOP4 = v; InventoryID.__f_WILDERNESSCAPESHOP4_done = true; }
  static __f_WILDERNESSCAPESHOP5_done = false;
  static get WILDERNESSCAPESHOP5() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP5_done) { InventoryID.__f_WILDERNESSCAPESHOP5_done = true; InventoryID.__f_WILDERNESSCAPESHOP5 = 240; }
    return InventoryID.__f_WILDERNESSCAPESHOP5;
  }
  static set WILDERNESSCAPESHOP5(v) { InventoryID.__f_WILDERNESSCAPESHOP5 = v; InventoryID.__f_WILDERNESSCAPESHOP5_done = true; }
  static __f_WILDERNESSCAPESHOP6_done = false;
  static get WILDERNESSCAPESHOP6() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP6_done) { InventoryID.__f_WILDERNESSCAPESHOP6_done = true; InventoryID.__f_WILDERNESSCAPESHOP6 = 241; }
    return InventoryID.__f_WILDERNESSCAPESHOP6;
  }
  static set WILDERNESSCAPESHOP6(v) { InventoryID.__f_WILDERNESSCAPESHOP6 = v; InventoryID.__f_WILDERNESSCAPESHOP6_done = true; }
  static __f_WILDERNESSCAPESHOP7_done = false;
  static get WILDERNESSCAPESHOP7() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP7_done) { InventoryID.__f_WILDERNESSCAPESHOP7_done = true; InventoryID.__f_WILDERNESSCAPESHOP7 = 242; }
    return InventoryID.__f_WILDERNESSCAPESHOP7;
  }
  static set WILDERNESSCAPESHOP7(v) { InventoryID.__f_WILDERNESSCAPESHOP7 = v; InventoryID.__f_WILDERNESSCAPESHOP7_done = true; }
  static __f_WILDERNESSCAPESHOP8_done = false;
  static get WILDERNESSCAPESHOP8() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP8_done) { InventoryID.__f_WILDERNESSCAPESHOP8_done = true; InventoryID.__f_WILDERNESSCAPESHOP8 = 243; }
    return InventoryID.__f_WILDERNESSCAPESHOP8;
  }
  static set WILDERNESSCAPESHOP8(v) { InventoryID.__f_WILDERNESSCAPESHOP8 = v; InventoryID.__f_WILDERNESSCAPESHOP8_done = true; }
  static __f_WILDERNESSCAPESHOP9_done = false;
  static get WILDERNESSCAPESHOP9() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP9_done) { InventoryID.__f_WILDERNESSCAPESHOP9_done = true; InventoryID.__f_WILDERNESSCAPESHOP9 = 244; }
    return InventoryID.__f_WILDERNESSCAPESHOP9;
  }
  static set WILDERNESSCAPESHOP9(v) { InventoryID.__f_WILDERNESSCAPESHOP9 = v; InventoryID.__f_WILDERNESSCAPESHOP9_done = true; }
  static __f_WILDERNESSCAPESHOP10_done = false;
  static get WILDERNESSCAPESHOP10() {
    if (!InventoryID.__f_WILDERNESSCAPESHOP10_done) { InventoryID.__f_WILDERNESSCAPESHOP10_done = true; InventoryID.__f_WILDERNESSCAPESHOP10 = 245; }
    return InventoryID.__f_WILDERNESSCAPESHOP10;
  }
  static set WILDERNESSCAPESHOP10(v) { InventoryID.__f_WILDERNESSCAPESHOP10 = v; InventoryID.__f_WILDERNESSCAPESHOP10_done = true; }
  static __f_CASTLEWARS_TRADE_TICKETS_done = false;
  static get CASTLEWARS_TRADE_TICKETS() {
    if (!InventoryID.__f_CASTLEWARS_TRADE_TICKETS_done) { InventoryID.__f_CASTLEWARS_TRADE_TICKETS_done = true; InventoryID.__f_CASTLEWARS_TRADE_TICKETS = 246; }
    return InventoryID.__f_CASTLEWARS_TRADE_TICKETS;
  }
  static set CASTLEWARS_TRADE_TICKETS(v) { InventoryID.__f_CASTLEWARS_TRADE_TICKETS = v; InventoryID.__f_CASTLEWARS_TRADE_TICKETS_done = true; }
  static __f_CASTLEWARS_TRADE_COINS_done = false;
  static get CASTLEWARS_TRADE_COINS() {
    if (!InventoryID.__f_CASTLEWARS_TRADE_COINS_done) { InventoryID.__f_CASTLEWARS_TRADE_COINS_done = true; InventoryID.__f_CASTLEWARS_TRADE_COINS = 247; }
    return InventoryID.__f_CASTLEWARS_TRADE_COINS;
  }
  static set CASTLEWARS_TRADE_COINS(v) { InventoryID.__f_CASTLEWARS_TRADE_COINS = v; InventoryID.__f_CASTLEWARS_TRADE_COINS_done = true; }
  static __f_SMITHING_LAMP_IRON_done = false;
  static get SMITHING_LAMP_IRON() {
    if (!InventoryID.__f_SMITHING_LAMP_IRON_done) { InventoryID.__f_SMITHING_LAMP_IRON_done = true; InventoryID.__f_SMITHING_LAMP_IRON = 248; }
    return InventoryID.__f_SMITHING_LAMP_IRON;
  }
  static set SMITHING_LAMP_IRON(v) { InventoryID.__f_SMITHING_LAMP_IRON = v; InventoryID.__f_SMITHING_LAMP_IRON_done = true; }
  static __f_SMITHING_LAMP_STEEL_done = false;
  static get SMITHING_LAMP_STEEL() {
    if (!InventoryID.__f_SMITHING_LAMP_STEEL_done) { InventoryID.__f_SMITHING_LAMP_STEEL_done = true; InventoryID.__f_SMITHING_LAMP_STEEL = 249; }
    return InventoryID.__f_SMITHING_LAMP_STEEL;
  }
  static set SMITHING_LAMP_STEEL(v) { InventoryID.__f_SMITHING_LAMP_STEEL = v; InventoryID.__f_SMITHING_LAMP_STEEL_done = true; }
  static __f_SALESMAN_RANGING_done = false;
  static get SALESMAN_RANGING() {
    if (!InventoryID.__f_SALESMAN_RANGING_done) { InventoryID.__f_SALESMAN_RANGING_done = true; InventoryID.__f_SALESMAN_RANGING = 250; }
    return InventoryID.__f_SALESMAN_RANGING;
  }
  static set SALESMAN_RANGING(v) { InventoryID.__f_SALESMAN_RANGING = v; InventoryID.__f_SALESMAN_RANGING_done = true; }
  static __f_MM_SCIMITAR_SHOP2_done = false;
  static get MM_SCIMITAR_SHOP2() {
    if (!InventoryID.__f_MM_SCIMITAR_SHOP2_done) { InventoryID.__f_MM_SCIMITAR_SHOP2_done = true; InventoryID.__f_MM_SCIMITAR_SHOP2 = 251; }
    return InventoryID.__f_MM_SCIMITAR_SHOP2;
  }
  static set MM_SCIMITAR_SHOP2(v) { InventoryID.__f_MM_SCIMITAR_SHOP2 = v; InventoryID.__f_MM_SCIMITAR_SHOP2_done = true; }
  static __f_FEUD_MORRISANES_done = false;
  static get FEUD_MORRISANES() {
    if (!InventoryID.__f_FEUD_MORRISANES_done) { InventoryID.__f_FEUD_MORRISANES_done = true; InventoryID.__f_FEUD_MORRISANES = 252; }
    return InventoryID.__f_FEUD_MORRISANES;
  }
  static set FEUD_MORRISANES(v) { InventoryID.__f_FEUD_MORRISANES = v; InventoryID.__f_FEUD_MORRISANES_done = true; }
  static __f_FEUD_ALISPUB_done = false;
  static get FEUD_ALISPUB() {
    if (!InventoryID.__f_FEUD_ALISPUB_done) { InventoryID.__f_FEUD_ALISPUB_done = true; InventoryID.__f_FEUD_ALISPUB = 253; }
    return InventoryID.__f_FEUD_ALISPUB;
  }
  static set FEUD_ALISPUB(v) { InventoryID.__f_FEUD_ALISPUB = v; InventoryID.__f_FEUD_ALISPUB_done = true; }
  static __f_POLLNIVNEACH_GENERALSTORE_done = false;
  static get POLLNIVNEACH_GENERALSTORE() {
    if (!InventoryID.__f_POLLNIVNEACH_GENERALSTORE_done) { InventoryID.__f_POLLNIVNEACH_GENERALSTORE_done = true; InventoryID.__f_POLLNIVNEACH_GENERALSTORE = 254; }
    return InventoryID.__f_POLLNIVNEACH_GENERALSTORE;
  }
  static set POLLNIVNEACH_GENERALSTORE(v) { InventoryID.__f_POLLNIVNEACH_GENERALSTORE = v; InventoryID.__f_POLLNIVNEACH_GENERALSTORE_done = true; }
  static __f_DT_BANDIT_SHOP_done = false;
  static get DT_BANDIT_SHOP() {
    if (!InventoryID.__f_DT_BANDIT_SHOP_done) { InventoryID.__f_DT_BANDIT_SHOP_done = true; InventoryID.__f_DT_BANDIT_SHOP = 255; }
    return InventoryID.__f_DT_BANDIT_SHOP;
  }
  static set DT_BANDIT_SHOP(v) { InventoryID.__f_DT_BANDIT_SHOP = v; InventoryID.__f_DT_BANDIT_SHOP_done = true; }
  static __f_RASOOLSHOP1_done = false;
  static get RASOOLSHOP1() {
    if (!InventoryID.__f_RASOOLSHOP1_done) { InventoryID.__f_RASOOLSHOP1_done = true; InventoryID.__f_RASOOLSHOP1 = 256; }
    return InventoryID.__f_RASOOLSHOP1;
  }
  static set RASOOLSHOP1(v) { InventoryID.__f_RASOOLSHOP1 = v; InventoryID.__f_RASOOLSHOP1_done = true; }
  static __f_FD_BANDIT_BAR_done = false;
  static get FD_BANDIT_BAR() {
    if (!InventoryID.__f_FD_BANDIT_BAR_done) { InventoryID.__f_FD_BANDIT_BAR_done = true; InventoryID.__f_FD_BANDIT_BAR = 257; }
    return InventoryID.__f_FD_BANDIT_BAR;
  }
  static set FD_BANDIT_BAR(v) { InventoryID.__f_FD_BANDIT_BAR = v; InventoryID.__f_FD_BANDIT_BAR_done = true; }
  static __f_SOPHANEM_CLOTH_STORE_done = false;
  static get SOPHANEM_CLOTH_STORE() {
    if (!InventoryID.__f_SOPHANEM_CLOTH_STORE_done) { InventoryID.__f_SOPHANEM_CLOTH_STORE_done = true; InventoryID.__f_SOPHANEM_CLOTH_STORE = 258; }
    return InventoryID.__f_SOPHANEM_CLOTH_STORE;
  }
  static set SOPHANEM_CLOTH_STORE(v) { InventoryID.__f_SOPHANEM_CLOTH_STORE = v; InventoryID.__f_SOPHANEM_CLOTH_STORE_done = true; }
  static __f_AHOY_AKHARANU_SHOP_done = false;
  static get AHOY_AKHARANU_SHOP() {
    if (!InventoryID.__f_AHOY_AKHARANU_SHOP_done) { InventoryID.__f_AHOY_AKHARANU_SHOP_done = true; InventoryID.__f_AHOY_AKHARANU_SHOP = 259; }
    return InventoryID.__f_AHOY_AKHARANU_SHOP;
  }
  static set AHOY_AKHARANU_SHOP(v) { InventoryID.__f_AHOY_AKHARANU_SHOP = v; InventoryID.__f_AHOY_AKHARANU_SHOP_done = true; }
  static __f_UGLUG_NAR_SHOP_done = false;
  static get UGLUG_NAR_SHOP() {
    if (!InventoryID.__f_UGLUG_NAR_SHOP_done) { InventoryID.__f_UGLUG_NAR_SHOP_done = true; InventoryID.__f_UGLUG_NAR_SHOP = 260; }
    return InventoryID.__f_UGLUG_NAR_SHOP;
  }
  static set UGLUG_NAR_SHOP(v) { InventoryID.__f_UGLUG_NAR_SHOP = v; InventoryID.__f_UGLUG_NAR_SHOP_done = true; }
  static __f_KELDAGRIM_WARHAMMER_SHOP_done = false;
  static get KELDAGRIM_WARHAMMER_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP_done) { InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP_done = true; InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP = 261; }
    return InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP;
  }
  static set KELDAGRIM_WARHAMMER_SHOP(v) { InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP = v; InventoryID.__f_KELDAGRIM_WARHAMMER_SHOP_done = true; }
  static __f_KELDAGRIM_QUALITY_WEAPONS_SHOP_done = false;
  static get KELDAGRIM_QUALITY_WEAPONS_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_done) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_done = true; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP = 262; }
    return InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP;
  }
  static set KELDAGRIM_QUALITY_WEAPONS_SHOP(v) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP = v; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_done = true; }
  static __f_KELDAGRIM_QUALITY_ARMOUR_SHOP_done = false;
  static get KELDAGRIM_QUALITY_ARMOUR_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP_done) { InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP_done = true; InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP = 263; }
    return InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP;
  }
  static set KELDAGRIM_QUALITY_ARMOUR_SHOP(v) { InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP = v; InventoryID.__f_KELDAGRIM_QUALITY_ARMOUR_SHOP_done = true; }
  static __f_KELDAGRIM_GENERAL_SHOP_done = false;
  static get KELDAGRIM_GENERAL_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_GENERAL_SHOP_done) { InventoryID.__f_KELDAGRIM_GENERAL_SHOP_done = true; InventoryID.__f_KELDAGRIM_GENERAL_SHOP = 264; }
    return InventoryID.__f_KELDAGRIM_GENERAL_SHOP;
  }
  static set KELDAGRIM_GENERAL_SHOP(v) { InventoryID.__f_KELDAGRIM_GENERAL_SHOP = v; InventoryID.__f_KELDAGRIM_GENERAL_SHOP_done = true; }
  static __f_KELDAGRIM_PICKAXE_SHOP_done = false;
  static get KELDAGRIM_PICKAXE_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_PICKAXE_SHOP_done) { InventoryID.__f_KELDAGRIM_PICKAXE_SHOP_done = true; InventoryID.__f_KELDAGRIM_PICKAXE_SHOP = 265; }
    return InventoryID.__f_KELDAGRIM_PICKAXE_SHOP;
  }
  static set KELDAGRIM_PICKAXE_SHOP(v) { InventoryID.__f_KELDAGRIM_PICKAXE_SHOP = v; InventoryID.__f_KELDAGRIM_PICKAXE_SHOP_done = true; }
  static __f_KELDAGRIM_CLOTHES_SHOP_done = false;
  static get KELDAGRIM_CLOTHES_SHOP() {
    if (!InventoryID.__f_KELDAGRIM_CLOTHES_SHOP_done) { InventoryID.__f_KELDAGRIM_CLOTHES_SHOP_done = true; InventoryID.__f_KELDAGRIM_CLOTHES_SHOP = 266; }
    return InventoryID.__f_KELDAGRIM_CLOTHES_SHOP;
  }
  static set KELDAGRIM_CLOTHES_SHOP(v) { InventoryID.__f_KELDAGRIM_CLOTHES_SHOP = v; InventoryID.__f_KELDAGRIM_CLOTHES_SHOP_done = true; }
  static __f_KELDAGRIM_BREAD_STALL_done = false;
  static get KELDAGRIM_BREAD_STALL() {
    if (!InventoryID.__f_KELDAGRIM_BREAD_STALL_done) { InventoryID.__f_KELDAGRIM_BREAD_STALL_done = true; InventoryID.__f_KELDAGRIM_BREAD_STALL = 267; }
    return InventoryID.__f_KELDAGRIM_BREAD_STALL;
  }
  static set KELDAGRIM_BREAD_STALL(v) { InventoryID.__f_KELDAGRIM_BREAD_STALL = v; InventoryID.__f_KELDAGRIM_BREAD_STALL_done = true; }
  static __f_KELDAGRIM_CRAFTING_STALL_done = false;
  static get KELDAGRIM_CRAFTING_STALL() {
    if (!InventoryID.__f_KELDAGRIM_CRAFTING_STALL_done) { InventoryID.__f_KELDAGRIM_CRAFTING_STALL_done = true; InventoryID.__f_KELDAGRIM_CRAFTING_STALL = 268; }
    return InventoryID.__f_KELDAGRIM_CRAFTING_STALL;
  }
  static set KELDAGRIM_CRAFTING_STALL(v) { InventoryID.__f_KELDAGRIM_CRAFTING_STALL = v; InventoryID.__f_KELDAGRIM_CRAFTING_STALL_done = true; }
  static __f_KELDAGRIM_GEM_STALL_done = false;
  static get KELDAGRIM_GEM_STALL() {
    if (!InventoryID.__f_KELDAGRIM_GEM_STALL_done) { InventoryID.__f_KELDAGRIM_GEM_STALL_done = true; InventoryID.__f_KELDAGRIM_GEM_STALL = 269; }
    return InventoryID.__f_KELDAGRIM_GEM_STALL;
  }
  static set KELDAGRIM_GEM_STALL(v) { InventoryID.__f_KELDAGRIM_GEM_STALL = v; InventoryID.__f_KELDAGRIM_GEM_STALL_done = true; }
  static __f_KELDAGRIM_SILVER_STALL_done = false;
  static get KELDAGRIM_SILVER_STALL() {
    if (!InventoryID.__f_KELDAGRIM_SILVER_STALL_done) { InventoryID.__f_KELDAGRIM_SILVER_STALL_done = true; InventoryID.__f_KELDAGRIM_SILVER_STALL = 270; }
    return InventoryID.__f_KELDAGRIM_SILVER_STALL;
  }
  static set KELDAGRIM_SILVER_STALL(v) { InventoryID.__f_KELDAGRIM_SILVER_STALL = v; InventoryID.__f_KELDAGRIM_SILVER_STALL_done = true; }
  static __f_KELDAGRIM_CLOTHES_STALL_done = false;
  static get KELDAGRIM_CLOTHES_STALL() {
    if (!InventoryID.__f_KELDAGRIM_CLOTHES_STALL_done) { InventoryID.__f_KELDAGRIM_CLOTHES_STALL_done = true; InventoryID.__f_KELDAGRIM_CLOTHES_STALL = 271; }
    return InventoryID.__f_KELDAGRIM_CLOTHES_STALL;
  }
  static set KELDAGRIM_CLOTHES_STALL(v) { InventoryID.__f_KELDAGRIM_CLOTHES_STALL = v; InventoryID.__f_KELDAGRIM_CLOTHES_STALL_done = true; }
  static __f_MINECART_TEMP_INV_done = false;
  static get MINECART_TEMP_INV() {
    if (!InventoryID.__f_MINECART_TEMP_INV_done) { InventoryID.__f_MINECART_TEMP_INV_done = true; InventoryID.__f_MINECART_TEMP_INV = 272; }
    return InventoryID.__f_MINECART_TEMP_INV;
  }
  static set MINECART_TEMP_INV(v) { InventoryID.__f_MINECART_TEMP_INV = v; InventoryID.__f_MINECART_TEMP_INV_done = true; }
  static __f_SEED_STALL_done = false;
  static get SEED_STALL() {
    if (!InventoryID.__f_SEED_STALL_done) { InventoryID.__f_SEED_STALL_done = true; InventoryID.__f_SEED_STALL = 273; }
    return InventoryID.__f_SEED_STALL;
  }
  static set SEED_STALL(v) { InventoryID.__f_SEED_STALL = v; InventoryID.__f_SEED_STALL_done = true; }
  static __f_SKILL_GUIDE_THIEVING_CHESTS_done = false;
  static get SKILL_GUIDE_THIEVING_CHESTS() {
    if (!InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS_done) { InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS_done = true; InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS = 274; }
    return InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS;
  }
  static set SKILL_GUIDE_THIEVING_CHESTS(v) { InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS = v; InventoryID.__f_SKILL_GUIDE_THIEVING_CHESTS_done = true; }
  static __f_SKILL_GUIDE_PRAYER_done = false;
  static get SKILL_GUIDE_PRAYER() {
    if (!InventoryID.__f_SKILL_GUIDE_PRAYER_done) { InventoryID.__f_SKILL_GUIDE_PRAYER_done = true; InventoryID.__f_SKILL_GUIDE_PRAYER = 275; }
    return InventoryID.__f_SKILL_GUIDE_PRAYER;
  }
  static set SKILL_GUIDE_PRAYER(v) { InventoryID.__f_SKILL_GUIDE_PRAYER = v; InventoryID.__f_SKILL_GUIDE_PRAYER_done = true; }
  static __f_DARKRUNESHOP_CRAP_done = false;
  static get DARKRUNESHOP_CRAP() {
    if (!InventoryID.__f_DARKRUNESHOP_CRAP_done) { InventoryID.__f_DARKRUNESHOP_CRAP_done = true; InventoryID.__f_DARKRUNESHOP_CRAP = 276; }
    return InventoryID.__f_DARKRUNESHOP_CRAP;
  }
  static set DARKRUNESHOP_CRAP(v) { InventoryID.__f_DARKRUNESHOP_CRAP = v; InventoryID.__f_DARKRUNESHOP_CRAP_done = true; }
  static __f_DARKRUNESHOP_UBER_done = false;
  static get DARKRUNESHOP_UBER() {
    if (!InventoryID.__f_DARKRUNESHOP_UBER_done) { InventoryID.__f_DARKRUNESHOP_UBER_done = true; InventoryID.__f_DARKRUNESHOP_UBER = 277; }
    return InventoryID.__f_DARKRUNESHOP_UBER;
  }
  static set DARKRUNESHOP_UBER(v) { InventoryID.__f_DARKRUNESHOP_UBER = v; InventoryID.__f_DARKRUNESHOP_UBER_done = true; }
  static __f_ROGUESDEN_PUZZLE_ROTATION_done = false;
  static get ROGUESDEN_PUZZLE_ROTATION() {
    if (!InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION_done) { InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION_done = true; InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION = 278; }
    return InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION;
  }
  static set ROGUESDEN_PUZZLE_ROTATION(v) { InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION = v; InventoryID.__f_ROGUESDEN_PUZZLE_ROTATION_done = true; }
  static __f_ROGUESDEN_SHOP_done = false;
  static get ROGUESDEN_SHOP() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_done) { InventoryID.__f_ROGUESDEN_SHOP_done = true; InventoryID.__f_ROGUESDEN_SHOP = 279; }
    return InventoryID.__f_ROGUESDEN_SHOP;
  }
  static set ROGUESDEN_SHOP(v) { InventoryID.__f_ROGUESDEN_SHOP = v; InventoryID.__f_ROGUESDEN_SHOP_done = true; }
  static __f_FARMING_SHOP_1_done = false;
  static get FARMING_SHOP_1() {
    if (!InventoryID.__f_FARMING_SHOP_1_done) { InventoryID.__f_FARMING_SHOP_1_done = true; InventoryID.__f_FARMING_SHOP_1 = 280; }
    return InventoryID.__f_FARMING_SHOP_1;
  }
  static set FARMING_SHOP_1(v) { InventoryID.__f_FARMING_SHOP_1 = v; InventoryID.__f_FARMING_SHOP_1_done = true; }
  static __f_FARMING_SHOP_2_done = false;
  static get FARMING_SHOP_2() {
    if (!InventoryID.__f_FARMING_SHOP_2_done) { InventoryID.__f_FARMING_SHOP_2_done = true; InventoryID.__f_FARMING_SHOP_2 = 281; }
    return InventoryID.__f_FARMING_SHOP_2;
  }
  static set FARMING_SHOP_2(v) { InventoryID.__f_FARMING_SHOP_2 = v; InventoryID.__f_FARMING_SHOP_2_done = true; }
  static __f_FARMING_SHOP_3_done = false;
  static get FARMING_SHOP_3() {
    if (!InventoryID.__f_FARMING_SHOP_3_done) { InventoryID.__f_FARMING_SHOP_3_done = true; InventoryID.__f_FARMING_SHOP_3 = 282; }
    return InventoryID.__f_FARMING_SHOP_3;
  }
  static set FARMING_SHOP_3(v) { InventoryID.__f_FARMING_SHOP_3 = v; InventoryID.__f_FARMING_SHOP_3_done = true; }
  static __f_FARMING_SHOP_4_done = false;
  static get FARMING_SHOP_4() {
    if (!InventoryID.__f_FARMING_SHOP_4_done) { InventoryID.__f_FARMING_SHOP_4_done = true; InventoryID.__f_FARMING_SHOP_4 = 283; }
    return InventoryID.__f_FARMING_SHOP_4;
  }
  static set FARMING_SHOP_4(v) { InventoryID.__f_FARMING_SHOP_4 = v; InventoryID.__f_FARMING_SHOP_4_done = true; }
  static __f_SKILL_GUIDE_COOKING_BREWING_done = false;
  static get SKILL_GUIDE_COOKING_BREWING() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_BREWING_done) { InventoryID.__f_SKILL_GUIDE_COOKING_BREWING_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_BREWING = 284; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_BREWING;
  }
  static set SKILL_GUIDE_COOKING_BREWING(v) { InventoryID.__f_SKILL_GUIDE_COOKING_BREWING = v; InventoryID.__f_SKILL_GUIDE_COOKING_BREWING_done = true; }
  static __f_SKILL_GUIDE_COOKING_VEGETABLES_done = false;
  static get SKILL_GUIDE_COOKING_VEGETABLES() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES_done) { InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES = 285; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES;
  }
  static set SKILL_GUIDE_COOKING_VEGETABLES(v) { InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES = v; InventoryID.__f_SKILL_GUIDE_COOKING_VEGETABLES_done = true; }
  static __f_SKILL_GUIDE_CRAFTING_WEAVING_done = false;
  static get SKILL_GUIDE_CRAFTING_WEAVING() {
    if (!InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING_done) { InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING_done = true; InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING = 286; }
    return InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING;
  }
  static set SKILL_GUIDE_CRAFTING_WEAVING(v) { InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING = v; InventoryID.__f_SKILL_GUIDE_CRAFTING_WEAVING_done = true; }
  static __f_SKILL_GUIDE_FARMING_VEG_done = false;
  static get SKILL_GUIDE_FARMING_VEG() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_VEG_done) { InventoryID.__f_SKILL_GUIDE_FARMING_VEG_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_VEG = 287; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_VEG;
  }
  static set SKILL_GUIDE_FARMING_VEG(v) { InventoryID.__f_SKILL_GUIDE_FARMING_VEG = v; InventoryID.__f_SKILL_GUIDE_FARMING_VEG_done = true; }
  static __f_SKILL_GUIDE_FARMING_HOPS_done = false;
  static get SKILL_GUIDE_FARMING_HOPS() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_HOPS_done) { InventoryID.__f_SKILL_GUIDE_FARMING_HOPS_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_HOPS = 288; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_HOPS;
  }
  static set SKILL_GUIDE_FARMING_HOPS(v) { InventoryID.__f_SKILL_GUIDE_FARMING_HOPS = v; InventoryID.__f_SKILL_GUIDE_FARMING_HOPS_done = true; }
  static __f_SKILL_GUIDE_FARMING_TREES_done = false;
  static get SKILL_GUIDE_FARMING_TREES() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_TREES_done) { InventoryID.__f_SKILL_GUIDE_FARMING_TREES_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_TREES = 289; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_TREES;
  }
  static set SKILL_GUIDE_FARMING_TREES(v) { InventoryID.__f_SKILL_GUIDE_FARMING_TREES = v; InventoryID.__f_SKILL_GUIDE_FARMING_TREES_done = true; }
  static __f_SKILL_GUIDE_FARMING_FRUIT_TREES_done = false;
  static get SKILL_GUIDE_FARMING_FRUIT_TREES() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES_done) { InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES = 290; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES;
  }
  static set SKILL_GUIDE_FARMING_FRUIT_TREES(v) { InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES = v; InventoryID.__f_SKILL_GUIDE_FARMING_FRUIT_TREES_done = true; }
  static __f_SKILL_GUIDE_FARMING_HERBS_done = false;
  static get SKILL_GUIDE_FARMING_HERBS() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_HERBS_done) { InventoryID.__f_SKILL_GUIDE_FARMING_HERBS_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_HERBS = 291; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_HERBS;
  }
  static set SKILL_GUIDE_FARMING_HERBS(v) { InventoryID.__f_SKILL_GUIDE_FARMING_HERBS = v; InventoryID.__f_SKILL_GUIDE_FARMING_HERBS_done = true; }
  static __f_SKILL_GUIDE_FARMING_FLOWERS_done = false;
  static get SKILL_GUIDE_FARMING_FLOWERS() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS_done) { InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS = 292; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS;
  }
  static set SKILL_GUIDE_FARMING_FLOWERS(v) { InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS = v; InventoryID.__f_SKILL_GUIDE_FARMING_FLOWERS_done = true; }
  static __f_SKILL_GUIDE_FARMING_BUSHES_done = false;
  static get SKILL_GUIDE_FARMING_BUSHES() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES_done) { InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES = 293; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES;
  }
  static set SKILL_GUIDE_FARMING_BUSHES(v) { InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES = v; InventoryID.__f_SKILL_GUIDE_FARMING_BUSHES_done = true; }
  static __f_SKILL_GUIDE_FARMING_SPECIAL_done = false;
  static get SKILL_GUIDE_FARMING_SPECIAL() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL_done) { InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL = 294; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL;
  }
  static set SKILL_GUIDE_FARMING_SPECIAL(v) { InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL = v; InventoryID.__f_SKILL_GUIDE_FARMING_SPECIAL_done = true; }
  static __f_SKILL_GUIDE_FARMING_MUSHROOM_done = false;
  static get SKILL_GUIDE_FARMING_MUSHROOM() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM_done) { InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM = 295; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM;
  }
  static set SKILL_GUIDE_FARMING_MUSHROOM(v) { InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM = v; InventoryID.__f_SKILL_GUIDE_FARMING_MUSHROOM_done = true; }
  static __f_SKILL_GUIDE_FARMING_CACTUS_done = false;
  static get SKILL_GUIDE_FARMING_CACTUS() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS_done) { InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS = 296; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS;
  }
  static set SKILL_GUIDE_FARMING_CACTUS(v) { InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS = v; InventoryID.__f_SKILL_GUIDE_FARMING_CACTUS_done = true; }
  static __f_SKILL_GUIDE_FARMING_CALQUAT_done = false;
  static get SKILL_GUIDE_FARMING_CALQUAT() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT_done) { InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT = 297; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT;
  }
  static set SKILL_GUIDE_FARMING_CALQUAT(v) { InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT = v; InventoryID.__f_SKILL_GUIDE_FARMING_CALQUAT_done = true; }
  static __f_SKILL_GUIDE_FARMING_SPIRIT_TREE_done = false;
  static get SKILL_GUIDE_FARMING_SPIRIT_TREE() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE_done) { InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE = 298; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE;
  }
  static set SKILL_GUIDE_FARMING_SPIRIT_TREE(v) { InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE = v; InventoryID.__f_SKILL_GUIDE_FARMING_SPIRIT_TREE_done = true; }
  static __f_SKILL_GUIDE_FARMING_SCARECROW_done = false;
  static get SKILL_GUIDE_FARMING_SCARECROW() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW_done) { InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW = 299; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW;
  }
  static set SKILL_GUIDE_FARMING_SCARECROW(v) { InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW = v; InventoryID.__f_SKILL_GUIDE_FARMING_SCARECROW_done = true; }
  static __f_SKILL_GUIDE_FARMING_BELLADONNA_done = false;
  static get SKILL_GUIDE_FARMING_BELLADONNA() {
    if (!InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA_done) { InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA_done = true; InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA = 300; }
    return InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA;
  }
  static set SKILL_GUIDE_FARMING_BELLADONNA(v) { InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA = v; InventoryID.__f_SKILL_GUIDE_FARMING_BELLADONNA_done = true; }
  static __f_LLETYAGENERALSHOP1_done = false;
  static get LLETYAGENERALSHOP1() {
    if (!InventoryID.__f_LLETYAGENERALSHOP1_done) { InventoryID.__f_LLETYAGENERALSHOP1_done = true; InventoryID.__f_LLETYAGENERALSHOP1 = 301; }
    return InventoryID.__f_LLETYAGENERALSHOP1;
  }
  static set LLETYAGENERALSHOP1(v) { InventoryID.__f_LLETYAGENERALSHOP1 = v; InventoryID.__f_LLETYAGENERALSHOP1_done = true; }
  static __f_LLETYASEAMSTRESSSHOP1_done = false;
  static get LLETYASEAMSTRESSSHOP1() {
    if (!InventoryID.__f_LLETYASEAMSTRESSSHOP1_done) { InventoryID.__f_LLETYASEAMSTRESSSHOP1_done = true; InventoryID.__f_LLETYASEAMSTRESSSHOP1 = 302; }
    return InventoryID.__f_LLETYASEAMSTRESSSHOP1;
  }
  static set LLETYASEAMSTRESSSHOP1(v) { InventoryID.__f_LLETYASEAMSTRESSSHOP1 = v; InventoryID.__f_LLETYASEAMSTRESSSHOP1_done = true; }
  static __f_LLETYAARCHERYSHOP1_done = false;
  static get LLETYAARCHERYSHOP1() {
    if (!InventoryID.__f_LLETYAARCHERYSHOP1_done) { InventoryID.__f_LLETYAARCHERYSHOP1_done = true; InventoryID.__f_LLETYAARCHERYSHOP1 = 303; }
    return InventoryID.__f_LLETYAARCHERYSHOP1;
  }
  static set LLETYAARCHERYSHOP1(v) { InventoryID.__f_LLETYAARCHERYSHOP1 = v; InventoryID.__f_LLETYAARCHERYSHOP1_done = true; }
  static __f_LLETYAFOODSHOP1_done = false;
  static get LLETYAFOODSHOP1() {
    if (!InventoryID.__f_LLETYAFOODSHOP1_done) { InventoryID.__f_LLETYAFOODSHOP1_done = true; InventoryID.__f_LLETYAFOODSHOP1 = 304; }
    return InventoryID.__f_LLETYAFOODSHOP1;
  }
  static set LLETYAFOODSHOP1(v) { InventoryID.__f_LLETYAFOODSHOP1 = v; InventoryID.__f_LLETYAFOODSHOP1_done = true; }
  static __f_TAI_BWO_WANNAI_COOPERATIVE_done = false;
  static get TAI_BWO_WANNAI_COOPERATIVE() {
    if (!InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE_done) { InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE_done = true; InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE = 305; }
    return InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE;
  }
  static set TAI_BWO_WANNAI_COOPERATIVE(v) { InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE = v; InventoryID.__f_TAI_BWO_WANNAI_COOPERATIVE_done = true; }
  static __f_TAI_BWO_WANNAI_DRINKSIES_done = false;
  static get TAI_BWO_WANNAI_DRINKSIES() {
    if (!InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES_done) { InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES_done = true; InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES = 306; }
    return InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES;
  }
  static set TAI_BWO_WANNAI_DRINKSIES(v) { InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES = v; InventoryID.__f_TAI_BWO_WANNAI_DRINKSIES_done = true; }
  static __f_MACRO_CERTER_done = false;
  static get MACRO_CERTER() {
    if (!InventoryID.__f_MACRO_CERTER_done) { InventoryID.__f_MACRO_CERTER_done = true; InventoryID.__f_MACRO_CERTER = 307; }
    return InventoryID.__f_MACRO_CERTER;
  }
  static set MACRO_CERTER(v) { InventoryID.__f_MACRO_CERTER = v; InventoryID.__f_MACRO_CERTER_done = true; }
  static __f_ROGUETRADER_TOUGHSUDUKUINV_done = false;
  static get ROGUETRADER_TOUGHSUDUKUINV() {
    if (!InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV_done) { InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV_done = true; InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV = 308; }
    return InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV;
  }
  static set ROGUETRADER_TOUGHSUDUKUINV(v) { InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV = v; InventoryID.__f_ROGUETRADER_TOUGHSUDUKUINV_done = true; }
  static __f_ROGUETRADER_ALIM_DEFENDBJ_INV_done = false;
  static get ROGUETRADER_ALIM_DEFENDBJ_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV = 309; }
    return InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV;
  }
  static set ROGUETRADER_ALIM_DEFENDBJ_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV = v; InventoryID.__f_ROGUETRADER_ALIM_DEFENDBJ_INV_done = true; }
  static __f_ROGUETRADER_ALIM_ASSAULTBJ_INV_done = false;
  static get ROGUETRADER_ALIM_ASSAULTBJ_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV = 310; }
    return InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV;
  }
  static set ROGUETRADER_ALIM_ASSAULTBJ_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV = v; InventoryID.__f_ROGUETRADER_ALIM_ASSAULTBJ_INV_done = true; }
  static __f_ROGUETRADER_ALIM_MEANPCLOTHES_INV_done = false;
  static get ROGUETRADER_ALIM_MEANPCLOTHES_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV = 311; }
    return InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV;
  }
  static set ROGUETRADER_ALIM_MEANPCLOTHES_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV = v; InventoryID.__f_ROGUETRADER_ALIM_MEANPCLOTHES_INV_done = true; }
  static __f_ROGUETRADER_ALIM_CARPETCLOTHES_INV_done = false;
  static get ROGUETRADER_ALIM_CARPETCLOTHES_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV = 312; }
    return InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV;
  }
  static set ROGUETRADER_ALIM_CARPETCLOTHES_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV = v; InventoryID.__f_ROGUETRADER_ALIM_CARPETCLOTHES_INV_done = true; }
  static __f_ROGUETRADER_ALIM_RUNERETAIL_INV_done = false;
  static get ROGUETRADER_ALIM_RUNERETAIL_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV = 313; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV;
  }
  static set ROGUETRADER_ALIM_RUNERETAIL_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV = v; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_INV_done = true; }
  static __f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_done = false;
  static get ROGUETRADER_ALIM_RUNEWHOLESALE_INV() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV = 314; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV;
  }
  static set ROGUETRADER_ALIM_RUNEWHOLESALE_INV(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV = v; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_done = true; }
  static __f_ROGUETRADER_ALIM_RUNEDUMP_done = false;
  static get ROGUETRADER_ALIM_RUNEDUMP() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP = 315; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP;
  }
  static set ROGUETRADER_ALIM_RUNEDUMP(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP = v; InventoryID.__f_ROGUETRADER_ALIM_RUNEDUMP_done = true; }
  static __f_BLAST_FURNACE_INV_done = false;
  static get BLAST_FURNACE_INV() {
    if (!InventoryID.__f_BLAST_FURNACE_INV_done) { InventoryID.__f_BLAST_FURNACE_INV_done = true; InventoryID.__f_BLAST_FURNACE_INV = 316; }
    return InventoryID.__f_BLAST_FURNACE_INV;
  }
  static set BLAST_FURNACE_INV(v) { InventoryID.__f_BLAST_FURNACE_INV = v; InventoryID.__f_BLAST_FURNACE_INV_done = true; }
  static __f_BLAST_FURNACE_BARS_INV_done = false;
  static get BLAST_FURNACE_BARS_INV() {
    if (!InventoryID.__f_BLAST_FURNACE_BARS_INV_done) { InventoryID.__f_BLAST_FURNACE_BARS_INV_done = true; InventoryID.__f_BLAST_FURNACE_BARS_INV = 317; }
    return InventoryID.__f_BLAST_FURNACE_BARS_INV;
  }
  static set BLAST_FURNACE_BARS_INV(v) { InventoryID.__f_BLAST_FURNACE_BARS_INV = v; InventoryID.__f_BLAST_FURNACE_BARS_INV_done = true; }
  static __f_SMITHING_GUILD_ORE_SELLER_done = false;
  static get SMITHING_GUILD_ORE_SELLER() {
    if (!InventoryID.__f_SMITHING_GUILD_ORE_SELLER_done) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER_done = true; InventoryID.__f_SMITHING_GUILD_ORE_SELLER = 318; }
    return InventoryID.__f_SMITHING_GUILD_ORE_SELLER;
  }
  static set SMITHING_GUILD_ORE_SELLER(v) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER = v; InventoryID.__f_SMITHING_GUILD_ORE_SELLER_done = true; }
  static __f_SMITHING_GUILD_BUYER_done = false;
  static get SMITHING_GUILD_BUYER() {
    if (!InventoryID.__f_SMITHING_GUILD_BUYER_done) { InventoryID.__f_SMITHING_GUILD_BUYER_done = true; InventoryID.__f_SMITHING_GUILD_BUYER = 319; }
    return InventoryID.__f_SMITHING_GUILD_BUYER;
  }
  static set SMITHING_GUILD_BUYER(v) { InventoryID.__f_SMITHING_GUILD_BUYER = v; InventoryID.__f_SMITHING_GUILD_BUYER_done = true; }
  static __f_PICKCATINV_done = false;
  static get PICKCATINV() {
    if (!InventoryID.__f_PICKCATINV_done) { InventoryID.__f_PICKCATINV_done = true; InventoryID.__f_PICKCATINV = 320; }
    return InventoryID.__f_PICKCATINV;
  }
  static set PICKCATINV(v) { InventoryID.__f_PICKCATINV = v; InventoryID.__f_PICKCATINV_done = true; }
  static __f_SKILL_GUIDE_AGILITY_COURSES_done = false;
  static get SKILL_GUIDE_AGILITY_COURSES() {
    if (!InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES_done) { InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES_done = true; InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES = 321; }
    return InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES;
  }
  static set SKILL_GUIDE_AGILITY_COURSES(v) { InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES = v; InventoryID.__f_SKILL_GUIDE_AGILITY_COURSES_done = true; }
  static __f_SKILL_GUIDE_AGILITY_AREAS_done = false;
  static get SKILL_GUIDE_AGILITY_AREAS() {
    if (!InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS_done) { InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS_done = true; InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS = 322; }
    return InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS;
  }
  static set SKILL_GUIDE_AGILITY_AREAS(v) { InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS = v; InventoryID.__f_SKILL_GUIDE_AGILITY_AREAS_done = true; }
  static __f_SKILL_GUIDE_AGILITY_SHORTCUTS_done = false;
  static get SKILL_GUIDE_AGILITY_SHORTCUTS() {
    if (!InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS_done) { InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS_done = true; InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS = 323; }
    return InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS;
  }
  static set SKILL_GUIDE_AGILITY_SHORTCUTS(v) { InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS = v; InventoryID.__f_SKILL_GUIDE_AGILITY_SHORTCUTS_done = true; }
  static __f_TZHAAR_SHOP_GENERAL_done = false;
  static get TZHAAR_SHOP_GENERAL() {
    if (!InventoryID.__f_TZHAAR_SHOP_GENERAL_done) { InventoryID.__f_TZHAAR_SHOP_GENERAL_done = true; InventoryID.__f_TZHAAR_SHOP_GENERAL = 324; }
    return InventoryID.__f_TZHAAR_SHOP_GENERAL;
  }
  static set TZHAAR_SHOP_GENERAL(v) { InventoryID.__f_TZHAAR_SHOP_GENERAL = v; InventoryID.__f_TZHAAR_SHOP_GENERAL_done = true; }
  static __f_TZHAAR_SHOP_EQUIPMENT_done = false;
  static get TZHAAR_SHOP_EQUIPMENT() {
    if (!InventoryID.__f_TZHAAR_SHOP_EQUIPMENT_done) { InventoryID.__f_TZHAAR_SHOP_EQUIPMENT_done = true; InventoryID.__f_TZHAAR_SHOP_EQUIPMENT = 325; }
    return InventoryID.__f_TZHAAR_SHOP_EQUIPMENT;
  }
  static set TZHAAR_SHOP_EQUIPMENT(v) { InventoryID.__f_TZHAAR_SHOP_EQUIPMENT = v; InventoryID.__f_TZHAAR_SHOP_EQUIPMENT_done = true; }
  static __f_TZHAAR_SHOP_OREANDGEM_done = false;
  static get TZHAAR_SHOP_OREANDGEM() {
    if (!InventoryID.__f_TZHAAR_SHOP_OREANDGEM_done) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM_done = true; InventoryID.__f_TZHAAR_SHOP_OREANDGEM = 326; }
    return InventoryID.__f_TZHAAR_SHOP_OREANDGEM;
  }
  static set TZHAAR_SHOP_OREANDGEM(v) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM = v; InventoryID.__f_TZHAAR_SHOP_OREANDGEM_done = true; }
  static __f_TZHAAR_SHOP_RUNE_done = false;
  static get TZHAAR_SHOP_RUNE() {
    if (!InventoryID.__f_TZHAAR_SHOP_RUNE_done) { InventoryID.__f_TZHAAR_SHOP_RUNE_done = true; InventoryID.__f_TZHAAR_SHOP_RUNE = 327; }
    return InventoryID.__f_TZHAAR_SHOP_RUNE;
  }
  static set TZHAAR_SHOP_RUNE(v) { InventoryID.__f_TZHAAR_SHOP_RUNE = v; InventoryID.__f_TZHAAR_SHOP_RUNE_done = true; }
  static __f_WHITEKNIGHT_ARMOURY1_done = false;
  static get WHITEKNIGHT_ARMOURY1() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY1_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY1_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY1 = 328; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY1;
  }
  static set WHITEKNIGHT_ARMOURY1(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY1 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY1_done = true; }
  static __f_WHITEKNIGHT_ARMOURY2_done = false;
  static get WHITEKNIGHT_ARMOURY2() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY2_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY2_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY2 = 329; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY2;
  }
  static set WHITEKNIGHT_ARMOURY2(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY2 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY2_done = true; }
  static __f_WHITEKNIGHT_ARMOURY3_done = false;
  static get WHITEKNIGHT_ARMOURY3() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY3_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY3_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY3 = 330; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY3;
  }
  static set WHITEKNIGHT_ARMOURY3(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY3 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY3_done = true; }
  static __f_WHITEKNIGHT_ARMOURY4_done = false;
  static get WHITEKNIGHT_ARMOURY4() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY4_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY4_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY4 = 331; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY4;
  }
  static set WHITEKNIGHT_ARMOURY4(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY4 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY4_done = true; }
  static __f_WHITEKNIGHT_ARMOURY5_done = false;
  static get WHITEKNIGHT_ARMOURY5() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY5_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY5_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY5 = 332; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY5;
  }
  static set WHITEKNIGHT_ARMOURY5(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY5 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY5_done = true; }
  static __f_WHITEKNIGHT_ARMOURY6_done = false;
  static get WHITEKNIGHT_ARMOURY6() {
    if (!InventoryID.__f_WHITEKNIGHT_ARMOURY6_done) { InventoryID.__f_WHITEKNIGHT_ARMOURY6_done = true; InventoryID.__f_WHITEKNIGHT_ARMOURY6 = 333; }
    return InventoryID.__f_WHITEKNIGHT_ARMOURY6;
  }
  static set WHITEKNIGHT_ARMOURY6(v) { InventoryID.__f_WHITEKNIGHT_ARMOURY6 = v; InventoryID.__f_WHITEKNIGHT_ARMOURY6_done = true; }
  static __f_PILLORY_ROTTENFRUITSHOP_done = false;
  static get PILLORY_ROTTENFRUITSHOP() {
    if (!InventoryID.__f_PILLORY_ROTTENFRUITSHOP_done) { InventoryID.__f_PILLORY_ROTTENFRUITSHOP_done = true; InventoryID.__f_PILLORY_ROTTENFRUITSHOP = 334; }
    return InventoryID.__f_PILLORY_ROTTENFRUITSHOP;
  }
  static set PILLORY_ROTTENFRUITSHOP(v) { InventoryID.__f_PILLORY_ROTTENFRUITSHOP = v; InventoryID.__f_PILLORY_ROTTENFRUITSHOP_done = true; }
  static __f_SKILL_GUIDE_COOKING_DAIRY_done = false;
  static get SKILL_GUIDE_COOKING_DAIRY() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY_done) { InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY = 335; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY;
  }
  static set SKILL_GUIDE_COOKING_DAIRY(v) { InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY = v; InventoryID.__f_SKILL_GUIDE_COOKING_DAIRY_done = true; }
  static __f_SKILL_GUIDE_WOODCUTTING_AXES_done = false;
  static get SKILL_GUIDE_WOODCUTTING_AXES() {
    if (!InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES_done) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES_done = true; InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES = 336; }
    return InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES;
  }
  static set SKILL_GUIDE_WOODCUTTING_AXES(v) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES = v; InventoryID.__f_SKILL_GUIDE_WOODCUTTING_AXES_done = true; }
  static __f_SILVERCAST_HOLYSYMBOL_done = false;
  static get SILVERCAST_HOLYSYMBOL() {
    if (!InventoryID.__f_SILVERCAST_HOLYSYMBOL_done) { InventoryID.__f_SILVERCAST_HOLYSYMBOL_done = true; InventoryID.__f_SILVERCAST_HOLYSYMBOL = 337; }
    return InventoryID.__f_SILVERCAST_HOLYSYMBOL;
  }
  static set SILVERCAST_HOLYSYMBOL(v) { InventoryID.__f_SILVERCAST_HOLYSYMBOL = v; InventoryID.__f_SILVERCAST_HOLYSYMBOL_done = true; }
  static __f_SILVERCAST_UNHOLYSYMBOL_done = false;
  static get SILVERCAST_UNHOLYSYMBOL() {
    if (!InventoryID.__f_SILVERCAST_UNHOLYSYMBOL_done) { InventoryID.__f_SILVERCAST_UNHOLYSYMBOL_done = true; InventoryID.__f_SILVERCAST_UNHOLYSYMBOL = 338; }
    return InventoryID.__f_SILVERCAST_UNHOLYSYMBOL;
  }
  static set SILVERCAST_UNHOLYSYMBOL(v) { InventoryID.__f_SILVERCAST_UNHOLYSYMBOL = v; InventoryID.__f_SILVERCAST_UNHOLYSYMBOL_done = true; }
  static __f_SILVERCAST_SICKLE_done = false;
  static get SILVERCAST_SICKLE() {
    if (!InventoryID.__f_SILVERCAST_SICKLE_done) { InventoryID.__f_SILVERCAST_SICKLE_done = true; InventoryID.__f_SILVERCAST_SICKLE = 339; }
    return InventoryID.__f_SILVERCAST_SICKLE;
  }
  static set SILVERCAST_SICKLE(v) { InventoryID.__f_SILVERCAST_SICKLE = v; InventoryID.__f_SILVERCAST_SICKLE_done = true; }
  static __f_SILVERCAST_LIGHTNING_done = false;
  static get SILVERCAST_LIGHTNING() {
    if (!InventoryID.__f_SILVERCAST_LIGHTNING_done) { InventoryID.__f_SILVERCAST_LIGHTNING_done = true; InventoryID.__f_SILVERCAST_LIGHTNING = 340; }
    return InventoryID.__f_SILVERCAST_LIGHTNING;
  }
  static set SILVERCAST_LIGHTNING(v) { InventoryID.__f_SILVERCAST_LIGHTNING = v; InventoryID.__f_SILVERCAST_LIGHTNING_done = true; }
  static __f_SILVERCAST_TIARA_done = false;
  static get SILVERCAST_TIARA() {
    if (!InventoryID.__f_SILVERCAST_TIARA_done) { InventoryID.__f_SILVERCAST_TIARA_done = true; InventoryID.__f_SILVERCAST_TIARA = 341; }
    return InventoryID.__f_SILVERCAST_TIARA;
  }
  static set SILVERCAST_TIARA(v) { InventoryID.__f_SILVERCAST_TIARA = v; InventoryID.__f_SILVERCAST_TIARA_done = true; }
  static __f_SILVERCAST_AGRITH_done = false;
  static get SILVERCAST_AGRITH() {
    if (!InventoryID.__f_SILVERCAST_AGRITH_done) { InventoryID.__f_SILVERCAST_AGRITH_done = true; InventoryID.__f_SILVERCAST_AGRITH = 342; }
    return InventoryID.__f_SILVERCAST_AGRITH;
  }
  static set SILVERCAST_AGRITH(v) { InventoryID.__f_SILVERCAST_AGRITH = v; InventoryID.__f_SILVERCAST_AGRITH_done = true; }
  static __f_GENERALSHOPNARDAH_done = false;
  static get GENERALSHOPNARDAH() {
    if (!InventoryID.__f_GENERALSHOPNARDAH_done) { InventoryID.__f_GENERALSHOPNARDAH_done = true; InventoryID.__f_GENERALSHOPNARDAH = 343; }
    return InventoryID.__f_GENERALSHOPNARDAH;
  }
  static set GENERALSHOPNARDAH(v) { InventoryID.__f_GENERALSHOPNARDAH = v; InventoryID.__f_GENERALSHOPNARDAH_done = true; }
  static __f_ARMOURSHOPNARDAH_done = false;
  static get ARMOURSHOPNARDAH() {
    if (!InventoryID.__f_ARMOURSHOPNARDAH_done) { InventoryID.__f_ARMOURSHOPNARDAH_done = true; InventoryID.__f_ARMOURSHOPNARDAH = 344; }
    return InventoryID.__f_ARMOURSHOPNARDAH;
  }
  static set ARMOURSHOPNARDAH(v) { InventoryID.__f_ARMOURSHOPNARDAH = v; InventoryID.__f_ARMOURSHOPNARDAH_done = true; }
  static __f_CHOCICESHOPNARDAH_done = false;
  static get CHOCICESHOPNARDAH() {
    if (!InventoryID.__f_CHOCICESHOPNARDAH_done) { InventoryID.__f_CHOCICESHOPNARDAH_done = true; InventoryID.__f_CHOCICESHOPNARDAH = 345; }
    return InventoryID.__f_CHOCICESHOPNARDAH;
  }
  static set CHOCICESHOPNARDAH(v) { InventoryID.__f_CHOCICESHOPNARDAH = v; InventoryID.__f_CHOCICESHOPNARDAH_done = true; }
  static __f_BAKERY2_done = false;
  static get BAKERY2() {
    if (!InventoryID.__f_BAKERY2_done) { InventoryID.__f_BAKERY2_done = true; InventoryID.__f_BAKERY2 = 346; }
    return InventoryID.__f_BAKERY2;
  }
  static set BAKERY2(v) { InventoryID.__f_BAKERY2 = v; InventoryID.__f_BAKERY2_done = true; }
  static __f_MAGICTRAINING_INVENTORY_done = false;
  static get MAGICTRAINING_INVENTORY() {
    if (!InventoryID.__f_MAGICTRAINING_INVENTORY_done) { InventoryID.__f_MAGICTRAINING_INVENTORY_done = true; InventoryID.__f_MAGICTRAINING_INVENTORY = 347; }
    return InventoryID.__f_MAGICTRAINING_INVENTORY;
  }
  static set MAGICTRAINING_INVENTORY(v) { InventoryID.__f_MAGICTRAINING_INVENTORY = v; InventoryID.__f_MAGICTRAINING_INVENTORY_done = true; }
  static __f_SMITHSSHOP_done = false;
  static get SMITHSSHOP() {
    if (!InventoryID.__f_SMITHSSHOP_done) { InventoryID.__f_SMITHSSHOP_done = true; InventoryID.__f_SMITHSSHOP = 348; }
    return InventoryID.__f_SMITHSSHOP;
  }
  static set SMITHSSHOP(v) { InventoryID.__f_SMITHSSHOP = v; InventoryID.__f_SMITHSSHOP_done = true; }
  static __f_JOESHOP_done = false;
  static get JOESHOP() {
    if (!InventoryID.__f_JOESHOP_done) { InventoryID.__f_JOESHOP_done = true; InventoryID.__f_JOESHOP = 349; }
    return InventoryID.__f_JOESHOP;
  }
  static set JOESHOP(v) { InventoryID.__f_JOESHOP = v; InventoryID.__f_JOESHOP_done = true; }
  static __f_CHARLEYSHOP_done = false;
  static get CHARLEYSHOP() {
    if (!InventoryID.__f_CHARLEYSHOP_done) { InventoryID.__f_CHARLEYSHOP_done = true; InventoryID.__f_CHARLEYSHOP = 350; }
    return InventoryID.__f_CHARLEYSHOP;
  }
  static set CHARLEYSHOP(v) { InventoryID.__f_CHARLEYSHOP = v; InventoryID.__f_CHARLEYSHOP_done = true; }
  static __f_MIKESHOP_done = false;
  static get MIKESHOP() {
    if (!InventoryID.__f_MIKESHOP_done) { InventoryID.__f_MIKESHOP_done = true; InventoryID.__f_MIKESHOP = 351; }
    return InventoryID.__f_MIKESHOP;
  }
  static set MIKESHOP(v) { InventoryID.__f_MIKESHOP = v; InventoryID.__f_MIKESHOP_done = true; }
  static __f_SHOP_PIES_done = false;
  static get SHOP_PIES() {
    if (!InventoryID.__f_SHOP_PIES_done) { InventoryID.__f_SHOP_PIES_done = true; InventoryID.__f_SHOP_PIES = 352; }
    return InventoryID.__f_SHOP_PIES;
  }
  static set SHOP_PIES(v) { InventoryID.__f_SHOP_PIES = v; InventoryID.__f_SHOP_PIES_done = true; }
  static __f_SKILL_GUIDE_WOODCUTTING_CANOES_done = false;
  static get SKILL_GUIDE_WOODCUTTING_CANOES() {
    if (!InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES_done) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES_done = true; InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES = 353; }
    return InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES;
  }
  static set SKILL_GUIDE_WOODCUTTING_CANOES(v) { InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES = v; InventoryID.__f_SKILL_GUIDE_WOODCUTTING_CANOES_done = true; }
  static __f_FARMING_TOOLS_FAIRYVERSION_done = false;
  static get FARMING_TOOLS_FAIRYVERSION() {
    if (!InventoryID.__f_FARMING_TOOLS_FAIRYVERSION_done) { InventoryID.__f_FARMING_TOOLS_FAIRYVERSION_done = true; InventoryID.__f_FARMING_TOOLS_FAIRYVERSION = 354; }
    return InventoryID.__f_FARMING_TOOLS_FAIRYVERSION;
  }
  static set FARMING_TOOLS_FAIRYVERSION(v) { InventoryID.__f_FARMING_TOOLS_FAIRYVERSION = v; InventoryID.__f_FARMING_TOOLS_FAIRYVERSION_done = true; }
  static __f_WIELDED_WEAPON_INV_done = false;
  static get WIELDED_WEAPON_INV() {
    if (!InventoryID.__f_WIELDED_WEAPON_INV_done) { InventoryID.__f_WIELDED_WEAPON_INV_done = true; InventoryID.__f_WIELDED_WEAPON_INV = 355; }
    return InventoryID.__f_WIELDED_WEAPON_INV;
  }
  static set WIELDED_WEAPON_INV(v) { InventoryID.__f_WIELDED_WEAPON_INV = v; InventoryID.__f_WIELDED_WEAPON_INV_done = true; }
  static __f_HUNDRED_FOODCHEST1_done = false;
  static get HUNDRED_FOODCHEST1() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST1_done) { InventoryID.__f_HUNDRED_FOODCHEST1_done = true; InventoryID.__f_HUNDRED_FOODCHEST1 = 356; }
    return InventoryID.__f_HUNDRED_FOODCHEST1;
  }
  static set HUNDRED_FOODCHEST1(v) { InventoryID.__f_HUNDRED_FOODCHEST1 = v; InventoryID.__f_HUNDRED_FOODCHEST1_done = true; }
  static __f_HUNDRED_FOODCHEST2_done = false;
  static get HUNDRED_FOODCHEST2() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST2_done) { InventoryID.__f_HUNDRED_FOODCHEST2_done = true; InventoryID.__f_HUNDRED_FOODCHEST2 = 357; }
    return InventoryID.__f_HUNDRED_FOODCHEST2;
  }
  static set HUNDRED_FOODCHEST2(v) { InventoryID.__f_HUNDRED_FOODCHEST2 = v; InventoryID.__f_HUNDRED_FOODCHEST2_done = true; }
  static __f_HUNDRED_FOODCHEST3_done = false;
  static get HUNDRED_FOODCHEST3() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST3_done) { InventoryID.__f_HUNDRED_FOODCHEST3_done = true; InventoryID.__f_HUNDRED_FOODCHEST3 = 358; }
    return InventoryID.__f_HUNDRED_FOODCHEST3;
  }
  static set HUNDRED_FOODCHEST3(v) { InventoryID.__f_HUNDRED_FOODCHEST3 = v; InventoryID.__f_HUNDRED_FOODCHEST3_done = true; }
  static __f_HUNDRED_FOODCHEST4_done = false;
  static get HUNDRED_FOODCHEST4() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST4_done) { InventoryID.__f_HUNDRED_FOODCHEST4_done = true; InventoryID.__f_HUNDRED_FOODCHEST4 = 359; }
    return InventoryID.__f_HUNDRED_FOODCHEST4;
  }
  static set HUNDRED_FOODCHEST4(v) { InventoryID.__f_HUNDRED_FOODCHEST4 = v; InventoryID.__f_HUNDRED_FOODCHEST4_done = true; }
  static __f_HUNDRED_FOODCHEST5_done = false;
  static get HUNDRED_FOODCHEST5() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST5_done) { InventoryID.__f_HUNDRED_FOODCHEST5_done = true; InventoryID.__f_HUNDRED_FOODCHEST5 = 360; }
    return InventoryID.__f_HUNDRED_FOODCHEST5;
  }
  static set HUNDRED_FOODCHEST5(v) { InventoryID.__f_HUNDRED_FOODCHEST5 = v; InventoryID.__f_HUNDRED_FOODCHEST5_done = true; }
  static __f_HUNDRED_FOODCHEST6_done = false;
  static get HUNDRED_FOODCHEST6() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST6_done) { InventoryID.__f_HUNDRED_FOODCHEST6_done = true; InventoryID.__f_HUNDRED_FOODCHEST6 = 361; }
    return InventoryID.__f_HUNDRED_FOODCHEST6;
  }
  static set HUNDRED_FOODCHEST6(v) { InventoryID.__f_HUNDRED_FOODCHEST6 = v; InventoryID.__f_HUNDRED_FOODCHEST6_done = true; }
  static __f_HUNDRED_FOODCHEST7_done = false;
  static get HUNDRED_FOODCHEST7() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST7_done) { InventoryID.__f_HUNDRED_FOODCHEST7_done = true; InventoryID.__f_HUNDRED_FOODCHEST7 = 362; }
    return InventoryID.__f_HUNDRED_FOODCHEST7;
  }
  static set HUNDRED_FOODCHEST7(v) { InventoryID.__f_HUNDRED_FOODCHEST7 = v; InventoryID.__f_HUNDRED_FOODCHEST7_done = true; }
  static __f_HUNDRED_FOODCHEST8_done = false;
  static get HUNDRED_FOODCHEST8() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST8_done) { InventoryID.__f_HUNDRED_FOODCHEST8_done = true; InventoryID.__f_HUNDRED_FOODCHEST8 = 363; }
    return InventoryID.__f_HUNDRED_FOODCHEST8;
  }
  static set HUNDRED_FOODCHEST8(v) { InventoryID.__f_HUNDRED_FOODCHEST8 = v; InventoryID.__f_HUNDRED_FOODCHEST8_done = true; }
  static __f_HUNDRED_FOODCHEST9_done = false;
  static get HUNDRED_FOODCHEST9() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST9_done) { InventoryID.__f_HUNDRED_FOODCHEST9_done = true; InventoryID.__f_HUNDRED_FOODCHEST9 = 364; }
    return InventoryID.__f_HUNDRED_FOODCHEST9;
  }
  static set HUNDRED_FOODCHEST9(v) { InventoryID.__f_HUNDRED_FOODCHEST9 = v; InventoryID.__f_HUNDRED_FOODCHEST9_done = true; }
  static __f_HUNDRED_FOODCHEST10_done = false;
  static get HUNDRED_FOODCHEST10() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST10_done) { InventoryID.__f_HUNDRED_FOODCHEST10_done = true; InventoryID.__f_HUNDRED_FOODCHEST10 = 365; }
    return InventoryID.__f_HUNDRED_FOODCHEST10;
  }
  static set HUNDRED_FOODCHEST10(v) { InventoryID.__f_HUNDRED_FOODCHEST10 = v; InventoryID.__f_HUNDRED_FOODCHEST10_done = true; }
  static __f_HUNDRED_REWARDCHEST1_done = false;
  static get HUNDRED_REWARDCHEST1() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST1_done) { InventoryID.__f_HUNDRED_REWARDCHEST1_done = true; InventoryID.__f_HUNDRED_REWARDCHEST1 = 366; }
    return InventoryID.__f_HUNDRED_REWARDCHEST1;
  }
  static set HUNDRED_REWARDCHEST1(v) { InventoryID.__f_HUNDRED_REWARDCHEST1 = v; InventoryID.__f_HUNDRED_REWARDCHEST1_done = true; }
  static __f_HUNDRED_REWARDCHEST2_done = false;
  static get HUNDRED_REWARDCHEST2() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST2_done) { InventoryID.__f_HUNDRED_REWARDCHEST2_done = true; InventoryID.__f_HUNDRED_REWARDCHEST2 = 367; }
    return InventoryID.__f_HUNDRED_REWARDCHEST2;
  }
  static set HUNDRED_REWARDCHEST2(v) { InventoryID.__f_HUNDRED_REWARDCHEST2 = v; InventoryID.__f_HUNDRED_REWARDCHEST2_done = true; }
  static __f_HUNDRED_REWARDCHEST3_done = false;
  static get HUNDRED_REWARDCHEST3() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST3_done) { InventoryID.__f_HUNDRED_REWARDCHEST3_done = true; InventoryID.__f_HUNDRED_REWARDCHEST3 = 368; }
    return InventoryID.__f_HUNDRED_REWARDCHEST3;
  }
  static set HUNDRED_REWARDCHEST3(v) { InventoryID.__f_HUNDRED_REWARDCHEST3 = v; InventoryID.__f_HUNDRED_REWARDCHEST3_done = true; }
  static __f_HUNDRED_REWARDCHEST4_done = false;
  static get HUNDRED_REWARDCHEST4() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST4_done) { InventoryID.__f_HUNDRED_REWARDCHEST4_done = true; InventoryID.__f_HUNDRED_REWARDCHEST4 = 369; }
    return InventoryID.__f_HUNDRED_REWARDCHEST4;
  }
  static set HUNDRED_REWARDCHEST4(v) { InventoryID.__f_HUNDRED_REWARDCHEST4 = v; InventoryID.__f_HUNDRED_REWARDCHEST4_done = true; }
  static __f_HUNDRED_REWARDCHEST5_done = false;
  static get HUNDRED_REWARDCHEST5() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST5_done) { InventoryID.__f_HUNDRED_REWARDCHEST5_done = true; InventoryID.__f_HUNDRED_REWARDCHEST5 = 370; }
    return InventoryID.__f_HUNDRED_REWARDCHEST5;
  }
  static set HUNDRED_REWARDCHEST5(v) { InventoryID.__f_HUNDRED_REWARDCHEST5 = v; InventoryID.__f_HUNDRED_REWARDCHEST5_done = true; }
  static __f_HUNDRED_REWARDCHEST6_done = false;
  static get HUNDRED_REWARDCHEST6() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST6_done) { InventoryID.__f_HUNDRED_REWARDCHEST6_done = true; InventoryID.__f_HUNDRED_REWARDCHEST6 = 371; }
    return InventoryID.__f_HUNDRED_REWARDCHEST6;
  }
  static set HUNDRED_REWARDCHEST6(v) { InventoryID.__f_HUNDRED_REWARDCHEST6 = v; InventoryID.__f_HUNDRED_REWARDCHEST6_done = true; }
  static __f_HUNDRED_REWARDCHEST7_done = false;
  static get HUNDRED_REWARDCHEST7() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST7_done) { InventoryID.__f_HUNDRED_REWARDCHEST7_done = true; InventoryID.__f_HUNDRED_REWARDCHEST7 = 372; }
    return InventoryID.__f_HUNDRED_REWARDCHEST7;
  }
  static set HUNDRED_REWARDCHEST7(v) { InventoryID.__f_HUNDRED_REWARDCHEST7 = v; InventoryID.__f_HUNDRED_REWARDCHEST7_done = true; }
  static __f_HUNDRED_REWARDCHEST8_done = false;
  static get HUNDRED_REWARDCHEST8() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST8_done) { InventoryID.__f_HUNDRED_REWARDCHEST8_done = true; InventoryID.__f_HUNDRED_REWARDCHEST8 = 373; }
    return InventoryID.__f_HUNDRED_REWARDCHEST8;
  }
  static set HUNDRED_REWARDCHEST8(v) { InventoryID.__f_HUNDRED_REWARDCHEST8 = v; InventoryID.__f_HUNDRED_REWARDCHEST8_done = true; }
  static __f_HUNDRED_REWARDCHEST9_done = false;
  static get HUNDRED_REWARDCHEST9() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST9_done) { InventoryID.__f_HUNDRED_REWARDCHEST9_done = true; InventoryID.__f_HUNDRED_REWARDCHEST9 = 374; }
    return InventoryID.__f_HUNDRED_REWARDCHEST9;
  }
  static set HUNDRED_REWARDCHEST9(v) { InventoryID.__f_HUNDRED_REWARDCHEST9 = v; InventoryID.__f_HUNDRED_REWARDCHEST9_done = true; }
  static __f_HUNDRED_REWARDCHEST10_done = false;
  static get HUNDRED_REWARDCHEST10() {
    if (!InventoryID.__f_HUNDRED_REWARDCHEST10_done) { InventoryID.__f_HUNDRED_REWARDCHEST10_done = true; InventoryID.__f_HUNDRED_REWARDCHEST10 = 375; }
    return InventoryID.__f_HUNDRED_REWARDCHEST10;
  }
  static set HUNDRED_REWARDCHEST10(v) { InventoryID.__f_HUNDRED_REWARDCHEST10 = v; InventoryID.__f_HUNDRED_REWARDCHEST10_done = true; }
  static __f_HUNDRED_QUEST_JOURNAL_done = false;
  static get HUNDRED_QUEST_JOURNAL() {
    if (!InventoryID.__f_HUNDRED_QUEST_JOURNAL_done) { InventoryID.__f_HUNDRED_QUEST_JOURNAL_done = true; InventoryID.__f_HUNDRED_QUEST_JOURNAL = 376; }
    return InventoryID.__f_HUNDRED_QUEST_JOURNAL;
  }
  static set HUNDRED_QUEST_JOURNAL(v) { InventoryID.__f_HUNDRED_QUEST_JOURNAL = v; InventoryID.__f_HUNDRED_QUEST_JOURNAL_done = true; }
  static __f__100GUIDE_FLOURINV1_done = false;
  static get _100GUIDE_FLOURINV1() {
    if (!InventoryID.__f__100GUIDE_FLOURINV1_done) { InventoryID.__f__100GUIDE_FLOURINV1_done = true; InventoryID.__f__100GUIDE_FLOURINV1 = 377; }
    return InventoryID.__f__100GUIDE_FLOURINV1;
  }
  static set _100GUIDE_FLOURINV1(v) { InventoryID.__f__100GUIDE_FLOURINV1 = v; InventoryID.__f__100GUIDE_FLOURINV1_done = true; }
  static __f__100GUIDE_FLOURINV2_done = false;
  static get _100GUIDE_FLOURINV2() {
    if (!InventoryID.__f__100GUIDE_FLOURINV2_done) { InventoryID.__f__100GUIDE_FLOURINV2_done = true; InventoryID.__f__100GUIDE_FLOURINV2 = 378; }
    return InventoryID.__f__100GUIDE_FLOURINV2;
  }
  static set _100GUIDE_FLOURINV2(v) { InventoryID.__f__100GUIDE_FLOURINV2 = v; InventoryID.__f__100GUIDE_FLOURINV2_done = true; }
  static __f__100GUIDE_FLOURINV3_done = false;
  static get _100GUIDE_FLOURINV3() {
    if (!InventoryID.__f__100GUIDE_FLOURINV3_done) { InventoryID.__f__100GUIDE_FLOURINV3_done = true; InventoryID.__f__100GUIDE_FLOURINV3 = 379; }
    return InventoryID.__f__100GUIDE_FLOURINV3;
  }
  static set _100GUIDE_FLOURINV3(v) { InventoryID.__f__100GUIDE_FLOURINV3 = v; InventoryID.__f__100GUIDE_FLOURINV3_done = true; }
  static __f__100GUIDE_FLOURINV4_done = false;
  static get _100GUIDE_FLOURINV4() {
    if (!InventoryID.__f__100GUIDE_FLOURINV4_done) { InventoryID.__f__100GUIDE_FLOURINV4_done = true; InventoryID.__f__100GUIDE_FLOURINV4 = 380; }
    return InventoryID.__f__100GUIDE_FLOURINV4;
  }
  static set _100GUIDE_FLOURINV4(v) { InventoryID.__f__100GUIDE_FLOURINV4 = v; InventoryID.__f__100GUIDE_FLOURINV4_done = true; }
  static __f__100GUIDE_FLOURINV5_done = false;
  static get _100GUIDE_FLOURINV5() {
    if (!InventoryID.__f__100GUIDE_FLOURINV5_done) { InventoryID.__f__100GUIDE_FLOURINV5_done = true; InventoryID.__f__100GUIDE_FLOURINV5 = 381; }
    return InventoryID.__f__100GUIDE_FLOURINV5;
  }
  static set _100GUIDE_FLOURINV5(v) { InventoryID.__f__100GUIDE_FLOURINV5 = v; InventoryID.__f__100GUIDE_FLOURINV5_done = true; }
  static __f_SILVERCAST_COMMANDROD_done = false;
  static get SILVERCAST_COMMANDROD() {
    if (!InventoryID.__f_SILVERCAST_COMMANDROD_done) { InventoryID.__f_SILVERCAST_COMMANDROD_done = true; InventoryID.__f_SILVERCAST_COMMANDROD = 382; }
    return InventoryID.__f_SILVERCAST_COMMANDROD;
  }
  static set SILVERCAST_COMMANDROD(v) { InventoryID.__f_SILVERCAST_COMMANDROD = v; InventoryID.__f_SILVERCAST_COMMANDROD_done = true; }
  static __f_BURGH_GENERAL_STORE_done = false;
  static get BURGH_GENERAL_STORE() {
    if (!InventoryID.__f_BURGH_GENERAL_STORE_done) { InventoryID.__f_BURGH_GENERAL_STORE_done = true; InventoryID.__f_BURGH_GENERAL_STORE = 383; }
    return InventoryID.__f_BURGH_GENERAL_STORE;
  }
  static set BURGH_GENERAL_STORE(v) { InventoryID.__f_BURGH_GENERAL_STORE = v; InventoryID.__f_BURGH_GENERAL_STORE_done = true; }
  static __f_WINE_MERCHANT_done = false;
  static get WINE_MERCHANT() {
    if (!InventoryID.__f_WINE_MERCHANT_done) { InventoryID.__f_WINE_MERCHANT_done = true; InventoryID.__f_WINE_MERCHANT = 384; }
    return InventoryID.__f_WINE_MERCHANT;
  }
  static set WINE_MERCHANT(v) { InventoryID.__f_WINE_MERCHANT = v; InventoryID.__f_WINE_MERCHANT_done = true; }
  static __f_WINE_VINEGAR_MERCHANT_done = false;
  static get WINE_VINEGAR_MERCHANT() {
    if (!InventoryID.__f_WINE_VINEGAR_MERCHANT_done) { InventoryID.__f_WINE_VINEGAR_MERCHANT_done = true; InventoryID.__f_WINE_VINEGAR_MERCHANT = 385; }
    return InventoryID.__f_WINE_VINEGAR_MERCHANT;
  }
  static set WINE_VINEGAR_MERCHANT(v) { InventoryID.__f_WINE_VINEGAR_MERCHANT = v; InventoryID.__f_WINE_VINEGAR_MERCHANT_done = true; }
  static __f_WINE_MERCHANT_FREE_done = false;
  static get WINE_MERCHANT_FREE() {
    if (!InventoryID.__f_WINE_MERCHANT_FREE_done) { InventoryID.__f_WINE_MERCHANT_FREE_done = true; InventoryID.__f_WINE_MERCHANT_FREE = 386; }
    return InventoryID.__f_WINE_MERCHANT_FREE;
  }
  static set WINE_MERCHANT_FREE(v) { InventoryID.__f_WINE_MERCHANT_FREE = v; InventoryID.__f_WINE_MERCHANT_FREE_done = true; }
  static __f_PEST_ARCHERY_STORE_done = false;
  static get PEST_ARCHERY_STORE() {
    if (!InventoryID.__f_PEST_ARCHERY_STORE_done) { InventoryID.__f_PEST_ARCHERY_STORE_done = true; InventoryID.__f_PEST_ARCHERY_STORE = 387; }
    return InventoryID.__f_PEST_ARCHERY_STORE;
  }
  static set PEST_ARCHERY_STORE(v) { InventoryID.__f_PEST_ARCHERY_STORE = v; InventoryID.__f_PEST_ARCHERY_STORE_done = true; }
  static __f_PEST_RUNE_STORE_done = false;
  static get PEST_RUNE_STORE() {
    if (!InventoryID.__f_PEST_RUNE_STORE_done) { InventoryID.__f_PEST_RUNE_STORE_done = true; InventoryID.__f_PEST_RUNE_STORE = 388; }
    return InventoryID.__f_PEST_RUNE_STORE;
  }
  static set PEST_RUNE_STORE(v) { InventoryID.__f_PEST_RUNE_STORE = v; InventoryID.__f_PEST_RUNE_STORE_done = true; }
  static __f_PEST_GENERAL_STORE_done = false;
  static get PEST_GENERAL_STORE() {
    if (!InventoryID.__f_PEST_GENERAL_STORE_done) { InventoryID.__f_PEST_GENERAL_STORE_done = true; InventoryID.__f_PEST_GENERAL_STORE = 389; }
    return InventoryID.__f_PEST_GENERAL_STORE;
  }
  static set PEST_GENERAL_STORE(v) { InventoryID.__f_PEST_GENERAL_STORE = v; InventoryID.__f_PEST_GENERAL_STORE_done = true; }
  static __f_MISC_RESOURCES_COLLECTED_done = false;
  static get MISC_RESOURCES_COLLECTED() {
    if (!InventoryID.__f_MISC_RESOURCES_COLLECTED_done) { InventoryID.__f_MISC_RESOURCES_COLLECTED_done = true; InventoryID.__f_MISC_RESOURCES_COLLECTED = 390; }
    return InventoryID.__f_MISC_RESOURCES_COLLECTED;
  }
  static set MISC_RESOURCES_COLLECTED(v) { InventoryID.__f_MISC_RESOURCES_COLLECTED = v; InventoryID.__f_MISC_RESOURCES_COLLECTED_done = true; }
  static __f_ROYAL_GENERALSTORE_done = false;
  static get ROYAL_GENERALSTORE() {
    if (!InventoryID.__f_ROYAL_GENERALSTORE_done) { InventoryID.__f_ROYAL_GENERALSTORE_done = true; InventoryID.__f_ROYAL_GENERALSTORE = 391; }
    return InventoryID.__f_ROYAL_GENERALSTORE;
  }
  static set ROYAL_GENERALSTORE(v) { InventoryID.__f_ROYAL_GENERALSTORE = v; InventoryID.__f_ROYAL_GENERALSTORE_done = true; }
  static __f_ROYAL_CLOTHESHOP_done = false;
  static get ROYAL_CLOTHESHOP() {
    if (!InventoryID.__f_ROYAL_CLOTHESHOP_done) { InventoryID.__f_ROYAL_CLOTHESHOP_done = true; InventoryID.__f_ROYAL_CLOTHESHOP = 392; }
    return InventoryID.__f_ROYAL_CLOTHESHOP;
  }
  static set ROYAL_CLOTHESHOP(v) { InventoryID.__f_ROYAL_CLOTHESHOP = v; InventoryID.__f_ROYAL_CLOTHESHOP_done = true; }
  static __f_ROYAL_BAR_done = false;
  static get ROYAL_BAR() {
    if (!InventoryID.__f_ROYAL_BAR_done) { InventoryID.__f_ROYAL_BAR_done = true; InventoryID.__f_ROYAL_BAR = 393; }
    return InventoryID.__f_ROYAL_BAR;
  }
  static set ROYAL_BAR(v) { InventoryID.__f_ROYAL_BAR = v; InventoryID.__f_ROYAL_BAR_done = true; }
  static __f_ROYAL_FOODSHOP_done = false;
  static get ROYAL_FOODSHOP() {
    if (!InventoryID.__f_ROYAL_FOODSHOP_done) { InventoryID.__f_ROYAL_FOODSHOP_done = true; InventoryID.__f_ROYAL_FOODSHOP = 394; }
    return InventoryID.__f_ROYAL_FOODSHOP;
  }
  static set ROYAL_FOODSHOP(v) { InventoryID.__f_ROYAL_FOODSHOP = v; InventoryID.__f_ROYAL_FOODSHOP_done = true; }
  static __f_POH_SAWMILL_SHOP_done = false;
  static get POH_SAWMILL_SHOP() {
    if (!InventoryID.__f_POH_SAWMILL_SHOP_done) { InventoryID.__f_POH_SAWMILL_SHOP_done = true; InventoryID.__f_POH_SAWMILL_SHOP = 395; }
    return InventoryID.__f_POH_SAWMILL_SHOP;
  }
  static set POH_SAWMILL_SHOP(v) { InventoryID.__f_POH_SAWMILL_SHOP = v; InventoryID.__f_POH_SAWMILL_SHOP_done = true; }
  static __f_POH_STONEMASON_SHOP_done = false;
  static get POH_STONEMASON_SHOP() {
    if (!InventoryID.__f_POH_STONEMASON_SHOP_done) { InventoryID.__f_POH_STONEMASON_SHOP_done = true; InventoryID.__f_POH_STONEMASON_SHOP = 396; }
    return InventoryID.__f_POH_STONEMASON_SHOP;
  }
  static set POH_STONEMASON_SHOP(v) { InventoryID.__f_POH_STONEMASON_SHOP = v; InventoryID.__f_POH_STONEMASON_SHOP_done = true; }
  static __f_POH_GARDEN_CENTRE_done = false;
  static get POH_GARDEN_CENTRE() {
    if (!InventoryID.__f_POH_GARDEN_CENTRE_done) { InventoryID.__f_POH_GARDEN_CENTRE_done = true; InventoryID.__f_POH_GARDEN_CENTRE = 397; }
    return InventoryID.__f_POH_GARDEN_CENTRE;
  }
  static set POH_GARDEN_CENTRE(v) { InventoryID.__f_POH_GARDEN_CENTRE = v; InventoryID.__f_POH_GARDEN_CENTRE_done = true; }
  static __f_POH_FURNITURE_MENU_INV_done = false;
  static get POH_FURNITURE_MENU_INV() {
    if (!InventoryID.__f_POH_FURNITURE_MENU_INV_done) { InventoryID.__f_POH_FURNITURE_MENU_INV_done = true; InventoryID.__f_POH_FURNITURE_MENU_INV = 398; }
    return InventoryID.__f_POH_FURNITURE_MENU_INV;
  }
  static set POH_FURNITURE_MENU_INV(v) { InventoryID.__f_POH_FURNITURE_MENU_INV = v; InventoryID.__f_POH_FURNITURE_MENU_INV_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_ROOMS_done = false;
  static get SKILL_GUIDE_CARPENTRY_ROOMS() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS = 399; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS;
  }
  static set SKILL_GUIDE_CARPENTRY_ROOMS(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_ROOMS_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_SEATING_done = false;
  static get SKILL_GUIDE_CARPENTRY_SEATING() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING = 400; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING;
  }
  static set SKILL_GUIDE_CARPENTRY_SEATING(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_SEATING_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_STORAGE_done = false;
  static get SKILL_GUIDE_CARPENTRY_STORAGE() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE = 401; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE;
  }
  static set SKILL_GUIDE_CARPENTRY_STORAGE(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_STORAGE_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_SKILLS_done = false;
  static get SKILL_GUIDE_CARPENTRY_SKILLS() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS = 402; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS;
  }
  static set SKILL_GUIDE_CARPENTRY_SKILLS(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_SKILLS_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_DECORATIVE_done = false;
  static get SKILL_GUIDE_CARPENTRY_DECORATIVE() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE = 403; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE;
  }
  static set SKILL_GUIDE_CARPENTRY_DECORATIVE(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_DECORATIVE_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_GAMES_done = false;
  static get SKILL_GUIDE_CARPENTRY_GAMES() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES = 404; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES;
  }
  static set SKILL_GUIDE_CARPENTRY_GAMES(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_GAMES_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_GARDEN_done = false;
  static get SKILL_GUIDE_CARPENTRY_GARDEN() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN = 405; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN;
  }
  static set SKILL_GUIDE_CARPENTRY_GARDEN(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_GARDEN_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_MISC_done = false;
  static get SKILL_GUIDE_CARPENTRY_MISC() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC = 406; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC;
  }
  static set SKILL_GUIDE_CARPENTRY_MISC(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_MISC_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_CHAPEL_done = false;
  static get SKILL_GUIDE_CARPENTRY_CHAPEL() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL = 407; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL;
  }
  static set SKILL_GUIDE_CARPENTRY_CHAPEL(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_CHAPEL_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_DUNGEON_done = false;
  static get SKILL_GUIDE_CARPENTRY_DUNGEON() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON = 408; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON;
  }
  static set SKILL_GUIDE_CARPENTRY_DUNGEON(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_DUNGEON_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_TROPHIES_done = false;
  static get SKILL_GUIDE_CARPENTRY_TROPHIES() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES = 409; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES;
  }
  static set SKILL_GUIDE_CARPENTRY_TROPHIES(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_TROPHIES_done = true; }
  static __f_WARGUILD_FOOD_SHOP_done = false;
  static get WARGUILD_FOOD_SHOP() {
    if (!InventoryID.__f_WARGUILD_FOOD_SHOP_done) { InventoryID.__f_WARGUILD_FOOD_SHOP_done = true; InventoryID.__f_WARGUILD_FOOD_SHOP = 410; }
    return InventoryID.__f_WARGUILD_FOOD_SHOP;
  }
  static set WARGUILD_FOOD_SHOP(v) { InventoryID.__f_WARGUILD_FOOD_SHOP = v; InventoryID.__f_WARGUILD_FOOD_SHOP_done = true; }
  static __f_WARGUILD_ARMOUR_SHOP_done = false;
  static get WARGUILD_ARMOUR_SHOP() {
    if (!InventoryID.__f_WARGUILD_ARMOUR_SHOP_done) { InventoryID.__f_WARGUILD_ARMOUR_SHOP_done = true; InventoryID.__f_WARGUILD_ARMOUR_SHOP = 411; }
    return InventoryID.__f_WARGUILD_ARMOUR_SHOP;
  }
  static set WARGUILD_ARMOUR_SHOP(v) { InventoryID.__f_WARGUILD_ARMOUR_SHOP = v; InventoryID.__f_WARGUILD_ARMOUR_SHOP_done = true; }
  static __f_WARGUILD_POTION_SHOP_done = false;
  static get WARGUILD_POTION_SHOP() {
    if (!InventoryID.__f_WARGUILD_POTION_SHOP_done) { InventoryID.__f_WARGUILD_POTION_SHOP_done = true; InventoryID.__f_WARGUILD_POTION_SHOP = 412; }
    return InventoryID.__f_WARGUILD_POTION_SHOP;
  }
  static set WARGUILD_POTION_SHOP(v) { InventoryID.__f_WARGUILD_POTION_SHOP = v; InventoryID.__f_WARGUILD_POTION_SHOP_done = true; }
  static __f_DORGESHUUN_WEAPON_SHOP_done = false;
  static get DORGESHUUN_WEAPON_SHOP() {
    if (!InventoryID.__f_DORGESHUUN_WEAPON_SHOP_done) { InventoryID.__f_DORGESHUUN_WEAPON_SHOP_done = true; InventoryID.__f_DORGESHUUN_WEAPON_SHOP = 413; }
    return InventoryID.__f_DORGESHUUN_WEAPON_SHOP;
  }
  static set DORGESHUUN_WEAPON_SHOP(v) { InventoryID.__f_DORGESHUUN_WEAPON_SHOP = v; InventoryID.__f_DORGESHUUN_WEAPON_SHOP_done = true; }
  static __f_BREW_REWARD_SHOP_done = false;
  static get BREW_REWARD_SHOP() {
    if (!InventoryID.__f_BREW_REWARD_SHOP_done) { InventoryID.__f_BREW_REWARD_SHOP_done = true; InventoryID.__f_BREW_REWARD_SHOP = 414; }
    return InventoryID.__f_BREW_REWARD_SHOP;
  }
  static set BREW_REWARD_SHOP(v) { InventoryID.__f_BREW_REWARD_SHOP = v; InventoryID.__f_BREW_REWARD_SHOP_done = true; }
  static __f_SKILL_GUIDE_THIEVING_OTHER_done = false;
  static get SKILL_GUIDE_THIEVING_OTHER() {
    if (!InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER_done) { InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER_done = true; InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER = 415; }
    return InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER;
  }
  static set SKILL_GUIDE_THIEVING_OTHER(v) { InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER = v; InventoryID.__f_SKILL_GUIDE_THIEVING_OTHER_done = true; }
  static __f_LUNAR_GENERAL_done = false;
  static get LUNAR_GENERAL() {
    if (!InventoryID.__f_LUNAR_GENERAL_done) { InventoryID.__f_LUNAR_GENERAL_done = true; InventoryID.__f_LUNAR_GENERAL = 416; }
    return InventoryID.__f_LUNAR_GENERAL;
  }
  static set LUNAR_GENERAL(v) { InventoryID.__f_LUNAR_GENERAL = v; InventoryID.__f_LUNAR_GENERAL_done = true; }
  static __f_LUNAR_CLOTHESHOP_done = false;
  static get LUNAR_CLOTHESHOP() {
    if (!InventoryID.__f_LUNAR_CLOTHESHOP_done) { InventoryID.__f_LUNAR_CLOTHESHOP_done = true; InventoryID.__f_LUNAR_CLOTHESHOP = 417; }
    return InventoryID.__f_LUNAR_CLOTHESHOP;
  }
  static set LUNAR_CLOTHESHOP(v) { InventoryID.__f_LUNAR_CLOTHESHOP = v; InventoryID.__f_LUNAR_CLOTHESHOP_done = true; }
  static __f_LUNAR_RUNESHOP_done = false;
  static get LUNAR_RUNESHOP() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_done) { InventoryID.__f_LUNAR_RUNESHOP_done = true; InventoryID.__f_LUNAR_RUNESHOP = 418; }
    return InventoryID.__f_LUNAR_RUNESHOP;
  }
  static set LUNAR_RUNESHOP(v) { InventoryID.__f_LUNAR_RUNESHOP = v; InventoryID.__f_LUNAR_RUNESHOP_done = true; }
  static __f_LUNAR_RUNESHOP_COMPL_done = false;
  static get LUNAR_RUNESHOP_COMPL() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_COMPL_done) { InventoryID.__f_LUNAR_RUNESHOP_COMPL_done = true; InventoryID.__f_LUNAR_RUNESHOP_COMPL = 419; }
    return InventoryID.__f_LUNAR_RUNESHOP_COMPL;
  }
  static set LUNAR_RUNESHOP_COMPL(v) { InventoryID.__f_LUNAR_RUNESHOP_COMPL = v; InventoryID.__f_LUNAR_RUNESHOP_COMPL_done = true; }
  static __f_SKILL_GUIDE_RANGED_SHORTCUTS_done = false;
  static get SKILL_GUIDE_RANGED_SHORTCUTS() {
    if (!InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS_done) { InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS_done = true; InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS = 420; }
    return InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS;
  }
  static set SKILL_GUIDE_RANGED_SHORTCUTS(v) { InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS = v; InventoryID.__f_SKILL_GUIDE_RANGED_SHORTCUTS_done = true; }
  static __f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR_done = false;
  static get SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR() {
    if (!InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR_done) { InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR_done = true; InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR = 421; }
    return InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR;
  }
  static set SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR(v) { InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR = v; InventoryID.__f_SKILL_GUIDE_STRENGTH_WEAPONS_AND_ARMOUR_done = true; }
  static __f_SKILL_GUIDE_STRENGTH_SHORTCUTS_done = false;
  static get SKILL_GUIDE_STRENGTH_SHORTCUTS() {
    if (!InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS_done) { InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS_done = true; InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS = 422; }
    return InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS;
  }
  static set SKILL_GUIDE_STRENGTH_SHORTCUTS(v) { InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS = v; InventoryID.__f_SKILL_GUIDE_STRENGTH_SHORTCUTS_done = true; }
  static __f_SKILL_GUIDE_FLETCHING_CBOWS_done = false;
  static get SKILL_GUIDE_FLETCHING_CBOWS() {
    if (!InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS_done) { InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS_done = true; InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS = 423; }
    return InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS;
  }
  static set SKILL_GUIDE_FLETCHING_CBOWS(v) { InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS = v; InventoryID.__f_SKILL_GUIDE_FLETCHING_CBOWS_done = true; }
  static __f_SKILL_GUIDE_MAGIC_BOLTS_done = false;
  static get SKILL_GUIDE_MAGIC_BOLTS() {
    if (!InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS_done) { InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS_done = true; InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS = 424; }
    return InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS;
  }
  static set SKILL_GUIDE_MAGIC_BOLTS(v) { InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS = v; InventoryID.__f_SKILL_GUIDE_MAGIC_BOLTS_done = true; }
  static __f_SKILL_GUIDE_RANGED_CROSSBOWS_done = false;
  static get SKILL_GUIDE_RANGED_CROSSBOWS() {
    if (!InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS_done) { InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS_done = true; InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS = 425; }
    return InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS;
  }
  static set SKILL_GUIDE_RANGED_CROSSBOWS(v) { InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS = v; InventoryID.__f_SKILL_GUIDE_RANGED_CROSSBOWS_done = true; }
  static __f_SKILL_GUIDE_SMITHING_BLURITE_done = false;
  static get SKILL_GUIDE_SMITHING_BLURITE() {
    if (!InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE_done) { InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE_done = true; InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE = 426; }
    return InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE;
  }
  static set SKILL_GUIDE_SMITHING_BLURITE(v) { InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE = v; InventoryID.__f_SKILL_GUIDE_SMITHING_BLURITE_done = true; }
  static __f_XBOWS_SHOP_done = false;
  static get XBOWS_SHOP() {
    if (!InventoryID.__f_XBOWS_SHOP_done) { InventoryID.__f_XBOWS_SHOP_done = true; InventoryID.__f_XBOWS_SHOP = 427; }
    return InventoryID.__f_XBOWS_SHOP;
  }
  static set XBOWS_SHOP(v) { InventoryID.__f_XBOWS_SHOP = v; InventoryID.__f_XBOWS_SHOP_done = true; }
  static __f_XBOWS_SHOP_ADDY_done = false;
  static get XBOWS_SHOP_ADDY() {
    if (!InventoryID.__f_XBOWS_SHOP_ADDY_done) { InventoryID.__f_XBOWS_SHOP_ADDY_done = true; InventoryID.__f_XBOWS_SHOP_ADDY = 428; }
    return InventoryID.__f_XBOWS_SHOP_ADDY;
  }
  static set XBOWS_SHOP_ADDY(v) { InventoryID.__f_XBOWS_SHOP_ADDY = v; InventoryID.__f_XBOWS_SHOP_ADDY_done = true; }
  static __f_SILVERCAST_XBOWS_done = false;
  static get SILVERCAST_XBOWS() {
    if (!InventoryID.__f_SILVERCAST_XBOWS_done) { InventoryID.__f_SILVERCAST_XBOWS_done = true; InventoryID.__f_SILVERCAST_XBOWS = 429; }
    return InventoryID.__f_SILVERCAST_XBOWS;
  }
  static set SILVERCAST_XBOWS(v) { InventoryID.__f_SILVERCAST_XBOWS = v; InventoryID.__f_SILVERCAST_XBOWS_done = true; }
  static __f_SMITHING_BRONZE6_done = false;
  static get SMITHING_BRONZE6() {
    if (!InventoryID.__f_SMITHING_BRONZE6_done) { InventoryID.__f_SMITHING_BRONZE6_done = true; InventoryID.__f_SMITHING_BRONZE6 = 430; }
    return InventoryID.__f_SMITHING_BRONZE6;
  }
  static set SMITHING_BRONZE6(v) { InventoryID.__f_SMITHING_BRONZE6 = v; InventoryID.__f_SMITHING_BRONZE6_done = true; }
  static __f_SMITHING_IRON6_done = false;
  static get SMITHING_IRON6() {
    if (!InventoryID.__f_SMITHING_IRON6_done) { InventoryID.__f_SMITHING_IRON6_done = true; InventoryID.__f_SMITHING_IRON6 = 431; }
    return InventoryID.__f_SMITHING_IRON6;
  }
  static set SMITHING_IRON6(v) { InventoryID.__f_SMITHING_IRON6 = v; InventoryID.__f_SMITHING_IRON6_done = true; }
  static __f_SMITHING_STEEL6_done = false;
  static get SMITHING_STEEL6() {
    if (!InventoryID.__f_SMITHING_STEEL6_done) { InventoryID.__f_SMITHING_STEEL6_done = true; InventoryID.__f_SMITHING_STEEL6 = 432; }
    return InventoryID.__f_SMITHING_STEEL6;
  }
  static set SMITHING_STEEL6(v) { InventoryID.__f_SMITHING_STEEL6 = v; InventoryID.__f_SMITHING_STEEL6_done = true; }
  static __f_SMITHING_MITHRIL6_done = false;
  static get SMITHING_MITHRIL6() {
    if (!InventoryID.__f_SMITHING_MITHRIL6_done) { InventoryID.__f_SMITHING_MITHRIL6_done = true; InventoryID.__f_SMITHING_MITHRIL6 = 433; }
    return InventoryID.__f_SMITHING_MITHRIL6;
  }
  static set SMITHING_MITHRIL6(v) { InventoryID.__f_SMITHING_MITHRIL6 = v; InventoryID.__f_SMITHING_MITHRIL6_done = true; }
  static __f_XBOWS_GRAPPLE_INV_done = false;
  static get XBOWS_GRAPPLE_INV() {
    if (!InventoryID.__f_XBOWS_GRAPPLE_INV_done) { InventoryID.__f_XBOWS_GRAPPLE_INV_done = true; InventoryID.__f_XBOWS_GRAPPLE_INV = 434; }
    return InventoryID.__f_XBOWS_GRAPPLE_INV;
  }
  static set XBOWS_GRAPPLE_INV(v) { InventoryID.__f_XBOWS_GRAPPLE_INV = v; InventoryID.__f_XBOWS_GRAPPLE_INV_done = true; }
  static __f_SMITHING_ADAMANT6_done = false;
  static get SMITHING_ADAMANT6() {
    if (!InventoryID.__f_SMITHING_ADAMANT6_done) { InventoryID.__f_SMITHING_ADAMANT6_done = true; InventoryID.__f_SMITHING_ADAMANT6 = 435; }
    return InventoryID.__f_SMITHING_ADAMANT6;
  }
  static set SMITHING_ADAMANT6(v) { InventoryID.__f_SMITHING_ADAMANT6 = v; InventoryID.__f_SMITHING_ADAMANT6_done = true; }
  static __f_SMITHING_RUNE6_done = false;
  static get SMITHING_RUNE6() {
    if (!InventoryID.__f_SMITHING_RUNE6_done) { InventoryID.__f_SMITHING_RUNE6_done = true; InventoryID.__f_SMITHING_RUNE6 = 436; }
    return InventoryID.__f_SMITHING_RUNE6;
  }
  static set SMITHING_RUNE6(v) { InventoryID.__f_SMITHING_RUNE6 = v; InventoryID.__f_SMITHING_RUNE6_done = true; }
  static __f_SKILL_GUIDE_COOKING_GNOME_done = false;
  static get SKILL_GUIDE_COOKING_GNOME() {
    if (!InventoryID.__f_SKILL_GUIDE_COOKING_GNOME_done) { InventoryID.__f_SKILL_GUIDE_COOKING_GNOME_done = true; InventoryID.__f_SKILL_GUIDE_COOKING_GNOME = 437; }
    return InventoryID.__f_SKILL_GUIDE_COOKING_GNOME;
  }
  static set SKILL_GUIDE_COOKING_GNOME(v) { InventoryID.__f_SKILL_GUIDE_COOKING_GNOME = v; InventoryID.__f_SKILL_GUIDE_COOKING_GNOME_done = true; }
  static __f_EYEGLO_INV_IN_done = false;
  static get EYEGLO_INV_IN() {
    if (!InventoryID.__f_EYEGLO_INV_IN_done) { InventoryID.__f_EYEGLO_INV_IN_done = true; InventoryID.__f_EYEGLO_INV_IN = 438; }
    return InventoryID.__f_EYEGLO_INV_IN;
  }
  static set EYEGLO_INV_IN(v) { InventoryID.__f_EYEGLO_INV_IN = v; InventoryID.__f_EYEGLO_INV_IN_done = true; }
  static __f_EYEGLO_INV_OUT_done = false;
  static get EYEGLO_INV_OUT() {
    if (!InventoryID.__f_EYEGLO_INV_OUT_done) { InventoryID.__f_EYEGLO_INV_OUT_done = true; InventoryID.__f_EYEGLO_INV_OUT = 439; }
    return InventoryID.__f_EYEGLO_INV_OUT;
  }
  static set EYEGLO_INV_OUT(v) { InventoryID.__f_EYEGLO_INV_OUT = v; InventoryID.__f_EYEGLO_INV_OUT_done = true; }
  static __f_EYEGLO_INV_SIDE_done = false;
  static get EYEGLO_INV_SIDE() {
    if (!InventoryID.__f_EYEGLO_INV_SIDE_done) { InventoryID.__f_EYEGLO_INV_SIDE_done = true; InventoryID.__f_EYEGLO_INV_SIDE = 440; }
    return InventoryID.__f_EYEGLO_INV_SIDE;
  }
  static set EYEGLO_INV_SIDE(v) { InventoryID.__f_EYEGLO_INV_SIDE = v; InventoryID.__f_EYEGLO_INV_SIDE_done = true; }
  static __f_TRADER_STAN_SHOP_done = false;
  static get TRADER_STAN_SHOP() {
    if (!InventoryID.__f_TRADER_STAN_SHOP_done) { InventoryID.__f_TRADER_STAN_SHOP_done = true; InventoryID.__f_TRADER_STAN_SHOP = 441; }
    return InventoryID.__f_TRADER_STAN_SHOP;
  }
  static set TRADER_STAN_SHOP(v) { InventoryID.__f_TRADER_STAN_SHOP = v; InventoryID.__f_TRADER_STAN_SHOP_done = true; }
  static __f_MEIYERDITCH_BLACK_MARKET_done = false;
  static get MEIYERDITCH_BLACK_MARKET() {
    if (!InventoryID.__f_MEIYERDITCH_BLACK_MARKET_done) { InventoryID.__f_MEIYERDITCH_BLACK_MARKET_done = true; InventoryID.__f_MEIYERDITCH_BLACK_MARKET = 442; }
    return InventoryID.__f_MEIYERDITCH_BLACK_MARKET;
  }
  static set MEIYERDITCH_BLACK_MARKET(v) { InventoryID.__f_MEIYERDITCH_BLACK_MARKET = v; InventoryID.__f_MEIYERDITCH_BLACK_MARKET_done = true; }
  static __f_TEMPLEKNIGHT_ARMOURY1_done = false;
  static get TEMPLEKNIGHT_ARMOURY1() {
    if (!InventoryID.__f_TEMPLEKNIGHT_ARMOURY1_done) { InventoryID.__f_TEMPLEKNIGHT_ARMOURY1_done = true; InventoryID.__f_TEMPLEKNIGHT_ARMOURY1 = 443; }
    return InventoryID.__f_TEMPLEKNIGHT_ARMOURY1;
  }
  static set TEMPLEKNIGHT_ARMOURY1(v) { InventoryID.__f_TEMPLEKNIGHT_ARMOURY1 = v; InventoryID.__f_TEMPLEKNIGHT_ARMOURY1_done = true; }
  static __f_TEMPLEKNIGHT_ARMOURY2_done = false;
  static get TEMPLEKNIGHT_ARMOURY2() {
    if (!InventoryID.__f_TEMPLEKNIGHT_ARMOURY2_done) { InventoryID.__f_TEMPLEKNIGHT_ARMOURY2_done = true; InventoryID.__f_TEMPLEKNIGHT_ARMOURY2 = 444; }
    return InventoryID.__f_TEMPLEKNIGHT_ARMOURY2;
  }
  static set TEMPLEKNIGHT_ARMOURY2(v) { InventoryID.__f_TEMPLEKNIGHT_ARMOURY2 = v; InventoryID.__f_TEMPLEKNIGHT_ARMOURY2_done = true; }
  static __f_POH_COSTUME_MENU_INV_done = false;
  static get POH_COSTUME_MENU_INV() {
    if (!InventoryID.__f_POH_COSTUME_MENU_INV_done) { InventoryID.__f_POH_COSTUME_MENU_INV_done = true; InventoryID.__f_POH_COSTUME_MENU_INV = 445; }
    return InventoryID.__f_POH_COSTUME_MENU_INV;
  }
  static set POH_COSTUME_MENU_INV(v) { InventoryID.__f_POH_COSTUME_MENU_INV = v; InventoryID.__f_POH_COSTUME_MENU_INV_done = true; }
  static __f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV_done = false;
  static get POH_COSTUME_ROOM_MAGIC_WARDROBE_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV = 446; }
    return InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV;
  }
  static set POH_COSTUME_ROOM_MAGIC_WARDROBE_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV = v; InventoryID.__f_POH_COSTUME_ROOM_MAGIC_WARDROBE_INV_done = true; }
  static __f_POH_COSTUME_ROOM_ARMOUR_INV_done = false;
  static get POH_COSTUME_ROOM_ARMOUR_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV = 447; }
    return InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV;
  }
  static set POH_COSTUME_ROOM_ARMOUR_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV = v; InventoryID.__f_POH_COSTUME_ROOM_ARMOUR_INV_done = true; }
  static __f_POH_COSTUME_ROOM_AME_INV_done = false;
  static get POH_COSTUME_ROOM_AME_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_AME_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_AME_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_AME_INV = 448; }
    return InventoryID.__f_POH_COSTUME_ROOM_AME_INV;
  }
  static set POH_COSTUME_ROOM_AME_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_AME_INV = v; InventoryID.__f_POH_COSTUME_ROOM_AME_INV_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV = 449; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV = 450; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV = 451; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_done = true; }
  static __f_POH_COSTUME_ROOM_CAPES_INV_done = false;
  static get POH_COSTUME_ROOM_CAPES_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV = 452; }
    return InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV;
  }
  static set POH_COSTUME_ROOM_CAPES_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV = v; InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_done = true; }
  static __f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV_done = false;
  static get POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV = 453; }
    return InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV;
  }
  static set POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV = v; InventoryID.__f_POH_COSTUME_ROOM_HOLIDAY_ITEMS_INV_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM_done = false;
  static get SKILL_GUIDE_CARPENTRY_COSTUME_ROOM() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM = 454; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM;
  }
  static set SKILL_GUIDE_CARPENTRY_COSTUME_ROOM(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_COSTUME_ROOM_done = true; }
  static __f_ROGUESDEN_SHOP_SKILLCAPE_done = false;
  static get ROGUESDEN_SHOP_SKILLCAPE() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_done) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_done = true; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE = 455; }
    return InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE;
  }
  static set ROGUESDEN_SHOP_SKILLCAPE(v) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE = v; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_done = true; }
  static __f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_done = false;
  static get ROGUESDEN_SHOP_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_done) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED = 456; }
    return InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED;
  }
  static set ROGUESDEN_SHOP_SKILLCAPE_TRIMMED(v) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED = v; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_done = true; }
  static __f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_done = false;
  static get RANGING_GUILD_ARMOURSHOP_SKILLCAPE() {
    if (!InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_done) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_done = true; InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE = 457; }
    return InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE;
  }
  static set RANGING_GUILD_ARMOURSHOP_SKILLCAPE(v) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE = v; InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_done = true; }
  static __f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED_done = false;
  static get RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED_done) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED = 458; }
    return InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED;
  }
  static set RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED(v) { InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED = v; InventoryID.__f_RANGING_GUILD_ARMOURSHOP_SKILLCAPE_TRIMMED_done = true; }
  static __f_RUNESHOP_SKILLCAPE_done = false;
  static get RUNESHOP_SKILLCAPE() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE = 459; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE;
  }
  static set RUNESHOP_SKILLCAPE(v) { InventoryID.__f_RUNESHOP_SKILLCAPE = v; InventoryID.__f_RUNESHOP_SKILLCAPE_done = true; }
  static __f_RUNESHOP_SKILLCAPE_TRIMMED_done = false;
  static get RUNESHOP_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED = 460; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED;
  }
  static set RUNESHOP_SKILLCAPE_TRIMMED(v) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED = v; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_done = true; }
  static __f_MAGICGUILDSHOP2_SKILLCAPE_done = false;
  static get MAGICGUILDSHOP2_SKILLCAPE() {
    if (!InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_done) { InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_done = true; InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE = 461; }
    return InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE;
  }
  static set MAGICGUILDSHOP2_SKILLCAPE(v) { InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE = v; InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_done = true; }
  static __f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED_done = false;
  static get MAGICGUILDSHOP2_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED_done) { InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED = 462; }
    return InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED;
  }
  static set MAGICGUILDSHOP2_SKILLCAPE_TRIMMED(v) { InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED = v; InventoryID.__f_MAGICGUILDSHOP2_SKILLCAPE_TRIMMED_done = true; }
  static __f_RANGING_GUILD_BOWSHOP_SKILLCAPE_done = false;
  static get RANGING_GUILD_BOWSHOP_SKILLCAPE() {
    if (!InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_done) { InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_done = true; InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE = 463; }
    return InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE;
  }
  static set RANGING_GUILD_BOWSHOP_SKILLCAPE(v) { InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE = v; InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_done = true; }
  static __f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED_done = false;
  static get RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED_done) { InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED = 464; }
    return InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED;
  }
  static set RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED(v) { InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED = v; InventoryID.__f_RANGING_GUILD_BOWSHOP_SKILLCAPE_TRIMMED_done = true; }
  static __f_MYARM_SHOP_done = false;
  static get MYARM_SHOP() {
    if (!InventoryID.__f_MYARM_SHOP_done) { InventoryID.__f_MYARM_SHOP_done = true; InventoryID.__f_MYARM_SHOP = 465; }
    return InventoryID.__f_MYARM_SHOP;
  }
  static set MYARM_SHOP(v) { InventoryID.__f_MYARM_SHOP = v; InventoryID.__f_MYARM_SHOP_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_done = false;
  static get ARCHERYSHOP2_SKILLCAPE() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE = 466; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE;
  }
  static set ARCHERYSHOP2_SKILLCAPE(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = false;
  static get ARCHERYSHOP2_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED = 467; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED;
  }
  static set ARCHERYSHOP2_SKILLCAPE_TRIMMED(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = true; }
  static __f_DIANGO_HOLS_SACK_done = false;
  static get DIANGO_HOLS_SACK() {
    if (!InventoryID.__f_DIANGO_HOLS_SACK_done) { InventoryID.__f_DIANGO_HOLS_SACK_done = true; InventoryID.__f_DIANGO_HOLS_SACK = 468; }
    return InventoryID.__f_DIANGO_HOLS_SACK;
  }
  static set DIANGO_HOLS_SACK(v) { InventoryID.__f_DIANGO_HOLS_SACK = v; InventoryID.__f_DIANGO_HOLS_SACK_done = true; }
  static __f_SKILL_GUIDE_HUNTING_TRACKING_done = false;
  static get SKILL_GUIDE_HUNTING_TRACKING() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING = 469; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING;
  }
  static set SKILL_GUIDE_HUNTING_TRACKING(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING = v; InventoryID.__f_SKILL_GUIDE_HUNTING_TRACKING_done = true; }
  static __f_SKILL_GUIDE_HUNTING_BIRDS_done = false;
  static get SKILL_GUIDE_HUNTING_BIRDS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS = 470; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS;
  }
  static set SKILL_GUIDE_HUNTING_BIRDS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_BIRDS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_BUTTERFLIES_done = false;
  static get SKILL_GUIDE_HUNTING_BUTTERFLIES() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES = 471; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES;
  }
  static set SKILL_GUIDE_HUNTING_BUTTERFLIES(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES = v; InventoryID.__f_SKILL_GUIDE_HUNTING_BUTTERFLIES_done = true; }
  static __f_SKILL_GUIDE_HUNTING_DEADFALLS_done = false;
  static get SKILL_GUIDE_HUNTING_DEADFALLS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS = 472; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS;
  }
  static set SKILL_GUIDE_HUNTING_DEADFALLS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_DEADFALLS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_BOXTRAPS_done = false;
  static get SKILL_GUIDE_HUNTING_BOXTRAPS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS = 473; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS;
  }
  static set SKILL_GUIDE_HUNTING_BOXTRAPS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_BOXTRAPS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_NETTRAPS_done = false;
  static get SKILL_GUIDE_HUNTING_NETTRAPS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS = 474; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS;
  }
  static set SKILL_GUIDE_HUNTING_NETTRAPS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_NETTRAPS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_PITFALLS_done = false;
  static get SKILL_GUIDE_HUNTING_PITFALLS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS = 475; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS;
  }
  static set SKILL_GUIDE_HUNTING_PITFALLS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_PITFALLS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_FALCONRY_done = false;
  static get SKILL_GUIDE_HUNTING_FALCONRY() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY = 476; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY;
  }
  static set SKILL_GUIDE_HUNTING_FALCONRY(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY = v; InventoryID.__f_SKILL_GUIDE_HUNTING_FALCONRY_done = true; }
  static __f_SKILL_GUIDE_HUNTING_IMPBOXES_done = false;
  static get SKILL_GUIDE_HUNTING_IMPBOXES() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES = 477; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES;
  }
  static set SKILL_GUIDE_HUNTING_IMPBOXES(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES = v; InventoryID.__f_SKILL_GUIDE_HUNTING_IMPBOXES_done = true; }
  static __f_SKILL_GUIDE_HUNTING_RABBITS_done = false;
  static get SKILL_GUIDE_HUNTING_RABBITS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS = 478; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS;
  }
  static set SKILL_GUIDE_HUNTING_RABBITS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_RABBITS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_EAGLES_done = false;
  static get SKILL_GUIDE_HUNTING_EAGLES() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES = 479; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES;
  }
  static set SKILL_GUIDE_HUNTING_EAGLES(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES = v; InventoryID.__f_SKILL_GUIDE_HUNTING_EAGLES_done = true; }
  static __f_SKILL_GUIDE_HUNTING_TRAPS_done = false;
  static get SKILL_GUIDE_HUNTING_TRAPS() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS = 480; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS;
  }
  static set SKILL_GUIDE_HUNTING_TRAPS(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS = v; InventoryID.__f_SKILL_GUIDE_HUNTING_TRAPS_done = true; }
  static __f_SKILL_GUIDE_HUNTING_CLOTHING_done = false;
  static get SKILL_GUIDE_HUNTING_CLOTHING() {
    if (!InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING_done) { InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING_done = true; InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING = 481; }
    return InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING;
  }
  static set SKILL_GUIDE_HUNTING_CLOTHING(v) { InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING = v; InventoryID.__f_SKILL_GUIDE_HUNTING_CLOTHING_done = true; }
  static __f_HUNTING_CUSTOMFURSHOP_done = false;
  static get HUNTING_CUSTOMFURSHOP() {
    if (!InventoryID.__f_HUNTING_CUSTOMFURSHOP_done) { InventoryID.__f_HUNTING_CUSTOMFURSHOP_done = true; InventoryID.__f_HUNTING_CUSTOMFURSHOP = 482; }
    return InventoryID.__f_HUNTING_CUSTOMFURSHOP;
  }
  static set HUNTING_CUSTOMFURSHOP(v) { InventoryID.__f_HUNTING_CUSTOMFURSHOP = v; InventoryID.__f_HUNTING_CUSTOMFURSHOP_done = true; }
  static __f_HUNTING_SHOP_YANILLE_done = false;
  static get HUNTING_SHOP_YANILLE() {
    if (!InventoryID.__f_HUNTING_SHOP_YANILLE_done) { InventoryID.__f_HUNTING_SHOP_YANILLE_done = true; InventoryID.__f_HUNTING_SHOP_YANILLE = 483; }
    return InventoryID.__f_HUNTING_SHOP_YANILLE;
  }
  static set HUNTING_SHOP_YANILLE(v) { InventoryID.__f_HUNTING_SHOP_YANILLE = v; InventoryID.__f_HUNTING_SHOP_YANILLE_done = true; }
  static __f_HUNTING_SHOP_NARDAH_done = false;
  static get HUNTING_SHOP_NARDAH() {
    if (!InventoryID.__f_HUNTING_SHOP_NARDAH_done) { InventoryID.__f_HUNTING_SHOP_NARDAH_done = true; InventoryID.__f_HUNTING_SHOP_NARDAH = 484; }
    return InventoryID.__f_HUNTING_SHOP_NARDAH;
  }
  static set HUNTING_SHOP_NARDAH(v) { InventoryID.__f_HUNTING_SHOP_NARDAH = v; InventoryID.__f_HUNTING_SHOP_NARDAH_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV = 485; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV = 486; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV = 487; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_done = true; }
  static __f_POH_COSTUME_ROOM_CAPES_INV_PAGE2_done = false;
  static get POH_COSTUME_ROOM_CAPES_INV_PAGE2() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2_done) { InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2_done = true; InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2 = 488; }
    return InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2;
  }
  static set POH_COSTUME_ROOM_CAPES_INV_PAGE2(v) { InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2 = v; InventoryID.__f_POH_COSTUME_ROOM_CAPES_INV_PAGE2_done = true; }
  static __f_ANMA_SHOP_done = false;
  static get ANMA_SHOP() {
    if (!InventoryID.__f_ANMA_SHOP_done) { InventoryID.__f_ANMA_SHOP_done = true; InventoryID.__f_ANMA_SHOP = 489; }
    return InventoryID.__f_ANMA_SHOP;
  }
  static set ANMA_SHOP(v) { InventoryID.__f_ANMA_SHOP = v; InventoryID.__f_ANMA_SHOP_done = true; }
  static __f_BARBASSAULT_EGGINV_done = false;
  static get BARBASSAULT_EGGINV() {
    if (!InventoryID.__f_BARBASSAULT_EGGINV_done) { InventoryID.__f_BARBASSAULT_EGGINV_done = true; InventoryID.__f_BARBASSAULT_EGGINV = 490; }
    return InventoryID.__f_BARBASSAULT_EGGINV;
  }
  static set BARBASSAULT_EGGINV(v) { InventoryID.__f_BARBASSAULT_EGGINV = v; InventoryID.__f_BARBASSAULT_EGGINV_done = true; }
  static __f_CONTACT_CRAFTINGSHOP_done = false;
  static get CONTACT_CRAFTINGSHOP() {
    if (!InventoryID.__f_CONTACT_CRAFTINGSHOP_done) { InventoryID.__f_CONTACT_CRAFTINGSHOP_done = true; InventoryID.__f_CONTACT_CRAFTINGSHOP = 491; }
    return InventoryID.__f_CONTACT_CRAFTINGSHOP;
  }
  static set CONTACT_CRAFTINGSHOP(v) { InventoryID.__f_CONTACT_CRAFTINGSHOP = v; InventoryID.__f_CONTACT_CRAFTINGSHOP_done = true; }
  static __f_CONTACT_BAKERY_done = false;
  static get CONTACT_BAKERY() {
    if (!InventoryID.__f_CONTACT_BAKERY_done) { InventoryID.__f_CONTACT_BAKERY_done = true; InventoryID.__f_CONTACT_BAKERY = 492; }
    return InventoryID.__f_CONTACT_BAKERY;
  }
  static set CONTACT_BAKERY(v) { InventoryID.__f_CONTACT_BAKERY = v; InventoryID.__f_CONTACT_BAKERY_done = true; }
  static __f_CONTACT_DAGGERSHOP_done = false;
  static get CONTACT_DAGGERSHOP() {
    if (!InventoryID.__f_CONTACT_DAGGERSHOP_done) { InventoryID.__f_CONTACT_DAGGERSHOP_done = true; InventoryID.__f_CONTACT_DAGGERSHOP = 493; }
    return InventoryID.__f_CONTACT_DAGGERSHOP;
  }
  static set CONTACT_DAGGERSHOP(v) { InventoryID.__f_CONTACT_DAGGERSHOP = v; InventoryID.__f_CONTACT_DAGGERSHOP_done = true; }
  static __f_CONTACT_EMBALMER_done = false;
  static get CONTACT_EMBALMER() {
    if (!InventoryID.__f_CONTACT_EMBALMER_done) { InventoryID.__f_CONTACT_EMBALMER_done = true; InventoryID.__f_CONTACT_EMBALMER = 494; }
    return InventoryID.__f_CONTACT_EMBALMER;
  }
  static set CONTACT_EMBALMER(v) { InventoryID.__f_CONTACT_EMBALMER = v; InventoryID.__f_CONTACT_EMBALMER_done = true; }
  static __f_SOPHANEM_CLOTH_STORE_UPDATED_done = false;
  static get SOPHANEM_CLOTH_STORE_UPDATED() {
    if (!InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED_done) { InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED_done = true; InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED = 495; }
    return InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED;
  }
  static set SOPHANEM_CLOTH_STORE_UPDATED(v) { InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED = v; InventoryID.__f_SOPHANEM_CLOTH_STORE_UPDATED_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK = 496; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1_INV_CHECK_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK = 497; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_1A_INV_CHECK_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK = 498; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2_INV_CHECK_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK = 499; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_2A_INV_CHECK_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK = 500; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3_INV_CHECK_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK = 501; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_3A_INV_CHECK_done = true; }
  static __f_FRISB_N_SHOP_done = false;
  static get FRISB_N_SHOP() {
    if (!InventoryID.__f_FRISB_N_SHOP_done) { InventoryID.__f_FRISB_N_SHOP_done = true; InventoryID.__f_FRISB_N_SHOP = 502; }
    return InventoryID.__f_FRISB_N_SHOP;
  }
  static set FRISB_N_SHOP(v) { InventoryID.__f_FRISB_N_SHOP = v; InventoryID.__f_FRISB_N_SHOP_done = true; }
  static __f_FRISD_FISHMONGER_done = false;
  static get FRISD_FISHMONGER() {
    if (!InventoryID.__f_FRISD_FISHMONGER_done) { InventoryID.__f_FRISD_FISHMONGER_done = true; InventoryID.__f_FRISD_FISHMONGER = 503; }
    return InventoryID.__f_FRISD_FISHMONGER;
  }
  static set FRISD_FISHMONGER(v) { InventoryID.__f_FRISD_FISHMONGER = v; InventoryID.__f_FRISD_FISHMONGER_done = true; }
  static __f_FRISD_COOK_done = false;
  static get FRISD_COOK() {
    if (!InventoryID.__f_FRISD_COOK_done) { InventoryID.__f_FRISD_COOK_done = true; InventoryID.__f_FRISD_COOK = 504; }
    return InventoryID.__f_FRISD_COOK;
  }
  static set FRISD_COOK(v) { InventoryID.__f_FRISD_COOK = v; InventoryID.__f_FRISD_COOK_done = true; }
  static __f_FRISD_ARMOURSHOP_done = false;
  static get FRISD_ARMOURSHOP() {
    if (!InventoryID.__f_FRISD_ARMOURSHOP_done) { InventoryID.__f_FRISD_ARMOURSHOP_done = true; InventoryID.__f_FRISD_ARMOURSHOP = 505; }
    return InventoryID.__f_FRISD_ARMOURSHOP;
  }
  static set FRISD_ARMOURSHOP(v) { InventoryID.__f_FRISD_ARMOURSHOP = v; InventoryID.__f_FRISD_ARMOURSHOP_done = true; }
  static __f_FRISD_WEAPONSHOP_done = false;
  static get FRISD_WEAPONSHOP() {
    if (!InventoryID.__f_FRISD_WEAPONSHOP_done) { InventoryID.__f_FRISD_WEAPONSHOP_done = true; InventoryID.__f_FRISD_WEAPONSHOP = 506; }
    return InventoryID.__f_FRISD_WEAPONSHOP;
  }
  static set FRISD_WEAPONSHOP(v) { InventoryID.__f_FRISD_WEAPONSHOP = v; InventoryID.__f_FRISD_WEAPONSHOP_done = true; }
  static __f_FRISD_ORESHOP_done = false;
  static get FRISD_ORESHOP() {
    if (!InventoryID.__f_FRISD_ORESHOP_done) { InventoryID.__f_FRISD_ORESHOP_done = true; InventoryID.__f_FRISD_ORESHOP = 507; }
    return InventoryID.__f_FRISD_ORESHOP;
  }
  static set FRISD_ORESHOP(v) { InventoryID.__f_FRISD_ORESHOP = v; InventoryID.__f_FRISD_ORESHOP_done = true; }
  static __f_FRISD_YAK_CONTRABAND_done = false;
  static get FRISD_YAK_CONTRABAND() {
    if (!InventoryID.__f_FRISD_YAK_CONTRABAND_done) { InventoryID.__f_FRISD_YAK_CONTRABAND_done = true; InventoryID.__f_FRISD_YAK_CONTRABAND = 508; }
    return InventoryID.__f_FRISD_YAK_CONTRABAND;
  }
  static set FRISD_YAK_CONTRABAND(v) { InventoryID.__f_FRISD_YAK_CONTRABAND = v; InventoryID.__f_FRISD_YAK_CONTRABAND_done = true; }
  static __f_TTREK_FOLLOWER_INV_done = false;
  static get TTREK_FOLLOWER_INV() {
    if (!InventoryID.__f_TTREK_FOLLOWER_INV_done) { InventoryID.__f_TTREK_FOLLOWER_INV_done = true; InventoryID.__f_TTREK_FOLLOWER_INV = 509; }
    return InventoryID.__f_TTREK_FOLLOWER_INV;
  }
  static set TTREK_FOLLOWER_INV(v) { InventoryID.__f_TTREK_FOLLOWER_INV = v; InventoryID.__f_TTREK_FOLLOWER_INV_done = true; }
  static __f_DORGESH_FOOD_SOLD_done = false;
  static get DORGESH_FOOD_SOLD() {
    if (!InventoryID.__f_DORGESH_FOOD_SOLD_done) { InventoryID.__f_DORGESH_FOOD_SOLD_done = true; InventoryID.__f_DORGESH_FOOD_SOLD = 510; }
    return InventoryID.__f_DORGESH_FOOD_SOLD;
  }
  static set DORGESH_FOOD_SOLD(v) { InventoryID.__f_DORGESH_FOOD_SOLD = v; InventoryID.__f_DORGESH_FOOD_SOLD_done = true; }
  static __f_DORGESH_LAMP_SHOP_done = false;
  static get DORGESH_LAMP_SHOP() {
    if (!InventoryID.__f_DORGESH_LAMP_SHOP_done) { InventoryID.__f_DORGESH_LAMP_SHOP_done = true; InventoryID.__f_DORGESH_LAMP_SHOP = 511; }
    return InventoryID.__f_DORGESH_LAMP_SHOP;
  }
  static set DORGESH_LAMP_SHOP(v) { InventoryID.__f_DORGESH_LAMP_SHOP = v; InventoryID.__f_DORGESH_LAMP_SHOP_done = true; }
  static __f_DORGESH_LEATHER_SHOP_done = false;
  static get DORGESH_LEATHER_SHOP() {
    if (!InventoryID.__f_DORGESH_LEATHER_SHOP_done) { InventoryID.__f_DORGESH_LEATHER_SHOP_done = true; InventoryID.__f_DORGESH_LEATHER_SHOP = 512; }
    return InventoryID.__f_DORGESH_LEATHER_SHOP;
  }
  static set DORGESH_LEATHER_SHOP(v) { InventoryID.__f_DORGESH_LEATHER_SHOP = v; InventoryID.__f_DORGESH_LEATHER_SHOP_done = true; }
  static __f_DORGESH_GENERAL_STORE_done = false;
  static get DORGESH_GENERAL_STORE() {
    if (!InventoryID.__f_DORGESH_GENERAL_STORE_done) { InventoryID.__f_DORGESH_GENERAL_STORE_done = true; InventoryID.__f_DORGESH_GENERAL_STORE = 513; }
    return InventoryID.__f_DORGESH_GENERAL_STORE;
  }
  static set DORGESH_GENERAL_STORE(v) { InventoryID.__f_DORGESH_GENERAL_STORE = v; InventoryID.__f_DORGESH_GENERAL_STORE_done = true; }
  static __f_DREAM_BANK_INVENTORY_done = false;
  static get DREAM_BANK_INVENTORY() {
    if (!InventoryID.__f_DREAM_BANK_INVENTORY_done) { InventoryID.__f_DREAM_BANK_INVENTORY_done = true; InventoryID.__f_DREAM_BANK_INVENTORY = 514; }
    return InventoryID.__f_DREAM_BANK_INVENTORY;
  }
  static set DREAM_BANK_INVENTORY(v) { InventoryID.__f_DREAM_BANK_INVENTORY = v; InventoryID.__f_DREAM_BANK_INVENTORY_done = true; }
  static __f_DREAM_CRATE_INVENTORY_done = false;
  static get DREAM_CRATE_INVENTORY() {
    if (!InventoryID.__f_DREAM_CRATE_INVENTORY_done) { InventoryID.__f_DREAM_CRATE_INVENTORY_done = true; InventoryID.__f_DREAM_CRATE_INVENTORY = 515; }
    return InventoryID.__f_DREAM_CRATE_INVENTORY;
  }
  static set DREAM_CRATE_INVENTORY(v) { InventoryID.__f_DREAM_CRATE_INVENTORY = v; InventoryID.__f_DREAM_CRATE_INVENTORY_done = true; }
  static __f_LOOTING_BAG_done = false;
  static get LOOTING_BAG() {
    if (!InventoryID.__f_LOOTING_BAG_done) { InventoryID.__f_LOOTING_BAG_done = true; InventoryID.__f_LOOTING_BAG = 516; }
    return InventoryID.__f_LOOTING_BAG;
  }
  static set LOOTING_BAG(v) { InventoryID.__f_LOOTING_BAG = v; InventoryID.__f_LOOTING_BAG_done = true; }
  static __f_POH_MENAGERIE_PETS_done = false;
  static get POH_MENAGERIE_PETS() {
    if (!InventoryID.__f_POH_MENAGERIE_PETS_done) { InventoryID.__f_POH_MENAGERIE_PETS_done = true; InventoryID.__f_POH_MENAGERIE_PETS = 517; }
    return InventoryID.__f_POH_MENAGERIE_PETS;
  }
  static set POH_MENAGERIE_PETS(v) { InventoryID.__f_POH_MENAGERIE_PETS = v; InventoryID.__f_POH_MENAGERIE_PETS_done = true; }
  static __f_TRADINGPOST_SELL_0_done = false;
  static get TRADINGPOST_SELL_0() {
    if (!InventoryID.__f_TRADINGPOST_SELL_0_done) { InventoryID.__f_TRADINGPOST_SELL_0_done = true; InventoryID.__f_TRADINGPOST_SELL_0 = 518; }
    return InventoryID.__f_TRADINGPOST_SELL_0;
  }
  static set TRADINGPOST_SELL_0(v) { InventoryID.__f_TRADINGPOST_SELL_0 = v; InventoryID.__f_TRADINGPOST_SELL_0_done = true; }
  static __f_TRADINGPOST_SELL_1_done = false;
  static get TRADINGPOST_SELL_1() {
    if (!InventoryID.__f_TRADINGPOST_SELL_1_done) { InventoryID.__f_TRADINGPOST_SELL_1_done = true; InventoryID.__f_TRADINGPOST_SELL_1 = 519; }
    return InventoryID.__f_TRADINGPOST_SELL_1;
  }
  static set TRADINGPOST_SELL_1(v) { InventoryID.__f_TRADINGPOST_SELL_1 = v; InventoryID.__f_TRADINGPOST_SELL_1_done = true; }
  static __f_TRADINGPOST_SELL_2_done = false;
  static get TRADINGPOST_SELL_2() {
    if (!InventoryID.__f_TRADINGPOST_SELL_2_done) { InventoryID.__f_TRADINGPOST_SELL_2_done = true; InventoryID.__f_TRADINGPOST_SELL_2 = 520; }
    return InventoryID.__f_TRADINGPOST_SELL_2;
  }
  static set TRADINGPOST_SELL_2(v) { InventoryID.__f_TRADINGPOST_SELL_2 = v; InventoryID.__f_TRADINGPOST_SELL_2_done = true; }
  static __f_TRADINGPOST_SELL_3_done = false;
  static get TRADINGPOST_SELL_3() {
    if (!InventoryID.__f_TRADINGPOST_SELL_3_done) { InventoryID.__f_TRADINGPOST_SELL_3_done = true; InventoryID.__f_TRADINGPOST_SELL_3 = 521; }
    return InventoryID.__f_TRADINGPOST_SELL_3;
  }
  static set TRADINGPOST_SELL_3(v) { InventoryID.__f_TRADINGPOST_SELL_3 = v; InventoryID.__f_TRADINGPOST_SELL_3_done = true; }
  static __f_TRADINGPOST_SELL_4_done = false;
  static get TRADINGPOST_SELL_4() {
    if (!InventoryID.__f_TRADINGPOST_SELL_4_done) { InventoryID.__f_TRADINGPOST_SELL_4_done = true; InventoryID.__f_TRADINGPOST_SELL_4 = 522; }
    return InventoryID.__f_TRADINGPOST_SELL_4;
  }
  static set TRADINGPOST_SELL_4(v) { InventoryID.__f_TRADINGPOST_SELL_4 = v; InventoryID.__f_TRADINGPOST_SELL_4_done = true; }
  static __f_TRADINGPOST_SELL_5_done = false;
  static get TRADINGPOST_SELL_5() {
    if (!InventoryID.__f_TRADINGPOST_SELL_5_done) { InventoryID.__f_TRADINGPOST_SELL_5_done = true; InventoryID.__f_TRADINGPOST_SELL_5 = 523; }
    return InventoryID.__f_TRADINGPOST_SELL_5;
  }
  static set TRADINGPOST_SELL_5(v) { InventoryID.__f_TRADINGPOST_SELL_5 = v; InventoryID.__f_TRADINGPOST_SELL_5_done = true; }
  static __f_TRADINGPOST_DISPLAY_done = false;
  static get TRADINGPOST_DISPLAY() {
    if (!InventoryID.__f_TRADINGPOST_DISPLAY_done) { InventoryID.__f_TRADINGPOST_DISPLAY_done = true; InventoryID.__f_TRADINGPOST_DISPLAY = 524; }
    return InventoryID.__f_TRADINGPOST_DISPLAY;
  }
  static set TRADINGPOST_DISPLAY(v) { InventoryID.__f_TRADINGPOST_DISPLAY = v; InventoryID.__f_TRADINGPOST_DISPLAY_done = true; }
  static __f_GRAVESTONE_done = false;
  static get GRAVESTONE() {
    if (!InventoryID.__f_GRAVESTONE_done) { InventoryID.__f_GRAVESTONE_done = true; InventoryID.__f_GRAVESTONE = 525; }
    return InventoryID.__f_GRAVESTONE;
  }
  static set GRAVESTONE(v) { InventoryID.__f_GRAVESTONE = v; InventoryID.__f_GRAVESTONE_done = true; }
  static __f_GE_OFFER_0_done = false;
  static get GE_OFFER_0() {
    if (!InventoryID.__f_GE_OFFER_0_done) { InventoryID.__f_GE_OFFER_0_done = true; InventoryID.__f_GE_OFFER_0 = 526; }
    return InventoryID.__f_GE_OFFER_0;
  }
  static set GE_OFFER_0(v) { InventoryID.__f_GE_OFFER_0 = v; InventoryID.__f_GE_OFFER_0_done = true; }
  static __f_GE_OFFER_1_done = false;
  static get GE_OFFER_1() {
    if (!InventoryID.__f_GE_OFFER_1_done) { InventoryID.__f_GE_OFFER_1_done = true; InventoryID.__f_GE_OFFER_1 = 527; }
    return InventoryID.__f_GE_OFFER_1;
  }
  static set GE_OFFER_1(v) { InventoryID.__f_GE_OFFER_1 = v; InventoryID.__f_GE_OFFER_1_done = true; }
  static __f_GE_OFFER_2_done = false;
  static get GE_OFFER_2() {
    if (!InventoryID.__f_GE_OFFER_2_done) { InventoryID.__f_GE_OFFER_2_done = true; InventoryID.__f_GE_OFFER_2 = 528; }
    return InventoryID.__f_GE_OFFER_2;
  }
  static set GE_OFFER_2(v) { InventoryID.__f_GE_OFFER_2 = v; InventoryID.__f_GE_OFFER_2_done = true; }
  static __f_GE_OFFER_3_done = false;
  static get GE_OFFER_3() {
    if (!InventoryID.__f_GE_OFFER_3_done) { InventoryID.__f_GE_OFFER_3_done = true; InventoryID.__f_GE_OFFER_3 = 529; }
    return InventoryID.__f_GE_OFFER_3;
  }
  static set GE_OFFER_3(v) { InventoryID.__f_GE_OFFER_3 = v; InventoryID.__f_GE_OFFER_3_done = true; }
  static __f_GE_OFFER_4_done = false;
  static get GE_OFFER_4() {
    if (!InventoryID.__f_GE_OFFER_4_done) { InventoryID.__f_GE_OFFER_4_done = true; InventoryID.__f_GE_OFFER_4 = 530; }
    return InventoryID.__f_GE_OFFER_4;
  }
  static set GE_OFFER_4(v) { InventoryID.__f_GE_OFFER_4 = v; InventoryID.__f_GE_OFFER_4_done = true; }
  static __f_GE_OFFER_5_done = false;
  static get GE_OFFER_5() {
    if (!InventoryID.__f_GE_OFFER_5_done) { InventoryID.__f_GE_OFFER_5_done = true; InventoryID.__f_GE_OFFER_5 = 531; }
    return InventoryID.__f_GE_OFFER_5;
  }
  static set GE_OFFER_5(v) { InventoryID.__f_GE_OFFER_5 = v; InventoryID.__f_GE_OFFER_5_done = true; }
  static __f_MICROT_DROPBOX_done = false;
  static get MICROT_DROPBOX() {
    if (!InventoryID.__f_MICROT_DROPBOX_done) { InventoryID.__f_MICROT_DROPBOX_done = true; InventoryID.__f_MICROT_DROPBOX = 532; }
    return InventoryID.__f_MICROT_DROPBOX;
  }
  static set MICROT_DROPBOX(v) { InventoryID.__f_MICROT_DROPBOX = v; InventoryID.__f_MICROT_DROPBOX_done = true; }
  static __f_MICROT_DELBOX_done = false;
  static get MICROT_DELBOX() {
    if (!InventoryID.__f_MICROT_DELBOX_done) { InventoryID.__f_MICROT_DELBOX_done = true; InventoryID.__f_MICROT_DELBOX = 533; }
    return InventoryID.__f_MICROT_DELBOX;
  }
  static set MICROT_DELBOX(v) { InventoryID.__f_MICROT_DELBOX = v; InventoryID.__f_MICROT_DELBOX_done = true; }
  static __f_BONDS_ESCROW_done = false;
  static get BONDS_ESCROW() {
    if (!InventoryID.__f_BONDS_ESCROW_done) { InventoryID.__f_BONDS_ESCROW_done = true; InventoryID.__f_BONDS_ESCROW = 534; }
    return InventoryID.__f_BONDS_ESCROW;
  }
  static set BONDS_ESCROW(v) { InventoryID.__f_BONDS_ESCROW = v; InventoryID.__f_BONDS_ESCROW_done = true; }
  static __f_BONDS_REDEEM_DUMMY_done = false;
  static get BONDS_REDEEM_DUMMY() {
    if (!InventoryID.__f_BONDS_REDEEM_DUMMY_done) { InventoryID.__f_BONDS_REDEEM_DUMMY_done = true; InventoryID.__f_BONDS_REDEEM_DUMMY = 535; }
    return InventoryID.__f_BONDS_REDEEM_DUMMY;
  }
  static set BONDS_REDEEM_DUMMY(v) { InventoryID.__f_BONDS_REDEEM_DUMMY = v; InventoryID.__f_BONDS_REDEEM_DUMMY_done = true; }
  static __f_BONDS_POUCH_done = false;
  static get BONDS_POUCH() {
    if (!InventoryID.__f_BONDS_POUCH_done) { InventoryID.__f_BONDS_POUCH_done = true; InventoryID.__f_BONDS_POUCH = 536; }
    return InventoryID.__f_BONDS_POUCH;
  }
  static set BONDS_POUCH(v) { InventoryID.__f_BONDS_POUCH = v; InventoryID.__f_BONDS_POUCH_done = true; }
  static __f_GE_OFFER_6_done = false;
  static get GE_OFFER_6() {
    if (!InventoryID.__f_GE_OFFER_6_done) { InventoryID.__f_GE_OFFER_6_done = true; InventoryID.__f_GE_OFFER_6 = 537; }
    return InventoryID.__f_GE_OFFER_6;
  }
  static set GE_OFFER_6(v) { InventoryID.__f_GE_OFFER_6 = v; InventoryID.__f_GE_OFFER_6_done = true; }
  static __f_GE_OFFER_7_done = false;
  static get GE_OFFER_7() {
    if (!InventoryID.__f_GE_OFFER_7_done) { InventoryID.__f_GE_OFFER_7_done = true; InventoryID.__f_GE_OFFER_7 = 538; }
    return InventoryID.__f_GE_OFFER_7;
  }
  static set GE_OFFER_7(v) { InventoryID.__f_GE_OFFER_7 = v; InventoryID.__f_GE_OFFER_7_done = true; }
  static __f_GE_COLLECT_6_done = false;
  static get GE_COLLECT_6() {
    if (!InventoryID.__f_GE_COLLECT_6_done) { InventoryID.__f_GE_COLLECT_6_done = true; InventoryID.__f_GE_COLLECT_6 = 539; }
    return InventoryID.__f_GE_COLLECT_6;
  }
  static set GE_COLLECT_6(v) { InventoryID.__f_GE_COLLECT_6 = v; InventoryID.__f_GE_COLLECT_6_done = true; }
  static __f_GE_COLLECT_7_done = false;
  static get GE_COLLECT_7() {
    if (!InventoryID.__f_GE_COLLECT_7_done) { InventoryID.__f_GE_COLLECT_7_done = true; InventoryID.__f_GE_COLLECT_7 = 540; }
    return InventoryID.__f_GE_COLLECT_7;
  }
  static set GE_COLLECT_7(v) { InventoryID.__f_GE_COLLECT_7 = v; InventoryID.__f_GE_COLLECT_7_done = true; }
  static __f_DUELDISPLAY_DUMMY_done = false;
  static get DUELDISPLAY_DUMMY() {
    if (!InventoryID.__f_DUELDISPLAY_DUMMY_done) { InventoryID.__f_DUELDISPLAY_DUMMY_done = true; InventoryID.__f_DUELDISPLAY_DUMMY = 541; }
    return InventoryID.__f_DUELDISPLAY_DUMMY;
  }
  static set DUELDISPLAY_DUMMY(v) { InventoryID.__f_DUELDISPLAY_DUMMY = v; InventoryID.__f_DUELDISPLAY_DUMMY_done = true; }
  static __f_DEADMAN_AXESHOP_done = false;
  static get DEADMAN_AXESHOP() {
    if (!InventoryID.__f_DEADMAN_AXESHOP_done) { InventoryID.__f_DEADMAN_AXESHOP_done = true; InventoryID.__f_DEADMAN_AXESHOP = 542; }
    return InventoryID.__f_DEADMAN_AXESHOP;
  }
  static set DEADMAN_AXESHOP(v) { InventoryID.__f_DEADMAN_AXESHOP = v; InventoryID.__f_DEADMAN_AXESHOP_done = true; }
  static __f_DEADMAN_SCIMITARSHOP_done = false;
  static get DEADMAN_SCIMITARSHOP() {
    if (!InventoryID.__f_DEADMAN_SCIMITARSHOP_done) { InventoryID.__f_DEADMAN_SCIMITARSHOP_done = true; InventoryID.__f_DEADMAN_SCIMITARSHOP = 543; }
    return InventoryID.__f_DEADMAN_SCIMITARSHOP;
  }
  static set DEADMAN_SCIMITARSHOP(v) { InventoryID.__f_DEADMAN_SCIMITARSHOP = v; InventoryID.__f_DEADMAN_SCIMITARSHOP_done = true; }
  static __f_DEADMAN_CRAFTINGSHOP2_done = false;
  static get DEADMAN_CRAFTINGSHOP2() {
    if (!InventoryID.__f_DEADMAN_CRAFTINGSHOP2_done) { InventoryID.__f_DEADMAN_CRAFTINGSHOP2_done = true; InventoryID.__f_DEADMAN_CRAFTINGSHOP2 = 544; }
    return InventoryID.__f_DEADMAN_CRAFTINGSHOP2;
  }
  static set DEADMAN_CRAFTINGSHOP2(v) { InventoryID.__f_DEADMAN_CRAFTINGSHOP2 = v; InventoryID.__f_DEADMAN_CRAFTINGSHOP2_done = true; }
  static __f_DEADMAN_LEGSSHOP_done = false;
  static get DEADMAN_LEGSSHOP() {
    if (!InventoryID.__f_DEADMAN_LEGSSHOP_done) { InventoryID.__f_DEADMAN_LEGSSHOP_done = true; InventoryID.__f_DEADMAN_LEGSSHOP = 545; }
    return InventoryID.__f_DEADMAN_LEGSSHOP;
  }
  static set DEADMAN_LEGSSHOP(v) { InventoryID.__f_DEADMAN_LEGSSHOP = v; InventoryID.__f_DEADMAN_LEGSSHOP_done = true; }
  static __f_DEADMAN_SWORDSHOP_done = false;
  static get DEADMAN_SWORDSHOP() {
    if (!InventoryID.__f_DEADMAN_SWORDSHOP_done) { InventoryID.__f_DEADMAN_SWORDSHOP_done = true; InventoryID.__f_DEADMAN_SWORDSHOP = 546; }
    return InventoryID.__f_DEADMAN_SWORDSHOP;
  }
  static set DEADMAN_SWORDSHOP(v) { InventoryID.__f_DEADMAN_SWORDSHOP = v; InventoryID.__f_DEADMAN_SWORDSHOP_done = true; }
  static __f_DEADMAN_ARMOURSHOP_done = false;
  static get DEADMAN_ARMOURSHOP() {
    if (!InventoryID.__f_DEADMAN_ARMOURSHOP_done) { InventoryID.__f_DEADMAN_ARMOURSHOP_done = true; InventoryID.__f_DEADMAN_ARMOURSHOP = 547; }
    return InventoryID.__f_DEADMAN_ARMOURSHOP;
  }
  static set DEADMAN_ARMOURSHOP(v) { InventoryID.__f_DEADMAN_ARMOURSHOP = v; InventoryID.__f_DEADMAN_ARMOURSHOP_done = true; }
  static __f_DEADMAN_ARCHERYSHOP_done = false;
  static get DEADMAN_ARCHERYSHOP() {
    if (!InventoryID.__f_DEADMAN_ARCHERYSHOP_done) { InventoryID.__f_DEADMAN_ARCHERYSHOP_done = true; InventoryID.__f_DEADMAN_ARCHERYSHOP = 548; }
    return InventoryID.__f_DEADMAN_ARCHERYSHOP;
  }
  static set DEADMAN_ARCHERYSHOP(v) { InventoryID.__f_DEADMAN_ARCHERYSHOP = v; InventoryID.__f_DEADMAN_ARCHERYSHOP_done = true; }
  static __f_DEADMAN_SKIRTSHOP_done = false;
  static get DEADMAN_SKIRTSHOP() {
    if (!InventoryID.__f_DEADMAN_SKIRTSHOP_done) { InventoryID.__f_DEADMAN_SKIRTSHOP_done = true; InventoryID.__f_DEADMAN_SKIRTSHOP = 549; }
    return InventoryID.__f_DEADMAN_SKIRTSHOP;
  }
  static set DEADMAN_SKIRTSHOP(v) { InventoryID.__f_DEADMAN_SKIRTSHOP = v; InventoryID.__f_DEADMAN_SKIRTSHOP_done = true; }
  static __f_DEADMAN_FISHINGSHOP_done = false;
  static get DEADMAN_FISHINGSHOP() {
    if (!InventoryID.__f_DEADMAN_FISHINGSHOP_done) { InventoryID.__f_DEADMAN_FISHINGSHOP_done = true; InventoryID.__f_DEADMAN_FISHINGSHOP = 550; }
    return InventoryID.__f_DEADMAN_FISHINGSHOP;
  }
  static set DEADMAN_FISHINGSHOP(v) { InventoryID.__f_DEADMAN_FISHINGSHOP = v; InventoryID.__f_DEADMAN_FISHINGSHOP_done = true; }
  static __f_DEADMAN_MEMBERSTAFFSHOP_done = false;
  static get DEADMAN_MEMBERSTAFFSHOP() {
    if (!InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP_done) { InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP_done = true; InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP = 551; }
    return InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP;
  }
  static set DEADMAN_MEMBERSTAFFSHOP(v) { InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP = v; InventoryID.__f_DEADMAN_MEMBERSTAFFSHOP_done = true; }
  static __f_DEADMAN_HELMETSHOP_done = false;
  static get DEADMAN_HELMETSHOP() {
    if (!InventoryID.__f_DEADMAN_HELMETSHOP_done) { InventoryID.__f_DEADMAN_HELMETSHOP_done = true; InventoryID.__f_DEADMAN_HELMETSHOP = 552; }
    return InventoryID.__f_DEADMAN_HELMETSHOP;
  }
  static set DEADMAN_HELMETSHOP(v) { InventoryID.__f_DEADMAN_HELMETSHOP = v; InventoryID.__f_DEADMAN_HELMETSHOP_done = true; }
  static __f_DEADMANLOSE_done = false;
  static get DEADMANLOSE() {
    if (!InventoryID.__f_DEADMANLOSE_done) { InventoryID.__f_DEADMANLOSE_done = true; InventoryID.__f_DEADMANLOSE = 553; }
    return InventoryID.__f_DEADMANLOSE;
  }
  static set DEADMANLOSE(v) { InventoryID.__f_DEADMANLOSE = v; InventoryID.__f_DEADMANLOSE_done = true; }
  static __f_DEADMANLOSE_DUMMY_done = false;
  static get DEADMANLOSE_DUMMY() {
    if (!InventoryID.__f_DEADMANLOSE_DUMMY_done) { InventoryID.__f_DEADMANLOSE_DUMMY_done = true; InventoryID.__f_DEADMANLOSE_DUMMY = 554; }
    return InventoryID.__f_DEADMANLOSE_DUMMY;
  }
  static set DEADMANLOSE_DUMMY(v) { InventoryID.__f_DEADMANLOSE_DUMMY = v; InventoryID.__f_DEADMANLOSE_DUMMY_done = true; }
  static __f_DEADMANPROTECT_done = false;
  static get DEADMANPROTECT() {
    if (!InventoryID.__f_DEADMANPROTECT_done) { InventoryID.__f_DEADMANPROTECT_done = true; InventoryID.__f_DEADMANPROTECT = 555; }
    return InventoryID.__f_DEADMANPROTECT;
  }
  static set DEADMANPROTECT(v) { InventoryID.__f_DEADMANPROTECT = v; InventoryID.__f_DEADMANPROTECT_done = true; }
  static __f_DEADMANCERT_done = false;
  static get DEADMANCERT() {
    if (!InventoryID.__f_DEADMANCERT_done) { InventoryID.__f_DEADMANCERT_done = true; InventoryID.__f_DEADMANCERT = 556; }
    return InventoryID.__f_DEADMANCERT;
  }
  static set DEADMANCERT(v) { InventoryID.__f_DEADMANCERT = v; InventoryID.__f_DEADMANCERT_done = true; }
  static __f_DEADMANKEY_done = false;
  static get DEADMANKEY() {
    if (!InventoryID.__f_DEADMANKEY_done) { InventoryID.__f_DEADMANKEY_done = true; InventoryID.__f_DEADMANKEY = 557; }
    return InventoryID.__f_DEADMANKEY;
  }
  static set DEADMANKEY(v) { InventoryID.__f_DEADMANKEY = v; InventoryID.__f_DEADMANKEY_done = true; }
  static __f_DEADMAN_LOOT_INV0_done = false;
  static get DEADMAN_LOOT_INV0() {
    if (!InventoryID.__f_DEADMAN_LOOT_INV0_done) { InventoryID.__f_DEADMAN_LOOT_INV0_done = true; InventoryID.__f_DEADMAN_LOOT_INV0 = 558; }
    return InventoryID.__f_DEADMAN_LOOT_INV0;
  }
  static set DEADMAN_LOOT_INV0(v) { InventoryID.__f_DEADMAN_LOOT_INV0 = v; InventoryID.__f_DEADMAN_LOOT_INV0_done = true; }
  static __f_DEADMAN_LOOT_INV1_done = false;
  static get DEADMAN_LOOT_INV1() {
    if (!InventoryID.__f_DEADMAN_LOOT_INV1_done) { InventoryID.__f_DEADMAN_LOOT_INV1_done = true; InventoryID.__f_DEADMAN_LOOT_INV1 = 559; }
    return InventoryID.__f_DEADMAN_LOOT_INV1;
  }
  static set DEADMAN_LOOT_INV1(v) { InventoryID.__f_DEADMAN_LOOT_INV1 = v; InventoryID.__f_DEADMAN_LOOT_INV1_done = true; }
  static __f_DEADMAN_LOOT_INV2_done = false;
  static get DEADMAN_LOOT_INV2() {
    if (!InventoryID.__f_DEADMAN_LOOT_INV2_done) { InventoryID.__f_DEADMAN_LOOT_INV2_done = true; InventoryID.__f_DEADMAN_LOOT_INV2 = 560; }
    return InventoryID.__f_DEADMAN_LOOT_INV2;
  }
  static set DEADMAN_LOOT_INV2(v) { InventoryID.__f_DEADMAN_LOOT_INV2 = v; InventoryID.__f_DEADMAN_LOOT_INV2_done = true; }
  static __f_DEADMAN_LOOT_INV3_done = false;
  static get DEADMAN_LOOT_INV3() {
    if (!InventoryID.__f_DEADMAN_LOOT_INV3_done) { InventoryID.__f_DEADMAN_LOOT_INV3_done = true; InventoryID.__f_DEADMAN_LOOT_INV3 = 561; }
    return InventoryID.__f_DEADMAN_LOOT_INV3;
  }
  static set DEADMAN_LOOT_INV3(v) { InventoryID.__f_DEADMAN_LOOT_INV3 = v; InventoryID.__f_DEADMAN_LOOT_INV3_done = true; }
  static __f_DEADMAN_LOOT_INV4_done = false;
  static get DEADMAN_LOOT_INV4() {
    if (!InventoryID.__f_DEADMAN_LOOT_INV4_done) { InventoryID.__f_DEADMAN_LOOT_INV4_done = true; InventoryID.__f_DEADMAN_LOOT_INV4 = 562; }
    return InventoryID.__f_DEADMAN_LOOT_INV4;
  }
  static set DEADMAN_LOOT_INV4(v) { InventoryID.__f_DEADMAN_LOOT_INV4 = v; InventoryID.__f_DEADMAN_LOOT_INV4_done = true; }
  static __f_DEADMAN_SAFEBOX_done = false;
  static get DEADMAN_SAFEBOX() {
    if (!InventoryID.__f_DEADMAN_SAFEBOX_done) { InventoryID.__f_DEADMAN_SAFEBOX_done = true; InventoryID.__f_DEADMAN_SAFEBOX = 563; }
    return InventoryID.__f_DEADMAN_SAFEBOX;
  }
  static set DEADMAN_SAFEBOX(v) { InventoryID.__f_DEADMAN_SAFEBOX = v; InventoryID.__f_DEADMAN_SAFEBOX_done = true; }
  static __f_DEADMAN_SAFEBOX_SPLIT_done = false;
  static get DEADMAN_SAFEBOX_SPLIT() {
    if (!InventoryID.__f_DEADMAN_SAFEBOX_SPLIT_done) { InventoryID.__f_DEADMAN_SAFEBOX_SPLIT_done = true; InventoryID.__f_DEADMAN_SAFEBOX_SPLIT = 564; }
    return InventoryID.__f_DEADMAN_SAFEBOX_SPLIT;
  }
  static set DEADMAN_SAFEBOX_SPLIT(v) { InventoryID.__f_DEADMAN_SAFEBOX_SPLIT = v; InventoryID.__f_DEADMAN_SAFEBOX_SPLIT_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_0_done = false;
  static get PISCARILIUS_FISH_TRADER_0() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_0_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_0 = 565; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_0;
  }
  static set PISCARILIUS_FISH_TRADER_0(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0 = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_0_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_250_done = false;
  static get PISCARILIUS_FISH_TRADER_250() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_250_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_250 = 566; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_250;
  }
  static set PISCARILIUS_FISH_TRADER_250(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250 = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_250_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_500_done = false;
  static get PISCARILIUS_FISH_TRADER_500() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_500_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_500 = 567; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_500;
  }
  static set PISCARILIUS_FISH_TRADER_500(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500 = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_500_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_750_done = false;
  static get PISCARILIUS_FISH_TRADER_750() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_750_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_750 = 568; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_750;
  }
  static set PISCARILIUS_FISH_TRADER_750(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750 = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_750_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_1000_done = false;
  static get PISCARILIUS_FISH_TRADER_1000() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000 = 569; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_1000;
  }
  static set PISCARILIUS_FISH_TRADER_1000(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000 = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_done = true; }
  static __f_PISCARILIUS_FISHING_SUPPLIES_done = false;
  static get PISCARILIUS_FISHING_SUPPLIES() {
    if (!InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES_done) { InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES_done = true; InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES = 570; }
    return InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES;
  }
  static set PISCARILIUS_FISHING_SUPPLIES(v) { InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES = v; InventoryID.__f_PISCARILIUS_FISHING_SUPPLIES_done = true; }
  static __f_PISCARILIUS_GENERALSTORE_done = false;
  static get PISCARILIUS_GENERALSTORE() {
    if (!InventoryID.__f_PISCARILIUS_GENERALSTORE_done) { InventoryID.__f_PISCARILIUS_GENERALSTORE_done = true; InventoryID.__f_PISCARILIUS_GENERALSTORE = 571; }
    return InventoryID.__f_PISCARILIUS_GENERALSTORE;
  }
  static set PISCARILIUS_GENERALSTORE(v) { InventoryID.__f_PISCARILIUS_GENERALSTORE = v; InventoryID.__f_PISCARILIUS_GENERALSTORE_done = true; }
  static __f_BANK_HOLDINGINV_done = false;
  static get BANK_HOLDINGINV() {
    if (!InventoryID.__f_BANK_HOLDINGINV_done) { InventoryID.__f_BANK_HOLDINGINV_done = true; InventoryID.__f_BANK_HOLDINGINV = 572; }
    return InventoryID.__f_BANK_HOLDINGINV;
  }
  static set BANK_HOLDINGINV(v) { InventoryID.__f_BANK_HOLDINGINV = v; InventoryID.__f_BANK_HOLDINGINV_done = true; }
  static __f_SEED_BOX_done = false;
  static get SEED_BOX() {
    if (!InventoryID.__f_SEED_BOX_done) { InventoryID.__f_SEED_BOX_done = true; InventoryID.__f_SEED_BOX = 573; }
    return InventoryID.__f_SEED_BOX;
  }
  static set SEED_BOX(v) { InventoryID.__f_SEED_BOX = v; InventoryID.__f_SEED_BOX_done = true; }
  static __f_MM2_JAVELIN_STORE_done = false;
  static get MM2_JAVELIN_STORE() {
    if (!InventoryID.__f_MM2_JAVELIN_STORE_done) { InventoryID.__f_MM2_JAVELIN_STORE_done = true; InventoryID.__f_MM2_JAVELIN_STORE = 574; }
    return InventoryID.__f_MM2_JAVELIN_STORE;
  }
  static set MM2_JAVELIN_STORE(v) { InventoryID.__f_MM2_JAVELIN_STORE = v; InventoryID.__f_MM2_JAVELIN_STORE_done = true; }
  static __f_LOVAKENGJ_DYNAMITE_SHOP_done = false;
  static get LOVAKENGJ_DYNAMITE_SHOP() {
    if (!InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP_done) { InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP_done = true; InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP = 575; }
    return InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP;
  }
  static set LOVAKENGJ_DYNAMITE_SHOP(v) { InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP = v; InventoryID.__f_LOVAKENGJ_DYNAMITE_SHOP_done = true; }
  static __f_HH_INV_done = false;
  static get HH_INV() {
    if (!InventoryID.__f_HH_INV_done) { InventoryID.__f_HH_INV_done = true; InventoryID.__f_HH_INV = 576; }
    return InventoryID.__f_HH_INV;
  }
  static set HH_INV(v) { InventoryID.__f_HH_INV = v; InventoryID.__f_HH_INV_done = true; }
  static __f_BR_REWARDINV_done = false;
  static get BR_REWARDINV() {
    if (!InventoryID.__f_BR_REWARDINV_done) { InventoryID.__f_BR_REWARDINV_done = true; InventoryID.__f_BR_REWARDINV = 577; }
    return InventoryID.__f_BR_REWARDINV;
  }
  static set BR_REWARDINV(v) { InventoryID.__f_BR_REWARDINV = v; InventoryID.__f_BR_REWARDINV_done = true; }
  static __f_KOURENDGEMSTALL_done = false;
  static get KOURENDGEMSTALL() {
    if (!InventoryID.__f_KOURENDGEMSTALL_done) { InventoryID.__f_KOURENDGEMSTALL_done = true; InventoryID.__f_KOURENDGEMSTALL = 578; }
    return InventoryID.__f_KOURENDGEMSTALL;
  }
  static set KOURENDGEMSTALL(v) { InventoryID.__f_KOURENDGEMSTALL = v; InventoryID.__f_KOURENDGEMSTALL_done = true; }
  static __f_KOURENDGEMSTORE_done = false;
  static get KOURENDGEMSTORE() {
    if (!InventoryID.__f_KOURENDGEMSTORE_done) { InventoryID.__f_KOURENDGEMSTORE_done = true; InventoryID.__f_KOURENDGEMSTORE = 579; }
    return InventoryID.__f_KOURENDGEMSTORE;
  }
  static set KOURENDGEMSTORE(v) { InventoryID.__f_KOURENDGEMSTORE = v; InventoryID.__f_KOURENDGEMSTORE_done = true; }
  static __f_BAKERY3_done = false;
  static get BAKERY3() {
    if (!InventoryID.__f_BAKERY3_done) { InventoryID.__f_BAKERY3_done = true; InventoryID.__f_BAKERY3 = 580; }
    return InventoryID.__f_BAKERY3;
  }
  static set BAKERY3(v) { InventoryID.__f_BAKERY3 = v; InventoryID.__f_BAKERY3_done = true; }
  static __f_RAIDS_REWARDS_done = false;
  static get RAIDS_REWARDS() {
    if (!InventoryID.__f_RAIDS_REWARDS_done) { InventoryID.__f_RAIDS_REWARDS_done = true; InventoryID.__f_RAIDS_REWARDS = 581; }
    return InventoryID.__f_RAIDS_REWARDS;
  }
  static set RAIDS_REWARDS(v) { InventoryID.__f_RAIDS_REWARDS = v; InventoryID.__f_RAIDS_REWARDS_done = true; }
  static __f_RAIDS_SHAREDSTORAGE_done = false;
  static get RAIDS_SHAREDSTORAGE() {
    if (!InventoryID.__f_RAIDS_SHAREDSTORAGE_done) { InventoryID.__f_RAIDS_SHAREDSTORAGE_done = true; InventoryID.__f_RAIDS_SHAREDSTORAGE = 582; }
    return InventoryID.__f_RAIDS_SHAREDSTORAGE;
  }
  static set RAIDS_SHAREDSTORAGE(v) { InventoryID.__f_RAIDS_SHAREDSTORAGE = v; InventoryID.__f_RAIDS_SHAREDSTORAGE_done = true; }
  static __f_RAIDS_PRIVATESTORAGE_done = false;
  static get RAIDS_PRIVATESTORAGE() {
    if (!InventoryID.__f_RAIDS_PRIVATESTORAGE_done) { InventoryID.__f_RAIDS_PRIVATESTORAGE_done = true; InventoryID.__f_RAIDS_PRIVATESTORAGE = 583; }
    return InventoryID.__f_RAIDS_PRIVATESTORAGE;
  }
  static set RAIDS_PRIVATESTORAGE(v) { InventoryID.__f_RAIDS_PRIVATESTORAGE = v; InventoryID.__f_RAIDS_PRIVATESTORAGE_done = true; }
  static __f_DEATHKEEP_ITEMS_done = false;
  static get DEATHKEEP_ITEMS() {
    if (!InventoryID.__f_DEATHKEEP_ITEMS_done) { InventoryID.__f_DEATHKEEP_ITEMS_done = true; InventoryID.__f_DEATHKEEP_ITEMS = 584; }
    return InventoryID.__f_DEATHKEEP_ITEMS;
  }
  static set DEATHKEEP_ITEMS(v) { InventoryID.__f_DEATHKEEP_ITEMS = v; InventoryID.__f_DEATHKEEP_ITEMS_done = true; }
  static __f_TZHAAR_SHOP_CITYEQUIPMENT_done = false;
  static get TZHAAR_SHOP_CITYEQUIPMENT() {
    if (!InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT_done) { InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT_done = true; InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT = 585; }
    return InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT;
  }
  static set TZHAAR_SHOP_CITYEQUIPMENT(v) { InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT = v; InventoryID.__f_TZHAAR_SHOP_CITYEQUIPMENT_done = true; }
  static __f_TZHAAR_SHOP_CITYOREANDGEM_done = false;
  static get TZHAAR_SHOP_CITYOREANDGEM() {
    if (!InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_done) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_done = true; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM = 586; }
    return InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM;
  }
  static set TZHAAR_SHOP_CITYOREANDGEM(v) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM = v; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_done = true; }
  static __f_MGUILD_ORESHOP_done = false;
  static get MGUILD_ORESHOP() {
    if (!InventoryID.__f_MGUILD_ORESHOP_done) { InventoryID.__f_MGUILD_ORESHOP_done = true; InventoryID.__f_MGUILD_ORESHOP = 587; }
    return InventoryID.__f_MGUILD_ORESHOP;
  }
  static set MGUILD_ORESHOP(v) { InventoryID.__f_MGUILD_ORESHOP = v; InventoryID.__f_MGUILD_ORESHOP_done = true; }
  static __f_MGUILD_PICKAXESHOP_done = false;
  static get MGUILD_PICKAXESHOP() {
    if (!InventoryID.__f_MGUILD_PICKAXESHOP_done) { InventoryID.__f_MGUILD_PICKAXESHOP_done = true; InventoryID.__f_MGUILD_PICKAXESHOP = 588; }
    return InventoryID.__f_MGUILD_PICKAXESHOP;
  }
  static set MGUILD_PICKAXESHOP(v) { InventoryID.__f_MGUILD_PICKAXESHOP = v; InventoryID.__f_MGUILD_PICKAXESHOP_done = true; }
  static __f_MGUILD_REWARDSHOP_done = false;
  static get MGUILD_REWARDSHOP() {
    if (!InventoryID.__f_MGUILD_REWARDSHOP_done) { InventoryID.__f_MGUILD_REWARDSHOP_done = true; InventoryID.__f_MGUILD_REWARDSHOP = 589; }
    return InventoryID.__f_MGUILD_REWARDSHOP;
  }
  static set MGUILD_REWARDSHOP(v) { InventoryID.__f_MGUILD_REWARDSHOP = v; InventoryID.__f_MGUILD_REWARDSHOP_done = true; }
  static __f_FOSSIL_GENERAL_STORE_done = false;
  static get FOSSIL_GENERAL_STORE() {
    if (!InventoryID.__f_FOSSIL_GENERAL_STORE_done) { InventoryID.__f_FOSSIL_GENERAL_STORE_done = true; InventoryID.__f_FOSSIL_GENERAL_STORE = 590; }
    return InventoryID.__f_FOSSIL_GENERAL_STORE;
  }
  static set FOSSIL_GENERAL_STORE(v) { InventoryID.__f_FOSSIL_GENERAL_STORE = v; InventoryID.__f_FOSSIL_GENERAL_STORE_done = true; }
  static __f_DEADMAN_ARCHERYSHOP2_done = false;
  static get DEADMAN_ARCHERYSHOP2() {
    if (!InventoryID.__f_DEADMAN_ARCHERYSHOP2_done) { InventoryID.__f_DEADMAN_ARCHERYSHOP2_done = true; InventoryID.__f_DEADMAN_ARCHERYSHOP2 = 591; }
    return InventoryID.__f_DEADMAN_ARCHERYSHOP2;
  }
  static set DEADMAN_ARCHERYSHOP2(v) { InventoryID.__f_DEADMAN_ARCHERYSHOP2 = v; InventoryID.__f_DEADMAN_ARCHERYSHOP2_done = true; }
  static __f_DEADMAN_ADVENTURESHOP_done = false;
  static get DEADMAN_ADVENTURESHOP() {
    if (!InventoryID.__f_DEADMAN_ADVENTURESHOP_done) { InventoryID.__f_DEADMAN_ADVENTURESHOP_done = true; InventoryID.__f_DEADMAN_ADVENTURESHOP = 592; }
    return InventoryID.__f_DEADMAN_ADVENTURESHOP;
  }
  static set DEADMAN_ADVENTURESHOP(v) { InventoryID.__f_DEADMAN_ADVENTURESHOP = v; InventoryID.__f_DEADMAN_ADVENTURESHOP_done = true; }
  static __f_DEADMAN_PUB_done = false;
  static get DEADMAN_PUB() {
    if (!InventoryID.__f_DEADMAN_PUB_done) { InventoryID.__f_DEADMAN_PUB_done = true; InventoryID.__f_DEADMAN_PUB = 593; }
    return InventoryID.__f_DEADMAN_PUB;
  }
  static set DEADMAN_PUB(v) { InventoryID.__f_DEADMAN_PUB = v; InventoryID.__f_DEADMAN_PUB_done = true; }
  static __f_DEADMAN_SHANTAYSHOP_done = false;
  static get DEADMAN_SHANTAYSHOP() {
    if (!InventoryID.__f_DEADMAN_SHANTAYSHOP_done) { InventoryID.__f_DEADMAN_SHANTAYSHOP_done = true; InventoryID.__f_DEADMAN_SHANTAYSHOP = 594; }
    return InventoryID.__f_DEADMAN_SHANTAYSHOP;
  }
  static set DEADMAN_SHANTAYSHOP(v) { InventoryID.__f_DEADMAN_SHANTAYSHOP = v; InventoryID.__f_DEADMAN_SHANTAYSHOP_done = true; }
  static __f_DEADMAN_RANGING_GUILD_BOWSHOP_done = false;
  static get DEADMAN_RANGING_GUILD_BOWSHOP() {
    if (!InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP_done) { InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP_done = true; InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP = 595; }
    return InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP;
  }
  static set DEADMAN_RANGING_GUILD_BOWSHOP(v) { InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP = v; InventoryID.__f_DEADMAN_RANGING_GUILD_BOWSHOP_done = true; }
  static __f_DEADMAN_GEMSHOP_done = false;
  static get DEADMAN_GEMSHOP() {
    if (!InventoryID.__f_DEADMAN_GEMSHOP_done) { InventoryID.__f_DEADMAN_GEMSHOP_done = true; InventoryID.__f_DEADMAN_GEMSHOP = 596; }
    return InventoryID.__f_DEADMAN_GEMSHOP;
  }
  static set DEADMAN_GEMSHOP(v) { InventoryID.__f_DEADMAN_GEMSHOP = v; InventoryID.__f_DEADMAN_GEMSHOP_done = true; }
  static __f_DEADMAN_GEMSHOP2_done = false;
  static get DEADMAN_GEMSHOP2() {
    if (!InventoryID.__f_DEADMAN_GEMSHOP2_done) { InventoryID.__f_DEADMAN_GEMSHOP2_done = true; InventoryID.__f_DEADMAN_GEMSHOP2 = 597; }
    return InventoryID.__f_DEADMAN_GEMSHOP2;
  }
  static set DEADMAN_GEMSHOP2(v) { InventoryID.__f_DEADMAN_GEMSHOP2 = v; InventoryID.__f_DEADMAN_GEMSHOP2_done = true; }
  static __f_DEADMAN_GEMSTALL_done = false;
  static get DEADMAN_GEMSTALL() {
    if (!InventoryID.__f_DEADMAN_GEMSTALL_done) { InventoryID.__f_DEADMAN_GEMSTALL_done = true; InventoryID.__f_DEADMAN_GEMSTALL = 598; }
    return InventoryID.__f_DEADMAN_GEMSTALL;
  }
  static set DEADMAN_GEMSTALL(v) { InventoryID.__f_DEADMAN_GEMSTALL = v; InventoryID.__f_DEADMAN_GEMSTALL_done = true; }
  static __f_DEADMAN_KOURENDGEMSTALL_done = false;
  static get DEADMAN_KOURENDGEMSTALL() {
    if (!InventoryID.__f_DEADMAN_KOURENDGEMSTALL_done) { InventoryID.__f_DEADMAN_KOURENDGEMSTALL_done = true; InventoryID.__f_DEADMAN_KOURENDGEMSTALL = 599; }
    return InventoryID.__f_DEADMAN_KOURENDGEMSTALL;
  }
  static set DEADMAN_KOURENDGEMSTALL(v) { InventoryID.__f_DEADMAN_KOURENDGEMSTALL = v; InventoryID.__f_DEADMAN_KOURENDGEMSTALL_done = true; }
  static __f_WARRENS_FISHMONGER_done = false;
  static get WARRENS_FISHMONGER() {
    if (!InventoryID.__f_WARRENS_FISHMONGER_done) { InventoryID.__f_WARRENS_FISHMONGER_done = true; InventoryID.__f_WARRENS_FISHMONGER = 600; }
    return InventoryID.__f_WARRENS_FISHMONGER;
  }
  static set WARRENS_FISHMONGER(v) { InventoryID.__f_WARRENS_FISHMONGER = v; InventoryID.__f_WARRENS_FISHMONGER_done = true; }
  static __f_MYTHS_GUILD_WEAPONRY_done = false;
  static get MYTHS_GUILD_WEAPONRY() {
    if (!InventoryID.__f_MYTHS_GUILD_WEAPONRY_done) { InventoryID.__f_MYTHS_GUILD_WEAPONRY_done = true; InventoryID.__f_MYTHS_GUILD_WEAPONRY = 601; }
    return InventoryID.__f_MYTHS_GUILD_WEAPONRY;
  }
  static set MYTHS_GUILD_WEAPONRY(v) { InventoryID.__f_MYTHS_GUILD_WEAPONRY = v; InventoryID.__f_MYTHS_GUILD_WEAPONRY_done = true; }
  static __f_MYTHS_GUILD_ARMOURY_done = false;
  static get MYTHS_GUILD_ARMOURY() {
    if (!InventoryID.__f_MYTHS_GUILD_ARMOURY_done) { InventoryID.__f_MYTHS_GUILD_ARMOURY_done = true; InventoryID.__f_MYTHS_GUILD_ARMOURY = 602; }
    return InventoryID.__f_MYTHS_GUILD_ARMOURY;
  }
  static set MYTHS_GUILD_ARMOURY(v) { InventoryID.__f_MYTHS_GUILD_ARMOURY = v; InventoryID.__f_MYTHS_GUILD_ARMOURY_done = true; }
  static __f_MYTHS_GUILD_CAPES_done = false;
  static get MYTHS_GUILD_CAPES() {
    if (!InventoryID.__f_MYTHS_GUILD_CAPES_done) { InventoryID.__f_MYTHS_GUILD_CAPES_done = true; InventoryID.__f_MYTHS_GUILD_CAPES = 603; }
    return InventoryID.__f_MYTHS_GUILD_CAPES;
  }
  static set MYTHS_GUILD_CAPES(v) { InventoryID.__f_MYTHS_GUILD_CAPES = v; InventoryID.__f_MYTHS_GUILD_CAPES_done = true; }
  static __f_MYTHS_GUILD_HERBALIST_done = false;
  static get MYTHS_GUILD_HERBALIST() {
    if (!InventoryID.__f_MYTHS_GUILD_HERBALIST_done) { InventoryID.__f_MYTHS_GUILD_HERBALIST_done = true; InventoryID.__f_MYTHS_GUILD_HERBALIST = 604; }
    return InventoryID.__f_MYTHS_GUILD_HERBALIST;
  }
  static set MYTHS_GUILD_HERBALIST(v) { InventoryID.__f_MYTHS_GUILD_HERBALIST = v; InventoryID.__f_MYTHS_GUILD_HERBALIST_done = true; }
  static __f_DEADMAN_SALESMAN_RANGING_done = false;
  static get DEADMAN_SALESMAN_RANGING() {
    if (!InventoryID.__f_DEADMAN_SALESMAN_RANGING_done) { InventoryID.__f_DEADMAN_SALESMAN_RANGING_done = true; InventoryID.__f_DEADMAN_SALESMAN_RANGING = 605; }
    return InventoryID.__f_DEADMAN_SALESMAN_RANGING;
  }
  static set DEADMAN_SALESMAN_RANGING(v) { InventoryID.__f_DEADMAN_SALESMAN_RANGING = v; InventoryID.__f_DEADMAN_SALESMAN_RANGING_done = true; }
  static __f_DEADMAN_PEST_ARCHERY_STORE_done = false;
  static get DEADMAN_PEST_ARCHERY_STORE() {
    if (!InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE_done) { InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE_done = true; InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE = 606; }
    return InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE;
  }
  static set DEADMAN_PEST_ARCHERY_STORE(v) { InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE = v; InventoryID.__f_DEADMAN_PEST_ARCHERY_STORE_done = true; }
  static __f_DEADMAN_PEST_RUNE_STORE_done = false;
  static get DEADMAN_PEST_RUNE_STORE() {
    if (!InventoryID.__f_DEADMAN_PEST_RUNE_STORE_done) { InventoryID.__f_DEADMAN_PEST_RUNE_STORE_done = true; InventoryID.__f_DEADMAN_PEST_RUNE_STORE = 607; }
    return InventoryID.__f_DEADMAN_PEST_RUNE_STORE;
  }
  static set DEADMAN_PEST_RUNE_STORE(v) { InventoryID.__f_DEADMAN_PEST_RUNE_STORE = v; InventoryID.__f_DEADMAN_PEST_RUNE_STORE_done = true; }
  static __f_DEADMAN_LUNAR_RUNESHOP_done = false;
  static get DEADMAN_LUNAR_RUNESHOP() {
    if (!InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_done) { InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_done = true; InventoryID.__f_DEADMAN_LUNAR_RUNESHOP = 608; }
    return InventoryID.__f_DEADMAN_LUNAR_RUNESHOP;
  }
  static set DEADMAN_LUNAR_RUNESHOP(v) { InventoryID.__f_DEADMAN_LUNAR_RUNESHOP = v; InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_done = true; }
  static __f_DEADMAN_LUNAR_RUNESHOP_COMPL_done = false;
  static get DEADMAN_LUNAR_RUNESHOP_COMPL() {
    if (!InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL_done) { InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL_done = true; InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL = 609; }
    return InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL;
  }
  static set DEADMAN_LUNAR_RUNESHOP_COMPL(v) { InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL = v; InventoryID.__f_DEADMAN_LUNAR_RUNESHOP_COMPL_done = true; }
  static __f_DEADMAN_LLETYAARCHERYSHOP1_done = false;
  static get DEADMAN_LLETYAARCHERYSHOP1() {
    if (!InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1_done) { InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1_done = true; InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1 = 610; }
    return InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1;
  }
  static set DEADMAN_LLETYAARCHERYSHOP1(v) { InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1 = v; InventoryID.__f_DEADMAN_LLETYAARCHERYSHOP1_done = true; }
  static __f_SPECTATOR_INVENTORY_done = false;
  static get SPECTATOR_INVENTORY() {
    if (!InventoryID.__f_SPECTATOR_INVENTORY_done) { InventoryID.__f_SPECTATOR_INVENTORY_done = true; InventoryID.__f_SPECTATOR_INVENTORY = 611; }
    return InventoryID.__f_SPECTATOR_INVENTORY;
  }
  static set SPECTATOR_INVENTORY(v) { InventoryID.__f_SPECTATOR_INVENTORY = v; InventoryID.__f_SPECTATOR_INVENTORY_done = true; }
  static __f_TOB_CHESTS_done = false;
  static get TOB_CHESTS() {
    if (!InventoryID.__f_TOB_CHESTS_done) { InventoryID.__f_TOB_CHESTS_done = true; InventoryID.__f_TOB_CHESTS = 612; }
    return InventoryID.__f_TOB_CHESTS;
  }
  static set TOB_CHESTS(v) { InventoryID.__f_TOB_CHESTS = v; InventoryID.__f_TOB_CHESTS_done = true; }
  static __f_APRILFOOLSHORSESHOP_DEADMAN_done = false;
  static get APRILFOOLSHORSESHOP_DEADMAN() {
    if (!InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN_done) { InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN_done = true; InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN = 613; }
    return InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN;
  }
  static set APRILFOOLSHORSESHOP_DEADMAN(v) { InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN = v; InventoryID.__f_APRILFOOLSHORSESHOP_DEADMAN_done = true; }
  static __f_DUELTAX_done = false;
  static get DUELTAX() {
    if (!InventoryID.__f_DUELTAX_done) { InventoryID.__f_DUELTAX_done = true; InventoryID.__f_DUELTAX = 614; }
    return InventoryID.__f_DUELTAX;
  }
  static set DUELTAX(v) { InventoryID.__f_DUELTAX = v; InventoryID.__f_DUELTAX_done = true; }
  static __f_DUELHOLDING_DUMMY_done = false;
  static get DUELHOLDING_DUMMY() {
    if (!InventoryID.__f_DUELHOLDING_DUMMY_done) { InventoryID.__f_DUELHOLDING_DUMMY_done = true; InventoryID.__f_DUELHOLDING_DUMMY = 615; }
    return InventoryID.__f_DUELHOLDING_DUMMY;
  }
  static set DUELHOLDING_DUMMY(v) { InventoryID.__f_DUELHOLDING_DUMMY = v; InventoryID.__f_DUELHOLDING_DUMMY_done = true; }
  static __f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_done = false;
  static get DEADMAN_ARCHERYSHOP2_SKILLCAPE() {
    if (!InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_done) { InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_done = true; InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE = 616; }
    return InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE;
  }
  static set DEADMAN_ARCHERYSHOP2_SKILLCAPE(v) { InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE = v; InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_done = true; }
  static __f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = false;
  static get DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED() {
    if (!InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done) { InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = true; InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED = 617; }
    return InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED;
  }
  static set DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED(v) { InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED = v; InventoryID.__f_DEADMAN_ARCHERYSHOP2_SKILLCAPE_TRIMMED_done = true; }
  static __f_BOT_BUSTING_LOOT_done = false;
  static get BOT_BUSTING_LOOT() {
    if (!InventoryID.__f_BOT_BUSTING_LOOT_done) { InventoryID.__f_BOT_BUSTING_LOOT_done = true; InventoryID.__f_BOT_BUSTING_LOOT = 618; }
    return InventoryID.__f_BOT_BUSTING_LOOT;
  }
  static set BOT_BUSTING_LOOT(v) { InventoryID.__f_BOT_BUSTING_LOOT = v; InventoryID.__f_BOT_BUSTING_LOOT_done = true; }
  static __f_TELENEXUS_COST_done = false;
  static get TELENEXUS_COST() {
    if (!InventoryID.__f_TELENEXUS_COST_done) { InventoryID.__f_TELENEXUS_COST_done = true; InventoryID.__f_TELENEXUS_COST = 619; }
    return InventoryID.__f_TELENEXUS_COST;
  }
  static set TELENEXUS_COST(v) { InventoryID.__f_TELENEXUS_COST = v; InventoryID.__f_TELENEXUS_COST_done = true; }
  static __f_COLLECTION_TRANSMIT_done = false;
  static get COLLECTION_TRANSMIT() {
    if (!InventoryID.__f_COLLECTION_TRANSMIT_done) { InventoryID.__f_COLLECTION_TRANSMIT_done = true; InventoryID.__f_COLLECTION_TRANSMIT = 620; }
    return InventoryID.__f_COLLECTION_TRANSMIT;
  }
  static set COLLECTION_TRANSMIT(v) { InventoryID.__f_COLLECTION_TRANSMIT = v; InventoryID.__f_COLLECTION_TRANSMIT_done = true; }
  static __f_KEBOS_POH_GARDEN_CENTRE_done = false;
  static get KEBOS_POH_GARDEN_CENTRE() {
    if (!InventoryID.__f_KEBOS_POH_GARDEN_CENTRE_done) { InventoryID.__f_KEBOS_POH_GARDEN_CENTRE_done = true; InventoryID.__f_KEBOS_POH_GARDEN_CENTRE = 621; }
    return InventoryID.__f_KEBOS_POH_GARDEN_CENTRE;
  }
  static set KEBOS_POH_GARDEN_CENTRE(v) { InventoryID.__f_KEBOS_POH_GARDEN_CENTRE = v; InventoryID.__f_KEBOS_POH_GARDEN_CENTRE_done = true; }
  static __f_KEBOS_FARMING_EQUIPMENT_SHOP_done = false;
  static get KEBOS_FARMING_EQUIPMENT_SHOP() {
    if (!InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP_done) { InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP_done = true; InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP = 622; }
    return InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP;
  }
  static set KEBOS_FARMING_EQUIPMENT_SHOP(v) { InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP = v; InventoryID.__f_KEBOS_FARMING_EQUIPMENT_SHOP_done = true; }
  static __f_KEBOS_WEAPON_SHOP_done = false;
  static get KEBOS_WEAPON_SHOP() {
    if (!InventoryID.__f_KEBOS_WEAPON_SHOP_done) { InventoryID.__f_KEBOS_WEAPON_SHOP_done = true; InventoryID.__f_KEBOS_WEAPON_SHOP = 623; }
    return InventoryID.__f_KEBOS_WEAPON_SHOP;
  }
  static set KEBOS_WEAPON_SHOP(v) { InventoryID.__f_KEBOS_WEAPON_SHOP = v; InventoryID.__f_KEBOS_WEAPON_SHOP_done = true; }
  static __f_KEBOS_FARMING_SEED_SHOP_done = false;
  static get KEBOS_FARMING_SEED_SHOP() {
    if (!InventoryID.__f_KEBOS_FARMING_SEED_SHOP_done) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP_done = true; InventoryID.__f_KEBOS_FARMING_SEED_SHOP = 624; }
    return InventoryID.__f_KEBOS_FARMING_SEED_SHOP;
  }
  static set KEBOS_FARMING_SEED_SHOP(v) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP = v; InventoryID.__f_KEBOS_FARMING_SEED_SHOP_done = true; }
  static __f_KEBOS_FARMING_SEED_IRON_SHOP_done = false;
  static get KEBOS_FARMING_SEED_IRON_SHOP() {
    if (!InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP_done) { InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP_done = true; InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP = 625; }
    return InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP;
  }
  static set KEBOS_FARMING_SEED_IRON_SHOP(v) { InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP = v; InventoryID.__f_KEBOS_FARMING_SEED_IRON_SHOP_done = true; }
  static __f_SEED_VAULT_done = false;
  static get SEED_VAULT() {
    if (!InventoryID.__f_SEED_VAULT_done) { InventoryID.__f_SEED_VAULT_done = true; InventoryID.__f_SEED_VAULT = 626; }
    return InventoryID.__f_SEED_VAULT;
  }
  static set SEED_VAULT(v) { InventoryID.__f_SEED_VAULT = v; InventoryID.__f_SEED_VAULT_done = true; }
  static __f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV_done = false;
  static get POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV() {
    if (!InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV_done) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV_done = true; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV = 627; }
    return InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV;
  }
  static set POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV(v) { InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV = v; InventoryID.__f_POH_COSTUME_ROOM_TREASURE_TRAIL_0_INV_done = true; }
  static __f_GAUNTLET_HOLDING_done = false;
  static get GAUNTLET_HOLDING() {
    if (!InventoryID.__f_GAUNTLET_HOLDING_done) { InventoryID.__f_GAUNTLET_HOLDING_done = true; InventoryID.__f_GAUNTLET_HOLDING = 628; }
    return InventoryID.__f_GAUNTLET_HOLDING;
  }
  static set GAUNTLET_HOLDING(v) { InventoryID.__f_GAUNTLET_HOLDING = v; InventoryID.__f_GAUNTLET_HOLDING_done = true; }
  static __f_PRIF_FOOD_STORE_done = false;
  static get PRIF_FOOD_STORE() {
    if (!InventoryID.__f_PRIF_FOOD_STORE_done) { InventoryID.__f_PRIF_FOOD_STORE_done = true; InventoryID.__f_PRIF_FOOD_STORE = 629; }
    return InventoryID.__f_PRIF_FOOD_STORE;
  }
  static set PRIF_FOOD_STORE(v) { InventoryID.__f_PRIF_FOOD_STORE = v; InventoryID.__f_PRIF_FOOD_STORE_done = true; }
  static __f_PRIF_MACE_STORE_done = false;
  static get PRIF_MACE_STORE() {
    if (!InventoryID.__f_PRIF_MACE_STORE_done) { InventoryID.__f_PRIF_MACE_STORE_done = true; InventoryID.__f_PRIF_MACE_STORE = 630; }
    return InventoryID.__f_PRIF_MACE_STORE;
  }
  static set PRIF_MACE_STORE(v) { InventoryID.__f_PRIF_MACE_STORE = v; InventoryID.__f_PRIF_MACE_STORE_done = true; }
  static __f_PRIF_WEAPON_STORE_done = false;
  static get PRIF_WEAPON_STORE() {
    if (!InventoryID.__f_PRIF_WEAPON_STORE_done) { InventoryID.__f_PRIF_WEAPON_STORE_done = true; InventoryID.__f_PRIF_WEAPON_STORE = 631; }
    return InventoryID.__f_PRIF_WEAPON_STORE;
  }
  static set PRIF_WEAPON_STORE(v) { InventoryID.__f_PRIF_WEAPON_STORE = v; InventoryID.__f_PRIF_WEAPON_STORE_done = true; }
  static __f_PRIF_LEIGH_STORE_done = false;
  static get PRIF_LEIGH_STORE() {
    if (!InventoryID.__f_PRIF_LEIGH_STORE_done) { InventoryID.__f_PRIF_LEIGH_STORE_done = true; InventoryID.__f_PRIF_LEIGH_STORE = 632; }
    return InventoryID.__f_PRIF_LEIGH_STORE;
  }
  static set PRIF_LEIGH_STORE(v) { InventoryID.__f_PRIF_LEIGH_STORE = v; InventoryID.__f_PRIF_LEIGH_STORE_done = true; }
  static __f_LEAGUES_HOLDING_done = false;
  static get LEAGUES_HOLDING() {
    if (!InventoryID.__f_LEAGUES_HOLDING_done) { InventoryID.__f_LEAGUES_HOLDING_done = true; InventoryID.__f_LEAGUES_HOLDING = 633; }
    return InventoryID.__f_LEAGUES_HOLDING;
  }
  static set LEAGUES_HOLDING(v) { InventoryID.__f_LEAGUES_HOLDING = v; InventoryID.__f_LEAGUES_HOLDING_done = true; }
  static __f_GENERALSHOP9_EASTER_done = false;
  static get GENERALSHOP9_EASTER() {
    if (!InventoryID.__f_GENERALSHOP9_EASTER_done) { InventoryID.__f_GENERALSHOP9_EASTER_done = true; InventoryID.__f_GENERALSHOP9_EASTER = 634; }
    return InventoryID.__f_GENERALSHOP9_EASTER;
  }
  static set GENERALSHOP9_EASTER(v) { InventoryID.__f_GENERALSHOP9_EASTER = v; InventoryID.__f_GENERALSHOP9_EASTER_done = true; }
  static __f_HALLOWED_REWARDSHOP_done = false;
  static get HALLOWED_REWARDSHOP() {
    if (!InventoryID.__f_HALLOWED_REWARDSHOP_done) { InventoryID.__f_HALLOWED_REWARDSHOP_done = true; InventoryID.__f_HALLOWED_REWARDSHOP = 635; }
    return InventoryID.__f_HALLOWED_REWARDSHOP;
  }
  static set HALLOWED_REWARDSHOP(v) { InventoryID.__f_HALLOWED_REWARDSHOP = v; InventoryID.__f_HALLOWED_REWARDSHOP_done = true; }
  static __f_DEATH_PERMANENT_done = false;
  static get DEATH_PERMANENT() {
    if (!InventoryID.__f_DEATH_PERMANENT_done) { InventoryID.__f_DEATH_PERMANENT_done = true; InventoryID.__f_DEATH_PERMANENT = 636; }
    return InventoryID.__f_DEATH_PERMANENT;
  }
  static set DEATH_PERMANENT(v) { InventoryID.__f_DEATH_PERMANENT = v; InventoryID.__f_DEATH_PERMANENT_done = true; }
  static __f_POH_COSTUMES_done = false;
  static get POH_COSTUMES() {
    if (!InventoryID.__f_POH_COSTUMES_done) { InventoryID.__f_POH_COSTUMES_done = true; InventoryID.__f_POH_COSTUMES = 637; }
    return InventoryID.__f_POH_COSTUMES;
  }
  static set POH_COSTUMES(v) { InventoryID.__f_POH_COSTUMES = v; InventoryID.__f_POH_COSTUMES_done = true; }
  static __f_BANKPIN_INV_done = false;
  static get BANKPIN_INV() {
    if (!InventoryID.__f_BANKPIN_INV_done) { InventoryID.__f_BANKPIN_INV_done = true; InventoryID.__f_BANKPIN_INV = 638; }
    return InventoryID.__f_BANKPIN_INV;
  }
  static set BANKPIN_INV(v) { InventoryID.__f_BANKPIN_INV = v; InventoryID.__f_BANKPIN_INV_done = true; }
  static __f_SLAYERSHOP_PRE_PORCINE_done = false;
  static get SLAYERSHOP_PRE_PORCINE() {
    if (!InventoryID.__f_SLAYERSHOP_PRE_PORCINE_done) { InventoryID.__f_SLAYERSHOP_PRE_PORCINE_done = true; InventoryID.__f_SLAYERSHOP_PRE_PORCINE = 639; }
    return InventoryID.__f_SLAYERSHOP_PRE_PORCINE;
  }
  static set SLAYERSHOP_PRE_PORCINE(v) { InventoryID.__f_SLAYERSHOP_PRE_PORCINE = v; InventoryID.__f_SLAYERSHOP_PRE_PORCINE_done = true; }
  static __f_LEAGUE_TRAILBLAZER_GENERALSHOP1_done = false;
  static get LEAGUE_TRAILBLAZER_GENERALSHOP1() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1 = 640; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1;
  }
  static set LEAGUE_TRAILBLAZER_GENERALSHOP1(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1 = v; InventoryID.__f_LEAGUE_TRAILBLAZER_GENERALSHOP1_done = true; }
  static __f_LEAGUE_TRAILBLAZER_SLAYERSHOP_done = false;
  static get LEAGUE_TRAILBLAZER_SLAYERSHOP() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP = 641; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP;
  }
  static set LEAGUE_TRAILBLAZER_SLAYERSHOP(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP = v; InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_done = true; }
  static __f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE_done = false;
  static get LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE = 642; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE;
  }
  static set LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE = v; InventoryID.__f_LEAGUE_TRAILBLAZER_SLAYERSHOP_PREPORCINE_done = true; }
  static __f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER_done = false;
  static get LEAGUE_TRAILBLAZER_CATHERBY_CHARTER() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER = 643; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER;
  }
  static set LEAGUE_TRAILBLAZER_CATHERBY_CHARTER(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER = v; InventoryID.__f_LEAGUE_TRAILBLAZER_CATHERBY_CHARTER_done = true; }
  static __f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER_done = false;
  static get LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER = 644; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER;
  }
  static set LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER = v; InventoryID.__f_LEAGUE_TRAILBLAZER_PORT_KHAZARD_CHARTER_done = true; }
  static __f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP_done = false;
  static get LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP() {
    if (!InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP_done) { InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP_done = true; InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP = 645; }
    return InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP;
  }
  static set LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP(v) { InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP = v; InventoryID.__f_LEAGUE_TRAILBLAZER_VARROCK_ARMOUR_SHOP_done = true; }
  static __f_LEAGUE_SECONDINV_done = false;
  static get LEAGUE_SECONDINV() {
    if (!InventoryID.__f_LEAGUE_SECONDINV_done) { InventoryID.__f_LEAGUE_SECONDINV_done = true; InventoryID.__f_LEAGUE_SECONDINV = 646; }
    return InventoryID.__f_LEAGUE_SECONDINV;
  }
  static set LEAGUE_SECONDINV(v) { InventoryID.__f_LEAGUE_SECONDINV = v; InventoryID.__f_LEAGUE_SECONDINV_done = true; }
  static __f_II_SHOP_done = false;
  static get II_SHOP() {
    if (!InventoryID.__f_II_SHOP_done) { InventoryID.__f_II_SHOP_done = true; InventoryID.__f_II_SHOP = 647; }
    return InventoryID.__f_II_SHOP;
  }
  static set II_SHOP(v) { InventoryID.__f_II_SHOP = v; InventoryID.__f_II_SHOP_done = true; }
  static __f_ROGUESDEN_SHOP_IRON_done = false;
  static get ROGUESDEN_SHOP_IRON() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_IRON_done) { InventoryID.__f_ROGUESDEN_SHOP_IRON_done = true; InventoryID.__f_ROGUESDEN_SHOP_IRON = 648; }
    return InventoryID.__f_ROGUESDEN_SHOP_IRON;
  }
  static set ROGUESDEN_SHOP_IRON(v) { InventoryID.__f_ROGUESDEN_SHOP_IRON = v; InventoryID.__f_ROGUESDEN_SHOP_IRON_done = true; }
  static __f_ROGUESDEN_SHOP_SKILLCAPE_IRON_done = false;
  static get ROGUESDEN_SHOP_SKILLCAPE_IRON() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON_done) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON_done = true; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON = 649; }
    return InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON;
  }
  static set ROGUESDEN_SHOP_SKILLCAPE_IRON(v) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON = v; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_IRON_done = true; }
  static __f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON_done = false;
  static get ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON() {
    if (!InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON_done) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON_done = true; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON = 650; }
    return InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON;
  }
  static set ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON(v) { InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON = v; InventoryID.__f_ROGUESDEN_SHOP_SKILLCAPE_TRIMMED_IRON_done = true; }
  static __f_TACKLE_BOX_done = false;
  static get TACKLE_BOX() {
    if (!InventoryID.__f_TACKLE_BOX_done) { InventoryID.__f_TACKLE_BOX_done = true; InventoryID.__f_TACKLE_BOX = 651; }
    return InventoryID.__f_TACKLE_BOX;
  }
  static set TACKLE_BOX(v) { InventoryID.__f_TACKLE_BOX = v; InventoryID.__f_TACKLE_BOX_done = true; }
  static __f_CUTSCENE_EMPTY_done = false;
  static get CUTSCENE_EMPTY() {
    if (!InventoryID.__f_CUTSCENE_EMPTY_done) { InventoryID.__f_CUTSCENE_EMPTY_done = true; InventoryID.__f_CUTSCENE_EMPTY = 652; }
    return InventoryID.__f_CUTSCENE_EMPTY;
  }
  static set CUTSCENE_EMPTY(v) { InventoryID.__f_CUTSCENE_EMPTY = v; InventoryID.__f_CUTSCENE_EMPTY_done = true; }
  static __f_DEADMAN_SHAYZIEN_RANGESHOP_done = false;
  static get DEADMAN_SHAYZIEN_RANGESHOP() {
    if (!InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP_done) { InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP_done = true; InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP = 653; }
    return InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP;
  }
  static set DEADMAN_SHAYZIEN_RANGESHOP(v) { InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP = v; InventoryID.__f_DEADMAN_SHAYZIEN_RANGESHOP_done = true; }
  static __f_SHAYZIEN_RANGESHOP_done = false;
  static get SHAYZIEN_RANGESHOP() {
    if (!InventoryID.__f_SHAYZIEN_RANGESHOP_done) { InventoryID.__f_SHAYZIEN_RANGESHOP_done = true; InventoryID.__f_SHAYZIEN_RANGESHOP = 654; }
    return InventoryID.__f_SHAYZIEN_RANGESHOP;
  }
  static set SHAYZIEN_RANGESHOP(v) { InventoryID.__f_SHAYZIEN_RANGESHOP = v; InventoryID.__f_SHAYZIEN_RANGESHOP_done = true; }
  static __f_SHAYZIEN_PUB_done = false;
  static get SHAYZIEN_PUB() {
    if (!InventoryID.__f_SHAYZIEN_PUB_done) { InventoryID.__f_SHAYZIEN_PUB_done = true; InventoryID.__f_SHAYZIEN_PUB = 655; }
    return InventoryID.__f_SHAYZIEN_PUB;
  }
  static set SHAYZIEN_PUB(v) { InventoryID.__f_SHAYZIEN_PUB = v; InventoryID.__f_SHAYZIEN_PUB_done = true; }
  static __f_SHAYZIEN_CLOTHESSHOP_done = false;
  static get SHAYZIEN_CLOTHESSHOP() {
    if (!InventoryID.__f_SHAYZIEN_CLOTHESSHOP_done) { InventoryID.__f_SHAYZIEN_CLOTHESSHOP_done = true; InventoryID.__f_SHAYZIEN_CLOTHESSHOP = 656; }
    return InventoryID.__f_SHAYZIEN_CLOTHESSHOP;
  }
  static set SHAYZIEN_CLOTHESSHOP(v) { InventoryID.__f_SHAYZIEN_CLOTHESSHOP = v; InventoryID.__f_SHAYZIEN_CLOTHESSHOP_done = true; }
  static __f_WARGUILD_FOOD_SHOP_UIM_done = false;
  static get WARGUILD_FOOD_SHOP_UIM() {
    if (!InventoryID.__f_WARGUILD_FOOD_SHOP_UIM_done) { InventoryID.__f_WARGUILD_FOOD_SHOP_UIM_done = true; InventoryID.__f_WARGUILD_FOOD_SHOP_UIM = 657; }
    return InventoryID.__f_WARGUILD_FOOD_SHOP_UIM;
  }
  static set WARGUILD_FOOD_SHOP_UIM(v) { InventoryID.__f_WARGUILD_FOOD_SHOP_UIM = v; InventoryID.__f_WARGUILD_FOOD_SHOP_UIM_done = true; }
  static __f_WARGUILD_FOOD_SHOP_GIM_done = false;
  static get WARGUILD_FOOD_SHOP_GIM() {
    if (!InventoryID.__f_WARGUILD_FOOD_SHOP_GIM_done) { InventoryID.__f_WARGUILD_FOOD_SHOP_GIM_done = true; InventoryID.__f_WARGUILD_FOOD_SHOP_GIM = 658; }
    return InventoryID.__f_WARGUILD_FOOD_SHOP_GIM;
  }
  static set WARGUILD_FOOD_SHOP_GIM(v) { InventoryID.__f_WARGUILD_FOOD_SHOP_GIM = v; InventoryID.__f_WARGUILD_FOOD_SHOP_GIM_done = true; }
  static __f_INV_GROUP_TEMP_done = false;
  static get INV_GROUP_TEMP() {
    if (!InventoryID.__f_INV_GROUP_TEMP_done) { InventoryID.__f_INV_GROUP_TEMP_done = true; InventoryID.__f_INV_GROUP_TEMP = 659; }
    return InventoryID.__f_INV_GROUP_TEMP;
  }
  static set INV_GROUP_TEMP(v) { InventoryID.__f_INV_GROUP_TEMP = v; InventoryID.__f_INV_GROUP_TEMP_done = true; }
  static __f_INV_PLAYER_TEMP_done = false;
  static get INV_PLAYER_TEMP() {
    if (!InventoryID.__f_INV_PLAYER_TEMP_done) { InventoryID.__f_INV_PLAYER_TEMP_done = true; InventoryID.__f_INV_PLAYER_TEMP = 660; }
    return InventoryID.__f_INV_PLAYER_TEMP;
  }
  static set INV_PLAYER_TEMP(v) { InventoryID.__f_INV_PLAYER_TEMP = v; InventoryID.__f_INV_PLAYER_TEMP_done = true; }
  static __f_INV_PLAYER_SNAPSHOT_done = false;
  static get INV_PLAYER_SNAPSHOT() {
    if (!InventoryID.__f_INV_PLAYER_SNAPSHOT_done) { InventoryID.__f_INV_PLAYER_SNAPSHOT_done = true; InventoryID.__f_INV_PLAYER_SNAPSHOT = 661; }
    return InventoryID.__f_INV_PLAYER_SNAPSHOT;
  }
  static set INV_PLAYER_SNAPSHOT(v) { InventoryID.__f_INV_PLAYER_SNAPSHOT = v; InventoryID.__f_INV_PLAYER_SNAPSHOT_done = true; }
  static __f_TRADER_STAN_BRIMHAVEN_GIM_done = false;
  static get TRADER_STAN_BRIMHAVEN_GIM() {
    if (!InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM_done) { InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM_done = true; InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM = 662; }
    return InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM;
  }
  static set TRADER_STAN_BRIMHAVEN_GIM(v) { InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM = v; InventoryID.__f_TRADER_STAN_BRIMHAVEN_GIM_done = true; }
  static __f_TRADER_STAN_CATHERBY_GIM_done = false;
  static get TRADER_STAN_CATHERBY_GIM() {
    if (!InventoryID.__f_TRADER_STAN_CATHERBY_GIM_done) { InventoryID.__f_TRADER_STAN_CATHERBY_GIM_done = true; InventoryID.__f_TRADER_STAN_CATHERBY_GIM = 663; }
    return InventoryID.__f_TRADER_STAN_CATHERBY_GIM;
  }
  static set TRADER_STAN_CATHERBY_GIM(v) { InventoryID.__f_TRADER_STAN_CATHERBY_GIM = v; InventoryID.__f_TRADER_STAN_CATHERBY_GIM_done = true; }
  static __f_TRADER_STAN_HARMLESS_GIM_done = false;
  static get TRADER_STAN_HARMLESS_GIM() {
    if (!InventoryID.__f_TRADER_STAN_HARMLESS_GIM_done) { InventoryID.__f_TRADER_STAN_HARMLESS_GIM_done = true; InventoryID.__f_TRADER_STAN_HARMLESS_GIM = 664; }
    return InventoryID.__f_TRADER_STAN_HARMLESS_GIM;
  }
  static set TRADER_STAN_HARMLESS_GIM(v) { InventoryID.__f_TRADER_STAN_HARMLESS_GIM = v; InventoryID.__f_TRADER_STAN_HARMLESS_GIM_done = true; }
  static __f_TRADER_STAN_MUSA_GIM_done = false;
  static get TRADER_STAN_MUSA_GIM() {
    if (!InventoryID.__f_TRADER_STAN_MUSA_GIM_done) { InventoryID.__f_TRADER_STAN_MUSA_GIM_done = true; InventoryID.__f_TRADER_STAN_MUSA_GIM = 665; }
    return InventoryID.__f_TRADER_STAN_MUSA_GIM;
  }
  static set TRADER_STAN_MUSA_GIM(v) { InventoryID.__f_TRADER_STAN_MUSA_GIM = v; InventoryID.__f_TRADER_STAN_MUSA_GIM_done = true; }
  static __f_TRADER_STAN_KHAZARD_GIM_done = false;
  static get TRADER_STAN_KHAZARD_GIM() {
    if (!InventoryID.__f_TRADER_STAN_KHAZARD_GIM_done) { InventoryID.__f_TRADER_STAN_KHAZARD_GIM_done = true; InventoryID.__f_TRADER_STAN_KHAZARD_GIM = 666; }
    return InventoryID.__f_TRADER_STAN_KHAZARD_GIM;
  }
  static set TRADER_STAN_KHAZARD_GIM(v) { InventoryID.__f_TRADER_STAN_KHAZARD_GIM = v; InventoryID.__f_TRADER_STAN_KHAZARD_GIM_done = true; }
  static __f_TRADER_STAN_PHASMATYS_GIM_done = false;
  static get TRADER_STAN_PHASMATYS_GIM() {
    if (!InventoryID.__f_TRADER_STAN_PHASMATYS_GIM_done) { InventoryID.__f_TRADER_STAN_PHASMATYS_GIM_done = true; InventoryID.__f_TRADER_STAN_PHASMATYS_GIM = 667; }
    return InventoryID.__f_TRADER_STAN_PHASMATYS_GIM;
  }
  static set TRADER_STAN_PHASMATYS_GIM(v) { InventoryID.__f_TRADER_STAN_PHASMATYS_GIM = v; InventoryID.__f_TRADER_STAN_PHASMATYS_GIM_done = true; }
  static __f_TRADER_STAN_SHOP_UIM_done = false;
  static get TRADER_STAN_SHOP_UIM() {
    if (!InventoryID.__f_TRADER_STAN_SHOP_UIM_done) { InventoryID.__f_TRADER_STAN_SHOP_UIM_done = true; InventoryID.__f_TRADER_STAN_SHOP_UIM = 668; }
    return InventoryID.__f_TRADER_STAN_SHOP_UIM;
  }
  static set TRADER_STAN_SHOP_UIM(v) { InventoryID.__f_TRADER_STAN_SHOP_UIM = v; InventoryID.__f_TRADER_STAN_SHOP_UIM_done = true; }
  static __f_TRADER_STAN_SHOP_GIM_done = false;
  static get TRADER_STAN_SHOP_GIM() {
    if (!InventoryID.__f_TRADER_STAN_SHOP_GIM_done) { InventoryID.__f_TRADER_STAN_SHOP_GIM_done = true; InventoryID.__f_TRADER_STAN_SHOP_GIM = 669; }
    return InventoryID.__f_TRADER_STAN_SHOP_GIM;
  }
  static set TRADER_STAN_SHOP_GIM(v) { InventoryID.__f_TRADER_STAN_SHOP_GIM = v; InventoryID.__f_TRADER_STAN_SHOP_GIM_done = true; }
  static __f_SKILL_GUIDE_FIREMAKING_UIM_done = false;
  static get SKILL_GUIDE_FIREMAKING_UIM() {
    if (!InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM_done) { InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM_done = true; InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM = 670; }
    return InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM;
  }
  static set SKILL_GUIDE_FIREMAKING_UIM(v) { InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM = v; InventoryID.__f_SKILL_GUIDE_FIREMAKING_UIM_done = true; }
  static __f_SMITHING_GUILD_ORE_SELLER_UIM_done = false;
  static get SMITHING_GUILD_ORE_SELLER_UIM() {
    if (!InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM_done) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM_done = true; InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM = 671; }
    return InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM;
  }
  static set SMITHING_GUILD_ORE_SELLER_UIM(v) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM = v; InventoryID.__f_SMITHING_GUILD_ORE_SELLER_UIM_done = true; }
  static __f_SMITHING_GUILD_ORE_SELLER_GIM_done = false;
  static get SMITHING_GUILD_ORE_SELLER_GIM() {
    if (!InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM_done) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM_done = true; InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM = 672; }
    return InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM;
  }
  static set SMITHING_GUILD_ORE_SELLER_GIM(v) { InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM = v; InventoryID.__f_SMITHING_GUILD_ORE_SELLER_GIM_done = true; }
  static __f_UPASSGENERALSHOP_UIM_done = false;
  static get UPASSGENERALSHOP_UIM() {
    if (!InventoryID.__f_UPASSGENERALSHOP_UIM_done) { InventoryID.__f_UPASSGENERALSHOP_UIM_done = true; InventoryID.__f_UPASSGENERALSHOP_UIM = 673; }
    return InventoryID.__f_UPASSGENERALSHOP_UIM;
  }
  static set UPASSGENERALSHOP_UIM(v) { InventoryID.__f_UPASSGENERALSHOP_UIM = v; InventoryID.__f_UPASSGENERALSHOP_UIM_done = true; }
  static __f_UPASSGENERALSHOP_GIM_done = false;
  static get UPASSGENERALSHOP_GIM() {
    if (!InventoryID.__f_UPASSGENERALSHOP_GIM_done) { InventoryID.__f_UPASSGENERALSHOP_GIM_done = true; InventoryID.__f_UPASSGENERALSHOP_GIM = 674; }
    return InventoryID.__f_UPASSGENERALSHOP_GIM;
  }
  static set UPASSGENERALSHOP_GIM(v) { InventoryID.__f_UPASSGENERALSHOP_GIM = v; InventoryID.__f_UPASSGENERALSHOP_GIM_done = true; }
  static __f_TBWT_TIADECHE_FINAL_UIM_done = false;
  static get TBWT_TIADECHE_FINAL_UIM() {
    if (!InventoryID.__f_TBWT_TIADECHE_FINAL_UIM_done) { InventoryID.__f_TBWT_TIADECHE_FINAL_UIM_done = true; InventoryID.__f_TBWT_TIADECHE_FINAL_UIM = 675; }
    return InventoryID.__f_TBWT_TIADECHE_FINAL_UIM;
  }
  static set TBWT_TIADECHE_FINAL_UIM(v) { InventoryID.__f_TBWT_TIADECHE_FINAL_UIM = v; InventoryID.__f_TBWT_TIADECHE_FINAL_UIM_done = true; }
  static __f_TBWT_TIADECHE_FINAL_GIM_done = false;
  static get TBWT_TIADECHE_FINAL_GIM() {
    if (!InventoryID.__f_TBWT_TIADECHE_FINAL_GIM_done) { InventoryID.__f_TBWT_TIADECHE_FINAL_GIM_done = true; InventoryID.__f_TBWT_TIADECHE_FINAL_GIM = 676; }
    return InventoryID.__f_TBWT_TIADECHE_FINAL_GIM;
  }
  static set TBWT_TIADECHE_FINAL_GIM(v) { InventoryID.__f_TBWT_TIADECHE_FINAL_GIM = v; InventoryID.__f_TBWT_TIADECHE_FINAL_GIM_done = true; }
  static __f_LLETYAARCHERYSHOP_UIM_done = false;
  static get LLETYAARCHERYSHOP_UIM() {
    if (!InventoryID.__f_LLETYAARCHERYSHOP_UIM_done) { InventoryID.__f_LLETYAARCHERYSHOP_UIM_done = true; InventoryID.__f_LLETYAARCHERYSHOP_UIM = 677; }
    return InventoryID.__f_LLETYAARCHERYSHOP_UIM;
  }
  static set LLETYAARCHERYSHOP_UIM(v) { InventoryID.__f_LLETYAARCHERYSHOP_UIM = v; InventoryID.__f_LLETYAARCHERYSHOP_UIM_done = true; }
  static __f_LLETYAARCHERYSHOP_GIM_done = false;
  static get LLETYAARCHERYSHOP_GIM() {
    if (!InventoryID.__f_LLETYAARCHERYSHOP_GIM_done) { InventoryID.__f_LLETYAARCHERYSHOP_GIM_done = true; InventoryID.__f_LLETYAARCHERYSHOP_GIM = 678; }
    return InventoryID.__f_LLETYAARCHERYSHOP_GIM;
  }
  static set LLETYAARCHERYSHOP_GIM(v) { InventoryID.__f_LLETYAARCHERYSHOP_GIM = v; InventoryID.__f_LLETYAARCHERYSHOP_GIM_done = true; }
  static __f_KARAMJA_FISHRESTAURANT_UIM_done = false;
  static get KARAMJA_FISHRESTAURANT_UIM() {
    if (!InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM_done) { InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM_done = true; InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM = 679; }
    return InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM;
  }
  static set KARAMJA_FISHRESTAURANT_UIM(v) { InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM = v; InventoryID.__f_KARAMJA_FISHRESTAURANT_UIM_done = true; }
  static __f_KARAMJA_FISHRESTAURANT_GIM_done = false;
  static get KARAMJA_FISHRESTAURANT_GIM() {
    if (!InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM_done) { InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM_done = true; InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM = 680; }
    return InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM;
  }
  static set KARAMJA_FISHRESTAURANT_GIM(v) { InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM = v; InventoryID.__f_KARAMJA_FISHRESTAURANT_GIM_done = true; }
  static __f_ROGUETRADER_ALIM_RUNERETAIL_UIM_done = false;
  static get ROGUETRADER_ALIM_RUNERETAIL_UIM() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM = 681; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM;
  }
  static set ROGUETRADER_ALIM_RUNERETAIL_UIM(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM = v; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_UIM_done = true; }
  static __f_ROGUETRADER_ALIM_RUNERETAIL_GIM_done = false;
  static get ROGUETRADER_ALIM_RUNERETAIL_GIM() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM = 682; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM;
  }
  static set ROGUETRADER_ALIM_RUNERETAIL_GIM(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM = v; InventoryID.__f_ROGUETRADER_ALIM_RUNERETAIL_GIM_done = true; }
  static __f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM_done = false;
  static get ROGUETRADER_ALIM_RUNEWHOLESALE_UIM() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM = 683; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM;
  }
  static set ROGUETRADER_ALIM_RUNEWHOLESALE_UIM(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM = v; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_UIM_done = true; }
  static __f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM_done = false;
  static get ROGUETRADER_ALIM_RUNEWHOLESALE_GIM() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM = 684; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM;
  }
  static set ROGUETRADER_ALIM_RUNEWHOLESALE_GIM(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM = v; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST1_UIM_done = false;
  static get HUNDRED_FOODCHEST1_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST1_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST1_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST1_UIM = 685; }
    return InventoryID.__f_HUNDRED_FOODCHEST1_UIM;
  }
  static set HUNDRED_FOODCHEST1_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST1_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST1_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST1_GIM_done = false;
  static get HUNDRED_FOODCHEST1_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST1_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST1_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST1_GIM = 686; }
    return InventoryID.__f_HUNDRED_FOODCHEST1_GIM;
  }
  static set HUNDRED_FOODCHEST1_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST1_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST1_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST2_UIM_done = false;
  static get HUNDRED_FOODCHEST2_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST2_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST2_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST2_UIM = 687; }
    return InventoryID.__f_HUNDRED_FOODCHEST2_UIM;
  }
  static set HUNDRED_FOODCHEST2_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST2_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST2_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST2_GIM_done = false;
  static get HUNDRED_FOODCHEST2_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST2_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST2_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST2_GIM = 688; }
    return InventoryID.__f_HUNDRED_FOODCHEST2_GIM;
  }
  static set HUNDRED_FOODCHEST2_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST2_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST2_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST3_UIM_done = false;
  static get HUNDRED_FOODCHEST3_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST3_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST3_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST3_UIM = 689; }
    return InventoryID.__f_HUNDRED_FOODCHEST3_UIM;
  }
  static set HUNDRED_FOODCHEST3_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST3_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST3_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST3_GIM_done = false;
  static get HUNDRED_FOODCHEST3_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST3_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST3_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST3_GIM = 690; }
    return InventoryID.__f_HUNDRED_FOODCHEST3_GIM;
  }
  static set HUNDRED_FOODCHEST3_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST3_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST3_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST4_UIM_done = false;
  static get HUNDRED_FOODCHEST4_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST4_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST4_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST4_UIM = 691; }
    return InventoryID.__f_HUNDRED_FOODCHEST4_UIM;
  }
  static set HUNDRED_FOODCHEST4_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST4_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST4_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST4_GIM_done = false;
  static get HUNDRED_FOODCHEST4_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST4_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST4_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST4_GIM = 692; }
    return InventoryID.__f_HUNDRED_FOODCHEST4_GIM;
  }
  static set HUNDRED_FOODCHEST4_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST4_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST4_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST5_UIM_done = false;
  static get HUNDRED_FOODCHEST5_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST5_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST5_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST5_UIM = 693; }
    return InventoryID.__f_HUNDRED_FOODCHEST5_UIM;
  }
  static set HUNDRED_FOODCHEST5_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST5_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST5_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST5_GIM_done = false;
  static get HUNDRED_FOODCHEST5_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST5_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST5_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST5_GIM = 694; }
    return InventoryID.__f_HUNDRED_FOODCHEST5_GIM;
  }
  static set HUNDRED_FOODCHEST5_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST5_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST5_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST6_UIM_done = false;
  static get HUNDRED_FOODCHEST6_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST6_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST6_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST6_UIM = 695; }
    return InventoryID.__f_HUNDRED_FOODCHEST6_UIM;
  }
  static set HUNDRED_FOODCHEST6_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST6_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST6_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST6_GIM_done = false;
  static get HUNDRED_FOODCHEST6_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST6_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST6_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST6_GIM = 696; }
    return InventoryID.__f_HUNDRED_FOODCHEST6_GIM;
  }
  static set HUNDRED_FOODCHEST6_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST6_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST6_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST7_UIM_done = false;
  static get HUNDRED_FOODCHEST7_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST7_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST7_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST7_UIM = 697; }
    return InventoryID.__f_HUNDRED_FOODCHEST7_UIM;
  }
  static set HUNDRED_FOODCHEST7_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST7_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST7_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST7_GIM_done = false;
  static get HUNDRED_FOODCHEST7_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST7_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST7_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST7_GIM = 698; }
    return InventoryID.__f_HUNDRED_FOODCHEST7_GIM;
  }
  static set HUNDRED_FOODCHEST7_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST7_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST7_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST8_UIM_done = false;
  static get HUNDRED_FOODCHEST8_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST8_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST8_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST8_UIM = 699; }
    return InventoryID.__f_HUNDRED_FOODCHEST8_UIM;
  }
  static set HUNDRED_FOODCHEST8_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST8_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST8_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST8_GIM_done = false;
  static get HUNDRED_FOODCHEST8_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST8_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST8_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST8_GIM = 700; }
    return InventoryID.__f_HUNDRED_FOODCHEST8_GIM;
  }
  static set HUNDRED_FOODCHEST8_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST8_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST8_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST9_UIM_done = false;
  static get HUNDRED_FOODCHEST9_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST9_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST9_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST9_UIM = 701; }
    return InventoryID.__f_HUNDRED_FOODCHEST9_UIM;
  }
  static set HUNDRED_FOODCHEST9_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST9_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST9_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST9_GIM_done = false;
  static get HUNDRED_FOODCHEST9_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST9_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST9_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST9_GIM = 702; }
    return InventoryID.__f_HUNDRED_FOODCHEST9_GIM;
  }
  static set HUNDRED_FOODCHEST9_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST9_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST9_GIM_done = true; }
  static __f_HUNDRED_FOODCHEST10_UIM_done = false;
  static get HUNDRED_FOODCHEST10_UIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST10_UIM_done) { InventoryID.__f_HUNDRED_FOODCHEST10_UIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST10_UIM = 703; }
    return InventoryID.__f_HUNDRED_FOODCHEST10_UIM;
  }
  static set HUNDRED_FOODCHEST10_UIM(v) { InventoryID.__f_HUNDRED_FOODCHEST10_UIM = v; InventoryID.__f_HUNDRED_FOODCHEST10_UIM_done = true; }
  static __f_HUNDRED_FOODCHEST10_GIM_done = false;
  static get HUNDRED_FOODCHEST10_GIM() {
    if (!InventoryID.__f_HUNDRED_FOODCHEST10_GIM_done) { InventoryID.__f_HUNDRED_FOODCHEST10_GIM_done = true; InventoryID.__f_HUNDRED_FOODCHEST10_GIM = 704; }
    return InventoryID.__f_HUNDRED_FOODCHEST10_GIM;
  }
  static set HUNDRED_FOODCHEST10_GIM(v) { InventoryID.__f_HUNDRED_FOODCHEST10_GIM = v; InventoryID.__f_HUNDRED_FOODCHEST10_GIM_done = true; }
  static __f_ANMA_SHOP_UIM_done = false;
  static get ANMA_SHOP_UIM() {
    if (!InventoryID.__f_ANMA_SHOP_UIM_done) { InventoryID.__f_ANMA_SHOP_UIM_done = true; InventoryID.__f_ANMA_SHOP_UIM = 705; }
    return InventoryID.__f_ANMA_SHOP_UIM;
  }
  static set ANMA_SHOP_UIM(v) { InventoryID.__f_ANMA_SHOP_UIM = v; InventoryID.__f_ANMA_SHOP_UIM_done = true; }
  static __f_ANMA_SHOP_GIM_done = false;
  static get ANMA_SHOP_GIM() {
    if (!InventoryID.__f_ANMA_SHOP_GIM_done) { InventoryID.__f_ANMA_SHOP_GIM_done = true; InventoryID.__f_ANMA_SHOP_GIM = 706; }
    return InventoryID.__f_ANMA_SHOP_GIM;
  }
  static set ANMA_SHOP_GIM(v) { InventoryID.__f_ANMA_SHOP_GIM = v; InventoryID.__f_ANMA_SHOP_GIM_done = true; }
  static __f_LUNAR_RUNESHOP_UIM_done = false;
  static get LUNAR_RUNESHOP_UIM() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_UIM_done) { InventoryID.__f_LUNAR_RUNESHOP_UIM_done = true; InventoryID.__f_LUNAR_RUNESHOP_UIM = 707; }
    return InventoryID.__f_LUNAR_RUNESHOP_UIM;
  }
  static set LUNAR_RUNESHOP_UIM(v) { InventoryID.__f_LUNAR_RUNESHOP_UIM = v; InventoryID.__f_LUNAR_RUNESHOP_UIM_done = true; }
  static __f_LUNAR_RUNESHOP_GIM_done = false;
  static get LUNAR_RUNESHOP_GIM() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_GIM_done) { InventoryID.__f_LUNAR_RUNESHOP_GIM_done = true; InventoryID.__f_LUNAR_RUNESHOP_GIM = 708; }
    return InventoryID.__f_LUNAR_RUNESHOP_GIM;
  }
  static set LUNAR_RUNESHOP_GIM(v) { InventoryID.__f_LUNAR_RUNESHOP_GIM = v; InventoryID.__f_LUNAR_RUNESHOP_GIM_done = true; }
  static __f_LUNAR_RUNESHOP_COMPL_UIM_done = false;
  static get LUNAR_RUNESHOP_COMPL_UIM() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM_done) { InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM_done = true; InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM = 709; }
    return InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM;
  }
  static set LUNAR_RUNESHOP_COMPL_UIM(v) { InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM = v; InventoryID.__f_LUNAR_RUNESHOP_COMPL_UIM_done = true; }
  static __f_LUNAR_RUNESHOP_COMPL_GIM_done = false;
  static get LUNAR_RUNESHOP_COMPL_GIM() {
    if (!InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM_done) { InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM_done = true; InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM = 710; }
    return InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM;
  }
  static set LUNAR_RUNESHOP_COMPL_GIM(v) { InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM = v; InventoryID.__f_LUNAR_RUNESHOP_COMPL_GIM_done = true; }
  static __f_MAGEARENA_RUNESHOP_UIM_done = false;
  static get MAGEARENA_RUNESHOP_UIM() {
    if (!InventoryID.__f_MAGEARENA_RUNESHOP_UIM_done) { InventoryID.__f_MAGEARENA_RUNESHOP_UIM_done = true; InventoryID.__f_MAGEARENA_RUNESHOP_UIM = 711; }
    return InventoryID.__f_MAGEARENA_RUNESHOP_UIM;
  }
  static set MAGEARENA_RUNESHOP_UIM(v) { InventoryID.__f_MAGEARENA_RUNESHOP_UIM = v; InventoryID.__f_MAGEARENA_RUNESHOP_UIM_done = true; }
  static __f_MAGEARENA_RUNESHOP_GIM_done = false;
  static get MAGEARENA_RUNESHOP_GIM() {
    if (!InventoryID.__f_MAGEARENA_RUNESHOP_GIM_done) { InventoryID.__f_MAGEARENA_RUNESHOP_GIM_done = true; InventoryID.__f_MAGEARENA_RUNESHOP_GIM = 712; }
    return InventoryID.__f_MAGEARENA_RUNESHOP_GIM;
  }
  static set MAGEARENA_RUNESHOP_GIM(v) { InventoryID.__f_MAGEARENA_RUNESHOP_GIM = v; InventoryID.__f_MAGEARENA_RUNESHOP_GIM_done = true; }
  static __f_DARKRUNESHOP_CRAP_UIM_done = false;
  static get DARKRUNESHOP_CRAP_UIM() {
    if (!InventoryID.__f_DARKRUNESHOP_CRAP_UIM_done) { InventoryID.__f_DARKRUNESHOP_CRAP_UIM_done = true; InventoryID.__f_DARKRUNESHOP_CRAP_UIM = 713; }
    return InventoryID.__f_DARKRUNESHOP_CRAP_UIM;
  }
  static set DARKRUNESHOP_CRAP_UIM(v) { InventoryID.__f_DARKRUNESHOP_CRAP_UIM = v; InventoryID.__f_DARKRUNESHOP_CRAP_UIM_done = true; }
  static __f_DARKRUNESHOP_CRAP_GIM_done = false;
  static get DARKRUNESHOP_CRAP_GIM() {
    if (!InventoryID.__f_DARKRUNESHOP_CRAP_GIM_done) { InventoryID.__f_DARKRUNESHOP_CRAP_GIM_done = true; InventoryID.__f_DARKRUNESHOP_CRAP_GIM = 714; }
    return InventoryID.__f_DARKRUNESHOP_CRAP_GIM;
  }
  static set DARKRUNESHOP_CRAP_GIM(v) { InventoryID.__f_DARKRUNESHOP_CRAP_GIM = v; InventoryID.__f_DARKRUNESHOP_CRAP_GIM_done = true; }
  static __f_DARKRUNESHOP_UBER_UIM_done = false;
  static get DARKRUNESHOP_UBER_UIM() {
    if (!InventoryID.__f_DARKRUNESHOP_UBER_UIM_done) { InventoryID.__f_DARKRUNESHOP_UBER_UIM_done = true; InventoryID.__f_DARKRUNESHOP_UBER_UIM = 715; }
    return InventoryID.__f_DARKRUNESHOP_UBER_UIM;
  }
  static set DARKRUNESHOP_UBER_UIM(v) { InventoryID.__f_DARKRUNESHOP_UBER_UIM = v; InventoryID.__f_DARKRUNESHOP_UBER_UIM_done = true; }
  static __f_DARKRUNESHOP_UBER_GIM_done = false;
  static get DARKRUNESHOP_UBER_GIM() {
    if (!InventoryID.__f_DARKRUNESHOP_UBER_GIM_done) { InventoryID.__f_DARKRUNESHOP_UBER_GIM_done = true; InventoryID.__f_DARKRUNESHOP_UBER_GIM = 716; }
    return InventoryID.__f_DARKRUNESHOP_UBER_GIM;
  }
  static set DARKRUNESHOP_UBER_GIM(v) { InventoryID.__f_DARKRUNESHOP_UBER_GIM = v; InventoryID.__f_DARKRUNESHOP_UBER_GIM_done = true; }
  static __f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM_done = false;
  static get KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM() {
    if (!InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM_done) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM_done = true; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM = 717; }
    return InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM;
  }
  static set KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM(v) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM = v; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_UIM_done = true; }
  static __f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM_done = false;
  static get KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM() {
    if (!InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM_done) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM_done = true; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM = 718; }
    return InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM;
  }
  static set KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM(v) { InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM = v; InventoryID.__f_KELDAGRIM_QUALITY_WEAPONS_SHOP_GIM_done = true; }
  static __f_KELDAGRIM_GEM_STALL_UIM_done = false;
  static get KELDAGRIM_GEM_STALL_UIM() {
    if (!InventoryID.__f_KELDAGRIM_GEM_STALL_UIM_done) { InventoryID.__f_KELDAGRIM_GEM_STALL_UIM_done = true; InventoryID.__f_KELDAGRIM_GEM_STALL_UIM = 719; }
    return InventoryID.__f_KELDAGRIM_GEM_STALL_UIM;
  }
  static set KELDAGRIM_GEM_STALL_UIM(v) { InventoryID.__f_KELDAGRIM_GEM_STALL_UIM = v; InventoryID.__f_KELDAGRIM_GEM_STALL_UIM_done = true; }
  static __f_KELDAGRIM_GEM_STALL_GIM_done = false;
  static get KELDAGRIM_GEM_STALL_GIM() {
    if (!InventoryID.__f_KELDAGRIM_GEM_STALL_GIM_done) { InventoryID.__f_KELDAGRIM_GEM_STALL_GIM_done = true; InventoryID.__f_KELDAGRIM_GEM_STALL_GIM = 720; }
    return InventoryID.__f_KELDAGRIM_GEM_STALL_GIM;
  }
  static set KELDAGRIM_GEM_STALL_GIM(v) { InventoryID.__f_KELDAGRIM_GEM_STALL_GIM = v; InventoryID.__f_KELDAGRIM_GEM_STALL_GIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_0_UIM_done = false;
  static get PISCARILIUS_FISH_TRADER_0_UIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM = 721; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM;
  }
  static set PISCARILIUS_FISH_TRADER_0_UIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_0_UIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_0_GIM_done = false;
  static get PISCARILIUS_FISH_TRADER_0_GIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM = 722; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM;
  }
  static set PISCARILIUS_FISH_TRADER_0_GIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_0_GIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_250_UIM_done = false;
  static get PISCARILIUS_FISH_TRADER_250_UIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM = 723; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM;
  }
  static set PISCARILIUS_FISH_TRADER_250_UIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_250_UIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_250_GIM_done = false;
  static get PISCARILIUS_FISH_TRADER_250_GIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM = 724; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM;
  }
  static set PISCARILIUS_FISH_TRADER_250_GIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_250_GIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_500_UIM_done = false;
  static get PISCARILIUS_FISH_TRADER_500_UIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM = 725; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM;
  }
  static set PISCARILIUS_FISH_TRADER_500_UIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_500_UIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_500_GIM_done = false;
  static get PISCARILIUS_FISH_TRADER_500_GIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM = 726; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM;
  }
  static set PISCARILIUS_FISH_TRADER_500_GIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_500_GIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_750_UIM_done = false;
  static get PISCARILIUS_FISH_TRADER_750_UIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM = 727; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM;
  }
  static set PISCARILIUS_FISH_TRADER_750_UIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_750_UIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_750_GIM_done = false;
  static get PISCARILIUS_FISH_TRADER_750_GIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM = 728; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM;
  }
  static set PISCARILIUS_FISH_TRADER_750_GIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_750_GIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_1000_UIM_done = false;
  static get PISCARILIUS_FISH_TRADER_1000_UIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM = 729; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM;
  }
  static set PISCARILIUS_FISH_TRADER_1000_UIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_UIM_done = true; }
  static __f_PISCARILIUS_FISH_TRADER_1000_GIM_done = false;
  static get PISCARILIUS_FISH_TRADER_1000_GIM() {
    if (!InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM_done) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM_done = true; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM = 730; }
    return InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM;
  }
  static set PISCARILIUS_FISH_TRADER_1000_GIM(v) { InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM = v; InventoryID.__f_PISCARILIUS_FISH_TRADER_1000_GIM_done = true; }
  static __f_TZHAAR_SHOP_OREANDGEM_UIM_done = false;
  static get TZHAAR_SHOP_OREANDGEM_UIM() {
    if (!InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM_done) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM_done = true; InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM = 731; }
    return InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM;
  }
  static set TZHAAR_SHOP_OREANDGEM_UIM(v) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM = v; InventoryID.__f_TZHAAR_SHOP_OREANDGEM_UIM_done = true; }
  static __f_TZHAAR_SHOP_OREANDGEM_GIM_done = false;
  static get TZHAAR_SHOP_OREANDGEM_GIM() {
    if (!InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM_done) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM_done = true; InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM = 732; }
    return InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM;
  }
  static set TZHAAR_SHOP_OREANDGEM_GIM(v) { InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM = v; InventoryID.__f_TZHAAR_SHOP_OREANDGEM_GIM_done = true; }
  static __f_TZHAAR_SHOP_CITYOREANDGEM_UIM_done = false;
  static get TZHAAR_SHOP_CITYOREANDGEM_UIM() {
    if (!InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM_done) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM_done = true; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM = 733; }
    return InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM;
  }
  static set TZHAAR_SHOP_CITYOREANDGEM_UIM(v) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM = v; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_UIM_done = true; }
  static __f_TZHAAR_SHOP_CITYOREANDGEM_GIM_done = false;
  static get TZHAAR_SHOP_CITYOREANDGEM_GIM() {
    if (!InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM_done) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM_done = true; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM = 734; }
    return InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM;
  }
  static set TZHAAR_SHOP_CITYOREANDGEM_GIM(v) { InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM = v; InventoryID.__f_TZHAAR_SHOP_CITYOREANDGEM_GIM_done = true; }
  static __f_GEMSHOP_UIM_done = false;
  static get GEMSHOP_UIM() {
    if (!InventoryID.__f_GEMSHOP_UIM_done) { InventoryID.__f_GEMSHOP_UIM_done = true; InventoryID.__f_GEMSHOP_UIM = 735; }
    return InventoryID.__f_GEMSHOP_UIM;
  }
  static set GEMSHOP_UIM(v) { InventoryID.__f_GEMSHOP_UIM = v; InventoryID.__f_GEMSHOP_UIM_done = true; }
  static __f_GEMSHOP_GIM_done = false;
  static get GEMSHOP_GIM() {
    if (!InventoryID.__f_GEMSHOP_GIM_done) { InventoryID.__f_GEMSHOP_GIM_done = true; InventoryID.__f_GEMSHOP_GIM = 736; }
    return InventoryID.__f_GEMSHOP_GIM;
  }
  static set GEMSHOP_GIM(v) { InventoryID.__f_GEMSHOP_GIM = v; InventoryID.__f_GEMSHOP_GIM_done = true; }
  static __f_GEMSHOP2_UIM_done = false;
  static get GEMSHOP2_UIM() {
    if (!InventoryID.__f_GEMSHOP2_UIM_done) { InventoryID.__f_GEMSHOP2_UIM_done = true; InventoryID.__f_GEMSHOP2_UIM = 737; }
    return InventoryID.__f_GEMSHOP2_UIM;
  }
  static set GEMSHOP2_UIM(v) { InventoryID.__f_GEMSHOP2_UIM = v; InventoryID.__f_GEMSHOP2_UIM_done = true; }
  static __f_GEMSHOP2_GIM_done = false;
  static get GEMSHOP2_GIM() {
    if (!InventoryID.__f_GEMSHOP2_GIM_done) { InventoryID.__f_GEMSHOP2_GIM_done = true; InventoryID.__f_GEMSHOP2_GIM = 738; }
    return InventoryID.__f_GEMSHOP2_GIM;
  }
  static set GEMSHOP2_GIM(v) { InventoryID.__f_GEMSHOP2_GIM = v; InventoryID.__f_GEMSHOP2_GIM_done = true; }
  static __f_SILVERSHOP_UIM_done = false;
  static get SILVERSHOP_UIM() {
    if (!InventoryID.__f_SILVERSHOP_UIM_done) { InventoryID.__f_SILVERSHOP_UIM_done = true; InventoryID.__f_SILVERSHOP_UIM = 739; }
    return InventoryID.__f_SILVERSHOP_UIM;
  }
  static set SILVERSHOP_UIM(v) { InventoryID.__f_SILVERSHOP_UIM = v; InventoryID.__f_SILVERSHOP_UIM_done = true; }
  static __f_SILVERSHOP_GIM_done = false;
  static get SILVERSHOP_GIM() {
    if (!InventoryID.__f_SILVERSHOP_GIM_done) { InventoryID.__f_SILVERSHOP_GIM_done = true; InventoryID.__f_SILVERSHOP_GIM = 740; }
    return InventoryID.__f_SILVERSHOP_GIM;
  }
  static set SILVERSHOP_GIM(v) { InventoryID.__f_SILVERSHOP_GIM = v; InventoryID.__f_SILVERSHOP_GIM_done = true; }
  static __f_ARDOUGNEGEMSTALL_UIM_done = false;
  static get ARDOUGNEGEMSTALL_UIM() {
    if (!InventoryID.__f_ARDOUGNEGEMSTALL_UIM_done) { InventoryID.__f_ARDOUGNEGEMSTALL_UIM_done = true; InventoryID.__f_ARDOUGNEGEMSTALL_UIM = 741; }
    return InventoryID.__f_ARDOUGNEGEMSTALL_UIM;
  }
  static set ARDOUGNEGEMSTALL_UIM(v) { InventoryID.__f_ARDOUGNEGEMSTALL_UIM = v; InventoryID.__f_ARDOUGNEGEMSTALL_UIM_done = true; }
  static __f_ARDOUGNEGEMSTALL_GIM_done = false;
  static get ARDOUGNEGEMSTALL_GIM() {
    if (!InventoryID.__f_ARDOUGNEGEMSTALL_GIM_done) { InventoryID.__f_ARDOUGNEGEMSTALL_GIM_done = true; InventoryID.__f_ARDOUGNEGEMSTALL_GIM = 742; }
    return InventoryID.__f_ARDOUGNEGEMSTALL_GIM;
  }
  static set ARDOUGNEGEMSTALL_GIM(v) { InventoryID.__f_ARDOUGNEGEMSTALL_GIM = v; InventoryID.__f_ARDOUGNEGEMSTALL_GIM_done = true; }
  static __f_KOURENDGEMSTALL_UIM_done = false;
  static get KOURENDGEMSTALL_UIM() {
    if (!InventoryID.__f_KOURENDGEMSTALL_UIM_done) { InventoryID.__f_KOURENDGEMSTALL_UIM_done = true; InventoryID.__f_KOURENDGEMSTALL_UIM = 743; }
    return InventoryID.__f_KOURENDGEMSTALL_UIM;
  }
  static set KOURENDGEMSTALL_UIM(v) { InventoryID.__f_KOURENDGEMSTALL_UIM = v; InventoryID.__f_KOURENDGEMSTALL_UIM_done = true; }
  static __f_KOURENDGEMSTALL_GIM_done = false;
  static get KOURENDGEMSTALL_GIM() {
    if (!InventoryID.__f_KOURENDGEMSTALL_GIM_done) { InventoryID.__f_KOURENDGEMSTALL_GIM_done = true; InventoryID.__f_KOURENDGEMSTALL_GIM = 744; }
    return InventoryID.__f_KOURENDGEMSTALL_GIM;
  }
  static set KOURENDGEMSTALL_GIM(v) { InventoryID.__f_KOURENDGEMSTALL_GIM = v; InventoryID.__f_KOURENDGEMSTALL_GIM_done = true; }
  static __f_GNOMESHOP_GULLUCK_UIM_done = false;
  static get GNOMESHOP_GULLUCK_UIM() {
    if (!InventoryID.__f_GNOMESHOP_GULLUCK_UIM_done) { InventoryID.__f_GNOMESHOP_GULLUCK_UIM_done = true; InventoryID.__f_GNOMESHOP_GULLUCK_UIM = 745; }
    return InventoryID.__f_GNOMESHOP_GULLUCK_UIM;
  }
  static set GNOMESHOP_GULLUCK_UIM(v) { InventoryID.__f_GNOMESHOP_GULLUCK_UIM = v; InventoryID.__f_GNOMESHOP_GULLUCK_UIM_done = true; }
  static __f_GNOMESHOP_GULLUCK_GIM_done = false;
  static get GNOMESHOP_GULLUCK_GIM() {
    if (!InventoryID.__f_GNOMESHOP_GULLUCK_GIM_done) { InventoryID.__f_GNOMESHOP_GULLUCK_GIM_done = true; InventoryID.__f_GNOMESHOP_GULLUCK_GIM = 746; }
    return InventoryID.__f_GNOMESHOP_GULLUCK_GIM;
  }
  static set GNOMESHOP_GULLUCK_GIM(v) { InventoryID.__f_GNOMESHOP_GULLUCK_GIM = v; InventoryID.__f_GNOMESHOP_GULLUCK_GIM_done = true; }
  static __f_SEED_STALL_UIM_done = false;
  static get SEED_STALL_UIM() {
    if (!InventoryID.__f_SEED_STALL_UIM_done) { InventoryID.__f_SEED_STALL_UIM_done = true; InventoryID.__f_SEED_STALL_UIM = 747; }
    return InventoryID.__f_SEED_STALL_UIM;
  }
  static set SEED_STALL_UIM(v) { InventoryID.__f_SEED_STALL_UIM = v; InventoryID.__f_SEED_STALL_UIM_done = true; }
  static __f_SEED_STALL_GIM_done = false;
  static get SEED_STALL_GIM() {
    if (!InventoryID.__f_SEED_STALL_GIM_done) { InventoryID.__f_SEED_STALL_GIM_done = true; InventoryID.__f_SEED_STALL_GIM = 748; }
    return InventoryID.__f_SEED_STALL_GIM;
  }
  static set SEED_STALL_GIM(v) { InventoryID.__f_SEED_STALL_GIM = v; InventoryID.__f_SEED_STALL_GIM_done = true; }
  static __f_KEBOS_FARMING_SEED_SHOP_UIM_done = false;
  static get KEBOS_FARMING_SEED_SHOP_UIM() {
    if (!InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM_done) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM_done = true; InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM = 749; }
    return InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM;
  }
  static set KEBOS_FARMING_SEED_SHOP_UIM(v) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM = v; InventoryID.__f_KEBOS_FARMING_SEED_SHOP_UIM_done = true; }
  static __f_KEBOS_FARMING_SEED_SHOP_GIM_done = false;
  static get KEBOS_FARMING_SEED_SHOP_GIM() {
    if (!InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM_done) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM_done = true; InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM = 750; }
    return InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM;
  }
  static set KEBOS_FARMING_SEED_SHOP_GIM(v) { InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM = v; InventoryID.__f_KEBOS_FARMING_SEED_SHOP_GIM_done = true; }
  static __f_RUNESHOP_UIM_done = false;
  static get RUNESHOP_UIM() {
    if (!InventoryID.__f_RUNESHOP_UIM_done) { InventoryID.__f_RUNESHOP_UIM_done = true; InventoryID.__f_RUNESHOP_UIM = 751; }
    return InventoryID.__f_RUNESHOP_UIM;
  }
  static set RUNESHOP_UIM(v) { InventoryID.__f_RUNESHOP_UIM = v; InventoryID.__f_RUNESHOP_UIM_done = true; }
  static __f_RUNESHOP_GIM_done = false;
  static get RUNESHOP_GIM() {
    if (!InventoryID.__f_RUNESHOP_GIM_done) { InventoryID.__f_RUNESHOP_GIM_done = true; InventoryID.__f_RUNESHOP_GIM = 752; }
    return InventoryID.__f_RUNESHOP_GIM;
  }
  static set RUNESHOP_GIM(v) { InventoryID.__f_RUNESHOP_GIM = v; InventoryID.__f_RUNESHOP_GIM_done = true; }
  static __f_RUNESHOP_SKILLCAPE_UIM_done = false;
  static get RUNESHOP_SKILLCAPE_UIM() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_UIM_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_UIM_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE_UIM = 753; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE_UIM;
  }
  static set RUNESHOP_SKILLCAPE_UIM(v) { InventoryID.__f_RUNESHOP_SKILLCAPE_UIM = v; InventoryID.__f_RUNESHOP_SKILLCAPE_UIM_done = true; }
  static __f_RUNESHOP_SKILLCAPE_GIM_done = false;
  static get RUNESHOP_SKILLCAPE_GIM() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_GIM_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_GIM_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE_GIM = 754; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE_GIM;
  }
  static set RUNESHOP_SKILLCAPE_GIM(v) { InventoryID.__f_RUNESHOP_SKILLCAPE_GIM = v; InventoryID.__f_RUNESHOP_SKILLCAPE_GIM_done = true; }
  static __f_RUNESHOP_SKILLCAPE_TRIMMED_UIM_done = false;
  static get RUNESHOP_SKILLCAPE_TRIMMED_UIM() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM = 755; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM;
  }
  static set RUNESHOP_SKILLCAPE_TRIMMED_UIM(v) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM = v; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_UIM_done = true; }
  static __f_RUNESHOP_SKILLCAPE_TRIMMED_GIM_done = false;
  static get RUNESHOP_SKILLCAPE_TRIMMED_GIM() {
    if (!InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM_done) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM_done = true; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM = 756; }
    return InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM;
  }
  static set RUNESHOP_SKILLCAPE_TRIMMED_GIM(v) { InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM = v; InventoryID.__f_RUNESHOP_SKILLCAPE_TRIMMED_GIM_done = true; }
  static __f_MAGICSHOP_UIM_done = false;
  static get MAGICSHOP_UIM() {
    if (!InventoryID.__f_MAGICSHOP_UIM_done) { InventoryID.__f_MAGICSHOP_UIM_done = true; InventoryID.__f_MAGICSHOP_UIM = 757; }
    return InventoryID.__f_MAGICSHOP_UIM;
  }
  static set MAGICSHOP_UIM(v) { InventoryID.__f_MAGICSHOP_UIM = v; InventoryID.__f_MAGICSHOP_UIM_done = true; }
  static __f_MAGICSHOP_GIM_done = false;
  static get MAGICSHOP_GIM() {
    if (!InventoryID.__f_MAGICSHOP_GIM_done) { InventoryID.__f_MAGICSHOP_GIM_done = true; InventoryID.__f_MAGICSHOP_GIM = 758; }
    return InventoryID.__f_MAGICSHOP_GIM;
  }
  static set MAGICSHOP_GIM(v) { InventoryID.__f_MAGICSHOP_GIM = v; InventoryID.__f_MAGICSHOP_GIM_done = true; }
  static __f_MAGICGUILDSHOP_UIM_done = false;
  static get MAGICGUILDSHOP_UIM() {
    if (!InventoryID.__f_MAGICGUILDSHOP_UIM_done) { InventoryID.__f_MAGICGUILDSHOP_UIM_done = true; InventoryID.__f_MAGICGUILDSHOP_UIM = 759; }
    return InventoryID.__f_MAGICGUILDSHOP_UIM;
  }
  static set MAGICGUILDSHOP_UIM(v) { InventoryID.__f_MAGICGUILDSHOP_UIM = v; InventoryID.__f_MAGICGUILDSHOP_UIM_done = true; }
  static __f_MAGICGUILDSHOP_GIM_done = false;
  static get MAGICGUILDSHOP_GIM() {
    if (!InventoryID.__f_MAGICGUILDSHOP_GIM_done) { InventoryID.__f_MAGICGUILDSHOP_GIM_done = true; InventoryID.__f_MAGICGUILDSHOP_GIM = 760; }
    return InventoryID.__f_MAGICGUILDSHOP_GIM;
  }
  static set MAGICGUILDSHOP_GIM(v) { InventoryID.__f_MAGICGUILDSHOP_GIM = v; InventoryID.__f_MAGICGUILDSHOP_GIM_done = true; }
  static __f_ARCHERYSHOP_UIM_done = false;
  static get ARCHERYSHOP_UIM() {
    if (!InventoryID.__f_ARCHERYSHOP_UIM_done) { InventoryID.__f_ARCHERYSHOP_UIM_done = true; InventoryID.__f_ARCHERYSHOP_UIM = 761; }
    return InventoryID.__f_ARCHERYSHOP_UIM;
  }
  static set ARCHERYSHOP_UIM(v) { InventoryID.__f_ARCHERYSHOP_UIM = v; InventoryID.__f_ARCHERYSHOP_UIM_done = true; }
  static __f_ARCHERYSHOP_GIM_done = false;
  static get ARCHERYSHOP_GIM() {
    if (!InventoryID.__f_ARCHERYSHOP_GIM_done) { InventoryID.__f_ARCHERYSHOP_GIM_done = true; InventoryID.__f_ARCHERYSHOP_GIM = 762; }
    return InventoryID.__f_ARCHERYSHOP_GIM;
  }
  static set ARCHERYSHOP_GIM(v) { InventoryID.__f_ARCHERYSHOP_GIM = v; InventoryID.__f_ARCHERYSHOP_GIM_done = true; }
  static __f_SALESMAN_RANGING_UIM_done = false;
  static get SALESMAN_RANGING_UIM() {
    if (!InventoryID.__f_SALESMAN_RANGING_UIM_done) { InventoryID.__f_SALESMAN_RANGING_UIM_done = true; InventoryID.__f_SALESMAN_RANGING_UIM = 763; }
    return InventoryID.__f_SALESMAN_RANGING_UIM;
  }
  static set SALESMAN_RANGING_UIM(v) { InventoryID.__f_SALESMAN_RANGING_UIM = v; InventoryID.__f_SALESMAN_RANGING_UIM_done = true; }
  static __f_SALESMAN_RANGING_GIM_done = false;
  static get SALESMAN_RANGING_GIM() {
    if (!InventoryID.__f_SALESMAN_RANGING_GIM_done) { InventoryID.__f_SALESMAN_RANGING_GIM_done = true; InventoryID.__f_SALESMAN_RANGING_GIM = 764; }
    return InventoryID.__f_SALESMAN_RANGING_GIM;
  }
  static set SALESMAN_RANGING_GIM(v) { InventoryID.__f_SALESMAN_RANGING_GIM = v; InventoryID.__f_SALESMAN_RANGING_GIM_done = true; }
  static __f_ARCHERYSHOP2_UIM_done = false;
  static get ARCHERYSHOP2_UIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_UIM_done) { InventoryID.__f_ARCHERYSHOP2_UIM_done = true; InventoryID.__f_ARCHERYSHOP2_UIM = 765; }
    return InventoryID.__f_ARCHERYSHOP2_UIM;
  }
  static set ARCHERYSHOP2_UIM(v) { InventoryID.__f_ARCHERYSHOP2_UIM = v; InventoryID.__f_ARCHERYSHOP2_UIM_done = true; }
  static __f_ARCHERYSHOP2_GIM_done = false;
  static get ARCHERYSHOP2_GIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_GIM_done) { InventoryID.__f_ARCHERYSHOP2_GIM_done = true; InventoryID.__f_ARCHERYSHOP2_GIM = 766; }
    return InventoryID.__f_ARCHERYSHOP2_GIM;
  }
  static set ARCHERYSHOP2_GIM(v) { InventoryID.__f_ARCHERYSHOP2_GIM = v; InventoryID.__f_ARCHERYSHOP2_GIM_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_UIM_done = false;
  static get ARCHERYSHOP2_SKILLCAPE_UIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM = 767; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM;
  }
  static set ARCHERYSHOP2_SKILLCAPE_UIM(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_UIM_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_GIM_done = false;
  static get ARCHERYSHOP2_SKILLCAPE_GIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM = 768; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM;
  }
  static set ARCHERYSHOP2_SKILLCAPE_GIM(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_GIM_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM_done = false;
  static get ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM = 769; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM;
  }
  static set ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_UIM_done = true; }
  static __f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM_done = false;
  static get ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM() {
    if (!InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM_done) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM_done = true; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM = 770; }
    return InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM;
  }
  static set ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM(v) { InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM = v; InventoryID.__f_ARCHERYSHOP2_SKILLCAPE_TRIMMED_GIM_done = true; }
  static __f_STAFFSHOP_UIM_done = false;
  static get STAFFSHOP_UIM() {
    if (!InventoryID.__f_STAFFSHOP_UIM_done) { InventoryID.__f_STAFFSHOP_UIM_done = true; InventoryID.__f_STAFFSHOP_UIM = 771; }
    return InventoryID.__f_STAFFSHOP_UIM;
  }
  static set STAFFSHOP_UIM(v) { InventoryID.__f_STAFFSHOP_UIM = v; InventoryID.__f_STAFFSHOP_UIM_done = true; }
  static __f_STAFFSHOP_GIM_done = false;
  static get STAFFSHOP_GIM() {
    if (!InventoryID.__f_STAFFSHOP_GIM_done) { InventoryID.__f_STAFFSHOP_GIM_done = true; InventoryID.__f_STAFFSHOP_GIM = 772; }
    return InventoryID.__f_STAFFSHOP_GIM;
  }
  static set STAFFSHOP_GIM(v) { InventoryID.__f_STAFFSHOP_GIM = v; InventoryID.__f_STAFFSHOP_GIM_done = true; }
  static __f_MEMBERSTAFFSHOP_UIM_done = false;
  static get MEMBERSTAFFSHOP_UIM() {
    if (!InventoryID.__f_MEMBERSTAFFSHOP_UIM_done) { InventoryID.__f_MEMBERSTAFFSHOP_UIM_done = true; InventoryID.__f_MEMBERSTAFFSHOP_UIM = 773; }
    return InventoryID.__f_MEMBERSTAFFSHOP_UIM;
  }
  static set MEMBERSTAFFSHOP_UIM(v) { InventoryID.__f_MEMBERSTAFFSHOP_UIM = v; InventoryID.__f_MEMBERSTAFFSHOP_UIM_done = true; }
  static __f_MEMBERSTAFFSHOP_GIM_done = false;
  static get MEMBERSTAFFSHOP_GIM() {
    if (!InventoryID.__f_MEMBERSTAFFSHOP_GIM_done) { InventoryID.__f_MEMBERSTAFFSHOP_GIM_done = true; InventoryID.__f_MEMBERSTAFFSHOP_GIM = 774; }
    return InventoryID.__f_MEMBERSTAFFSHOP_GIM;
  }
  static set MEMBERSTAFFSHOP_GIM(v) { InventoryID.__f_MEMBERSTAFFSHOP_GIM = v; InventoryID.__f_MEMBERSTAFFSHOP_GIM_done = true; }
  static __f_RANGING_GUILD_BOWSHOP_UIM_done = false;
  static get RANGING_GUILD_BOWSHOP_UIM() {
    if (!InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM_done) { InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM_done = true; InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM = 775; }
    return InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM;
  }
  static set RANGING_GUILD_BOWSHOP_UIM(v) { InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM = v; InventoryID.__f_RANGING_GUILD_BOWSHOP_UIM_done = true; }
  static __f_RANGING_GUILD_BOWSHOP_GIM_done = false;
  static get RANGING_GUILD_BOWSHOP_GIM() {
    if (!InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM_done) { InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM_done = true; InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM = 776; }
    return InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM;
  }
  static set RANGING_GUILD_BOWSHOP_GIM(v) { InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM = v; InventoryID.__f_RANGING_GUILD_BOWSHOP_GIM_done = true; }
  static __f_ADVENTURERSHOP_UIM_done = false;
  static get ADVENTURERSHOP_UIM() {
    if (!InventoryID.__f_ADVENTURERSHOP_UIM_done) { InventoryID.__f_ADVENTURERSHOP_UIM_done = true; InventoryID.__f_ADVENTURERSHOP_UIM = 777; }
    return InventoryID.__f_ADVENTURERSHOP_UIM;
  }
  static set ADVENTURERSHOP_UIM(v) { InventoryID.__f_ADVENTURERSHOP_UIM = v; InventoryID.__f_ADVENTURERSHOP_UIM_done = true; }
  static __f_ADVENTURERSHOP_GIM_done = false;
  static get ADVENTURERSHOP_GIM() {
    if (!InventoryID.__f_ADVENTURERSHOP_GIM_done) { InventoryID.__f_ADVENTURERSHOP_GIM_done = true; InventoryID.__f_ADVENTURERSHOP_GIM = 778; }
    return InventoryID.__f_ADVENTURERSHOP_GIM;
  }
  static set ADVENTURERSHOP_GIM(v) { InventoryID.__f_ADVENTURERSHOP_GIM = v; InventoryID.__f_ADVENTURERSHOP_GIM_done = true; }
  static __f_GNOMESHOP_UIM_done = false;
  static get GNOMESHOP_UIM() {
    if (!InventoryID.__f_GNOMESHOP_UIM_done) { InventoryID.__f_GNOMESHOP_UIM_done = true; InventoryID.__f_GNOMESHOP_UIM = 779; }
    return InventoryID.__f_GNOMESHOP_UIM;
  }
  static set GNOMESHOP_UIM(v) { InventoryID.__f_GNOMESHOP_UIM = v; InventoryID.__f_GNOMESHOP_UIM_done = true; }
  static __f_GNOMESHOP_GIM_done = false;
  static get GNOMESHOP_GIM() {
    if (!InventoryID.__f_GNOMESHOP_GIM_done) { InventoryID.__f_GNOMESHOP_GIM_done = true; InventoryID.__f_GNOMESHOP_GIM = 780; }
    return InventoryID.__f_GNOMESHOP_GIM;
  }
  static set GNOMESHOP_GIM(v) { InventoryID.__f_GNOMESHOP_GIM = v; InventoryID.__f_GNOMESHOP_GIM_done = true; }
  static __f_GENERALLEGENDS_UIM_done = false;
  static get GENERALLEGENDS_UIM() {
    if (!InventoryID.__f_GENERALLEGENDS_UIM_done) { InventoryID.__f_GENERALLEGENDS_UIM_done = true; InventoryID.__f_GENERALLEGENDS_UIM = 781; }
    return InventoryID.__f_GENERALLEGENDS_UIM;
  }
  static set GENERALLEGENDS_UIM(v) { InventoryID.__f_GENERALLEGENDS_UIM = v; InventoryID.__f_GENERALLEGENDS_UIM_done = true; }
  static __f_GENERALLEGENDS_GIM_done = false;
  static get GENERALLEGENDS_GIM() {
    if (!InventoryID.__f_GENERALLEGENDS_GIM_done) { InventoryID.__f_GENERALLEGENDS_GIM_done = true; InventoryID.__f_GENERALLEGENDS_GIM = 782; }
    return InventoryID.__f_GENERALLEGENDS_GIM;
  }
  static set GENERALLEGENDS_GIM(v) { InventoryID.__f_GENERALLEGENDS_GIM = v; InventoryID.__f_GENERALLEGENDS_GIM_done = true; }
  static __f_INV_PLAYER_FALLBACK_done = false;
  static get INV_PLAYER_FALLBACK() {
    if (!InventoryID.__f_INV_PLAYER_FALLBACK_done) { InventoryID.__f_INV_PLAYER_FALLBACK_done = true; InventoryID.__f_INV_PLAYER_FALLBACK = 783; }
    return InventoryID.__f_INV_PLAYER_FALLBACK;
  }
  static set INV_PLAYER_FALLBACK(v) { InventoryID.__f_INV_PLAYER_FALLBACK = v; InventoryID.__f_INV_PLAYER_FALLBACK_done = true; }
  static __f_WINE_MERCHANT_DEFAULT_IRON_done = false;
  static get WINE_MERCHANT_DEFAULT_IRON() {
    if (!InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON_done) { InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON_done = true; InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON = 784; }
    return InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON;
  }
  static set WINE_MERCHANT_DEFAULT_IRON(v) { InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON = v; InventoryID.__f_WINE_MERCHANT_DEFAULT_IRON_done = true; }
  static __f_WINE_MERCHANT_DEFAULT_UIM_done = false;
  static get WINE_MERCHANT_DEFAULT_UIM() {
    if (!InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM_done) { InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM_done = true; InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM = 785; }
    return InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM;
  }
  static set WINE_MERCHANT_DEFAULT_UIM(v) { InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM = v; InventoryID.__f_WINE_MERCHANT_DEFAULT_UIM_done = true; }
  static __f_WINE_MERCHANT_DEFAULT_GIM_done = false;
  static get WINE_MERCHANT_DEFAULT_GIM() {
    if (!InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM_done) { InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM_done = true; InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM = 786; }
    return InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM;
  }
  static set WINE_MERCHANT_DEFAULT_GIM(v) { InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM = v; InventoryID.__f_WINE_MERCHANT_DEFAULT_GIM_done = true; }
  static __f_WINE_VINEGAR_MERCHANT_IRON_done = false;
  static get WINE_VINEGAR_MERCHANT_IRON() {
    if (!InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON_done) { InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON_done = true; InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON = 787; }
    return InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON;
  }
  static set WINE_VINEGAR_MERCHANT_IRON(v) { InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON = v; InventoryID.__f_WINE_VINEGAR_MERCHANT_IRON_done = true; }
  static __f_WINE_VINEGAR_MERCHANT_UIM_done = false;
  static get WINE_VINEGAR_MERCHANT_UIM() {
    if (!InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM_done) { InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM_done = true; InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM = 788; }
    return InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM;
  }
  static set WINE_VINEGAR_MERCHANT_UIM(v) { InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM = v; InventoryID.__f_WINE_VINEGAR_MERCHANT_UIM_done = true; }
  static __f_WINE_VINEGAR_MERCHANT_GIM_done = false;
  static get WINE_VINEGAR_MERCHANT_GIM() {
    if (!InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM_done) { InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM_done = true; InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM = 789; }
    return InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM;
  }
  static set WINE_VINEGAR_MERCHANT_GIM(v) { InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM = v; InventoryID.__f_WINE_VINEGAR_MERCHANT_GIM_done = true; }
  static __f_WINE_MERCHANT_FREE_IRON_done = false;
  static get WINE_MERCHANT_FREE_IRON() {
    if (!InventoryID.__f_WINE_MERCHANT_FREE_IRON_done) { InventoryID.__f_WINE_MERCHANT_FREE_IRON_done = true; InventoryID.__f_WINE_MERCHANT_FREE_IRON = 790; }
    return InventoryID.__f_WINE_MERCHANT_FREE_IRON;
  }
  static set WINE_MERCHANT_FREE_IRON(v) { InventoryID.__f_WINE_MERCHANT_FREE_IRON = v; InventoryID.__f_WINE_MERCHANT_FREE_IRON_done = true; }
  static __f_WINE_MERCHANT_FREE_UIM_done = false;
  static get WINE_MERCHANT_FREE_UIM() {
    if (!InventoryID.__f_WINE_MERCHANT_FREE_UIM_done) { InventoryID.__f_WINE_MERCHANT_FREE_UIM_done = true; InventoryID.__f_WINE_MERCHANT_FREE_UIM = 791; }
    return InventoryID.__f_WINE_MERCHANT_FREE_UIM;
  }
  static set WINE_MERCHANT_FREE_UIM(v) { InventoryID.__f_WINE_MERCHANT_FREE_UIM = v; InventoryID.__f_WINE_MERCHANT_FREE_UIM_done = true; }
  static __f_WINE_MERCHANT_FREE_GIM_done = false;
  static get WINE_MERCHANT_FREE_GIM() {
    if (!InventoryID.__f_WINE_MERCHANT_FREE_GIM_done) { InventoryID.__f_WINE_MERCHANT_FREE_GIM_done = true; InventoryID.__f_WINE_MERCHANT_FREE_GIM = 792; }
    return InventoryID.__f_WINE_MERCHANT_FREE_GIM;
  }
  static set WINE_MERCHANT_FREE_GIM(v) { InventoryID.__f_WINE_MERCHANT_FREE_GIM = v; InventoryID.__f_WINE_MERCHANT_FREE_GIM_done = true; }
  static __f_FEUD_ALISPUB_IM_done = false;
  static get FEUD_ALISPUB_IM() {
    if (!InventoryID.__f_FEUD_ALISPUB_IM_done) { InventoryID.__f_FEUD_ALISPUB_IM_done = true; InventoryID.__f_FEUD_ALISPUB_IM = 793; }
    return InventoryID.__f_FEUD_ALISPUB_IM;
  }
  static set FEUD_ALISPUB_IM(v) { InventoryID.__f_FEUD_ALISPUB_IM = v; InventoryID.__f_FEUD_ALISPUB_IM_done = true; }
  static __f_FEUD_ALISPUB_UIM_done = false;
  static get FEUD_ALISPUB_UIM() {
    if (!InventoryID.__f_FEUD_ALISPUB_UIM_done) { InventoryID.__f_FEUD_ALISPUB_UIM_done = true; InventoryID.__f_FEUD_ALISPUB_UIM = 794; }
    return InventoryID.__f_FEUD_ALISPUB_UIM;
  }
  static set FEUD_ALISPUB_UIM(v) { InventoryID.__f_FEUD_ALISPUB_UIM = v; InventoryID.__f_FEUD_ALISPUB_UIM_done = true; }
  static __f_FEUD_ALISPUB_GIM_done = false;
  static get FEUD_ALISPUB_GIM() {
    if (!InventoryID.__f_FEUD_ALISPUB_GIM_done) { InventoryID.__f_FEUD_ALISPUB_GIM_done = true; InventoryID.__f_FEUD_ALISPUB_GIM = 795; }
    return InventoryID.__f_FEUD_ALISPUB_GIM;
  }
  static set FEUD_ALISPUB_GIM(v) { InventoryID.__f_FEUD_ALISPUB_GIM = v; InventoryID.__f_FEUD_ALISPUB_GIM_done = true; }
  static __f_LEAGUE_3_GENERALSHOP1_done = false;
  static get LEAGUE_3_GENERALSHOP1() {
    if (!InventoryID.__f_LEAGUE_3_GENERALSHOP1_done) { InventoryID.__f_LEAGUE_3_GENERALSHOP1_done = true; InventoryID.__f_LEAGUE_3_GENERALSHOP1 = 796; }
    return InventoryID.__f_LEAGUE_3_GENERALSHOP1;
  }
  static set LEAGUE_3_GENERALSHOP1(v) { InventoryID.__f_LEAGUE_3_GENERALSHOP1 = v; InventoryID.__f_LEAGUE_3_GENERALSHOP1_done = true; }
  static __f_LOOT_INV_ACCESS_done = false;
  static get LOOT_INV_ACCESS() {
    if (!InventoryID.__f_LOOT_INV_ACCESS_done) { InventoryID.__f_LOOT_INV_ACCESS_done = true; InventoryID.__f_LOOT_INV_ACCESS = 797; }
    return InventoryID.__f_LOOT_INV_ACCESS;
  }
  static set LOOT_INV_ACCESS(v) { InventoryID.__f_LOOT_INV_ACCESS = v; InventoryID.__f_LOOT_INV_ACCESS_done = true; }
  static __f_PVPA_SHOP_INV_done = false;
  static get PVPA_SHOP_INV() {
    if (!InventoryID.__f_PVPA_SHOP_INV_done) { InventoryID.__f_PVPA_SHOP_INV_done = true; InventoryID.__f_PVPA_SHOP_INV = 798; }
    return InventoryID.__f_PVPA_SHOP_INV;
  }
  static set PVPA_SHOP_INV(v) { InventoryID.__f_PVPA_SHOP_INV = v; InventoryID.__f_PVPA_SHOP_INV_done = true; }
  static __f_GOTR_REWARD_SHOP_ALL_done = false;
  static get GOTR_REWARD_SHOP_ALL() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_ALL_done) { InventoryID.__f_GOTR_REWARD_SHOP_ALL_done = true; InventoryID.__f_GOTR_REWARD_SHOP_ALL = 799; }
    return InventoryID.__f_GOTR_REWARD_SHOP_ALL;
  }
  static set GOTR_REWARD_SHOP_ALL(v) { InventoryID.__f_GOTR_REWARD_SHOP_ALL = v; InventoryID.__f_GOTR_REWARD_SHOP_ALL_done = true; }
  static __f_GOTR_REWARD_SHOP_NONE_done = false;
  static get GOTR_REWARD_SHOP_NONE() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_NONE_done) { InventoryID.__f_GOTR_REWARD_SHOP_NONE_done = true; InventoryID.__f_GOTR_REWARD_SHOP_NONE = 800; }
    return InventoryID.__f_GOTR_REWARD_SHOP_NONE;
  }
  static set GOTR_REWARD_SHOP_NONE(v) { InventoryID.__f_GOTR_REWARD_SHOP_NONE = v; InventoryID.__f_GOTR_REWARD_SHOP_NONE_done = true; }
  static __f_GOTR_REWARD_SHOP_LAW_done = false;
  static get GOTR_REWARD_SHOP_LAW() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_LAW_done) { InventoryID.__f_GOTR_REWARD_SHOP_LAW_done = true; InventoryID.__f_GOTR_REWARD_SHOP_LAW = 801; }
    return InventoryID.__f_GOTR_REWARD_SHOP_LAW;
  }
  static set GOTR_REWARD_SHOP_LAW(v) { InventoryID.__f_GOTR_REWARD_SHOP_LAW = v; InventoryID.__f_GOTR_REWARD_SHOP_LAW_done = true; }
  static __f_GOTR_REWARD_SHOP_DEATH_done = false;
  static get GOTR_REWARD_SHOP_DEATH() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_DEATH_done) { InventoryID.__f_GOTR_REWARD_SHOP_DEATH_done = true; InventoryID.__f_GOTR_REWARD_SHOP_DEATH = 802; }
    return InventoryID.__f_GOTR_REWARD_SHOP_DEATH;
  }
  static set GOTR_REWARD_SHOP_DEATH(v) { InventoryID.__f_GOTR_REWARD_SHOP_DEATH = v; InventoryID.__f_GOTR_REWARD_SHOP_DEATH_done = true; }
  static __f_GOTR_REWARD_SHOP_BLOOD_done = false;
  static get GOTR_REWARD_SHOP_BLOOD() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_BLOOD_done) { InventoryID.__f_GOTR_REWARD_SHOP_BLOOD_done = true; InventoryID.__f_GOTR_REWARD_SHOP_BLOOD = 803; }
    return InventoryID.__f_GOTR_REWARD_SHOP_BLOOD;
  }
  static set GOTR_REWARD_SHOP_BLOOD(v) { InventoryID.__f_GOTR_REWARD_SHOP_BLOOD = v; InventoryID.__f_GOTR_REWARD_SHOP_BLOOD_done = true; }
  static __f_GOTR_REWARD_SHOP_LAW_DEATH_done = false;
  static get GOTR_REWARD_SHOP_LAW_DEATH() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH_done) { InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH_done = true; InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH = 804; }
    return InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH;
  }
  static set GOTR_REWARD_SHOP_LAW_DEATH(v) { InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH = v; InventoryID.__f_GOTR_REWARD_SHOP_LAW_DEATH_done = true; }
  static __f_GOTR_REWARD_SHOP_LAW_BLOOD_done = false;
  static get GOTR_REWARD_SHOP_LAW_BLOOD() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD_done) { InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD_done = true; InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD = 805; }
    return InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD;
  }
  static set GOTR_REWARD_SHOP_LAW_BLOOD(v) { InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD = v; InventoryID.__f_GOTR_REWARD_SHOP_LAW_BLOOD_done = true; }
  static __f_GOTR_REWARD_SHOP_DEATH_BLOOD_done = false;
  static get GOTR_REWARD_SHOP_DEATH_BLOOD() {
    if (!InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD_done) { InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD_done = true; InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD = 806; }
    return InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD;
  }
  static set GOTR_REWARD_SHOP_DEATH_BLOOD(v) { InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD = v; InventoryID.__f_GOTR_REWARD_SHOP_DEATH_BLOOD_done = true; }
  static __f_TOA_MIDRAIDLOOT_BUNDLE1_done = false;
  static get TOA_MIDRAIDLOOT_BUNDLE1() {
    if (!InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1_done) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1_done = true; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1 = 807; }
    return InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1;
  }
  static set TOA_MIDRAIDLOOT_BUNDLE1(v) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1 = v; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE1_done = true; }
  static __f_TOA_MIDRAIDLOOT_BUNDLE2_done = false;
  static get TOA_MIDRAIDLOOT_BUNDLE2() {
    if (!InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2_done) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2_done = true; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2 = 808; }
    return InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2;
  }
  static set TOA_MIDRAIDLOOT_BUNDLE2(v) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2 = v; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE2_done = true; }
  static __f_TOA_MIDRAIDLOOT_BUNDLE3_done = false;
  static get TOA_MIDRAIDLOOT_BUNDLE3() {
    if (!InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3_done) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3_done = true; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3 = 809; }
    return InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3;
  }
  static set TOA_MIDRAIDLOOT_BUNDLE3(v) { InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3 = v; InventoryID.__f_TOA_MIDRAIDLOOT_BUNDLE3_done = true; }
  static __f_TOA_MIDRAIDLOOT_BAG_done = false;
  static get TOA_MIDRAIDLOOT_BAG() {
    if (!InventoryID.__f_TOA_MIDRAIDLOOT_BAG_done) { InventoryID.__f_TOA_MIDRAIDLOOT_BAG_done = true; InventoryID.__f_TOA_MIDRAIDLOOT_BAG = 810; }
    return InventoryID.__f_TOA_MIDRAIDLOOT_BAG;
  }
  static set TOA_MIDRAIDLOOT_BAG(v) { InventoryID.__f_TOA_MIDRAIDLOOT_BAG = v; InventoryID.__f_TOA_MIDRAIDLOOT_BAG_done = true; }
  static __f_TOA_CHESTS_done = false;
  static get TOA_CHESTS() {
    if (!InventoryID.__f_TOA_CHESTS_done) { InventoryID.__f_TOA_CHESTS_done = true; InventoryID.__f_TOA_CHESTS = 811; }
    return InventoryID.__f_TOA_CHESTS;
  }
  static set TOA_CHESTS(v) { InventoryID.__f_TOA_CHESTS = v; InventoryID.__f_TOA_CHESTS_done = true; }
  static __f_BH_RISK_CACHE_done = false;
  static get BH_RISK_CACHE() {
    if (!InventoryID.__f_BH_RISK_CACHE_done) { InventoryID.__f_BH_RISK_CACHE_done = true; InventoryID.__f_BH_RISK_CACHE = 812; }
    return InventoryID.__f_BH_RISK_CACHE;
  }
  static set BH_RISK_CACHE(v) { InventoryID.__f_BH_RISK_CACHE = v; InventoryID.__f_BH_RISK_CACHE_done = true; }
  static __f_OMNISHOP_INV_TEMP_done = false;
  static get OMNISHOP_INV_TEMP() {
    if (!InventoryID.__f_OMNISHOP_INV_TEMP_done) { InventoryID.__f_OMNISHOP_INV_TEMP_done = true; InventoryID.__f_OMNISHOP_INV_TEMP = 813; }
    return InventoryID.__f_OMNISHOP_INV_TEMP;
  }
  static set OMNISHOP_INV_TEMP(v) { InventoryID.__f_OMNISHOP_INV_TEMP = v; InventoryID.__f_OMNISHOP_INV_TEMP_done = true; }
  static __f_FORESTRY_KIT_done = false;
  static get FORESTRY_KIT() {
    if (!InventoryID.__f_FORESTRY_KIT_done) { InventoryID.__f_FORESTRY_KIT_done = true; InventoryID.__f_FORESTRY_KIT = 814; }
    return InventoryID.__f_FORESTRY_KIT;
  }
  static set FORESTRY_KIT(v) { InventoryID.__f_FORESTRY_KIT = v; InventoryID.__f_FORESTRY_KIT_done = true; }
  static __f_FORESTRY_SHOP_LOG_STORAGE_done = false;
  static get FORESTRY_SHOP_LOG_STORAGE() {
    if (!InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE_done) { InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE_done = true; InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE = 815; }
    return InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE;
  }
  static set FORESTRY_SHOP_LOG_STORAGE(v) { InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE = v; InventoryID.__f_FORESTRY_SHOP_LOG_STORAGE_done = true; }
  static __f_DT2_VAULT_SHOP_done = false;
  static get DT2_VAULT_SHOP() {
    if (!InventoryID.__f_DT2_VAULT_SHOP_done) { InventoryID.__f_DT2_VAULT_SHOP_done = true; InventoryID.__f_DT2_VAULT_SHOP = 816; }
    return InventoryID.__f_DT2_VAULT_SHOP;
  }
  static set DT2_VAULT_SHOP(v) { InventoryID.__f_DT2_VAULT_SHOP = v; InventoryID.__f_DT2_VAULT_SHOP_done = true; }
  static __f_TRADER_SHOP_PISCARILIUS_done = false;
  static get TRADER_SHOP_PISCARILIUS() {
    if (!InventoryID.__f_TRADER_SHOP_PISCARILIUS_done) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_done = true; InventoryID.__f_TRADER_SHOP_PISCARILIUS = 817; }
    return InventoryID.__f_TRADER_SHOP_PISCARILIUS;
  }
  static set TRADER_SHOP_PISCARILIUS(v) { InventoryID.__f_TRADER_SHOP_PISCARILIUS = v; InventoryID.__f_TRADER_SHOP_PISCARILIUS_done = true; }
  static __f_TRADER_SHOP_PISCARILIUS_IRON_done = false;
  static get TRADER_SHOP_PISCARILIUS_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON_done) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON_done = true; InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON = 818; }
    return InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON;
  }
  static set TRADER_SHOP_PISCARILIUS_IRON(v) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON = v; InventoryID.__f_TRADER_SHOP_PISCARILIUS_IRON_done = true; }
  static __f_TRADER_SHOP_PISCARILIUS_UIM_done = false;
  static get TRADER_SHOP_PISCARILIUS_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM_done) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM_done = true; InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM = 819; }
    return InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM;
  }
  static set TRADER_SHOP_PISCARILIUS_UIM(v) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM = v; InventoryID.__f_TRADER_SHOP_PISCARILIUS_UIM_done = true; }
  static __f_TRADER_SHOP_PISCARILIUS_GIM_done = false;
  static get TRADER_SHOP_PISCARILIUS_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM_done) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM_done = true; InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM = 820; }
    return InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM;
  }
  static set TRADER_SHOP_PISCARILIUS_GIM(v) { InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM = v; InventoryID.__f_TRADER_SHOP_PISCARILIUS_GIM_done = true; }
  static __f_TRADER_SHOP_LANDSEND_done = false;
  static get TRADER_SHOP_LANDSEND() {
    if (!InventoryID.__f_TRADER_SHOP_LANDSEND_done) { InventoryID.__f_TRADER_SHOP_LANDSEND_done = true; InventoryID.__f_TRADER_SHOP_LANDSEND = 821; }
    return InventoryID.__f_TRADER_SHOP_LANDSEND;
  }
  static set TRADER_SHOP_LANDSEND(v) { InventoryID.__f_TRADER_SHOP_LANDSEND = v; InventoryID.__f_TRADER_SHOP_LANDSEND_done = true; }
  static __f_TRADER_SHOP_LANDSEND_IRON_done = false;
  static get TRADER_SHOP_LANDSEND_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_LANDSEND_IRON_done) { InventoryID.__f_TRADER_SHOP_LANDSEND_IRON_done = true; InventoryID.__f_TRADER_SHOP_LANDSEND_IRON = 822; }
    return InventoryID.__f_TRADER_SHOP_LANDSEND_IRON;
  }
  static set TRADER_SHOP_LANDSEND_IRON(v) { InventoryID.__f_TRADER_SHOP_LANDSEND_IRON = v; InventoryID.__f_TRADER_SHOP_LANDSEND_IRON_done = true; }
  static __f_TRADER_SHOP_LANDSEND_UIM_done = false;
  static get TRADER_SHOP_LANDSEND_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_LANDSEND_UIM_done) { InventoryID.__f_TRADER_SHOP_LANDSEND_UIM_done = true; InventoryID.__f_TRADER_SHOP_LANDSEND_UIM = 823; }
    return InventoryID.__f_TRADER_SHOP_LANDSEND_UIM;
  }
  static set TRADER_SHOP_LANDSEND_UIM(v) { InventoryID.__f_TRADER_SHOP_LANDSEND_UIM = v; InventoryID.__f_TRADER_SHOP_LANDSEND_UIM_done = true; }
  static __f_TRADER_SHOP_LANDSEND_GIM_done = false;
  static get TRADER_SHOP_LANDSEND_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_LANDSEND_GIM_done) { InventoryID.__f_TRADER_SHOP_LANDSEND_GIM_done = true; InventoryID.__f_TRADER_SHOP_LANDSEND_GIM = 824; }
    return InventoryID.__f_TRADER_SHOP_LANDSEND_GIM;
  }
  static set TRADER_SHOP_LANDSEND_GIM(v) { InventoryID.__f_TRADER_SHOP_LANDSEND_GIM = v; InventoryID.__f_TRADER_SHOP_LANDSEND_GIM_done = true; }
  static __f_HUNTING_SHOP_GUILD_done = false;
  static get HUNTING_SHOP_GUILD() {
    if (!InventoryID.__f_HUNTING_SHOP_GUILD_done) { InventoryID.__f_HUNTING_SHOP_GUILD_done = true; InventoryID.__f_HUNTING_SHOP_GUILD = 825; }
    return InventoryID.__f_HUNTING_SHOP_GUILD;
  }
  static set HUNTING_SHOP_GUILD(v) { InventoryID.__f_HUNTING_SHOP_GUILD = v; InventoryID.__f_HUNTING_SHOP_GUILD_done = true; }
  static __f_FUR_SHOP_GUILD_done = false;
  static get FUR_SHOP_GUILD() {
    if (!InventoryID.__f_FUR_SHOP_GUILD_done) { InventoryID.__f_FUR_SHOP_GUILD_done = true; InventoryID.__f_FUR_SHOP_GUILD = 826; }
    return InventoryID.__f_FUR_SHOP_GUILD;
  }
  static set FUR_SHOP_GUILD(v) { InventoryID.__f_FUR_SHOP_GUILD = v; InventoryID.__f_FUR_SHOP_GUILD_done = true; }
  static __f_TRADER_SHOP_FORTIS_done = false;
  static get TRADER_SHOP_FORTIS() {
    if (!InventoryID.__f_TRADER_SHOP_FORTIS_done) { InventoryID.__f_TRADER_SHOP_FORTIS_done = true; InventoryID.__f_TRADER_SHOP_FORTIS = 827; }
    return InventoryID.__f_TRADER_SHOP_FORTIS;
  }
  static set TRADER_SHOP_FORTIS(v) { InventoryID.__f_TRADER_SHOP_FORTIS = v; InventoryID.__f_TRADER_SHOP_FORTIS_done = true; }
  static __f_TRADER_SHOP_FORTIS_IRON_done = false;
  static get TRADER_SHOP_FORTIS_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_FORTIS_IRON_done) { InventoryID.__f_TRADER_SHOP_FORTIS_IRON_done = true; InventoryID.__f_TRADER_SHOP_FORTIS_IRON = 828; }
    return InventoryID.__f_TRADER_SHOP_FORTIS_IRON;
  }
  static set TRADER_SHOP_FORTIS_IRON(v) { InventoryID.__f_TRADER_SHOP_FORTIS_IRON = v; InventoryID.__f_TRADER_SHOP_FORTIS_IRON_done = true; }
  static __f_TRADER_SHOP_FORTIS_UIM_done = false;
  static get TRADER_SHOP_FORTIS_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_FORTIS_UIM_done) { InventoryID.__f_TRADER_SHOP_FORTIS_UIM_done = true; InventoryID.__f_TRADER_SHOP_FORTIS_UIM = 829; }
    return InventoryID.__f_TRADER_SHOP_FORTIS_UIM;
  }
  static set TRADER_SHOP_FORTIS_UIM(v) { InventoryID.__f_TRADER_SHOP_FORTIS_UIM = v; InventoryID.__f_TRADER_SHOP_FORTIS_UIM_done = true; }
  static __f_TRADER_SHOP_FORTIS_GIM_done = false;
  static get TRADER_SHOP_FORTIS_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_FORTIS_GIM_done) { InventoryID.__f_TRADER_SHOP_FORTIS_GIM_done = true; InventoryID.__f_TRADER_SHOP_FORTIS_GIM = 830; }
    return InventoryID.__f_TRADER_SHOP_FORTIS_GIM;
  }
  static set TRADER_SHOP_FORTIS_GIM(v) { InventoryID.__f_TRADER_SHOP_FORTIS_GIM = v; InventoryID.__f_TRADER_SHOP_FORTIS_GIM_done = true; }
  static __f_TRADER_SHOP_ALDARIN_done = false;
  static get TRADER_SHOP_ALDARIN() {
    if (!InventoryID.__f_TRADER_SHOP_ALDARIN_done) { InventoryID.__f_TRADER_SHOP_ALDARIN_done = true; InventoryID.__f_TRADER_SHOP_ALDARIN = 831; }
    return InventoryID.__f_TRADER_SHOP_ALDARIN;
  }
  static set TRADER_SHOP_ALDARIN(v) { InventoryID.__f_TRADER_SHOP_ALDARIN = v; InventoryID.__f_TRADER_SHOP_ALDARIN_done = true; }
  static __f_TRADER_SHOP_ALDARIN_IRON_done = false;
  static get TRADER_SHOP_ALDARIN_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_ALDARIN_IRON_done) { InventoryID.__f_TRADER_SHOP_ALDARIN_IRON_done = true; InventoryID.__f_TRADER_SHOP_ALDARIN_IRON = 832; }
    return InventoryID.__f_TRADER_SHOP_ALDARIN_IRON;
  }
  static set TRADER_SHOP_ALDARIN_IRON(v) { InventoryID.__f_TRADER_SHOP_ALDARIN_IRON = v; InventoryID.__f_TRADER_SHOP_ALDARIN_IRON_done = true; }
  static __f_TRADER_SHOP_ALDARIN_UIM_done = false;
  static get TRADER_SHOP_ALDARIN_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_ALDARIN_UIM_done) { InventoryID.__f_TRADER_SHOP_ALDARIN_UIM_done = true; InventoryID.__f_TRADER_SHOP_ALDARIN_UIM = 833; }
    return InventoryID.__f_TRADER_SHOP_ALDARIN_UIM;
  }
  static set TRADER_SHOP_ALDARIN_UIM(v) { InventoryID.__f_TRADER_SHOP_ALDARIN_UIM = v; InventoryID.__f_TRADER_SHOP_ALDARIN_UIM_done = true; }
  static __f_TRADER_SHOP_ALDARIN_GIM_done = false;
  static get TRADER_SHOP_ALDARIN_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_ALDARIN_GIM_done) { InventoryID.__f_TRADER_SHOP_ALDARIN_GIM_done = true; InventoryID.__f_TRADER_SHOP_ALDARIN_GIM = 834; }
    return InventoryID.__f_TRADER_SHOP_ALDARIN_GIM;
  }
  static set TRADER_SHOP_ALDARIN_GIM(v) { InventoryID.__f_TRADER_SHOP_ALDARIN_GIM = v; InventoryID.__f_TRADER_SHOP_ALDARIN_GIM_done = true; }
  static __f_TRADER_SHOP_SUNSETCOAST_done = false;
  static get TRADER_SHOP_SUNSETCOAST() {
    if (!InventoryID.__f_TRADER_SHOP_SUNSETCOAST_done) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_done = true; InventoryID.__f_TRADER_SHOP_SUNSETCOAST = 835; }
    return InventoryID.__f_TRADER_SHOP_SUNSETCOAST;
  }
  static set TRADER_SHOP_SUNSETCOAST(v) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST = v; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_done = true; }
  static __f_TRADER_SHOP_SUNSETCOAST_IRON_done = false;
  static get TRADER_SHOP_SUNSETCOAST_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON_done) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON_done = true; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON = 836; }
    return InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON;
  }
  static set TRADER_SHOP_SUNSETCOAST_IRON(v) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON = v; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_IRON_done = true; }
  static __f_TRADER_SHOP_SUNSETCOAST_UIM_done = false;
  static get TRADER_SHOP_SUNSETCOAST_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM_done) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM_done = true; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM = 837; }
    return InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM;
  }
  static set TRADER_SHOP_SUNSETCOAST_UIM(v) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM = v; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_UIM_done = true; }
  static __f_TRADER_SHOP_SUNSETCOAST_GIM_done = false;
  static get TRADER_SHOP_SUNSETCOAST_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM_done) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM_done = true; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM = 838; }
    return InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM;
  }
  static set TRADER_SHOP_SUNSETCOAST_GIM(v) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM = v; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_GIM_done = true; }
  static __f_TRADER_SHOP_TEMPESTUS_done = false;
  static get TRADER_SHOP_TEMPESTUS() {
    if (!InventoryID.__f_TRADER_SHOP_TEMPESTUS_done) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_done = true; InventoryID.__f_TRADER_SHOP_TEMPESTUS = 839; }
    return InventoryID.__f_TRADER_SHOP_TEMPESTUS;
  }
  static set TRADER_SHOP_TEMPESTUS(v) { InventoryID.__f_TRADER_SHOP_TEMPESTUS = v; InventoryID.__f_TRADER_SHOP_TEMPESTUS_done = true; }
  static __f_TRADER_SHOP_TEMPESTUS_IRON_done = false;
  static get TRADER_SHOP_TEMPESTUS_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON_done) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON_done = true; InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON = 840; }
    return InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON;
  }
  static set TRADER_SHOP_TEMPESTUS_IRON(v) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON = v; InventoryID.__f_TRADER_SHOP_TEMPESTUS_IRON_done = true; }
  static __f_TRADER_SHOP_TEMPESTUS_UIM_done = false;
  static get TRADER_SHOP_TEMPESTUS_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM_done) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM_done = true; InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM = 841; }
    return InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM;
  }
  static set TRADER_SHOP_TEMPESTUS_UIM(v) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM = v; InventoryID.__f_TRADER_SHOP_TEMPESTUS_UIM_done = true; }
  static __f_TRADER_SHOP_TEMPESTUS_GIM_done = false;
  static get TRADER_SHOP_TEMPESTUS_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM_done) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM_done = true; InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM = 842; }
    return InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM;
  }
  static set TRADER_SHOP_TEMPESTUS_GIM(v) { InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM = v; InventoryID.__f_TRADER_SHOP_TEMPESTUS_GIM_done = true; }
  static __f_COLOSSEUM_REWARDS_done = false;
  static get COLOSSEUM_REWARDS() {
    if (!InventoryID.__f_COLOSSEUM_REWARDS_done) { InventoryID.__f_COLOSSEUM_REWARDS_done = true; InventoryID.__f_COLOSSEUM_REWARDS = 843; }
    return InventoryID.__f_COLOSSEUM_REWARDS;
  }
  static set COLOSSEUM_REWARDS(v) { InventoryID.__f_COLOSSEUM_REWARDS = v; InventoryID.__f_COLOSSEUM_REWARDS_done = true; }
  static __f_COLOSSEUM_REWARDS_FUTURE_done = false;
  static get COLOSSEUM_REWARDS_FUTURE() {
    if (!InventoryID.__f_COLOSSEUM_REWARDS_FUTURE_done) { InventoryID.__f_COLOSSEUM_REWARDS_FUTURE_done = true; InventoryID.__f_COLOSSEUM_REWARDS_FUTURE = 844; }
    return InventoryID.__f_COLOSSEUM_REWARDS_FUTURE;
  }
  static set COLOSSEUM_REWARDS_FUTURE(v) { InventoryID.__f_COLOSSEUM_REWARDS_FUTURE = v; InventoryID.__f_COLOSSEUM_REWARDS_FUTURE_done = true; }
  static __f_COLOSSEUM_REWARDS_PREVIOUS_done = false;
  static get COLOSSEUM_REWARDS_PREVIOUS() {
    if (!InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS_done) { InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS_done = true; InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS = 845; }
    return InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS;
  }
  static set COLOSSEUM_REWARDS_PREVIOUS(v) { InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS = v; InventoryID.__f_COLOSSEUM_REWARDS_PREVIOUS_done = true; }
  static __f_DISARM_SLOT_done = false;
  static get DISARM_SLOT() {
    if (!InventoryID.__f_DISARM_SLOT_done) { InventoryID.__f_DISARM_SLOT_done = true; InventoryID.__f_DISARM_SLOT = 846; }
    return InventoryID.__f_DISARM_SLOT;
  }
  static set DISARM_SLOT(v) { InventoryID.__f_DISARM_SLOT = v; InventoryID.__f_DISARM_SLOT_done = true; }
  static __f_PMOON_REWARDINV_done = false;
  static get PMOON_REWARDINV() {
    if (!InventoryID.__f_PMOON_REWARDINV_done) { InventoryID.__f_PMOON_REWARDINV_done = true; InventoryID.__f_PMOON_REWARDINV = 847; }
    return InventoryID.__f_PMOON_REWARDINV;
  }
  static set PMOON_REWARDINV(v) { InventoryID.__f_PMOON_REWARDINV = v; InventoryID.__f_PMOON_REWARDINV_done = true; }
  static __f_CAM_TORUM_SHOP_GENERAL_done = false;
  static get CAM_TORUM_SHOP_GENERAL() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_GENERAL_done) { InventoryID.__f_CAM_TORUM_SHOP_GENERAL_done = true; InventoryID.__f_CAM_TORUM_SHOP_GENERAL = 848; }
    return InventoryID.__f_CAM_TORUM_SHOP_GENERAL;
  }
  static set CAM_TORUM_SHOP_GENERAL(v) { InventoryID.__f_CAM_TORUM_SHOP_GENERAL = v; InventoryID.__f_CAM_TORUM_SHOP_GENERAL_done = true; }
  static __f_CAM_TORUM_SHOP_MAGIC_done = false;
  static get CAM_TORUM_SHOP_MAGIC() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_MAGIC_done) { InventoryID.__f_CAM_TORUM_SHOP_MAGIC_done = true; InventoryID.__f_CAM_TORUM_SHOP_MAGIC = 849; }
    return InventoryID.__f_CAM_TORUM_SHOP_MAGIC;
  }
  static set CAM_TORUM_SHOP_MAGIC(v) { InventoryID.__f_CAM_TORUM_SHOP_MAGIC = v; InventoryID.__f_CAM_TORUM_SHOP_MAGIC_done = true; }
  static __f_CAM_TORUM_SHOP_MINING_done = false;
  static get CAM_TORUM_SHOP_MINING() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_MINING_done) { InventoryID.__f_CAM_TORUM_SHOP_MINING_done = true; InventoryID.__f_CAM_TORUM_SHOP_MINING = 850; }
    return InventoryID.__f_CAM_TORUM_SHOP_MINING;
  }
  static set CAM_TORUM_SHOP_MINING(v) { InventoryID.__f_CAM_TORUM_SHOP_MINING = v; InventoryID.__f_CAM_TORUM_SHOP_MINING_done = true; }
  static __f_CAM_TORUM_SHOP_BLACKSMITH_done = false;
  static get CAM_TORUM_SHOP_BLACKSMITH() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH_done) { InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH_done = true; InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH = 851; }
    return InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH;
  }
  static set CAM_TORUM_SHOP_BLACKSMITH(v) { InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH = v; InventoryID.__f_CAM_TORUM_SHOP_BLACKSMITH_done = true; }
  static __f_CAM_TORUM_SHOP_BAKER_done = false;
  static get CAM_TORUM_SHOP_BAKER() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_BAKER_done) { InventoryID.__f_CAM_TORUM_SHOP_BAKER_done = true; InventoryID.__f_CAM_TORUM_SHOP_BAKER = 852; }
    return InventoryID.__f_CAM_TORUM_SHOP_BAKER;
  }
  static set CAM_TORUM_SHOP_BAKER(v) { InventoryID.__f_CAM_TORUM_SHOP_BAKER = v; InventoryID.__f_CAM_TORUM_SHOP_BAKER_done = true; }
  static __f_CAM_TORUM_SHOP_JEWELLERY_done = false;
  static get CAM_TORUM_SHOP_JEWELLERY() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY_done) { InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY_done = true; InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY = 853; }
    return InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY;
  }
  static set CAM_TORUM_SHOP_JEWELLERY(v) { InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY = v; InventoryID.__f_CAM_TORUM_SHOP_JEWELLERY_done = true; }
  static __f_CAM_TORUM_SHOP_HERBALIST_done = false;
  static get CAM_TORUM_SHOP_HERBALIST() {
    if (!InventoryID.__f_CAM_TORUM_SHOP_HERBALIST_done) { InventoryID.__f_CAM_TORUM_SHOP_HERBALIST_done = true; InventoryID.__f_CAM_TORUM_SHOP_HERBALIST = 854; }
    return InventoryID.__f_CAM_TORUM_SHOP_HERBALIST;
  }
  static set CAM_TORUM_SHOP_HERBALIST(v) { InventoryID.__f_CAM_TORUM_SHOP_HERBALIST = v; InventoryID.__f_CAM_TORUM_SHOP_HERBALIST_done = true; }
  static __f_HUNTSMANS_KIT_done = false;
  static get HUNTSMANS_KIT() {
    if (!InventoryID.__f_HUNTSMANS_KIT_done) { InventoryID.__f_HUNTSMANS_KIT_done = true; InventoryID.__f_HUNTSMANS_KIT = 855; }
    return InventoryID.__f_HUNTSMANS_KIT;
  }
  static set HUNTSMANS_KIT(v) { InventoryID.__f_HUNTSMANS_KIT = v; InventoryID.__f_HUNTSMANS_KIT_done = true; }
  static __f_SUNSET_COAST_FISHING_SHOP_done = false;
  static get SUNSET_COAST_FISHING_SHOP() {
    if (!InventoryID.__f_SUNSET_COAST_FISHING_SHOP_done) { InventoryID.__f_SUNSET_COAST_FISHING_SHOP_done = true; InventoryID.__f_SUNSET_COAST_FISHING_SHOP = 856; }
    return InventoryID.__f_SUNSET_COAST_FISHING_SHOP;
  }
  static set SUNSET_COAST_FISHING_SHOP(v) { InventoryID.__f_SUNSET_COAST_FISHING_SHOP = v; InventoryID.__f_SUNSET_COAST_FISHING_SHOP_done = true; }
  static __f_SUNSET_COAST_GENERAL_STORE_done = false;
  static get SUNSET_COAST_GENERAL_STORE() {
    if (!InventoryID.__f_SUNSET_COAST_GENERAL_STORE_done) { InventoryID.__f_SUNSET_COAST_GENERAL_STORE_done = true; InventoryID.__f_SUNSET_COAST_GENERAL_STORE = 857; }
    return InventoryID.__f_SUNSET_COAST_GENERAL_STORE;
  }
  static set SUNSET_COAST_GENERAL_STORE(v) { InventoryID.__f_SUNSET_COAST_GENERAL_STORE = v; InventoryID.__f_SUNSET_COAST_GENERAL_STORE_done = true; }
  static __f_SUNSET_COAST_HELMET_SHOP_done = false;
  static get SUNSET_COAST_HELMET_SHOP() {
    if (!InventoryID.__f_SUNSET_COAST_HELMET_SHOP_done) { InventoryID.__f_SUNSET_COAST_HELMET_SHOP_done = true; InventoryID.__f_SUNSET_COAST_HELMET_SHOP = 858; }
    return InventoryID.__f_SUNSET_COAST_HELMET_SHOP;
  }
  static set SUNSET_COAST_HELMET_SHOP(v) { InventoryID.__f_SUNSET_COAST_HELMET_SHOP = v; InventoryID.__f_SUNSET_COAST_HELMET_SHOP_done = true; }
  static __f_STONECUTTER_STONEMASON_done = false;
  static get STONECUTTER_STONEMASON() {
    if (!InventoryID.__f_STONECUTTER_STONEMASON_done) { InventoryID.__f_STONECUTTER_STONEMASON_done = true; InventoryID.__f_STONECUTTER_STONEMASON = 859; }
    return InventoryID.__f_STONECUTTER_STONEMASON;
  }
  static set STONECUTTER_STONEMASON(v) { InventoryID.__f_STONECUTTER_STONEMASON = v; InventoryID.__f_STONECUTTER_STONEMASON_done = true; }
  static __f_FORTIS_SHOP_SILK_done = false;
  static get FORTIS_SHOP_SILK() {
    if (!InventoryID.__f_FORTIS_SHOP_SILK_done) { InventoryID.__f_FORTIS_SHOP_SILK_done = true; InventoryID.__f_FORTIS_SHOP_SILK = 860; }
    return InventoryID.__f_FORTIS_SHOP_SILK;
  }
  static set FORTIS_SHOP_SILK(v) { InventoryID.__f_FORTIS_SHOP_SILK = v; InventoryID.__f_FORTIS_SHOP_SILK_done = true; }
  static __f_FORTIS_SHOP_FUR_done = false;
  static get FORTIS_SHOP_FUR() {
    if (!InventoryID.__f_FORTIS_SHOP_FUR_done) { InventoryID.__f_FORTIS_SHOP_FUR_done = true; InventoryID.__f_FORTIS_SHOP_FUR = 861; }
    return InventoryID.__f_FORTIS_SHOP_FUR;
  }
  static set FORTIS_SHOP_FUR(v) { InventoryID.__f_FORTIS_SHOP_FUR = v; InventoryID.__f_FORTIS_SHOP_FUR_done = true; }
  static __f_FORTIS_SHOP_GEMS_done = false;
  static get FORTIS_SHOP_GEMS() {
    if (!InventoryID.__f_FORTIS_SHOP_GEMS_done) { InventoryID.__f_FORTIS_SHOP_GEMS_done = true; InventoryID.__f_FORTIS_SHOP_GEMS = 862; }
    return InventoryID.__f_FORTIS_SHOP_GEMS;
  }
  static set FORTIS_SHOP_GEMS(v) { InventoryID.__f_FORTIS_SHOP_GEMS = v; InventoryID.__f_FORTIS_SHOP_GEMS_done = true; }
  static __f_FORTIS_SHOP_SPICES_done = false;
  static get FORTIS_SHOP_SPICES() {
    if (!InventoryID.__f_FORTIS_SHOP_SPICES_done) { InventoryID.__f_FORTIS_SHOP_SPICES_done = true; InventoryID.__f_FORTIS_SHOP_SPICES = 863; }
    return InventoryID.__f_FORTIS_SHOP_SPICES;
  }
  static set FORTIS_SHOP_SPICES(v) { InventoryID.__f_FORTIS_SHOP_SPICES = v; InventoryID.__f_FORTIS_SHOP_SPICES_done = true; }
  static __f_FORTIS_SHOP_BAKER_done = false;
  static get FORTIS_SHOP_BAKER() {
    if (!InventoryID.__f_FORTIS_SHOP_BAKER_done) { InventoryID.__f_FORTIS_SHOP_BAKER_done = true; InventoryID.__f_FORTIS_SHOP_BAKER = 864; }
    return InventoryID.__f_FORTIS_SHOP_BAKER;
  }
  static set FORTIS_SHOP_BAKER(v) { InventoryID.__f_FORTIS_SHOP_BAKER = v; InventoryID.__f_FORTIS_SHOP_BAKER_done = true; }
  static __f_FORTIS_SHOP_GENERAL_1_done = false;
  static get FORTIS_SHOP_GENERAL_1() {
    if (!InventoryID.__f_FORTIS_SHOP_GENERAL_1_done) { InventoryID.__f_FORTIS_SHOP_GENERAL_1_done = true; InventoryID.__f_FORTIS_SHOP_GENERAL_1 = 865; }
    return InventoryID.__f_FORTIS_SHOP_GENERAL_1;
  }
  static set FORTIS_SHOP_GENERAL_1(v) { InventoryID.__f_FORTIS_SHOP_GENERAL_1 = v; InventoryID.__f_FORTIS_SHOP_GENERAL_1_done = true; }
  static __f_FORTIS_SHOP_GENERAL_2_done = false;
  static get FORTIS_SHOP_GENERAL_2() {
    if (!InventoryID.__f_FORTIS_SHOP_GENERAL_2_done) { InventoryID.__f_FORTIS_SHOP_GENERAL_2_done = true; InventoryID.__f_FORTIS_SHOP_GENERAL_2 = 866; }
    return InventoryID.__f_FORTIS_SHOP_GENERAL_2;
  }
  static set FORTIS_SHOP_GENERAL_2(v) { InventoryID.__f_FORTIS_SHOP_GENERAL_2 = v; InventoryID.__f_FORTIS_SHOP_GENERAL_2_done = true; }
  static __f_FORTIS_SHOP_BLACKSMITH_done = false;
  static get FORTIS_SHOP_BLACKSMITH() {
    if (!InventoryID.__f_FORTIS_SHOP_BLACKSMITH_done) { InventoryID.__f_FORTIS_SHOP_BLACKSMITH_done = true; InventoryID.__f_FORTIS_SHOP_BLACKSMITH = 867; }
    return InventoryID.__f_FORTIS_SHOP_BLACKSMITH;
  }
  static set FORTIS_SHOP_BLACKSMITH(v) { InventoryID.__f_FORTIS_SHOP_BLACKSMITH = v; InventoryID.__f_FORTIS_SHOP_BLACKSMITH_done = true; }
  static __f_FORTIS_SHOP_MACES_done = false;
  static get FORTIS_SHOP_MACES() {
    if (!InventoryID.__f_FORTIS_SHOP_MACES_done) { InventoryID.__f_FORTIS_SHOP_MACES_done = true; InventoryID.__f_FORTIS_SHOP_MACES = 868; }
    return InventoryID.__f_FORTIS_SHOP_MACES;
  }
  static set FORTIS_SHOP_MACES(v) { InventoryID.__f_FORTIS_SHOP_MACES = v; InventoryID.__f_FORTIS_SHOP_MACES_done = true; }
  static __f_FORTIS_SHOP_FARMING_done = false;
  static get FORTIS_SHOP_FARMING() {
    if (!InventoryID.__f_FORTIS_SHOP_FARMING_done) { InventoryID.__f_FORTIS_SHOP_FARMING_done = true; InventoryID.__f_FORTIS_SHOP_FARMING = 869; }
    return InventoryID.__f_FORTIS_SHOP_FARMING;
  }
  static set FORTIS_SHOP_FARMING(v) { InventoryID.__f_FORTIS_SHOP_FARMING = v; InventoryID.__f_FORTIS_SHOP_FARMING_done = true; }
  static __f_FORTIS_SHOP_SEAMSTRESS_done = false;
  static get FORTIS_SHOP_SEAMSTRESS() {
    if (!InventoryID.__f_FORTIS_SHOP_SEAMSTRESS_done) { InventoryID.__f_FORTIS_SHOP_SEAMSTRESS_done = true; InventoryID.__f_FORTIS_SHOP_SEAMSTRESS = 870; }
    return InventoryID.__f_FORTIS_SHOP_SEAMSTRESS;
  }
  static set FORTIS_SHOP_SEAMSTRESS(v) { InventoryID.__f_FORTIS_SHOP_SEAMSTRESS = v; InventoryID.__f_FORTIS_SHOP_SEAMSTRESS_done = true; }
  static __f_FORTIS_SHOP_FOOD_done = false;
  static get FORTIS_SHOP_FOOD() {
    if (!InventoryID.__f_FORTIS_SHOP_FOOD_done) { InventoryID.__f_FORTIS_SHOP_FOOD_done = true; InventoryID.__f_FORTIS_SHOP_FOOD = 871; }
    return InventoryID.__f_FORTIS_SHOP_FOOD;
  }
  static set FORTIS_SHOP_FOOD(v) { InventoryID.__f_FORTIS_SHOP_FOOD = v; InventoryID.__f_FORTIS_SHOP_FOOD_done = true; }
  static __f_FORTIS_SHOP_CRAFTING_done = false;
  static get FORTIS_SHOP_CRAFTING() {
    if (!InventoryID.__f_FORTIS_SHOP_CRAFTING_done) { InventoryID.__f_FORTIS_SHOP_CRAFTING_done = true; InventoryID.__f_FORTIS_SHOP_CRAFTING = 872; }
    return InventoryID.__f_FORTIS_SHOP_CRAFTING;
  }
  static set FORTIS_SHOP_CRAFTING(v) { InventoryID.__f_FORTIS_SHOP_CRAFTING = v; InventoryID.__f_FORTIS_SHOP_CRAFTING_done = true; }
  static __f_PUB_DEFAULT_1_done = false;
  static get PUB_DEFAULT_1() {
    if (!InventoryID.__f_PUB_DEFAULT_1_done) { InventoryID.__f_PUB_DEFAULT_1_done = true; InventoryID.__f_PUB_DEFAULT_1 = 873; }
    return InventoryID.__f_PUB_DEFAULT_1;
  }
  static set PUB_DEFAULT_1(v) { InventoryID.__f_PUB_DEFAULT_1 = v; InventoryID.__f_PUB_DEFAULT_1_done = true; }
  static __f_PUB_DEFAULT_2_done = false;
  static get PUB_DEFAULT_2() {
    if (!InventoryID.__f_PUB_DEFAULT_2_done) { InventoryID.__f_PUB_DEFAULT_2_done = true; InventoryID.__f_PUB_DEFAULT_2 = 874; }
    return InventoryID.__f_PUB_DEFAULT_2;
  }
  static set PUB_DEFAULT_2(v) { InventoryID.__f_PUB_DEFAULT_2 = v; InventoryID.__f_PUB_DEFAULT_2_done = true; }
  static __f_PUB_DEFAULT_3_done = false;
  static get PUB_DEFAULT_3() {
    if (!InventoryID.__f_PUB_DEFAULT_3_done) { InventoryID.__f_PUB_DEFAULT_3_done = true; InventoryID.__f_PUB_DEFAULT_3 = 875; }
    return InventoryID.__f_PUB_DEFAULT_3;
  }
  static set PUB_DEFAULT_3(v) { InventoryID.__f_PUB_DEFAULT_3 = v; InventoryID.__f_PUB_DEFAULT_3_done = true; }
  static __f_PUB_FORTIS_1_done = false;
  static get PUB_FORTIS_1() {
    if (!InventoryID.__f_PUB_FORTIS_1_done) { InventoryID.__f_PUB_FORTIS_1_done = true; InventoryID.__f_PUB_FORTIS_1 = 876; }
    return InventoryID.__f_PUB_FORTIS_1;
  }
  static set PUB_FORTIS_1(v) { InventoryID.__f_PUB_FORTIS_1 = v; InventoryID.__f_PUB_FORTIS_1_done = true; }
  static __f_PUB_FORTIS_2_done = false;
  static get PUB_FORTIS_2() {
    if (!InventoryID.__f_PUB_FORTIS_2_done) { InventoryID.__f_PUB_FORTIS_2_done = true; InventoryID.__f_PUB_FORTIS_2 = 877; }
    return InventoryID.__f_PUB_FORTIS_2;
  }
  static set PUB_FORTIS_2(v) { InventoryID.__f_PUB_FORTIS_2 = v; InventoryID.__f_PUB_FORTIS_2_done = true; }
  static __f_PUB_CAM_TORUM_done = false;
  static get PUB_CAM_TORUM() {
    if (!InventoryID.__f_PUB_CAM_TORUM_done) { InventoryID.__f_PUB_CAM_TORUM_done = true; InventoryID.__f_PUB_CAM_TORUM = 878; }
    return InventoryID.__f_PUB_CAM_TORUM;
  }
  static set PUB_CAM_TORUM(v) { InventoryID.__f_PUB_CAM_TORUM = v; InventoryID.__f_PUB_CAM_TORUM_done = true; }
  static __f_DIZANAS_QUIVER_AMMO_done = false;
  static get DIZANAS_QUIVER_AMMO() {
    if (!InventoryID.__f_DIZANAS_QUIVER_AMMO_done) { InventoryID.__f_DIZANAS_QUIVER_AMMO_done = true; InventoryID.__f_DIZANAS_QUIVER_AMMO = 879; }
    return InventoryID.__f_DIZANAS_QUIVER_AMMO;
  }
  static set DIZANAS_QUIVER_AMMO(v) { InventoryID.__f_DIZANAS_QUIVER_AMMO = v; InventoryID.__f_DIZANAS_QUIVER_AMMO_done = true; }
  static __f_POH_SAWMILL_SHOP_IRON_done = false;
  static get POH_SAWMILL_SHOP_IRON() {
    if (!InventoryID.__f_POH_SAWMILL_SHOP_IRON_done) { InventoryID.__f_POH_SAWMILL_SHOP_IRON_done = true; InventoryID.__f_POH_SAWMILL_SHOP_IRON = 880; }
    return InventoryID.__f_POH_SAWMILL_SHOP_IRON;
  }
  static set POH_SAWMILL_SHOP_IRON(v) { InventoryID.__f_POH_SAWMILL_SHOP_IRON = v; InventoryID.__f_POH_SAWMILL_SHOP_IRON_done = true; }
  static __f_POH_SAWMILL_SHOP_UIM_done = false;
  static get POH_SAWMILL_SHOP_UIM() {
    if (!InventoryID.__f_POH_SAWMILL_SHOP_UIM_done) { InventoryID.__f_POH_SAWMILL_SHOP_UIM_done = true; InventoryID.__f_POH_SAWMILL_SHOP_UIM = 881; }
    return InventoryID.__f_POH_SAWMILL_SHOP_UIM;
  }
  static set POH_SAWMILL_SHOP_UIM(v) { InventoryID.__f_POH_SAWMILL_SHOP_UIM = v; InventoryID.__f_POH_SAWMILL_SHOP_UIM_done = true; }
  static __f_POH_SAWMILL_SHOP_GIM_done = false;
  static get POH_SAWMILL_SHOP_GIM() {
    if (!InventoryID.__f_POH_SAWMILL_SHOP_GIM_done) { InventoryID.__f_POH_SAWMILL_SHOP_GIM_done = true; InventoryID.__f_POH_SAWMILL_SHOP_GIM = 882; }
    return InventoryID.__f_POH_SAWMILL_SHOP_GIM;
  }
  static set POH_SAWMILL_SHOP_GIM(v) { InventoryID.__f_POH_SAWMILL_SHOP_GIM = v; InventoryID.__f_POH_SAWMILL_SHOP_GIM_done = true; }
  static __f_PISCARILIUS_GENERALSTORE_IRON_done = false;
  static get PISCARILIUS_GENERALSTORE_IRON() {
    if (!InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON_done) { InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON_done = true; InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON = 883; }
    return InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON;
  }
  static set PISCARILIUS_GENERALSTORE_IRON(v) { InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON = v; InventoryID.__f_PISCARILIUS_GENERALSTORE_IRON_done = true; }
  static __f_PISCARILIUS_GENERALSTORE_UIM_done = false;
  static get PISCARILIUS_GENERALSTORE_UIM() {
    if (!InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM_done) { InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM_done = true; InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM = 884; }
    return InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM;
  }
  static set PISCARILIUS_GENERALSTORE_UIM(v) { InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM = v; InventoryID.__f_PISCARILIUS_GENERALSTORE_UIM_done = true; }
  static __f_PISCARILIUS_GENERALSTORE_GIM_done = false;
  static get PISCARILIUS_GENERALSTORE_GIM() {
    if (!InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM_done) { InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM_done = true; InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM = 885; }
    return InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM;
  }
  static set PISCARILIUS_GENERALSTORE_GIM(v) { InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM = v; InventoryID.__f_PISCARILIUS_GENERALSTORE_GIM_done = true; }
  static __f_WEREWOLFSTORE1_IRON_done = false;
  static get WEREWOLFSTORE1_IRON() {
    if (!InventoryID.__f_WEREWOLFSTORE1_IRON_done) { InventoryID.__f_WEREWOLFSTORE1_IRON_done = true; InventoryID.__f_WEREWOLFSTORE1_IRON = 886; }
    return InventoryID.__f_WEREWOLFSTORE1_IRON;
  }
  static set WEREWOLFSTORE1_IRON(v) { InventoryID.__f_WEREWOLFSTORE1_IRON = v; InventoryID.__f_WEREWOLFSTORE1_IRON_done = true; }
  static __f_WEREWOLFSTORE1_UIM_done = false;
  static get WEREWOLFSTORE1_UIM() {
    if (!InventoryID.__f_WEREWOLFSTORE1_UIM_done) { InventoryID.__f_WEREWOLFSTORE1_UIM_done = true; InventoryID.__f_WEREWOLFSTORE1_UIM = 887; }
    return InventoryID.__f_WEREWOLFSTORE1_UIM;
  }
  static set WEREWOLFSTORE1_UIM(v) { InventoryID.__f_WEREWOLFSTORE1_UIM = v; InventoryID.__f_WEREWOLFSTORE1_UIM_done = true; }
  static __f_WEREWOLFSTORE1_GIM_done = false;
  static get WEREWOLFSTORE1_GIM() {
    if (!InventoryID.__f_WEREWOLFSTORE1_GIM_done) { InventoryID.__f_WEREWOLFSTORE1_GIM_done = true; InventoryID.__f_WEREWOLFSTORE1_GIM = 888; }
    return InventoryID.__f_WEREWOLFSTORE1_GIM;
  }
  static set WEREWOLFSTORE1_GIM(v) { InventoryID.__f_WEREWOLFSTORE1_GIM = v; InventoryID.__f_WEREWOLFSTORE1_GIM_done = true; }
  static __f_DEADMAN_MM_SCIMITAR_SHOP2_done = false;
  static get DEADMAN_MM_SCIMITAR_SHOP2() {
    if (!InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2_done) { InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2_done = true; InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2 = 889; }
    return InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2;
  }
  static set DEADMAN_MM_SCIMITAR_SHOP2(v) { InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2 = v; InventoryID.__f_DEADMAN_MM_SCIMITAR_SHOP2_done = true; }
  static __f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT_done = false;
  static get ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT() {
    if (!InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT_done) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT_done = true; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT = 890; }
    return InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT;
  }
  static set ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT(v) { InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT = v; InventoryID.__f_ROGUETRADER_ALIM_RUNEWHOLESALE_INV_DEADMAN_TOURNAMENT_done = true; }
  static __f_PUB_QUETZACALLI_done = false;
  static get PUB_QUETZACALLI() {
    if (!InventoryID.__f_PUB_QUETZACALLI_done) { InventoryID.__f_PUB_QUETZACALLI_done = true; InventoryID.__f_PUB_QUETZACALLI = 891; }
    return InventoryID.__f_PUB_QUETZACALLI;
  }
  static set PUB_QUETZACALLI(v) { InventoryID.__f_PUB_QUETZACALLI = v; InventoryID.__f_PUB_QUETZACALLI_done = true; }
  static __f_PUB_ALDARIN_done = false;
  static get PUB_ALDARIN() {
    if (!InventoryID.__f_PUB_ALDARIN_done) { InventoryID.__f_PUB_ALDARIN_done = true; InventoryID.__f_PUB_ALDARIN = 892; }
    return InventoryID.__f_PUB_ALDARIN;
  }
  static set PUB_ALDARIN(v) { InventoryID.__f_PUB_ALDARIN = v; InventoryID.__f_PUB_ALDARIN_done = true; }
  static __f_PUB_MISTROCK_done = false;
  static get PUB_MISTROCK() {
    if (!InventoryID.__f_PUB_MISTROCK_done) { InventoryID.__f_PUB_MISTROCK_done = true; InventoryID.__f_PUB_MISTROCK = 893; }
    return InventoryID.__f_PUB_MISTROCK;
  }
  static set PUB_MISTROCK(v) { InventoryID.__f_PUB_MISTROCK = v; InventoryID.__f_PUB_MISTROCK_done = true; }
  static __f_FARMER_SUPPLIES_done = false;
  static get FARMER_SUPPLIES() {
    if (!InventoryID.__f_FARMER_SUPPLIES_done) { InventoryID.__f_FARMER_SUPPLIES_done = true; InventoryID.__f_FARMER_SUPPLIES = 894; }
    return InventoryID.__f_FARMER_SUPPLIES;
  }
  static set FARMER_SUPPLIES(v) { InventoryID.__f_FARMER_SUPPLIES = v; InventoryID.__f_FARMER_SUPPLIES_done = true; }
  static __f_POTION_STORE_TEMP_INV_done = false;
  static get POTION_STORE_TEMP_INV() {
    if (!InventoryID.__f_POTION_STORE_TEMP_INV_done) { InventoryID.__f_POTION_STORE_TEMP_INV_done = true; InventoryID.__f_POTION_STORE_TEMP_INV = 895; }
    return InventoryID.__f_POTION_STORE_TEMP_INV;
  }
  static set POTION_STORE_TEMP_INV(v) { InventoryID.__f_POTION_STORE_TEMP_INV = v; InventoryID.__f_POTION_STORE_TEMP_INV_done = true; }
  static __f_MAG_EMELIO_SHOP_done = false;
  static get MAG_EMELIO_SHOP() {
    if (!InventoryID.__f_MAG_EMELIO_SHOP_done) { InventoryID.__f_MAG_EMELIO_SHOP_done = true; InventoryID.__f_MAG_EMELIO_SHOP = 896; }
    return InventoryID.__f_MAG_EMELIO_SHOP;
  }
  static set MAG_EMELIO_SHOP(v) { InventoryID.__f_MAG_EMELIO_SHOP = v; InventoryID.__f_MAG_EMELIO_SHOP_done = true; }
  static __f_MM_CARRY_done = false;
  static get MM_CARRY() {
    if (!InventoryID.__f_MM_CARRY_done) { InventoryID.__f_MM_CARRY_done = true; InventoryID.__f_MM_CARRY = 897; }
    return InventoryID.__f_MM_CARRY;
  }
  static set MM_CARRY(v) { InventoryID.__f_MM_CARRY = v; InventoryID.__f_MM_CARRY_done = true; }
  static __f_MM_LAB_ALEMBIC_done = false;
  static get MM_LAB_ALEMBIC() {
    if (!InventoryID.__f_MM_LAB_ALEMBIC_done) { InventoryID.__f_MM_LAB_ALEMBIC_done = true; InventoryID.__f_MM_LAB_ALEMBIC = 898; }
    return InventoryID.__f_MM_LAB_ALEMBIC;
  }
  static set MM_LAB_ALEMBIC(v) { InventoryID.__f_MM_LAB_ALEMBIC = v; InventoryID.__f_MM_LAB_ALEMBIC_done = true; }
  static __f_MM_LAB_AGITATOR_done = false;
  static get MM_LAB_AGITATOR() {
    if (!InventoryID.__f_MM_LAB_AGITATOR_done) { InventoryID.__f_MM_LAB_AGITATOR_done = true; InventoryID.__f_MM_LAB_AGITATOR = 899; }
    return InventoryID.__f_MM_LAB_AGITATOR;
  }
  static set MM_LAB_AGITATOR(v) { InventoryID.__f_MM_LAB_AGITATOR = v; InventoryID.__f_MM_LAB_AGITATOR_done = true; }
  static __f_MM_LAB_RETORT_done = false;
  static get MM_LAB_RETORT() {
    if (!InventoryID.__f_MM_LAB_RETORT_done) { InventoryID.__f_MM_LAB_RETORT_done = true; InventoryID.__f_MM_LAB_RETORT = 900; }
    return InventoryID.__f_MM_LAB_RETORT;
  }
  static set MM_LAB_RETORT(v) { InventoryID.__f_MM_LAB_RETORT = v; InventoryID.__f_MM_LAB_RETORT_done = true; }
  static __f_ALDARIN_GENERAL_STORE_done = false;
  static get ALDARIN_GENERAL_STORE() {
    if (!InventoryID.__f_ALDARIN_GENERAL_STORE_done) { InventoryID.__f_ALDARIN_GENERAL_STORE_done = true; InventoryID.__f_ALDARIN_GENERAL_STORE = 901; }
    return InventoryID.__f_ALDARIN_GENERAL_STORE;
  }
  static set ALDARIN_GENERAL_STORE(v) { InventoryID.__f_ALDARIN_GENERAL_STORE = v; InventoryID.__f_ALDARIN_GENERAL_STORE_done = true; }
  static __f_ALDARIN_FOOD_STORE_done = false;
  static get ALDARIN_FOOD_STORE() {
    if (!InventoryID.__f_ALDARIN_FOOD_STORE_done) { InventoryID.__f_ALDARIN_FOOD_STORE_done = true; InventoryID.__f_ALDARIN_FOOD_STORE = 902; }
    return InventoryID.__f_ALDARIN_FOOD_STORE;
  }
  static set ALDARIN_FOOD_STORE(v) { InventoryID.__f_ALDARIN_FOOD_STORE = v; InventoryID.__f_ALDARIN_FOOD_STORE_done = true; }
  static __f_ALDARIN_GEM_STORE_done = false;
  static get ALDARIN_GEM_STORE() {
    if (!InventoryID.__f_ALDARIN_GEM_STORE_done) { InventoryID.__f_ALDARIN_GEM_STORE_done = true; InventoryID.__f_ALDARIN_GEM_STORE = 903; }
    return InventoryID.__f_ALDARIN_GEM_STORE;
  }
  static set ALDARIN_GEM_STORE(v) { InventoryID.__f_ALDARIN_GEM_STORE = v; InventoryID.__f_ALDARIN_GEM_STORE_done = true; }
  static __f_ALDARIN_WINE_STORE_done = false;
  static get ALDARIN_WINE_STORE() {
    if (!InventoryID.__f_ALDARIN_WINE_STORE_done) { InventoryID.__f_ALDARIN_WINE_STORE_done = true; InventoryID.__f_ALDARIN_WINE_STORE = 904; }
    return InventoryID.__f_ALDARIN_WINE_STORE;
  }
  static set ALDARIN_WINE_STORE(v) { InventoryID.__f_ALDARIN_WINE_STORE = v; InventoryID.__f_ALDARIN_WINE_STORE_done = true; }
  static __f_ALDARIN_DONATION_NEST_done = false;
  static get ALDARIN_DONATION_NEST() {
    if (!InventoryID.__f_ALDARIN_DONATION_NEST_done) { InventoryID.__f_ALDARIN_DONATION_NEST_done = true; InventoryID.__f_ALDARIN_DONATION_NEST = 905; }
    return InventoryID.__f_ALDARIN_DONATION_NEST;
  }
  static set ALDARIN_DONATION_NEST(v) { InventoryID.__f_ALDARIN_DONATION_NEST = v; InventoryID.__f_ALDARIN_DONATION_NEST_done = true; }
  static __f_MISTROCK_SHIELD_STORE_done = false;
  static get MISTROCK_SHIELD_STORE() {
    if (!InventoryID.__f_MISTROCK_SHIELD_STORE_done) { InventoryID.__f_MISTROCK_SHIELD_STORE_done = true; InventoryID.__f_MISTROCK_SHIELD_STORE = 906; }
    return InventoryID.__f_MISTROCK_SHIELD_STORE;
  }
  static set MISTROCK_SHIELD_STORE(v) { InventoryID.__f_MISTROCK_SHIELD_STORE = v; InventoryID.__f_MISTROCK_SHIELD_STORE_done = true; }
  static __f_MISTROCK_MINING_STORE_done = false;
  static get MISTROCK_MINING_STORE() {
    if (!InventoryID.__f_MISTROCK_MINING_STORE_done) { InventoryID.__f_MISTROCK_MINING_STORE_done = true; InventoryID.__f_MISTROCK_MINING_STORE = 907; }
    return InventoryID.__f_MISTROCK_MINING_STORE;
  }
  static set MISTROCK_MINING_STORE(v) { InventoryID.__f_MISTROCK_MINING_STORE = v; InventoryID.__f_MISTROCK_MINING_STORE_done = true; }
  static __f_SALVAGER_OVERLOOK_GENERAL_STORE_done = false;
  static get SALVAGER_OVERLOOK_GENERAL_STORE() {
    if (!InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE_done) { InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE_done = true; InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE = 908; }
    return InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE;
  }
  static set SALVAGER_OVERLOOK_GENERAL_STORE(v) { InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE = v; InventoryID.__f_SALVAGER_OVERLOOK_GENERAL_STORE_done = true; }
  static __f_SALVAGER_OVERLOOK_PLATEBODY_STORE_done = false;
  static get SALVAGER_OVERLOOK_PLATEBODY_STORE() {
    if (!InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE_done) { InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE_done = true; InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE = 909; }
    return InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE;
  }
  static set SALVAGER_OVERLOOK_PLATEBODY_STORE(v) { InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE = v; InventoryID.__f_SALVAGER_OVERLOOK_PLATEBODY_STORE_done = true; }
  static __f_QUETZACALLI_GENERAL_STORE_done = false;
  static get QUETZACALLI_GENERAL_STORE() {
    if (!InventoryID.__f_QUETZACALLI_GENERAL_STORE_done) { InventoryID.__f_QUETZACALLI_GENERAL_STORE_done = true; InventoryID.__f_QUETZACALLI_GENERAL_STORE = 910; }
    return InventoryID.__f_QUETZACALLI_GENERAL_STORE;
  }
  static set QUETZACALLI_GENERAL_STORE(v) { InventoryID.__f_QUETZACALLI_GENERAL_STORE = v; InventoryID.__f_QUETZACALLI_GENERAL_STORE_done = true; }
  static __f_PREPOT_DEVICE_INV_done = false;
  static get PREPOT_DEVICE_INV() {
    if (!InventoryID.__f_PREPOT_DEVICE_INV_done) { InventoryID.__f_PREPOT_DEVICE_INV_done = true; InventoryID.__f_PREPOT_DEVICE_INV = 911; }
    return InventoryID.__f_PREPOT_DEVICE_INV;
  }
  static set PREPOT_DEVICE_INV(v) { InventoryID.__f_PREPOT_DEVICE_INV = v; InventoryID.__f_PREPOT_DEVICE_INV_done = true; }
  static __f_ALDARIN_GEM_STORE_IM_done = false;
  static get ALDARIN_GEM_STORE_IM() {
    if (!InventoryID.__f_ALDARIN_GEM_STORE_IM_done) { InventoryID.__f_ALDARIN_GEM_STORE_IM_done = true; InventoryID.__f_ALDARIN_GEM_STORE_IM = 912; }
    return InventoryID.__f_ALDARIN_GEM_STORE_IM;
  }
  static set ALDARIN_GEM_STORE_IM(v) { InventoryID.__f_ALDARIN_GEM_STORE_IM = v; InventoryID.__f_ALDARIN_GEM_STORE_IM_done = true; }
  static __f_ALDARIN_GEM_STORE_UIM_done = false;
  static get ALDARIN_GEM_STORE_UIM() {
    if (!InventoryID.__f_ALDARIN_GEM_STORE_UIM_done) { InventoryID.__f_ALDARIN_GEM_STORE_UIM_done = true; InventoryID.__f_ALDARIN_GEM_STORE_UIM = 913; }
    return InventoryID.__f_ALDARIN_GEM_STORE_UIM;
  }
  static set ALDARIN_GEM_STORE_UIM(v) { InventoryID.__f_ALDARIN_GEM_STORE_UIM = v; InventoryID.__f_ALDARIN_GEM_STORE_UIM_done = true; }
  static __f_ALDARIN_GEM_STORE_GIM_done = false;
  static get ALDARIN_GEM_STORE_GIM() {
    if (!InventoryID.__f_ALDARIN_GEM_STORE_GIM_done) { InventoryID.__f_ALDARIN_GEM_STORE_GIM_done = true; InventoryID.__f_ALDARIN_GEM_STORE_GIM = 914; }
    return InventoryID.__f_ALDARIN_GEM_STORE_GIM;
  }
  static set ALDARIN_GEM_STORE_GIM(v) { InventoryID.__f_ALDARIN_GEM_STORE_GIM = v; InventoryID.__f_ALDARIN_GEM_STORE_GIM_done = true; }
  static __f_ITEMGRANT_TRACKING_done = false;
  static get ITEMGRANT_TRACKING() {
    if (!InventoryID.__f_ITEMGRANT_TRACKING_done) { InventoryID.__f_ITEMGRANT_TRACKING_done = true; InventoryID.__f_ITEMGRANT_TRACKING = 915; }
    return InventoryID.__f_ITEMGRANT_TRACKING;
  }
  static set ITEMGRANT_TRACKING(v) { InventoryID.__f_ITEMGRANT_TRACKING = v; InventoryID.__f_ITEMGRANT_TRACKING_done = true; }
  static __f_CLAN_HALL_PARTYCHEST_done = false;
  static get CLAN_HALL_PARTYCHEST() {
    if (!InventoryID.__f_CLAN_HALL_PARTYCHEST_done) { InventoryID.__f_CLAN_HALL_PARTYCHEST_done = true; InventoryID.__f_CLAN_HALL_PARTYCHEST = 916; }
    return InventoryID.__f_CLAN_HALL_PARTYCHEST;
  }
  static set CLAN_HALL_PARTYCHEST(v) { InventoryID.__f_CLAN_HALL_PARTYCHEST = v; InventoryID.__f_CLAN_HALL_PARTYCHEST_done = true; }
  static __f_TRADER_SHOP_SUNSETCOAST_LEAGUES_done = false;
  static get TRADER_SHOP_SUNSETCOAST_LEAGUES() {
    if (!InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES_done) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES_done = true; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES = 917; }
    return InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES;
  }
  static set TRADER_SHOP_SUNSETCOAST_LEAGUES(v) { InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES = v; InventoryID.__f_TRADER_SHOP_SUNSETCOAST_LEAGUES_done = true; }
  static __f_WEREWOLFGENERALSTORE_TBLR_done = false;
  static get WEREWOLFGENERALSTORE_TBLR() {
    if (!InventoryID.__f_WEREWOLFGENERALSTORE_TBLR_done) { InventoryID.__f_WEREWOLFGENERALSTORE_TBLR_done = true; InventoryID.__f_WEREWOLFGENERALSTORE_TBLR = 918; }
    return InventoryID.__f_WEREWOLFGENERALSTORE_TBLR;
  }
  static set WEREWOLFGENERALSTORE_TBLR(v) { InventoryID.__f_WEREWOLFGENERALSTORE_TBLR = v; InventoryID.__f_WEREWOLFGENERALSTORE_TBLR_done = true; }
  static __f_LEAGUES_SAVE_TRANSFER_ITEMS_done = false;
  static get LEAGUES_SAVE_TRANSFER_ITEMS() {
    if (!InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS_done) { InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS_done = true; InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS = 919; }
    return InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS;
  }
  static set LEAGUES_SAVE_TRANSFER_ITEMS(v) { InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS = v; InventoryID.__f_LEAGUES_SAVE_TRANSFER_ITEMS_done = true; }
  static __f_LUNAMI_AXE_STORE_done = false;
  static get LUNAMI_AXE_STORE() {
    if (!InventoryID.__f_LUNAMI_AXE_STORE_done) { InventoryID.__f_LUNAMI_AXE_STORE_done = true; InventoryID.__f_LUNAMI_AXE_STORE = 920; }
    return InventoryID.__f_LUNAMI_AXE_STORE;
  }
  static set LUNAMI_AXE_STORE(v) { InventoryID.__f_LUNAMI_AXE_STORE = v; InventoryID.__f_LUNAMI_AXE_STORE_done = true; }
  static __f_SEBAMO_STAFF_STORE_done = false;
  static get SEBAMO_STAFF_STORE() {
    if (!InventoryID.__f_SEBAMO_STAFF_STORE_done) { InventoryID.__f_SEBAMO_STAFF_STORE_done = true; InventoryID.__f_SEBAMO_STAFF_STORE = 921; }
    return InventoryID.__f_SEBAMO_STAFF_STORE;
  }
  static set SEBAMO_STAFF_STORE(v) { InventoryID.__f_SEBAMO_STAFF_STORE = v; InventoryID.__f_SEBAMO_STAFF_STORE_done = true; }
  static __f_AUBURN_GENERAL_STORE_done = false;
  static get AUBURN_GENERAL_STORE() {
    if (!InventoryID.__f_AUBURN_GENERAL_STORE_done) { InventoryID.__f_AUBURN_GENERAL_STORE_done = true; InventoryID.__f_AUBURN_GENERAL_STORE = 922; }
    return InventoryID.__f_AUBURN_GENERAL_STORE;
  }
  static set AUBURN_GENERAL_STORE(v) { InventoryID.__f_AUBURN_GENERAL_STORE = v; InventoryID.__f_AUBURN_GENERAL_STORE_done = true; }
  static __f_DOM_LOOTPILE_done = false;
  static get DOM_LOOTPILE() {
    if (!InventoryID.__f_DOM_LOOTPILE_done) { InventoryID.__f_DOM_LOOTPILE_done = true; InventoryID.__f_DOM_LOOTPILE = 923; }
    return InventoryID.__f_DOM_LOOTPILE;
  }
  static set DOM_LOOTPILE(v) { InventoryID.__f_DOM_LOOTPILE = v; InventoryID.__f_DOM_LOOTPILE_done = true; }
  static __f_KASTORI_GENERAL_STORE_done = false;
  static get KASTORI_GENERAL_STORE() {
    if (!InventoryID.__f_KASTORI_GENERAL_STORE_done) { InventoryID.__f_KASTORI_GENERAL_STORE_done = true; InventoryID.__f_KASTORI_GENERAL_STORE = 924; }
    return InventoryID.__f_KASTORI_GENERAL_STORE;
  }
  static set KASTORI_GENERAL_STORE(v) { InventoryID.__f_KASTORI_GENERAL_STORE = v; InventoryID.__f_KASTORI_GENERAL_STORE_done = true; }
  static __f_KASTORIFARMINGSTORE_done = false;
  static get KASTORIFARMINGSTORE() {
    if (!InventoryID.__f_KASTORIFARMINGSTORE_done) { InventoryID.__f_KASTORIFARMINGSTORE_done = true; InventoryID.__f_KASTORIFARMINGSTORE = 925; }
    return InventoryID.__f_KASTORIFARMINGSTORE;
  }
  static set KASTORIFARMINGSTORE(v) { InventoryID.__f_KASTORIFARMINGSTORE = v; InventoryID.__f_KASTORIFARMINGSTORE_done = true; }
  static __f_KASTORIFISHINGSTORE_done = false;
  static get KASTORIFISHINGSTORE() {
    if (!InventoryID.__f_KASTORIFISHINGSTORE_done) { InventoryID.__f_KASTORIFISHINGSTORE_done = true; InventoryID.__f_KASTORIFISHINGSTORE = 926; }
    return InventoryID.__f_KASTORIFISHINGSTORE;
  }
  static set KASTORIFISHINGSTORE(v) { InventoryID.__f_KASTORIFISHINGSTORE = v; InventoryID.__f_KASTORIFISHINGSTORE_done = true; }
  static __f_TAL_TEKLAN_DYESHOP_done = false;
  static get TAL_TEKLAN_DYESHOP() {
    if (!InventoryID.__f_TAL_TEKLAN_DYESHOP_done) { InventoryID.__f_TAL_TEKLAN_DYESHOP_done = true; InventoryID.__f_TAL_TEKLAN_DYESHOP = 927; }
    return InventoryID.__f_TAL_TEKLAN_DYESHOP;
  }
  static set TAL_TEKLAN_DYESHOP(v) { InventoryID.__f_TAL_TEKLAN_DYESHOP = v; InventoryID.__f_TAL_TEKLAN_DYESHOP_done = true; }
  static __f_TAL_TEKLAN_RUNESHOP_done = false;
  static get TAL_TEKLAN_RUNESHOP() {
    if (!InventoryID.__f_TAL_TEKLAN_RUNESHOP_done) { InventoryID.__f_TAL_TEKLAN_RUNESHOP_done = true; InventoryID.__f_TAL_TEKLAN_RUNESHOP = 928; }
    return InventoryID.__f_TAL_TEKLAN_RUNESHOP;
  }
  static set TAL_TEKLAN_RUNESHOP(v) { InventoryID.__f_TAL_TEKLAN_RUNESHOP = v; InventoryID.__f_TAL_TEKLAN_RUNESHOP_done = true; }
  static __f_TAL_TEKLAN_ARCHERSHOP_done = false;
  static get TAL_TEKLAN_ARCHERSHOP() {
    if (!InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_done) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_done = true; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP = 929; }
    return InventoryID.__f_TAL_TEKLAN_ARCHERSHOP;
  }
  static set TAL_TEKLAN_ARCHERSHOP(v) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP = v; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_done = true; }
  static __f_TAL_TEKLAN_ARCHERSHOP_DEADMAN_done = false;
  static get TAL_TEKLAN_ARCHERSHOP_DEADMAN() {
    if (!InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN_done) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN_done = true; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN = 930; }
    return InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN;
  }
  static set TAL_TEKLAN_ARCHERSHOP_DEADMAN(v) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN = v; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_DEADMAN_done = true; }
  static __f_TAL_TEKLAN_GENERALSTORE_done = false;
  static get TAL_TEKLAN_GENERALSTORE() {
    if (!InventoryID.__f_TAL_TEKLAN_GENERALSTORE_done) { InventoryID.__f_TAL_TEKLAN_GENERALSTORE_done = true; InventoryID.__f_TAL_TEKLAN_GENERALSTORE = 931; }
    return InventoryID.__f_TAL_TEKLAN_GENERALSTORE;
  }
  static set TAL_TEKLAN_GENERALSTORE(v) { InventoryID.__f_TAL_TEKLAN_GENERALSTORE = v; InventoryID.__f_TAL_TEKLAN_GENERALSTORE_done = true; }
  static __f_PUB_TAL_TEKLAN_done = false;
  static get PUB_TAL_TEKLAN() {
    if (!InventoryID.__f_PUB_TAL_TEKLAN_done) { InventoryID.__f_PUB_TAL_TEKLAN_done = true; InventoryID.__f_PUB_TAL_TEKLAN = 932; }
    return InventoryID.__f_PUB_TAL_TEKLAN;
  }
  static set PUB_TAL_TEKLAN(v) { InventoryID.__f_PUB_TAL_TEKLAN = v; InventoryID.__f_PUB_TAL_TEKLAN_done = true; }
  static __f_PUB_AUBURNVALE_done = false;
  static get PUB_AUBURNVALE() {
    if (!InventoryID.__f_PUB_AUBURNVALE_done) { InventoryID.__f_PUB_AUBURNVALE_done = true; InventoryID.__f_PUB_AUBURNVALE = 933; }
    return InventoryID.__f_PUB_AUBURNVALE;
  }
  static set PUB_AUBURNVALE(v) { InventoryID.__f_PUB_AUBURNVALE = v; InventoryID.__f_PUB_AUBURNVALE_done = true; }
  static __f_PUB_NEMUS_done = false;
  static get PUB_NEMUS() {
    if (!InventoryID.__f_PUB_NEMUS_done) { InventoryID.__f_PUB_NEMUS_done = true; InventoryID.__f_PUB_NEMUS = 934; }
    return InventoryID.__f_PUB_NEMUS;
  }
  static set PUB_NEMUS(v) { InventoryID.__f_PUB_NEMUS = v; InventoryID.__f_PUB_NEMUS_done = true; }
  static __f_DOM_LOOTPILE_DURING_done = false;
  static get DOM_LOOTPILE_DURING() {
    if (!InventoryID.__f_DOM_LOOTPILE_DURING_done) { InventoryID.__f_DOM_LOOTPILE_DURING_done = true; InventoryID.__f_DOM_LOOTPILE_DURING = 935; }
    return InventoryID.__f_DOM_LOOTPILE_DURING;
  }
  static set DOM_LOOTPILE_DURING(v) { InventoryID.__f_DOM_LOOTPILE_DURING = v; InventoryID.__f_DOM_LOOTPILE_DURING_done = true; }
  static __f_REWARD_TRANSFER_TEMP_INV_done = false;
  static get REWARD_TRANSFER_TEMP_INV() {
    if (!InventoryID.__f_REWARD_TRANSFER_TEMP_INV_done) { InventoryID.__f_REWARD_TRANSFER_TEMP_INV_done = true; InventoryID.__f_REWARD_TRANSFER_TEMP_INV = 936; }
    return InventoryID.__f_REWARD_TRANSFER_TEMP_INV;
  }
  static set REWARD_TRANSFER_TEMP_INV(v) { InventoryID.__f_REWARD_TRANSFER_TEMP_INV = v; InventoryID.__f_REWARD_TRANSFER_TEMP_INV_done = true; }
  static __f_GREAT_CONCH_WEAPON_SHOP_done = false;
  static get GREAT_CONCH_WEAPON_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_WEAPON_SHOP_done) { InventoryID.__f_GREAT_CONCH_WEAPON_SHOP_done = true; InventoryID.__f_GREAT_CONCH_WEAPON_SHOP = 937; }
    return InventoryID.__f_GREAT_CONCH_WEAPON_SHOP;
  }
  static set GREAT_CONCH_WEAPON_SHOP(v) { InventoryID.__f_GREAT_CONCH_WEAPON_SHOP = v; InventoryID.__f_GREAT_CONCH_WEAPON_SHOP_done = true; }
  static __f_GREAT_CONCH_CRAFTING_SHOP_done = false;
  static get GREAT_CONCH_CRAFTING_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP_done) { InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP_done = true; InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP = 938; }
    return InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP;
  }
  static set GREAT_CONCH_CRAFTING_SHOP(v) { InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP = v; InventoryID.__f_GREAT_CONCH_CRAFTING_SHOP_done = true; }
  static __f_GREAT_CONCH_HERBLORE_SHOP_done = false;
  static get GREAT_CONCH_HERBLORE_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP_done) { InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP_done = true; InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP = 939; }
    return InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP;
  }
  static set GREAT_CONCH_HERBLORE_SHOP(v) { InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP = v; InventoryID.__f_GREAT_CONCH_HERBLORE_SHOP_done = true; }
  static __f_GREAT_CONCH_HUNTER_SHOP_done = false;
  static get GREAT_CONCH_HUNTER_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_HUNTER_SHOP_done) { InventoryID.__f_GREAT_CONCH_HUNTER_SHOP_done = true; InventoryID.__f_GREAT_CONCH_HUNTER_SHOP = 940; }
    return InventoryID.__f_GREAT_CONCH_HUNTER_SHOP;
  }
  static set GREAT_CONCH_HUNTER_SHOP(v) { InventoryID.__f_GREAT_CONCH_HUNTER_SHOP = v; InventoryID.__f_GREAT_CONCH_HUNTER_SHOP_done = true; }
  static __f_GREAT_CONCH_FISHING_SHOP_done = false;
  static get GREAT_CONCH_FISHING_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_FISHING_SHOP_done) { InventoryID.__f_GREAT_CONCH_FISHING_SHOP_done = true; InventoryID.__f_GREAT_CONCH_FISHING_SHOP = 941; }
    return InventoryID.__f_GREAT_CONCH_FISHING_SHOP;
  }
  static set GREAT_CONCH_FISHING_SHOP(v) { InventoryID.__f_GREAT_CONCH_FISHING_SHOP = v; InventoryID.__f_GREAT_CONCH_FISHING_SHOP_done = true; }
  static __f_GREAT_CONCH_FARMING_SHOP_done = false;
  static get GREAT_CONCH_FARMING_SHOP() {
    if (!InventoryID.__f_GREAT_CONCH_FARMING_SHOP_done) { InventoryID.__f_GREAT_CONCH_FARMING_SHOP_done = true; InventoryID.__f_GREAT_CONCH_FARMING_SHOP = 942; }
    return InventoryID.__f_GREAT_CONCH_FARMING_SHOP;
  }
  static set GREAT_CONCH_FARMING_SHOP(v) { InventoryID.__f_GREAT_CONCH_FARMING_SHOP = v; InventoryID.__f_GREAT_CONCH_FARMING_SHOP_done = true; }
  static __f_PANDEMONIUM_FISHMONGER_done = false;
  static get PANDEMONIUM_FISHMONGER() {
    if (!InventoryID.__f_PANDEMONIUM_FISHMONGER_done) { InventoryID.__f_PANDEMONIUM_FISHMONGER_done = true; InventoryID.__f_PANDEMONIUM_FISHMONGER = 943; }
    return InventoryID.__f_PANDEMONIUM_FISHMONGER;
  }
  static set PANDEMONIUM_FISHMONGER(v) { InventoryID.__f_PANDEMONIUM_FISHMONGER = v; InventoryID.__f_PANDEMONIUM_FISHMONGER_done = true; }
  static __f_PORT_ROBERTS_GENERAL_STORE_done = false;
  static get PORT_ROBERTS_GENERAL_STORE() {
    if (!InventoryID.__f_PORT_ROBERTS_GENERAL_STORE_done) { InventoryID.__f_PORT_ROBERTS_GENERAL_STORE_done = true; InventoryID.__f_PORT_ROBERTS_GENERAL_STORE = 944; }
    return InventoryID.__f_PORT_ROBERTS_GENERAL_STORE;
  }
  static set PORT_ROBERTS_GENERAL_STORE(v) { InventoryID.__f_PORT_ROBERTS_GENERAL_STORE = v; InventoryID.__f_PORT_ROBERTS_GENERAL_STORE_done = true; }
  static __f_PORT_ROBERTS_SILK_TRADER_done = false;
  static get PORT_ROBERTS_SILK_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_SILK_TRADER_done) { InventoryID.__f_PORT_ROBERTS_SILK_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_SILK_TRADER = 945; }
    return InventoryID.__f_PORT_ROBERTS_SILK_TRADER;
  }
  static set PORT_ROBERTS_SILK_TRADER(v) { InventoryID.__f_PORT_ROBERTS_SILK_TRADER = v; InventoryID.__f_PORT_ROBERTS_SILK_TRADER_done = true; }
  static __f_PORT_ROBERTS_FUR_TRADER_done = false;
  static get PORT_ROBERTS_FUR_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_FUR_TRADER_done) { InventoryID.__f_PORT_ROBERTS_FUR_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_FUR_TRADER = 946; }
    return InventoryID.__f_PORT_ROBERTS_FUR_TRADER;
  }
  static set PORT_ROBERTS_FUR_TRADER(v) { InventoryID.__f_PORT_ROBERTS_FUR_TRADER = v; InventoryID.__f_PORT_ROBERTS_FUR_TRADER_done = true; }
  static __f_PORT_ROBERTS_GEM_TRADER_done = false;
  static get PORT_ROBERTS_GEM_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_GEM_TRADER_done) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_GEM_TRADER = 947; }
    return InventoryID.__f_PORT_ROBERTS_GEM_TRADER;
  }
  static set PORT_ROBERTS_GEM_TRADER(v) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER = v; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_done = true; }
  static __f_PORT_ROBERTS_GEM_TRADER_IRON_done = false;
  static get PORT_ROBERTS_GEM_TRADER_IRON() {
    if (!InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON_done) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON_done = true; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON = 948; }
    return InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON;
  }
  static set PORT_ROBERTS_GEM_TRADER_IRON(v) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON = v; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_IRON_done = true; }
  static __f_PORT_ROBERTS_GEM_TRADER_UIM_done = false;
  static get PORT_ROBERTS_GEM_TRADER_UIM() {
    if (!InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM_done) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM_done = true; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM = 949; }
    return InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM;
  }
  static set PORT_ROBERTS_GEM_TRADER_UIM(v) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM = v; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_UIM_done = true; }
  static __f_PORT_ROBERTS_GEM_TRADER_GIM_done = false;
  static get PORT_ROBERTS_GEM_TRADER_GIM() {
    if (!InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM_done) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM_done = true; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM = 950; }
    return InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM;
  }
  static set PORT_ROBERTS_GEM_TRADER_GIM(v) { InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM = v; InventoryID.__f_PORT_ROBERTS_GEM_TRADER_GIM_done = true; }
  static __f_PORT_ROBERTS_SILVER_TRADER_done = false;
  static get PORT_ROBERTS_SILVER_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_SILVER_TRADER_done) { InventoryID.__f_PORT_ROBERTS_SILVER_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_SILVER_TRADER = 951; }
    return InventoryID.__f_PORT_ROBERTS_SILVER_TRADER;
  }
  static set PORT_ROBERTS_SILVER_TRADER(v) { InventoryID.__f_PORT_ROBERTS_SILVER_TRADER = v; InventoryID.__f_PORT_ROBERTS_SILVER_TRADER_done = true; }
  static __f_PORT_ROBERTS_SPICE_TRADER_done = false;
  static get PORT_ROBERTS_SPICE_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_SPICE_TRADER_done) { InventoryID.__f_PORT_ROBERTS_SPICE_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_SPICE_TRADER = 952; }
    return InventoryID.__f_PORT_ROBERTS_SPICE_TRADER;
  }
  static set PORT_ROBERTS_SPICE_TRADER(v) { InventoryID.__f_PORT_ROBERTS_SPICE_TRADER = v; InventoryID.__f_PORT_ROBERTS_SPICE_TRADER_done = true; }
  static __f_PORT_ROBERTS_FISH_TRADER_done = false;
  static get PORT_ROBERTS_FISH_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_FISH_TRADER_done) { InventoryID.__f_PORT_ROBERTS_FISH_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_FISH_TRADER = 953; }
    return InventoryID.__f_PORT_ROBERTS_FISH_TRADER;
  }
  static set PORT_ROBERTS_FISH_TRADER(v) { InventoryID.__f_PORT_ROBERTS_FISH_TRADER = v; InventoryID.__f_PORT_ROBERTS_FISH_TRADER_done = true; }
  static __f_PORT_ROBERTS_ORE_TRADER_done = false;
  static get PORT_ROBERTS_ORE_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_ORE_TRADER_done) { InventoryID.__f_PORT_ROBERTS_ORE_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_ORE_TRADER = 954; }
    return InventoryID.__f_PORT_ROBERTS_ORE_TRADER;
  }
  static set PORT_ROBERTS_ORE_TRADER(v) { InventoryID.__f_PORT_ROBERTS_ORE_TRADER = v; InventoryID.__f_PORT_ROBERTS_ORE_TRADER_done = true; }
  static __f_PORT_ROBERTS_VEG_TRADER_done = false;
  static get PORT_ROBERTS_VEG_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_VEG_TRADER_done) { InventoryID.__f_PORT_ROBERTS_VEG_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_VEG_TRADER = 955; }
    return InventoryID.__f_PORT_ROBERTS_VEG_TRADER;
  }
  static set PORT_ROBERTS_VEG_TRADER(v) { InventoryID.__f_PORT_ROBERTS_VEG_TRADER = v; InventoryID.__f_PORT_ROBERTS_VEG_TRADER_done = true; }
  static __f_PORT_ROBERTS_CANNONBALL_TRADER_done = false;
  static get PORT_ROBERTS_CANNONBALL_TRADER() {
    if (!InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_done) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_done = true; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER = 956; }
    return InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER;
  }
  static set PORT_ROBERTS_CANNONBALL_TRADER(v) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER = v; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_done = true; }
  static __f_PORT_ROBERTS_CANNONBALL_TRADER_IRON_done = false;
  static get PORT_ROBERTS_CANNONBALL_TRADER_IRON() {
    if (!InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON_done) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON_done = true; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON = 957; }
    return InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON;
  }
  static set PORT_ROBERTS_CANNONBALL_TRADER_IRON(v) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON = v; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_IRON_done = true; }
  static __f_PORT_ROBERTS_CANNONBALL_TRADER_UIM_done = false;
  static get PORT_ROBERTS_CANNONBALL_TRADER_UIM() {
    if (!InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM_done) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM_done = true; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM = 958; }
    return InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM;
  }
  static set PORT_ROBERTS_CANNONBALL_TRADER_UIM(v) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM = v; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_UIM_done = true; }
  static __f_PORT_ROBERTS_CANNONBALL_TRADER_GIM_done = false;
  static get PORT_ROBERTS_CANNONBALL_TRADER_GIM() {
    if (!InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM_done) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM_done = true; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM = 959; }
    return InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM;
  }
  static set PORT_ROBERTS_CANNONBALL_TRADER_GIM(v) { InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM = v; InventoryID.__f_PORT_ROBERTS_CANNONBALL_TRADER_GIM_done = true; }
  static __f_BAS_PUZZLE_INV_done = false;
  static get BAS_PUZZLE_INV() {
    if (!InventoryID.__f_BAS_PUZZLE_INV_done) { InventoryID.__f_BAS_PUZZLE_INV_done = true; InventoryID.__f_BAS_PUZZLE_INV = 960; }
    return InventoryID.__f_BAS_PUZZLE_INV;
  }
  static set BAS_PUZZLE_INV(v) { InventoryID.__f_BAS_PUZZLE_INV = v; InventoryID.__f_BAS_PUZZLE_INV_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_BOAT_done = false;
  static get SKILL_GUIDE_CARPENTRY_BOAT() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT = 961; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT;
  }
  static set SKILL_GUIDE_CARPENTRY_BOAT(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT_done = true; }
  static __f_SKILL_GUIDE_CARPENTRY_BOAT2_done = false;
  static get SKILL_GUIDE_CARPENTRY_BOAT2() {
    if (!InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2_done) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2_done = true; InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2 = 962; }
    return InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2;
  }
  static set SKILL_GUIDE_CARPENTRY_BOAT2(v) { InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2 = v; InventoryID.__f_SKILL_GUIDE_CARPENTRY_BOAT2_done = true; }
  static __f_SAILING_BOAT_1_CARGOHOLD_done = false;
  static get SAILING_BOAT_1_CARGOHOLD() {
    if (!InventoryID.__f_SAILING_BOAT_1_CARGOHOLD_done) { InventoryID.__f_SAILING_BOAT_1_CARGOHOLD_done = true; InventoryID.__f_SAILING_BOAT_1_CARGOHOLD = 963; }
    return InventoryID.__f_SAILING_BOAT_1_CARGOHOLD;
  }
  static set SAILING_BOAT_1_CARGOHOLD(v) { InventoryID.__f_SAILING_BOAT_1_CARGOHOLD = v; InventoryID.__f_SAILING_BOAT_1_CARGOHOLD_done = true; }
  static __f_SAILING_BOAT_2_CARGOHOLD_done = false;
  static get SAILING_BOAT_2_CARGOHOLD() {
    if (!InventoryID.__f_SAILING_BOAT_2_CARGOHOLD_done) { InventoryID.__f_SAILING_BOAT_2_CARGOHOLD_done = true; InventoryID.__f_SAILING_BOAT_2_CARGOHOLD = 964; }
    return InventoryID.__f_SAILING_BOAT_2_CARGOHOLD;
  }
  static set SAILING_BOAT_2_CARGOHOLD(v) { InventoryID.__f_SAILING_BOAT_2_CARGOHOLD = v; InventoryID.__f_SAILING_BOAT_2_CARGOHOLD_done = true; }
  static __f_SAILING_BOAT_3_CARGOHOLD_done = false;
  static get SAILING_BOAT_3_CARGOHOLD() {
    if (!InventoryID.__f_SAILING_BOAT_3_CARGOHOLD_done) { InventoryID.__f_SAILING_BOAT_3_CARGOHOLD_done = true; InventoryID.__f_SAILING_BOAT_3_CARGOHOLD = 965; }
    return InventoryID.__f_SAILING_BOAT_3_CARGOHOLD;
  }
  static set SAILING_BOAT_3_CARGOHOLD(v) { InventoryID.__f_SAILING_BOAT_3_CARGOHOLD = v; InventoryID.__f_SAILING_BOAT_3_CARGOHOLD_done = true; }
  static __f_SAILING_BOAT_4_CARGOHOLD_done = false;
  static get SAILING_BOAT_4_CARGOHOLD() {
    if (!InventoryID.__f_SAILING_BOAT_4_CARGOHOLD_done) { InventoryID.__f_SAILING_BOAT_4_CARGOHOLD_done = true; InventoryID.__f_SAILING_BOAT_4_CARGOHOLD = 966; }
    return InventoryID.__f_SAILING_BOAT_4_CARGOHOLD;
  }
  static set SAILING_BOAT_4_CARGOHOLD(v) { InventoryID.__f_SAILING_BOAT_4_CARGOHOLD = v; InventoryID.__f_SAILING_BOAT_4_CARGOHOLD_done = true; }
  static __f_SAILING_BOAT_5_CARGOHOLD_done = false;
  static get SAILING_BOAT_5_CARGOHOLD() {
    if (!InventoryID.__f_SAILING_BOAT_5_CARGOHOLD_done) { InventoryID.__f_SAILING_BOAT_5_CARGOHOLD_done = true; InventoryID.__f_SAILING_BOAT_5_CARGOHOLD = 967; }
    return InventoryID.__f_SAILING_BOAT_5_CARGOHOLD;
  }
  static set SAILING_BOAT_5_CARGOHOLD(v) { InventoryID.__f_SAILING_BOAT_5_CARGOHOLD = v; InventoryID.__f_SAILING_BOAT_5_CARGOHOLD_done = true; }
  static __f_SAILING_TRAWLING_NET_done = false;
  static get SAILING_TRAWLING_NET() {
    if (!InventoryID.__f_SAILING_TRAWLING_NET_done) { InventoryID.__f_SAILING_TRAWLING_NET_done = true; InventoryID.__f_SAILING_TRAWLING_NET = 968; }
    return InventoryID.__f_SAILING_TRAWLING_NET;
  }
  static set SAILING_TRAWLING_NET(v) { InventoryID.__f_SAILING_TRAWLING_NET = v; InventoryID.__f_SAILING_TRAWLING_NET_done = true; }
  static __f_SHIPYARD_SHOP_done = false;
  static get SHIPYARD_SHOP() {
    if (!InventoryID.__f_SHIPYARD_SHOP_done) { InventoryID.__f_SHIPYARD_SHOP_done = true; InventoryID.__f_SHIPYARD_SHOP = 969; }
    return InventoryID.__f_SHIPYARD_SHOP;
  }
  static set SHIPYARD_SHOP(v) { InventoryID.__f_SHIPYARD_SHOP = v; InventoryID.__f_SHIPYARD_SHOP_done = true; }
  static __f_SHIPYARD_SHOP_IRON_done = false;
  static get SHIPYARD_SHOP_IRON() {
    if (!InventoryID.__f_SHIPYARD_SHOP_IRON_done) { InventoryID.__f_SHIPYARD_SHOP_IRON_done = true; InventoryID.__f_SHIPYARD_SHOP_IRON = 970; }
    return InventoryID.__f_SHIPYARD_SHOP_IRON;
  }
  static set SHIPYARD_SHOP_IRON(v) { InventoryID.__f_SHIPYARD_SHOP_IRON = v; InventoryID.__f_SHIPYARD_SHOP_IRON_done = true; }
  static __f_SHIPYARD_SHOP_UIM_done = false;
  static get SHIPYARD_SHOP_UIM() {
    if (!InventoryID.__f_SHIPYARD_SHOP_UIM_done) { InventoryID.__f_SHIPYARD_SHOP_UIM_done = true; InventoryID.__f_SHIPYARD_SHOP_UIM = 971; }
    return InventoryID.__f_SHIPYARD_SHOP_UIM;
  }
  static set SHIPYARD_SHOP_UIM(v) { InventoryID.__f_SHIPYARD_SHOP_UIM = v; InventoryID.__f_SHIPYARD_SHOP_UIM_done = true; }
  static __f_SHIPYARD_SHOP_GIM_done = false;
  static get SHIPYARD_SHOP_GIM() {
    if (!InventoryID.__f_SHIPYARD_SHOP_GIM_done) { InventoryID.__f_SHIPYARD_SHOP_GIM_done = true; InventoryID.__f_SHIPYARD_SHOP_GIM = 972; }
    return InventoryID.__f_SHIPYARD_SHOP_GIM;
  }
  static set SHIPYARD_SHOP_GIM(v) { InventoryID.__f_SHIPYARD_SHOP_GIM = v; InventoryID.__f_SHIPYARD_SHOP_GIM_done = true; }
  static __f_DEEPFIN_POINT_ORESHOP_done = false;
  static get DEEPFIN_POINT_ORESHOP() {
    if (!InventoryID.__f_DEEPFIN_POINT_ORESHOP_done) { InventoryID.__f_DEEPFIN_POINT_ORESHOP_done = true; InventoryID.__f_DEEPFIN_POINT_ORESHOP = 973; }
    return InventoryID.__f_DEEPFIN_POINT_ORESHOP;
  }
  static set DEEPFIN_POINT_ORESHOP(v) { InventoryID.__f_DEEPFIN_POINT_ORESHOP = v; InventoryID.__f_DEEPFIN_POINT_ORESHOP_done = true; }
  static __f_DEEPFIN_DWARF_DURRIK_SHOP_done = false;
  static get DEEPFIN_DWARF_DURRIK_SHOP() {
    if (!InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP_done) { InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP_done = true; InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP = 974; }
    return InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP;
  }
  static set DEEPFIN_DWARF_DURRIK_SHOP(v) { InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP = v; InventoryID.__f_DEEPFIN_DWARF_DURRIK_SHOP_done = true; }
  static __f_PUB_PANDEMONIUM_done = false;
  static get PUB_PANDEMONIUM() {
    if (!InventoryID.__f_PUB_PANDEMONIUM_done) { InventoryID.__f_PUB_PANDEMONIUM_done = true; InventoryID.__f_PUB_PANDEMONIUM = 975; }
    return InventoryID.__f_PUB_PANDEMONIUM;
  }
  static set PUB_PANDEMONIUM(v) { InventoryID.__f_PUB_PANDEMONIUM = v; InventoryID.__f_PUB_PANDEMONIUM_done = true; }
  static __f_PUB_PANDEMONIUM_2_done = false;
  static get PUB_PANDEMONIUM_2() {
    if (!InventoryID.__f_PUB_PANDEMONIUM_2_done) { InventoryID.__f_PUB_PANDEMONIUM_2_done = true; InventoryID.__f_PUB_PANDEMONIUM_2 = 976; }
    return InventoryID.__f_PUB_PANDEMONIUM_2;
  }
  static set PUB_PANDEMONIUM_2(v) { InventoryID.__f_PUB_PANDEMONIUM_2 = v; InventoryID.__f_PUB_PANDEMONIUM_2_done = true; }
  static __f_PUB_DEEPFIN_done = false;
  static get PUB_DEEPFIN() {
    if (!InventoryID.__f_PUB_DEEPFIN_done) { InventoryID.__f_PUB_DEEPFIN_done = true; InventoryID.__f_PUB_DEEPFIN = 977; }
    return InventoryID.__f_PUB_DEEPFIN;
  }
  static set PUB_DEEPFIN(v) { InventoryID.__f_PUB_DEEPFIN = v; InventoryID.__f_PUB_DEEPFIN_done = true; }
  static __f_PUB_PORT_ROBERTS_done = false;
  static get PUB_PORT_ROBERTS() {
    if (!InventoryID.__f_PUB_PORT_ROBERTS_done) { InventoryID.__f_PUB_PORT_ROBERTS_done = true; InventoryID.__f_PUB_PORT_ROBERTS = 978; }
    return InventoryID.__f_PUB_PORT_ROBERTS;
  }
  static set PUB_PORT_ROBERTS(v) { InventoryID.__f_PUB_PORT_ROBERTS = v; InventoryID.__f_PUB_PORT_ROBERTS_done = true; }
  static __f_TRADER_SHOP_PANDEMONIUM_done = false;
  static get TRADER_SHOP_PANDEMONIUM() {
    if (!InventoryID.__f_TRADER_SHOP_PANDEMONIUM_done) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_done = true; InventoryID.__f_TRADER_SHOP_PANDEMONIUM = 979; }
    return InventoryID.__f_TRADER_SHOP_PANDEMONIUM;
  }
  static set TRADER_SHOP_PANDEMONIUM(v) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM = v; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_done = true; }
  static __f_TRADER_SHOP_PANDEMONIUM_IRON_done = false;
  static get TRADER_SHOP_PANDEMONIUM_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON_done) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON_done = true; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON = 980; }
    return InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON;
  }
  static set TRADER_SHOP_PANDEMONIUM_IRON(v) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON = v; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_IRON_done = true; }
  static __f_TRADER_SHOP_PANDEMONIUM_UIM_done = false;
  static get TRADER_SHOP_PANDEMONIUM_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM_done) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM_done = true; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM = 981; }
    return InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM;
  }
  static set TRADER_SHOP_PANDEMONIUM_UIM(v) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM = v; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_UIM_done = true; }
  static __f_TRADER_SHOP_PANDEMONIUM_GIM_done = false;
  static get TRADER_SHOP_PANDEMONIUM_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM_done) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM_done = true; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM = 982; }
    return InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM;
  }
  static set TRADER_SHOP_PANDEMONIUM_GIM(v) { InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM = v; InventoryID.__f_TRADER_SHOP_PANDEMONIUM_GIM_done = true; }
  static __f_TRADER_SHOP_SUMMER_SHORE_done = false;
  static get TRADER_SHOP_SUMMER_SHORE() {
    if (!InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_done) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_done = true; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE = 983; }
    return InventoryID.__f_TRADER_SHOP_SUMMER_SHORE;
  }
  static set TRADER_SHOP_SUMMER_SHORE(v) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE = v; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_done = true; }
  static __f_TRADER_SHOP_SUMMER_SHORE_IRON_done = false;
  static get TRADER_SHOP_SUMMER_SHORE_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON_done) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON_done = true; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON = 984; }
    return InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON;
  }
  static set TRADER_SHOP_SUMMER_SHORE_IRON(v) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON = v; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_IRON_done = true; }
  static __f_TRADER_SHOP_SUMMER_SHORE_UIM_done = false;
  static get TRADER_SHOP_SUMMER_SHORE_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM_done) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM_done = true; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM = 985; }
    return InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM;
  }
  static set TRADER_SHOP_SUMMER_SHORE_UIM(v) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM = v; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_UIM_done = true; }
  static __f_TRADER_SHOP_SUMMER_SHORE_GIM_done = false;
  static get TRADER_SHOP_SUMMER_SHORE_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM_done) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM_done = true; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM = 986; }
    return InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM;
  }
  static set TRADER_SHOP_SUMMER_SHORE_GIM(v) { InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM = v; InventoryID.__f_TRADER_SHOP_SUMMER_SHORE_GIM_done = true; }
  static __f_TRADER_SHOP_RED_ROCK_done = false;
  static get TRADER_SHOP_RED_ROCK() {
    if (!InventoryID.__f_TRADER_SHOP_RED_ROCK_done) { InventoryID.__f_TRADER_SHOP_RED_ROCK_done = true; InventoryID.__f_TRADER_SHOP_RED_ROCK = 987; }
    return InventoryID.__f_TRADER_SHOP_RED_ROCK;
  }
  static set TRADER_SHOP_RED_ROCK(v) { InventoryID.__f_TRADER_SHOP_RED_ROCK = v; InventoryID.__f_TRADER_SHOP_RED_ROCK_done = true; }
  static __f_TRADER_SHOP_RED_ROCK_IRON_done = false;
  static get TRADER_SHOP_RED_ROCK_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON_done) { InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON_done = true; InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON = 988; }
    return InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON;
  }
  static set TRADER_SHOP_RED_ROCK_IRON(v) { InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON = v; InventoryID.__f_TRADER_SHOP_RED_ROCK_IRON_done = true; }
  static __f_TRADER_SHOP_RED_ROCK_UIM_done = false;
  static get TRADER_SHOP_RED_ROCK_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM_done) { InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM_done = true; InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM = 989; }
    return InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM;
  }
  static set TRADER_SHOP_RED_ROCK_UIM(v) { InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM = v; InventoryID.__f_TRADER_SHOP_RED_ROCK_UIM_done = true; }
  static __f_TRADER_SHOP_RED_ROCK_GIM_done = false;
  static get TRADER_SHOP_RED_ROCK_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM_done) { InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM_done = true; InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM = 990; }
    return InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM;
  }
  static set TRADER_SHOP_RED_ROCK_GIM(v) { InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM = v; InventoryID.__f_TRADER_SHOP_RED_ROCK_GIM_done = true; }
  static __f_TRADER_SHOP_BARRACUDA_HQ_done = false;
  static get TRADER_SHOP_BARRACUDA_HQ() {
    if (!InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_done) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_done = true; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ = 991; }
    return InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ;
  }
  static set TRADER_SHOP_BARRACUDA_HQ(v) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ = v; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_done = true; }
  static __f_TRADER_SHOP_BARRACUDA_HQ_IRON_done = false;
  static get TRADER_SHOP_BARRACUDA_HQ_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON_done) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON_done = true; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON = 992; }
    return InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON;
  }
  static set TRADER_SHOP_BARRACUDA_HQ_IRON(v) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON = v; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_IRON_done = true; }
  static __f_TRADER_SHOP_BARRACUDA_HQ_UIM_done = false;
  static get TRADER_SHOP_BARRACUDA_HQ_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM_done) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM_done = true; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM = 993; }
    return InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM;
  }
  static set TRADER_SHOP_BARRACUDA_HQ_UIM(v) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM = v; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_UIM_done = true; }
  static __f_TRADER_SHOP_BARRACUDA_HQ_GIM_done = false;
  static get TRADER_SHOP_BARRACUDA_HQ_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM_done) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM_done = true; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM = 994; }
    return InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM;
  }
  static set TRADER_SHOP_BARRACUDA_HQ_GIM(v) { InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM = v; InventoryID.__f_TRADER_SHOP_BARRACUDA_HQ_GIM_done = true; }
  static __f_TRADER_SHOP_DEEPFIN_POINT_done = false;
  static get TRADER_SHOP_DEEPFIN_POINT() {
    if (!InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_done) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_done = true; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT = 995; }
    return InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT;
  }
  static set TRADER_SHOP_DEEPFIN_POINT(v) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT = v; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_done = true; }
  static __f_TRADER_SHOP_DEEPFIN_POINT_IRON_done = false;
  static get TRADER_SHOP_DEEPFIN_POINT_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON_done) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON_done = true; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON = 996; }
    return InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON;
  }
  static set TRADER_SHOP_DEEPFIN_POINT_IRON(v) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON = v; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_IRON_done = true; }
  static __f_TRADER_SHOP_DEEPFIN_POINT_UIM_done = false;
  static get TRADER_SHOP_DEEPFIN_POINT_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM_done) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM_done = true; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM = 997; }
    return InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM;
  }
  static set TRADER_SHOP_DEEPFIN_POINT_UIM(v) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM = v; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_UIM_done = true; }
  static __f_TRADER_SHOP_DEEPFIN_POINT_GIM_done = false;
  static get TRADER_SHOP_DEEPFIN_POINT_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM_done) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM_done = true; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM = 998; }
    return InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM;
  }
  static set TRADER_SHOP_DEEPFIN_POINT_GIM(v) { InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM = v; InventoryID.__f_TRADER_SHOP_DEEPFIN_POINT_GIM_done = true; }
  static __f_TRADER_SHOP_PORT_ROBERTS_done = false;
  static get TRADER_SHOP_PORT_ROBERTS() {
    if (!InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_done) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_done = true; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS = 999; }
    return InventoryID.__f_TRADER_SHOP_PORT_ROBERTS;
  }
  static set TRADER_SHOP_PORT_ROBERTS(v) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS = v; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_done = true; }
  static __f_TRADER_SHOP_PORT_ROBERTS_IRON_done = false;
  static get TRADER_SHOP_PORT_ROBERTS_IRON() {
    if (!InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON_done) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON_done = true; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON = 1000; }
    return InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON;
  }
  static set TRADER_SHOP_PORT_ROBERTS_IRON(v) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON = v; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_IRON_done = true; }
  static __f_TRADER_SHOP_PORT_ROBERTS_UIM_done = false;
  static get TRADER_SHOP_PORT_ROBERTS_UIM() {
    if (!InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM_done) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM_done = true; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM = 1001; }
    return InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM;
  }
  static set TRADER_SHOP_PORT_ROBERTS_UIM(v) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM = v; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_UIM_done = true; }
  static __f_TRADER_SHOP_PORT_ROBERTS_GIM_done = false;
  static get TRADER_SHOP_PORT_ROBERTS_GIM() {
    if (!InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM_done) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM_done = true; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM = 1002; }
    return InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM;
  }
  static set TRADER_SHOP_PORT_ROBERTS_GIM(v) { InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM = v; InventoryID.__f_TRADER_SHOP_PORT_ROBERTS_GIM_done = true; }
  static __f_RAZMIREBUILDINGSTORE_IRON_done = false;
  static get RAZMIREBUILDINGSTORE_IRON() {
    if (!InventoryID.__f_RAZMIREBUILDINGSTORE_IRON_done) { InventoryID.__f_RAZMIREBUILDINGSTORE_IRON_done = true; InventoryID.__f_RAZMIREBUILDINGSTORE_IRON = 1003; }
    return InventoryID.__f_RAZMIREBUILDINGSTORE_IRON;
  }
  static set RAZMIREBUILDINGSTORE_IRON(v) { InventoryID.__f_RAZMIREBUILDINGSTORE_IRON = v; InventoryID.__f_RAZMIREBUILDINGSTORE_IRON_done = true; }
  static __f_RAZMIREBUILDINGSTORE_UIM_done = false;
  static get RAZMIREBUILDINGSTORE_UIM() {
    if (!InventoryID.__f_RAZMIREBUILDINGSTORE_UIM_done) { InventoryID.__f_RAZMIREBUILDINGSTORE_UIM_done = true; InventoryID.__f_RAZMIREBUILDINGSTORE_UIM = 1004; }
    return InventoryID.__f_RAZMIREBUILDINGSTORE_UIM;
  }
  static set RAZMIREBUILDINGSTORE_UIM(v) { InventoryID.__f_RAZMIREBUILDINGSTORE_UIM = v; InventoryID.__f_RAZMIREBUILDINGSTORE_UIM_done = true; }
  static __f_RAZMIREBUILDINGSTORE_GIM_done = false;
  static get RAZMIREBUILDINGSTORE_GIM() {
    if (!InventoryID.__f_RAZMIREBUILDINGSTORE_GIM_done) { InventoryID.__f_RAZMIREBUILDINGSTORE_GIM_done = true; InventoryID.__f_RAZMIREBUILDINGSTORE_GIM = 1005; }
    return InventoryID.__f_RAZMIREBUILDINGSTORE_GIM;
  }
  static set RAZMIREBUILDINGSTORE_GIM(v) { InventoryID.__f_RAZMIREBUILDINGSTORE_GIM = v; InventoryID.__f_RAZMIREBUILDINGSTORE_GIM_done = true; }
  static __f_ITEMGRANT_NOTRACKING_done = false;
  static get ITEMGRANT_NOTRACKING() {
    if (!InventoryID.__f_ITEMGRANT_NOTRACKING_done) { InventoryID.__f_ITEMGRANT_NOTRACKING_done = true; InventoryID.__f_ITEMGRANT_NOTRACKING = 1006; }
    return InventoryID.__f_ITEMGRANT_NOTRACKING;
  }
  static set ITEMGRANT_NOTRACKING(v) { InventoryID.__f_ITEMGRANT_NOTRACKING = v; InventoryID.__f_ITEMGRANT_NOTRACKING_done = true; }
  static __f_CANOE_AXE_done = false;
  static get CANOE_AXE() {
    if (!InventoryID.__f_CANOE_AXE_done) { InventoryID.__f_CANOE_AXE_done = true; InventoryID.__f_CANOE_AXE = 1007; }
    return InventoryID.__f_CANOE_AXE;
  }
  static set CANOE_AXE(v) { InventoryID.__f_CANOE_AXE = v; InventoryID.__f_CANOE_AXE_done = true; }
  static __f_LEAGUES_NAMEDOBJ_BYPASS_done = false;
  static get LEAGUES_NAMEDOBJ_BYPASS() {
    if (!InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS_done) { InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS_done = true; InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS = 1008; }
    return InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS;
  }
  static set LEAGUES_NAMEDOBJ_BYPASS(v) { InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS = v; InventoryID.__f_LEAGUES_NAMEDOBJ_BYPASS_done = true; }
  static __f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS_done = false;
  static get LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS() {
    if (!InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS_done) { InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS_done = true; InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS = 1009; }
    return InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS;
  }
  static set LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS(v) { InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS = v; InventoryID.__f_LEAGUES_TRANSMUTE_NAMEDOBJ_BYPASS_done = true; }
  static __f_BUTLERS_BELL_COLLECTION_done = false;
  static get BUTLERS_BELL_COLLECTION() {
    if (!InventoryID.__f_BUTLERS_BELL_COLLECTION_done) { InventoryID.__f_BUTLERS_BELL_COLLECTION_done = true; InventoryID.__f_BUTLERS_BELL_COLLECTION = 1010; }
    return InventoryID.__f_BUTLERS_BELL_COLLECTION;
  }
  static set BUTLERS_BELL_COLLECTION(v) { InventoryID.__f_BUTLERS_BELL_COLLECTION = v; InventoryID.__f_BUTLERS_BELL_COLLECTION_done = true; }
  static __f_ADVENTURERSHOP_LEAGUES_done = false;
  static get ADVENTURERSHOP_LEAGUES() {
    if (!InventoryID.__f_ADVENTURERSHOP_LEAGUES_done) { InventoryID.__f_ADVENTURERSHOP_LEAGUES_done = true; InventoryID.__f_ADVENTURERSHOP_LEAGUES = 1011; }
    return InventoryID.__f_ADVENTURERSHOP_LEAGUES;
  }
  static set ADVENTURERSHOP_LEAGUES(v) { InventoryID.__f_ADVENTURERSHOP_LEAGUES = v; InventoryID.__f_ADVENTURERSHOP_LEAGUES_done = true; }
  static __f_BARBARIAN_KNAPSACK_done = false;
  static get BARBARIAN_KNAPSACK() {
    if (!InventoryID.__f_BARBARIAN_KNAPSACK_done) { InventoryID.__f_BARBARIAN_KNAPSACK_done = true; InventoryID.__f_BARBARIAN_KNAPSACK = 1012; }
    return InventoryID.__f_BARBARIAN_KNAPSACK;
  }
  static set BARBARIAN_KNAPSACK(v) { InventoryID.__f_BARBARIAN_KNAPSACK = v; InventoryID.__f_BARBARIAN_KNAPSACK_done = true; }
  static __f_FORTIS_SHOP_GENERAL_LEAGUE_6_done = false;
  static get FORTIS_SHOP_GENERAL_LEAGUE_6() {
    if (!InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6_done) { InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6_done = true; InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6 = 1013; }
    return InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6;
  }
  static set FORTIS_SHOP_GENERAL_LEAGUE_6(v) { InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6 = v; InventoryID.__f_FORTIS_SHOP_GENERAL_LEAGUE_6_done = true; }
  static __f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6_done = false;
  static get FORTIS_SHOP_BLACKSMITH_LEAGUE_6() {
    if (!InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6_done) { InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6_done = true; InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6 = 1014; }
    return InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6;
  }
  static set FORTIS_SHOP_BLACKSMITH_LEAGUE_6(v) { InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6 = v; InventoryID.__f_FORTIS_SHOP_BLACKSMITH_LEAGUE_6_done = true; }
  static __f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6_done = false;
  static get TAL_TEKLAN_ARCHERSHOP_LEAGUE_6() {
    if (!InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6_done) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6_done = true; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6 = 1015; }
    return InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6;
  }
  static set TAL_TEKLAN_ARCHERSHOP_LEAGUE_6(v) { InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6 = v; InventoryID.__f_TAL_TEKLAN_ARCHERSHOP_LEAGUE_6_done = true; }
  static __f_DMM_ALL_STAR_WARRIORS_SHOP_done = false;
  static get DMM_ALL_STAR_WARRIORS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP = 1016; }
    return InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP;
  }
  static set DMM_ALL_STAR_WARRIORS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_WARRIORS_SHOP_done = true; }
  static __f_DMM_ALL_STAR_RHINOS_SHOP_done = false;
  static get DMM_ALL_STAR_RHINOS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP = 1017; }
    return InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP;
  }
  static set DMM_ALL_STAR_RHINOS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_RHINOS_SHOP_done = true; }
  static __f_DMM_ALL_STAR_NUGGETS_SHOP_done = false;
  static get DMM_ALL_STAR_NUGGETS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP = 1018; }
    return InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP;
  }
  static set DMM_ALL_STAR_NUGGETS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_NUGGETS_SHOP_done = true; }
  static __f_DMM_ALL_STAR_REBELS_SHOP_done = false;
  static get DMM_ALL_STAR_REBELS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP = 1019; }
    return InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP;
  }
  static set DMM_ALL_STAR_REBELS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_REBELS_SHOP_done = true; }
  static __f_DMM_ALL_STAR_WEASELS_SHOP_done = false;
  static get DMM_ALL_STAR_WEASELS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP = 1020; }
    return InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP;
  }
  static set DMM_ALL_STAR_WEASELS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_WEASELS_SHOP_done = true; }
  static __f_DMM_ALL_STAR_FRIENDS_SHOP_done = false;
  static get DMM_ALL_STAR_FRIENDS_SHOP() {
    if (!InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP_done) { InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP_done = true; InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP = 1021; }
    return InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP;
  }
  static set DMM_ALL_STAR_FRIENDS_SHOP(v) { InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP = v; InventoryID.__f_DMM_ALL_STAR_FRIENDS_SHOP_done = true; }
  static __f_GARLIC_COCKTAIL_SHOP_done = false;
  static get GARLIC_COCKTAIL_SHOP() {
    if (!InventoryID.__f_GARLIC_COCKTAIL_SHOP_done) { InventoryID.__f_GARLIC_COCKTAIL_SHOP_done = true; InventoryID.__f_GARLIC_COCKTAIL_SHOP = 1022; }
    return InventoryID.__f_GARLIC_COCKTAIL_SHOP;
  }
  static set GARLIC_COCKTAIL_SHOP(v) { InventoryID.__f_GARLIC_COCKTAIL_SHOP = v; InventoryID.__f_GARLIC_COCKTAIL_SHOP_done = true; }
  static __f_EFARITAY_WEAPON_SHOP_done = false;
  static get EFARITAY_WEAPON_SHOP() {
    if (!InventoryID.__f_EFARITAY_WEAPON_SHOP_done) { InventoryID.__f_EFARITAY_WEAPON_SHOP_done = true; InventoryID.__f_EFARITAY_WEAPON_SHOP = 1023; }
    return InventoryID.__f_EFARITAY_WEAPON_SHOP;
  }
  static set EFARITAY_WEAPON_SHOP(v) { InventoryID.__f_EFARITAY_WEAPON_SHOP = v; InventoryID.__f_EFARITAY_WEAPON_SHOP_done = true; }
  static __f_SKILLING_MODE_HOLDING_INV_done = false;
  static get SKILLING_MODE_HOLDING_INV() {
    if (!InventoryID.__f_SKILLING_MODE_HOLDING_INV_done) { InventoryID.__f_SKILLING_MODE_HOLDING_INV_done = true; InventoryID.__f_SKILLING_MODE_HOLDING_INV = 1024; }
    return InventoryID.__f_SKILLING_MODE_HOLDING_INV;
  }
  static set SKILLING_MODE_HOLDING_INV(v) { InventoryID.__f_SKILLING_MODE_HOLDING_INV = v; InventoryID.__f_SKILLING_MODE_HOLDING_INV_done = true; }
  static __f_PUB_BURGH_DE_ROTT_done = false;
  static get PUB_BURGH_DE_ROTT() {
    if (!InventoryID.__f_PUB_BURGH_DE_ROTT_done) { InventoryID.__f_PUB_BURGH_DE_ROTT_done = true; InventoryID.__f_PUB_BURGH_DE_ROTT = 1025; }
    return InventoryID.__f_PUB_BURGH_DE_ROTT;
  }
  static set PUB_BURGH_DE_ROTT(v) { InventoryID.__f_PUB_BURGH_DE_ROTT = v; InventoryID.__f_PUB_BURGH_DE_ROTT_done = true; }
  static __f_WYRMSCRAIG_GENERAL_SHOP_done = false;
  static get WYRMSCRAIG_GENERAL_SHOP() {
    if (!InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP_done) { InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP_done = true; InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP = 1026; }
    return InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP;
  }
  static set WYRMSCRAIG_GENERAL_SHOP(v) { InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP = v; InventoryID.__f_WYRMSCRAIG_GENERAL_SHOP_done = true; }
  static __f_WYRMSCRAIG_CLOTHES_SHOP_done = false;
  static get WYRMSCRAIG_CLOTHES_SHOP() {
    if (!InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP_done) { InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP_done = true; InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP = 1027; }
    return InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP;
  }
  static set WYRMSCRAIG_CLOTHES_SHOP(v) { InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP = v; InventoryID.__f_WYRMSCRAIG_CLOTHES_SHOP_done = true; }
  static __f_LANSCAPE_GARY_GILBERT_FINALE_SHOP_done = false;
  static get LANSCAPE_GARY_GILBERT_FINALE_SHOP() {
    if (!InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP_done) { InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP_done = true; InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP = 1028; }
    return InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP;
  }
  static set LANSCAPE_GARY_GILBERT_FINALE_SHOP(v) { InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP = v; InventoryID.__f_LANSCAPE_GARY_GILBERT_FINALE_SHOP_done = true; }
  static __f_TFA_CHESTS_done = false;
  static get TFA_CHESTS() {
    if (!InventoryID.__f_TFA_CHESTS_done) { InventoryID.__f_TFA_CHESTS_done = true; InventoryID.__f_TFA_CHESTS = 1029; }
    return InventoryID.__f_TFA_CHESTS;
  }
  static set TFA_CHESTS(v) { InventoryID.__f_TFA_CHESTS = v; InventoryID.__f_TFA_CHESTS_done = true; }
  static __f_TFA_MIDRAID_SUPPLIES_SHOP_done = false;
  static get TFA_MIDRAID_SUPPLIES_SHOP() {
    if (!InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP_done) { InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP_done = true; InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP = 1030; }
    return InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP;
  }
  static set TFA_MIDRAID_SUPPLIES_SHOP(v) { InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP = v; InventoryID.__f_TFA_MIDRAID_SUPPLIES_SHOP_done = true; }
  static __f_TFA_SUPPLIES_SNAPSHOT_INV_done = false;
  static get TFA_SUPPLIES_SNAPSHOT_INV() {
    if (!InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV_done) { InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV_done = true; InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV = 1031; }
    return InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV;
  }
  static set TFA_SUPPLIES_SNAPSHOT_INV(v) { InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV = v; InventoryID.__f_TFA_SUPPLIES_SNAPSHOT_INV_done = true; }
  static __f_LUMBRIDGE_BLACKSMITH_done = false;
  static get LUMBRIDGE_BLACKSMITH() {
    if (!InventoryID.__f_LUMBRIDGE_BLACKSMITH_done) { InventoryID.__f_LUMBRIDGE_BLACKSMITH_done = true; InventoryID.__f_LUMBRIDGE_BLACKSMITH = 1032; }
    return InventoryID.__f_LUMBRIDGE_BLACKSMITH;
  }
  static set LUMBRIDGE_BLACKSMITH(v) { InventoryID.__f_LUMBRIDGE_BLACKSMITH = v; InventoryID.__f_LUMBRIDGE_BLACKSMITH_done = true; }
  static __f_RENDER_WORN_done = false;
  static get RENDER_WORN() {
    if (!InventoryID.__f_RENDER_WORN_done) { InventoryID.__f_RENDER_WORN_done = true; InventoryID.__f_RENDER_WORN = 1033; }
    return InventoryID.__f_RENDER_WORN;
  }
  static set RENDER_WORN(v) { InventoryID.__f_RENDER_WORN = v; InventoryID.__f_RENDER_WORN_done = true; }
  static __f_PUB_LUMBRIDGE_done = false;
  static get PUB_LUMBRIDGE() {
    if (!InventoryID.__f_PUB_LUMBRIDGE_done) { InventoryID.__f_PUB_LUMBRIDGE_done = true; InventoryID.__f_PUB_LUMBRIDGE = 1034; }
    return InventoryID.__f_PUB_LUMBRIDGE;
  }
  static set PUB_LUMBRIDGE(v) { InventoryID.__f_PUB_LUMBRIDGE = v; InventoryID.__f_PUB_LUMBRIDGE_done = true; }
  static __f_BAW_BEA_POST_QUEST_SHOP_done = false;
  static get BAW_BEA_POST_QUEST_SHOP() {
    if (!InventoryID.__f_BAW_BEA_POST_QUEST_SHOP_done) { InventoryID.__f_BAW_BEA_POST_QUEST_SHOP_done = true; InventoryID.__f_BAW_BEA_POST_QUEST_SHOP = 1035; }
    return InventoryID.__f_BAW_BEA_POST_QUEST_SHOP;
  }
  static set BAW_BEA_POST_QUEST_SHOP(v) { InventoryID.__f_BAW_BEA_POST_QUEST_SHOP = v; InventoryID.__f_BAW_BEA_POST_QUEST_SHOP_done = true; }
  static __f_BONESACK_INV_done = false;
  static get BONESACK_INV() {
    if (!InventoryID.__f_BONESACK_INV_done) { InventoryID.__f_BONESACK_INV_done = true; InventoryID.__f_BONESACK_INV = 1036; }
    return InventoryID.__f_BONESACK_INV;
  }
  static set BONESACK_INV(v) { InventoryID.__f_BONESACK_INV = v; InventoryID.__f_BONESACK_INV_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryID.__clinitDone) return;
    InventoryID.__clinitDone = true;
  }

}

