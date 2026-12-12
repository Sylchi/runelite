import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatboxInput } from './ChatboxInput.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { FontID } from '../../../api/FontID.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetSizeMode } from '../../../api/widgets/WidgetSizeMode.js';
import { WidgetTextAlignment } from '../../../api/widgets/WidgetTextAlignment.js';
import { KeyListener } from '../../input/KeyListener.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ChatboxPanelManager } from './ChatboxPanelManager.js';

export class ChatboxTextMenuInput extends ChatboxInput {
  chatboxPanelManager;
  title;
  options = new ArrayList();
  onClose;

  static __fieldAnns = {
    title: { type: "String", anns: ["Getter"], ctor: () => String },
    options: { type: "List", anns: ["Getter"], ctor: () => List },
    onClose: { type: "Runnable", anns: ["Getter"], ctor: () => Runnable },
  };

  static __ctorParams = {
    1: [{ type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }],
  };

  constructor(chatboxPanelManager) {
    super(...arguments);
    (this.chatboxPanelManager = chatboxPanelManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxTextMenuInput.__clinitDone) return;
    ChatboxTextMenuInput.__clinitDone = true;
  }

  title(title) {
    (this.title = title);
    return this;
  }

  option(text, callback) {
    this.options.add(new Entry(text, callback));
    return this;
  }

  onClose(onClose) {
    (this.onClose = onClose);
    return this;
  }

  build() {
    if ((this.title == null))
    {
      throw new IllegalStateException("Title must be set");
    }
    if ((this.options.size() < 1))
    {
      throw new IllegalStateException("You must have atleast 1 option");
    }
    this.chatboxPanelManager.openInput(this);
    return this;
  }

  open() {
    let container = this.chatboxPanelManager.getContainerWidget();
    let prompt = container.createChild((-1), WidgetType.TEXT);
    prompt.setText(this.title);
    prompt.setTextColor(8388608);
    prompt.setFontId(FontID.QUILL_8);
    prompt.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    prompt.setOriginalX(0);
    prompt.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    prompt.setOriginalY(8);
    prompt.setOriginalHeight(24);
    prompt.setXTextAlignment(WidgetTextAlignment.CENTER);
    prompt.setYTextAlignment(WidgetTextAlignment.CENTER);
    prompt.setWidthMode(WidgetSizeMode.MINUS);
    prompt.revalidate();
    let y = ((prompt.getRelativeX() + prompt.getHeight()) + 6);
    let height = ((container.getHeight() - y) - 8);
    let step = (Math.trunc(height / this.options.size()));
    let maxStep = ((this.options.size() >= 3) ? 25 : 30);
    if ((step > maxStep))
    {
      let ds = (step - maxStep);
      (step = maxStep);
      (y += (Math.trunc((ds * this.options.size()) / 2)));
    }
    for (const option of this.options)
    {
      let optWidget = container.createChild((-1), WidgetType.TEXT);
      optWidget.setText(option.text);
      optWidget.setFontId(FontID.QUILL_8);
      optWidget.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
      optWidget.setOriginalX(0);
      optWidget.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
      optWidget.setOriginalY(y);
      optWidget.setOriginalHeight(24);
      optWidget.setXTextAlignment(WidgetTextAlignment.CENTER);
      optWidget.setYTextAlignment(WidgetTextAlignment.CENTER);
      optWidget.setWidthMode(WidgetSizeMode.MINUS);
      optWidget.setAction(0, "Continue");
      optWidget.setOnOpListener((ev) => this.callback(option));
      optWidget.setOnMouseOverListener((ev) => optWidget.setTextColor(16777215));
      optWidget.setOnMouseLeaveListener((ev) => optWidget.setTextColor(0));
      optWidget.setHasListener(true);
      optWidget.revalidate();
      (y += step);
    }
  }

  callback(entry) {
    let container = this.chatboxPanelManager.getContainerWidget();
    container.setOnKeyListener(null);
    this.chatboxPanelManager.close();
    entry.callback.run();
  }

  close() {
    if ((this.onClose != null))
    {
      this.onClose.run();
    }
  }

  keyTyped(e) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    let c = e.getKeyChar();
    if ((c == 27))
    {
      this.chatboxPanelManager.close();
      e.consume();
      return;
    }
    let n = (c - 49);
    if (((n >= 0) && (n < this.options.size())))
    {
      this.callback(this.options.get_(n));
      e.consume();
    }
  }

  keyPressed(e) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    if ((e.getKeyCode() == KeyEvent.VK_ESCAPE))
    {
      e.consume();
    }
  }

  keyReleased(e) {
  }

}


export class Entry {
  text;
  callback;

  static __clinitDone = false;
  static __clinit() {
    if (Entry.__clinitDone) return;
    Entry.__clinitDone = true;
  }

}

