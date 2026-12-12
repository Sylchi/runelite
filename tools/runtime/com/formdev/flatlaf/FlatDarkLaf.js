/** com.formdev.flatlaf.FlatDarkLaf — dark theme; no-op headless. */
import { FlatLaf } from './FlatLaf.js';

export class FlatDarkLaf extends FlatLaf {
  getName() { return 'FlatDarkLaf'; }
  getID() { return 'FlatDarkLaf'; }
  getDefaultsDecorator() { return null; }
  localize() {}
}
export default FlatDarkLaf;
