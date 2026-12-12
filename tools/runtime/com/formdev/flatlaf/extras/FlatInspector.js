/** com.formdev.flatlaf.extras.FlatInspector — no-op headless. */
export class FlatInspector {
  constructor(component) { this.component = component; }
  show() {}
  isVisible() { return false; }
  hide() {}
}
export default FlatInspector;
