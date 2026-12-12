import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class JRichTextPane extends JEditorPane {
  linkHandler;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    0: [],
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
    setHighlighter(null);
    setEditable(false);
    setOpaque(false);
    this.enableAutoLinkHandler(true);
    setBorder(BorderFactory.createEmptyBorder(0, 0, 0, 0));
    let ek = getEditorKitForContentType("text/html");
    ek.getStyleSheet().addRule("a {color: #DDDDDD }");
  }

  __ctor1(type, text) {
    this.__ctor0();
    setContentType(type);
    setText(text);
  }

  static __clinitDone = false;
  static __clinit() {
    if (JRichTextPane.__clinitDone) return;
    JRichTextPane.__clinitDone = true;
  }

  enableAutoLinkHandler(enable) {
    if ((enable == (this.linkHandler == null)))
    {
      if (enable)
      /* unhandled stmt lambda */;
      else
      {
        removeHyperlinkListener(this.linkHandler);
        (this.linkHandler = null);
      }
    }
  }

  getAutoLinkHandlerEnabled() {
    return (this.linkHandler != null);
  }

}

