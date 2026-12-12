import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TitleCaseListCellRenderer extends DefaultListCellRenderer {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TitleCaseListCellRenderer.__clinitDone) return;
    TitleCaseListCellRenderer.__clinitDone = true;
  }

  getListCellRendererComponent(list, value_, index, isSelected, cellHasFocus) {
    let text;
    if ((value_ instanceof Enum))
    {
      (text = Text.titleCase(value_));
    }
    else
    {
      (text = value_.toString());
    }
    return super.getListCellRendererComponent(list, text, index, isSelected, cellHasFocus);
  }

}

