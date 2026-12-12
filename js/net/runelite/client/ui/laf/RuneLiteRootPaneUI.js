import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatRootPaneUI } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatRootPaneUI.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RuneLiteRootPaneUI extends FlatRootPaneUI {
  static __f_PROP_RUNELITE_TITLEBAR_done = false;
  static get PROP_RUNELITE_TITLEBAR() {
    if (!RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR_done) { RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR_done = true; RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR = "runelite.titleBar"; }
    return RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR;
  }
  static set PROP_RUNELITE_TITLEBAR(v) { RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR = v; RuneLiteRootPaneUI.__f_PROP_RUNELITE_TITLEBAR_done = true; }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteRootPaneUI.__clinitDone) return;
    RuneLiteRootPaneUI.__clinitDone = true;
  }

  static createUI(c) {
    RuneLiteRootPaneUI.__clinit();
    return new RuneLiteRootPaneUI();
  }

  propertyChange(e) {
    super.propertyChange(e);
    if (__eq(e.getPropertyName(), RuneLiteRootPaneUI.PROP_RUNELITE_TITLEBAR))
    {
      let titleBar = (rootPane.getClientProperty(RuneLiteRootPaneUI.PROP_RUNELITE_TITLEBAR) == Boolean.TRUE);
      if ((!titleBar))
      {
        throw new IllegalStateException();
      }
      setTitlePane(createTitlePane());
      rootPane.setLayout(createRootLayout());
    }
  }

}

