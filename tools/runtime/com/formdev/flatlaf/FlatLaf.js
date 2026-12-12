/** com.formdev.flatlaf.FlatLaf — look-and-feel plumbing is a no-op headless. */
export class FlatLaf {
  static setup() {}
  static getUIProperties() { return []; }
  static getUIResource() { return null; }
  static getFlatLightLaf() { return null; }
  static isInstalled() { return false; }
  static installLookAndFeels() {}
  static getProperty(component, name) { return null; }
  static setProperty(component, name, value) {}
}
export default FlatLaf;
