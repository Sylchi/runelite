import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatboxInput } from './ChatboxInput.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { FontID } from '../../../api/FontID.js';
import { FontTypeFace } from '../../../api/FontTypeFace.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetPositionMode } from '../../../api/widgets/WidgetPositionMode.js';
import { WidgetSizeMode } from '../../../api/widgets/WidgetSizeMode.js';
import { WidgetTextAlignment } from '../../../api/widgets/WidgetTextAlignment.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { KeyListener } from '../../input/KeyListener.js';
import { MouseListener } from '../../input/MouseListener.js';
import { Text } from '../../util/Text.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuffer } from '../../../../../../tools/runtime/java/lang/StringBuffer.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { ChatboxPanelManager } from './ChatboxPanelManager.js';

export class ChatboxTextInput extends ChatboxInput {
  static __f_CURSOR_FLASH_RATE_MILLIS_done = false;
  static get CURSOR_FLASH_RATE_MILLIS() {
    if (!ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS_done) { ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS_done = true; ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS = 1000; }
    return ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS;
  }
  static set CURSOR_FLASH_RATE_MILLIS(v) { ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS = v; ChatboxTextInput.__f_CURSOR_FLASH_RATE_MILLIS_done = true; }
  static __f_BREAK_MATCHER_done = false;
  static get BREAK_MATCHER() {
    if (!ChatboxTextInput.__f_BREAK_MATCHER_done) { ChatboxTextInput.__f_BREAK_MATCHER_done = true; ChatboxTextInput.__f_BREAK_MATCHER = Pattern.compile("[^a-zA-Z0-9']"); }
    return ChatboxTextInput.__f_BREAK_MATCHER;
  }
  static set BREAK_MATCHER(v) { ChatboxTextInput.__f_BREAK_MATCHER = v; ChatboxTextInput.__f_BREAK_MATCHER_done = true; }
  chatboxPanelManager;
  clientThread;
  prompt;
  lines = 0;
  value_ = new StringBuffer();
  cursorStart = 0;
  cursorEnd = 0;
  selectionStart = (-1);
  selectionEnd = (-1);
  charValidator = ChatboxTextInput.getDefaultCharValidator();
  onClose = null;
  onDone = null;
  onChanged = null;
  fontID = FontID.QUILL_8;
  built = false;
  isInBounds = null;
  getLineOffset = null;
  getPointCharOffset = null;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    prompt: { type: "String", anns: ["Getter"], ctor: () => String },
    lines: { type: "int", anns: ["Getter"] },
    cursorStart: { type: "int", anns: ["Getter"] },
    cursorEnd: { type: "int", anns: ["Getter"] },
    charValidator: { type: "IntPredicate", anns: ["Getter"] },
    onClose: { type: "Runnable", anns: ["Getter"], ctor: () => Runnable },
    onDone: { type: "Predicate", anns: ["Getter"] },
    onChanged: { type: "Consumer", anns: ["Getter"] },
    fontID: { type: "int", anns: ["Getter"] },
    built: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    2: [{ type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "ClientThread", ctor: () => ClientThread }],
  };

  constructor(chatboxPanelManager, clientThread) {
    super(...arguments);
    (this.chatboxPanelManager = chatboxPanelManager);
    (this.clientThread = clientThread);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxTextInput.__clinitDone) return;
    ChatboxTextInput.__clinitDone = true;
  }

  static getDefaultCharValidator() {
    ChatboxTextInput.__clinit();
    return (i) => ((i >= 32) && (i < 127));
  }

  addCharValidator(validator) {
    (this.charValidator = this.charValidator.and(validator));
    return this;
  }

  lines(lines) {
    (this.lines = lines);
    if (this.built)
    {
      this.clientThread.invoke(__mref(this, "update"));
    }
    return this;
  }

  prompt(prompt) {
    (this.prompt = prompt);
    if (this.built)
    {
      this.clientThread.invoke(__mref(this, "update"));
    }
    return this;
  }

  value_(value_) {
    let sb = new StringBuffer();
    for (const c of value_.toCharArray())
    {
      if (this.charValidator.test(c))
      {
        sb.append(c);
      }
    }
    (this.value_ = sb);
    this.cursorAt(this.value_.length);
    return this;
  }

  cursorAt(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.cursorAt$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.cursorAt$2(...__args);
    }
  }

  cursorAt$1(index) {
    return this.cursorAt(index, index);
  }

  cursorAt$2(indexA, indexB) {
    if ((indexA < 0))
    {
      (indexA = 0);
    }
    if ((indexB < 0))
    {
      (indexB = 0);
    }
    if ((indexA > this.value_.length))
    {
      (indexA = this.value_.length);
    }
    if ((indexB > this.value_.length))
    {
      (indexB = this.value_.length);
    }
    let start = indexA;
    let end = indexB;
    if ((start > end))
    {
      let v = start;
      (start = end);
      (end = v);
    }
    (this.cursorStart = start);
    (this.cursorEnd = end);
    if (this.built)
    {
      this.clientThread.invoke(__mref(this, "update"));
    }
    return this;
  }

  getValue() {
    return this.value_.toString();
  }

  charValidator(val) {
    if ((val == null))
    {
      (val = ChatboxTextInput.getDefaultCharValidator());
    }
    (this.charValidator = val);
    return this;
  }

  onClose(onClose) {
    (this.onClose = onClose);
    return this;
  }

  onDone(...__args) {
    if (__args.length === 1) {
      return this.onDone$1(...__args);
      return this.onDone$1(...__args);
    }
  }

  onDone$1(onDone) {
    (this.onDone = (s) => {
      onDone.accept(s);
      return true;
});
    return this;
  }

  onDone$1(onDone) {
    (this.onDone = onDone);
    return this;
  }

  onChanged(onChanged) {
    (this.onChanged = onChanged);
    return this;
  }

  fontID(fontID) {
    (this.fontID = fontID);
    return this;
  }

  update() {
    let container = this.chatboxPanelManager.getContainerWidget();
    container.deleteAllChildren();
    let promptWidget = container.createChild((-1), WidgetType.TEXT);
    promptWidget.setText(this.prompt);
    promptWidget.setTextColor(8388608);
    promptWidget.setFontId(this.fontID);
    promptWidget.setXPositionMode(WidgetPositionMode.ABSOLUTE_CENTER);
    promptWidget.setOriginalX(0);
    promptWidget.setYPositionMode(WidgetPositionMode.ABSOLUTE_TOP);
    promptWidget.setOriginalY(8);
    promptWidget.setOriginalHeight(24);
    promptWidget.setXTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setYTextAlignment(WidgetTextAlignment.CENTER);
    promptWidget.setWidthMode(WidgetSizeMode.MINUS);
    promptWidget.revalidate();
    this.buildEdit(0, 50, container.getWidth(), 0);
  }

  buildEdit(x, y, w, h) {
    let editLines = new ArrayList();
    let container = this.chatboxPanelManager.getContainerWidget();
    let cursor = container.createChild((-1), WidgetType.RECTANGLE);
    let start = System.currentTimeMillis();
    cursor.setOnTimerListener((ev) => {
      let on = (((System.currentTimeMillis() - start) % ChatboxTextInput.CURSOR_FLASH_RATE_MILLIS) > (Math.trunc(ChatboxTextInput.CURSOR_FLASH_RATE_MILLIS / 2)));
      cursor.setOpacity((on ? 255 : 0));
});
    cursor.setTextColor(16777215);
    cursor.setHasListener(true);
    cursor.setFilled(true);
    cursor.setFontId(this.fontID);
    let font = cursor.getFont();
    if ((h <= 0))
    {
      (h = font.getBaseline());
    }
    let oy = y;
    let ox = x;
    let oh = h;
    let breakIndex = (-1);
    let sb = new StringBuilder();
    for (let i = 0; (i < this.value_.length); (i++))
    {
      let count = (i - sb.length);
      let c = (this.value_.charCodeAt(i) + "");
      sb.append(c);
      if (ChatboxTextInput.BREAK_MATCHER.matcher(c).matches())
      {
        (breakIndex = sb.length);
      }
      if ((i == (this.value_.length - 1)))
      {
        let line = new Line(count, ((count + sb.length) - 1), sb.toString());
        editLines.add(line);
        break;
      }
      if ((font.getTextWidth((sb.toString() + this.value_.charCodeAt((i + 1)))) < w))
      {
        continue;
      }
      if (((editLines.size() < (this.lines - 1)) || (this.lines == 0)))
      {
        if ((breakIndex > 1))
        {
          let str = sb.substring(0, breakIndex);
          let line = new Line(count, ((count + str.length) - 1), str);
          editLines.add(line);
          sb.replace(0, breakIndex, "");
          (breakIndex = (-1));
          continue;
        }
        let line = new Line(count, ((count + sb.length) - 1), sb.toString());
        editLines.add(line);
        sb.replace(0, sb.length, "");
      }
    }
    let bounds = new Rectangle((container.getCanvasLocation().getX() + container.getWidth()), y, 0, (editLines.size() * oh));
    for (let i = 0; ((i < editLines.size()) || (i == 0)); (i++))
    {
      let line = ((editLines.size() > 0) ? editLines.get_(i) : new Line(0, 0, ""));
      let text = line.text;
      let len = text.length;
      let lt = Text.escapeJagex(text);
      let mt = "";
      let rt = "";
      let isStartLine = (this.cursorOnLine(this.cursorStart, line.start, line.end) || (this.cursorOnLine(this.cursorStart, line.start, (line.end + 1)) && (i == (editLines.size() - 1))));
      let isEndLine = this.cursorOnLine(this.cursorEnd, line.start, line.end);
      if (((isStartLine || isEndLine) || ((this.cursorEnd > line.end) && (this.cursorStart < line.start))))
      {
        let cIdx = Ints.constrainToRange((this.cursorStart - line.start), 0, len);
        let ceIdx = Ints.constrainToRange((this.cursorEnd - line.start), 0, len);
        (lt = Text.escapeJagex(text.substring(0, cIdx)));
        (mt = Text.escapeJagex(text.substring(cIdx, ceIdx)));
        (rt = Text.escapeJagex(text.substring(ceIdx)));
      }
      let ltw = font.getTextWidth(lt);
      let mtw = font.getTextWidth(mt);
      let rtw = font.getTextWidth(rt);
      let fullWidth = ((ltw + mtw) + rtw);
      let ltx = ox;
      if ((w > 0))
      {
        (ltx += (Math.trunc((w - fullWidth) / 2)));
      }
      let mtx = (ltx + ltw);
      let rtx = (mtx + mtw);
      if ((ltx < bounds.x))
      {
        bounds.setLocation(ltx, bounds.y);
      }
      if ((fullWidth > bounds.width))
      {
        bounds.setSize(fullWidth, bounds.height);
      }
      if (((editLines.size() == 0) || isStartLine))
      {
        cursor.setOriginalX((mtx - 1));
        cursor.setOriginalY(y);
        cursor.setOriginalWidth(2);
        cursor.setOriginalHeight(h);
        cursor.revalidate();
      }
      if ((!Strings.isNullOrEmpty(lt)))
      {
        let leftText = container.createChild((-1), WidgetType.TEXT);
        leftText.setFontId(this.fontID);
        leftText.setText(lt);
        leftText.setOriginalX(ltx);
        leftText.setOriginalY(y);
        leftText.setOriginalWidth(ltw);
        leftText.setOriginalHeight(h);
        leftText.revalidate();
      }
      if ((!Strings.isNullOrEmpty(mt)))
      {
        let background = container.createChild((-1), WidgetType.RECTANGLE);
        background.setTextColor(1127321);
        background.setFilled(true);
        background.setOriginalX((mtx - 1));
        background.setOriginalY(y);
        background.setOriginalWidth((2 + mtw));
        background.setOriginalHeight(h);
        background.revalidate();
        let middleText = container.createChild((-1), WidgetType.TEXT);
        middleText.setText(mt);
        middleText.setFontId(this.fontID);
        middleText.setOriginalX(mtx);
        middleText.setOriginalY(y);
        middleText.setOriginalWidth(mtw);
        middleText.setOriginalHeight(h);
        middleText.setTextColor(16777215);
        middleText.revalidate();
      }
      if ((!Strings.isNullOrEmpty(rt)))
      {
        let rightText = container.createChild((-1), WidgetType.TEXT);
        rightText.setText(rt);
        rightText.setFontId(this.fontID);
        rightText.setOriginalX(rtx);
        rightText.setOriginalY(y);
        rightText.setOriginalWidth(rtw);
        rightText.setOriginalHeight(h);
        rightText.revalidate();
      }
      (y += h);
    }
    let ccl = container.getCanvasLocation();
    (this.isInBounds = (ev) => bounds.contains(new Point((ev.getX() - ccl.getX()), (ev.getY() - ccl.getY()))));
    (this.getPointCharOffset = (p) => {
      if ((bounds.width <= 0))
      {
        return 0;
      }
      let cx = ((p.x - ccl.getX()) - ox);
      let cy = ((p.y - ccl.getY()) - oy);
      let currentLine = Ints.constrainToRange((Math.trunc(cy / oh)), 0, (editLines.size() - 1));
      let line = editLines.get_(currentLine);
      let tsValue = line.text;
      let charIndex = tsValue.length;
      let fullWidth = font.getTextWidth(Text.escapeJagex(tsValue));
      let tx = ox;
      if ((w > 0))
      {
        (tx += (Math.trunc((w - fullWidth) / 2)));
      }
      (cx -= tx);
      for (let i = tsValue.length; (((i >= 0) && (charIndex >= 0)) && (charIndex <= tsValue.length)); (i--))
      {
        let lcx = ((charIndex > 0) ? font.getTextWidth(Text.escapeJagex(tsValue.substring(0, (charIndex - 1)))) : 0);
        let mcx = font.getTextWidth(Text.escapeJagex(tsValue.substring(0, charIndex)));
        let rcx = (((charIndex + 1) <= tsValue.length) ? font.getTextWidth(Text.escapeJagex(tsValue.substring(0, (charIndex + 1)))) : mcx);
        let leftBound = (Math.trunc((lcx + mcx) / 2));
        let rightBound = (Math.trunc((mcx + rcx) / 2));
        if ((cx < leftBound))
        {
          (charIndex--);
          continue;
        }
        if ((cx > rightBound))
        {
          (charIndex++);
          continue;
        }
        break;
      }
      (charIndex = Ints.constrainToRange(charIndex, 0, tsValue.length));
      return (line.start + charIndex);
});
    (this.getLineOffset = (code) => {
      if ((editLines.size() < 2))
      {
        return this.cursorStart;
      }
      let currentLine = (-1);
      for (let i = 0; (i < editLines.size()); (i++))
      {
        let l = editLines.get_(i);
        if ((this.cursorOnLine(this.cursorStart, l.start, l.end) || (this.cursorOnLine(this.cursorStart, l.start, (l.end + 1)) && (i == (editLines.size() - 1)))))
        {
          (currentLine = i);
          break;
        }
      }
      if ((((currentLine == (-1)) || ((code == KeyEvent.VK_UP) && (currentLine == 0))) || ((code == KeyEvent.VK_DOWN) && (currentLine == (editLines.size() - 1)))))
      {
        return this.cursorStart;
      }
      let line = editLines.get_(currentLine);
      let direction = ((code == KeyEvent.VK_UP) ? (-1) : 1);
      let dest = new Point(cursor.getCanvasLocation().getX(), (cursor.getCanvasLocation().getY() + (direction * oh)));
      let charOffset = this.getPointCharOffset.applyAsInt(dest);
      let nextLine = editLines.get_((currentLine + direction));
      if ((((direction == (-1)) && (charOffset >= line.start)) || ((direction == 1) && ((charOffset > nextLine.end) && ((currentLine + direction) != (editLines.size() - 1))))))
      {
        return nextLine.end;
      }
      return charOffset;
});
  }

  cursorOnLine(cursor, start, end) {
    return ((cursor >= start) && (cursor <= end));
  }

  getCharOffset(ev) {
    if ((this.getPointCharOffset == null))
    {
      return 0;
    }
    return this.getPointCharOffset.applyAsInt(ev.getPoint());
  }

  open() {
    (this.built = true);
    this.update();
  }

  close() {
    if ((this.onClose != null))
    {
      this.onClose.run();
    }
  }

  build() {
    if ((this.prompt == null))
    {
      throw new IllegalStateException("prompt must be non-null");
    }
    this.chatboxPanelManager.openInput(this);
    return this;
  }

  keyTyped(e) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    let c = e.getKeyChar();
    if (this.charValidator.test(c))
    {
      if ((this.cursorStart != this.cursorEnd))
      {
        this.value_.delete_(this.cursorStart, this.cursorEnd);
      }
      this.value_.insert(this.cursorStart, c);
      this.cursorAt((this.cursorStart + 1));
      if ((this.onChanged != null))
      {
        this.onChanged.accept(this.getValue());
      }
    }
  }

  keyPressed(ev) {
    if ((!this.chatboxPanelManager.shouldTakeInput()))
    {
      return;
    }
    let code = ev.getKeyCode();
    if (ev.isControlDown())
    {
      switch (code) {
        case KeyEvent.VK_X:
        case KeyEvent.VK_C:
        case KeyEvent.VK_V:
        case KeyEvent.VK_A:
      }
      return;
    }
    let newPos = this.cursorStart;
    if (ev.isShiftDown())
    {
      if (((this.selectionEnd == (-1)) || (this.selectionStart == (-1))))
      {
        (this.selectionStart = this.cursorStart);
        (this.selectionEnd = this.cursorStart);
      }
      (newPos = this.selectionEnd);
    }
    else
    {
      (this.selectionStart = (-1));
      (this.selectionEnd = (-1));
    }
    switch (code) {
      case KeyEvent.VK_DELETE:
      case KeyEvent.VK_BACK_SPACE:
      case KeyEvent.VK_LEFT:
      case KeyEvent.VK_RIGHT:
      case KeyEvent.VK_UP:
      case KeyEvent.VK_DOWN:
      case KeyEvent.VK_HOME:
      case KeyEvent.VK_END:
      case KeyEvent.VK_ENTER:
      case KeyEvent.VK_ESCAPE:
      default:
    }
    if ((newPos > this.value_.length))
    {
      (newPos = this.value_.length);
    }
    if ((newPos < 0))
    {
      (newPos = 0);
    }
    if (ev.isShiftDown())
    {
      (this.selectionEnd = newPos);
      this.cursorAt(this.selectionStart, newPos);
    }
    else
    {
      this.cursorAt(newPos);
    }
  }

  keyReleased(e) {
  }

  mouseClicked(mouseEvent) {
    return mouseEvent;
  }

  mousePressed(mouseEvent) {
    if ((mouseEvent.getButton() != MouseEvent.BUTTON1))
    {
      return mouseEvent;
    }
    if (((this.isInBounds == null) || (!this.isInBounds.test(mouseEvent))))
    {
      if ((this.cursorStart != this.cursorEnd))
      {
        (this.selectionStart = (-1));
        (this.selectionEnd = (-1));
        this.cursorAt(this.getCharOffset(mouseEvent));
      }
      return mouseEvent;
    }
    let nco = this.getCharOffset(mouseEvent);
    if ((mouseEvent.isShiftDown() && (this.selectionEnd != (-1))))
    {
      (this.selectionEnd = nco);
      this.cursorAt(this.selectionStart, this.selectionEnd);
    }
    else
    {
      (this.selectionStart = nco);
      this.cursorAt(nco);
    }
    return mouseEvent;
  }

  mouseReleased(mouseEvent) {
    return mouseEvent;
  }

  mouseEntered(mouseEvent) {
    return mouseEvent;
  }

  mouseExited(mouseEvent) {
    return mouseEvent;
  }

  mouseDragged(mouseEvent) {
    if ((!SwingUtilities.isLeftMouseButton(mouseEvent)))
    {
      return mouseEvent;
    }
    let nco = this.getCharOffset(mouseEvent);
    if ((this.selectionStart != (-1)))
    {
      (this.selectionEnd = nco);
      this.cursorAt(this.selectionStart, this.selectionEnd);
    }
    return mouseEvent;
  }

  mouseMoved(mouseEvent) {
    return mouseEvent;
  }

}


export class Line {
  start = 0;
  end = 0;
  text;

  static __clinitDone = false;
  static __clinit() {
    if (Line.__clinitDone) return;
    Line.__clinitDone = true;
  }

}

