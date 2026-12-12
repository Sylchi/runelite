import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DRAGON_WARHAMMER } from './SpecialWeapon.js';
import { ARCLIGHT } from './SpecialWeapon.js';
import { DARKLIGHT } from './SpecialWeapon.js';
import { BANDOS_GODSWORD } from './SpecialWeapon.js';
import { BARRELCHEST_ANCHOR } from './SpecialWeapon.js';
import { BONE_DAGGER } from './SpecialWeapon.js';
import { DORGESHUUN_CROSSBOW } from './SpecialWeapon.js';
import { BULWARK } from './SpecialWeapon.js';
import { ACCURSED_SCEPTRE } from './SpecialWeapon.js';
import { ELDER_MAUL } from './SpecialWeapon.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { SpecialWeapon } from './SpecialWeapon.js';

export class SpecialWeaponTest {
  static __clinitDone = false;
  static __clinit() {
    if (SpecialWeaponTest.__clinitDone) return;
    SpecialWeaponTest.__clinitDone = true;
  }

  verifyMeleeWeaponHitDelay() {
    SpecialWeaponTest.assertRangeDelayEquals(1, DRAGON_WARHAMMER, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, ARCLIGHT, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, DARKLIGHT, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, BANDOS_GODSWORD, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, BARRELCHEST_ANCHOR, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, BONE_DAGGER, 1);
    SpecialWeaponTest.assertRangeDelayEquals(1, BULWARK, 1);
    SpecialWeaponTest.assertRangeDelayEquals(2, ELDER_MAUL, 1);
  }

  verifyDorgeshuunCrossbowHitDelay() {
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 1);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 2);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 3);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 4);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 5);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 6);
    SpecialWeaponTest.assertRangeDelayEquals(3, DORGESHUUN_CROSSBOW, 7);
  }

  verifyAccursedSceptreHitDelay() {
    SpecialWeaponTest.assertRangeDelayEquals(2, ACCURSED_SCEPTRE, 1);
    SpecialWeaponTest.assertRangeDelayEquals(3, ACCURSED_SCEPTRE, 2);
    SpecialWeaponTest.assertRangeDelayEquals(3, ACCURSED_SCEPTRE, 3);
    SpecialWeaponTest.assertRangeDelayEquals(3, ACCURSED_SCEPTRE, 4);
    SpecialWeaponTest.assertRangeDelayEquals(4, ACCURSED_SCEPTRE, 5);
    SpecialWeaponTest.assertRangeDelayEquals(4, ACCURSED_SCEPTRE, 6);
    SpecialWeaponTest.assertRangeDelayEquals(4, ACCURSED_SCEPTRE, 7);
    SpecialWeaponTest.assertRangeDelayEquals(5, ACCURSED_SCEPTRE, 8);
    SpecialWeaponTest.assertRangeDelayEquals(5, ACCURSED_SCEPTRE, 9);
  }

  static assertRangeDelayEquals(expected, specialWeapon, range) {
    SpecialWeaponTest.__clinit();
    assertEquals(expected, specialWeapon.getHitDelay(range));
  }

}

