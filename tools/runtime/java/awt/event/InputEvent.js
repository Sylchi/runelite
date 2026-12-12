/** java.awt.event.InputEvent — modifier-key mask constants only. */
export class InputEvent {
  constructor(id = 0, mods = 0, x = 0, y = 0, clickCount = 0) {
    this.id = id; this.mods = mods; this.x = x; this.y = y; this.clickCount = clickCount;
  }
  getModifiers() { return this.mods; }
  getWhen() { return Date.now(); }
  getClickCount() { return this.clickCount; }
  getPoint() { return { x: this.x, y: this.y }; }
}
InputEvent.SHIFT_DOWN_MASK = 1 << 2;
InputEvent.CTRL_DOWN_MASK = 1 << 5;
InputEvent.ALT_DOWN_MASK = 1 << 1;
InputEvent.META_DOWN_MASK = 1 << 6;
InputEvent.SHIFT_MASK = InputEvent.SHIFT_DOWN_MASK;
InputEvent.CTRL_MASK = InputEvent.CTRL_DOWN_MASK;
InputEvent.ALT_MASK = InputEvent.ALT_DOWN_MASK;
InputEvent.BUTTON1_DOWN_MASK = 1 << 12;
InputEvent.BUTTON2_DOWN_MASK = 1 << 13;
InputEvent.BUTTON3_DOWN_MASK = 1 << 14;
InputEvent.BUTTON1_MASK = 1 << 12;
InputEvent.BUTTON3_MASK = 1 << 14;
export default InputEvent;

export const SHIFT_DOWN_MASK = InputEvent.SHIFT_DOWN_MASK;
export const CTRL_DOWN_MASK = InputEvent.CTRL_DOWN_MASK;
export const ALT_DOWN_MASK = InputEvent.ALT_DOWN_MASK;
export const META_DOWN_MASK = InputEvent.META_DOWN_MASK;
export const SHIFT_MASK = InputEvent.SHIFT_MASK;
export const CTRL_MASK = InputEvent.CTRL_MASK;
export const ALT_MASK = InputEvent.ALT_MASK;
export const BUTTON1_DOWN_MASK = InputEvent.BUTTON1_DOWN_MASK;
export const BUTTON2_DOWN_MASK = InputEvent.BUTTON2_DOWN_MASK;
export const BUTTON3_DOWN_MASK = InputEvent.BUTTON3_DOWN_MASK;
export const BUTTON1_MASK = InputEvent.BUTTON1_MASK;
export const BUTTON3_MASK = InputEvent.BUTTON3_MASK;
