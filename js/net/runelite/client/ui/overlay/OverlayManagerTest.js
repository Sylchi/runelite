import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Overlay } from './Overlay.js';
import { OverlayManager } from './OverlayManager.js';
import { OverlayPosition } from './OverlayPosition.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { UnsupportedOperationException } from '../../../../../../tools/runtime/java/lang/UnsupportedOperationException.js';

export class OverlayManagerTest {
  static __clinitDone = false;
  static __clinit() {
    if (OverlayManagerTest.__clinitDone) return;
    OverlayManagerTest.__clinitDone = true;
  }

  testEquality() {
    let a1 = new OverlayA();
    let a2 = new OverlayA();
    let b = new OverlayB();
    assertTrue(__eq(a1, a1));
    assertFalse(__eq(a1, a2));
    assertFalse(__eq(a1, b));
  }

  testSort() {
    let tlh = new TestOverlay(OverlayPosition.TOP_LEFT, Overlay.PRIORITY_HIGH);
    let tll = new TestOverlay(OverlayPosition.TOP_LEFT, Overlay.PRIORITY_LOW);
    let overlays = Arrays.asList(tlh, tll);
    overlays.sort(OverlayManager.OVERLAY_COMPARATOR);
    assertEquals(tlh, overlays.get_(0));
    assertEquals(tll, overlays.get_(1));
  }

  testSortDynamic() {
    let tlh = new TestOverlay(OverlayPosition.TOP_LEFT, Overlay.PRIORITY_HIGH);
    let dyn = new TestOverlay(OverlayPosition.DYNAMIC, Overlay.PRIORITY_HIGH);
    let overlays = Arrays.asList(tlh, dyn);
    overlays.sort(OverlayManager.OVERLAY_COMPARATOR);
    assertEquals(dyn, overlays.get_(0));
    assertEquals(tlh, overlays.get_(1));
  }

  testTooltips() {
    let t = new TestOverlay(OverlayPosition.TOOLTIP, Overlay.PRIORITY_HIGH);
    let dyn = new TestOverlay(OverlayPosition.DYNAMIC, Overlay.PRIORITY_HIGH);
    let tlh = new TestOverlay(OverlayPosition.TOP_LEFT, Overlay.PRIORITY_HIGH);
    let overlays = Arrays.asList(t, dyn, tlh);
    overlays.sort(OverlayManager.OVERLAY_COMPARATOR);
    assertEquals(dyn, overlays.get_(0));
    assertEquals(tlh, overlays.get_(1));
    assertEquals(t, overlays.get_(2));
  }

}


export class TestOverlay extends Overlay {
  static __ctorParams = {
    2: [{ type: "OverlayPosition", ctor: () => OverlayPosition }, { type: "float" }],
  };

  constructor(position, priority) {
    super(...arguments);
    setPosition(position);
    setPriority(priority);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TestOverlay.__clinitDone) return;
    TestOverlay.__clinitDone = true;
  }

  render(graphics) {
    throw new UnsupportedOperationException("Not supported yet.");
  }

}


export class OverlayA extends Overlay {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayA.__clinitDone) return;
    OverlayA.__clinitDone = true;
  }

  render(graphics) {
    return null;
  }

}


export class OverlayB extends Overlay {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayB.__clinitDone) return;
    OverlayB.__clinitDone = true;
  }

  render(graphics) {
    return null;
  }

}

