/** org.mockito.ArgumentCaptor — captures arguments passed to a mock. */
import { captureMatcher } from './Mockito.js';

export class ArgumentCaptor {
  constructor() { this.values = []; }
  static forClass(clazz) { return new ArgumentCaptor(); }
  static forClass_(clazz) { return new ArgumentCaptor(); }
  capture() { return captureMatcher(this); }
  getAllValues() { return this.values; }
  getAllValues_() { return this.values; }
  getValue() { return this.values[this.values.length - 1]; }
  getValues() { return this.values; }
  reset() { this.values = []; return this; }
}
export default ArgumentCaptor;
