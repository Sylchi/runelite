import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { QuantityFormatter } from './QuantityFormatter.js';
import { Locale } from '../../../../../tools/runtime/java/util/Locale.js';
import { assertEquals } from '../../../../../tools/runtime/org/junit/Assert.js';
import { fail } from '../../../../../tools/runtime/org/junit/Assert.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class QuantityFormatterTest {
  static __clinitDone = false;
  static __clinit() {
    if (QuantityFormatterTest.__clinitDone) return;
    QuantityFormatterTest.__clinitDone = true;
  }

  setUp() {
    Locale.setDefault(Locale.ENGLISH);
  }

  quantityToRSDecimalStackSize() {
    assertEquals("0", QuantityFormatter.quantityToRSDecimalStack(0));
    assertEquals("8500", QuantityFormatter.quantityToRSDecimalStack(8500));
    assertEquals("10K", QuantityFormatter.quantityToRSDecimalStack(10000));
    assertEquals("14.9K", QuantityFormatter.quantityToRSDecimalStack(14950));
    assertEquals("14.9K", QuantityFormatter.quantityToRSDecimalStack(14999));
    assertEquals("21.7K", QuantityFormatter.quantityToRSDecimalStack(21700));
    assertEquals("100K", QuantityFormatter.quantityToRSDecimalStack(100000));
    assertEquals("100.3K", QuantityFormatter.quantityToRSDecimalStack(100300));
    assertEquals("1M", QuantityFormatter.quantityToRSDecimalStack(1000000));
    assertEquals("8.4M", QuantityFormatter.quantityToRSDecimalStack(8450000));
    assertEquals("10M", QuantityFormatter.quantityToRSDecimalStack(10000000));
    assertEquals("12.8M", QuantityFormatter.quantityToRSDecimalStack(12800000));
    assertEquals("100M", QuantityFormatter.quantityToRSDecimalStack(100000000));
    assertEquals("250.1M", QuantityFormatter.quantityToRSDecimalStack(250100000));
    assertEquals("1B", QuantityFormatter.quantityToRSDecimalStack(1000000000));
    assertEquals("1.5B", QuantityFormatter.quantityToRSDecimalStack(1500000000));
    assertEquals("2.1B", QuantityFormatter.quantityToRSDecimalStack(Integer.MAX_VALUE));
  }

  quantityToStackSize() {
    assertEquals("0", QuantityFormatter.quantityToStackSize(0));
    assertEquals("999", QuantityFormatter.quantityToStackSize(999));
    assertEquals("1,000", QuantityFormatter.quantityToStackSize(1000));
    assertEquals("9,450", QuantityFormatter.quantityToStackSize(9450));
    assertEquals("14.5K", QuantityFormatter.quantityToStackSize(14500));
    assertEquals("14.9K", QuantityFormatter.quantityToStackSize(14950));
    assertEquals("14.9K", QuantityFormatter.quantityToStackSize(14999));
    assertEquals("99.9K", QuantityFormatter.quantityToStackSize(99920));
    assertEquals("100K", QuantityFormatter.quantityToStackSize(100000));
    assertEquals("10M", QuantityFormatter.quantityToStackSize(10000000));
    assertEquals("2.14B", QuantityFormatter.quantityToStackSize(Integer.MAX_VALUE));
    assertEquals("100B", QuantityFormatter.quantityToStackSize(100000000000));
    assertEquals("0", QuantityFormatter.quantityToStackSize((-0)));
    assertEquals("-400", QuantityFormatter.quantityToStackSize((-400)));
    assertEquals("-400K", QuantityFormatter.quantityToStackSize((-400000)));
    assertEquals("-40M", QuantityFormatter.quantityToStackSize((-40000000)));
    assertEquals("-2.14B", QuantityFormatter.quantityToStackSize(Integer.MIN_VALUE));
    assertEquals("-400B", QuantityFormatter.quantityToStackSize((-400000000000)));
  }

  quantityToPreciseStackSize() {
    assertEquals("0", QuantityFormatter.quantityToRSDecimalStack(0));
    assertEquals("8500", QuantityFormatter.quantityToRSDecimalStack(8500, true));
    assertEquals("10K", QuantityFormatter.quantityToRSDecimalStack(10000, true));
    assertEquals("21.7K", QuantityFormatter.quantityToRSDecimalStack(21710, true));
    assertEquals("100K", QuantityFormatter.quantityToRSDecimalStack(100000, true));
    assertEquals("100.3K", QuantityFormatter.quantityToRSDecimalStack(100310, true));
    assertEquals("1M", QuantityFormatter.quantityToRSDecimalStack(1000000, true));
    assertEquals("8.45M", QuantityFormatter.quantityToRSDecimalStack(8450000, true));
    assertEquals("8.451M", QuantityFormatter.quantityToRSDecimalStack(8451000, true));
    assertEquals("10M", QuantityFormatter.quantityToRSDecimalStack(10000000, true));
    assertEquals("12.8M", QuantityFormatter.quantityToRSDecimalStack(12800000, true));
    assertEquals("12.85M", QuantityFormatter.quantityToRSDecimalStack(12850000, true));
    assertEquals("12.851M", QuantityFormatter.quantityToRSDecimalStack(12851000, true));
    assertEquals("100M", QuantityFormatter.quantityToRSDecimalStack(100000000, true));
    assertEquals("250.1M", QuantityFormatter.quantityToRSDecimalStack(250100000, true));
    assertEquals("250.151M", QuantityFormatter.quantityToRSDecimalStack(250151000, true));
    assertEquals("1B", QuantityFormatter.quantityToRSDecimalStack(1000000000, true));
    assertEquals("1.5B", QuantityFormatter.quantityToRSDecimalStack(1500000000, true));
    assertEquals("1.55B", QuantityFormatter.quantityToRSDecimalStack(1550000000, true));
    assertEquals("2.147B", QuantityFormatter.quantityToRSDecimalStack(Integer.MAX_VALUE, true));
  }

  stackSizeToQuantity() {
    assertEquals(0, QuantityFormatter.parseQuantity("0"));
    assertEquals(907, QuantityFormatter.parseQuantity("907"));
    assertEquals(1200, QuantityFormatter.parseQuantity("1200"));
    assertEquals(10500, QuantityFormatter.parseQuantity("10,500"));
    assertEquals(10500, QuantityFormatter.parseQuantity("10.5K"));
    assertEquals(33560000, QuantityFormatter.parseQuantity("33.56M"));
    assertEquals(2000000000, QuantityFormatter.parseQuantity("2B"));
    assertEquals(0, QuantityFormatter.parseQuantity("-0"));
    assertEquals((-400), QuantityFormatter.parseQuantity("-400"));
    assertEquals((-400000), QuantityFormatter.parseQuantity("-400k"));
    assertEquals((-40543000), QuantityFormatter.parseQuantity("-40.543M"));
    try {
      QuantityFormatter.parseQuantity("0L");
      fail("Should have thrown an exception for invalid suffix.");
    }
    catch (ignore)
    {
    }
    try {
      QuantityFormatter.parseQuantity("badstack");
      fail("Should have thrown an exception for improperly formatted stack.");
    }
    catch (ignore)
    {
    }
  }

}

