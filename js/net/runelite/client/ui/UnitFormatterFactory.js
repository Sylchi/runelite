import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class UnitFormatter extends JFormattedTextField.AbstractFormatter {
  delegate;
  units;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (UnitFormatter.__clinitDone) return;
    UnitFormatter.__clinitDone = true;
  }

  stringToValue(text) {
    let trimmedText;
    if (text.endsWith(this.units))
    {
      (trimmedText = text.substring(0, (text.length - this.units.length)));
    }
    else
    {
      (trimmedText = text);
    }
    return this.delegate.stringToValue(trimmedText);
  }

  valueToString(value_) {
    return (value_ + this.units);
  }

}

export class UnitFormatterFactory extends JFormattedTextField.AbstractFormatterFactory {
  delegateFactory;
  units;
  formatters = new HashMap(1);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (UnitFormatterFactory.__clinitDone) return;
    UnitFormatterFactory.__clinitDone = true;
  }

  getFormatter(tf) {
    return this.formatters.computeIfAbsent(tf, (key) => new UnitFormatter(this.delegateFactory.getFormatter(key), this.units));
  }

}

