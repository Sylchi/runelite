import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FlatClientProperties } from '../../../../../tools/runtime/com/formdev/flatlaf/FlatClientProperties.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Activatable } from '../ui/Activatable.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class SwingUtil {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (SwingUtil.__clinitDone) return;
    SwingUtil.__clinitDone = true;
  }

  static removeButtonDecorations(button) {
    SwingUtil.__clinit();
    button.putClientProperty(FlatClientProperties.STYLE_CLASS, "iconButton legacyIconButton");
  }

  static addModalTooltip(button, on, off) {
    SwingUtil.__clinit();
    button.setToolTipText((button.isSelected() ? on : off));
    button.addItemListener((l) => button.setToolTipText((button.isSelected() ? on : off)));
  }

  static fastRemoveAll(c) {
    SwingUtil.__clinit();
    SwingUtilities.isEventDispatchThread();
    c.invalidate();
    for (let i = 0; (i < c.getComponentCount()); (i++))
    {
      let ic = c.getComponent(i);
      if ((ic instanceof Container))
      {
        SwingUtil.fastRemoveAll(ic);
      }
      SwingUtil.pumpPendingEvents();
      ic.removeNotify();
    }
    c.removeAll();
  }

  static pumpPendingEvents() {
    SwingUtil.__clinit();
    let eq = Toolkit.getDefaultToolkit().getSystemEventQueue();
    if ((eq.peekEvent() != null))
    {
      let l = eq.createSecondaryLoop();
      SwingUtilities.invokeLater(__mref(l, "exit"));
      l.enter();
    }
  }

  static activate(maybeActivatable) {
    SwingUtil.__clinit();
    if ((maybeActivatable instanceof Activatable))
    {
      try {
        maybeActivatable.onActivate();
      }
      catch (e)
      {
        SwingUtil.log.warn("uncaught exception in activate", e);
      }
    }
  }

  static deactivate(maybeActivatable) {
    SwingUtil.__clinit();
    if ((maybeActivatable instanceof Activatable))
    {
      try {
        maybeActivatable.onDeactivate();
      }
      catch (e)
      {
        SwingUtil.log.warn("uncaught exception in deactivate", e);
      }
    }
  }

}

