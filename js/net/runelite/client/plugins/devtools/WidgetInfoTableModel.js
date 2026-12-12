import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WidgetField } from './WidgetField.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { WidgetNode } from '../../../api/WidgetNode.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WidgetInfoTableModel extends AbstractTableModel {
  clientThread;
  client;
  static __f_COL_FIELD_done = false;
  static get COL_FIELD() {
    if (!WidgetInfoTableModel.__f_COL_FIELD_done) { WidgetInfoTableModel.__f_COL_FIELD_done = true; WidgetInfoTableModel.__f_COL_FIELD = 0; }
    return WidgetInfoTableModel.__f_COL_FIELD;
  }
  static set COL_FIELD(v) { WidgetInfoTableModel.__f_COL_FIELD = v; WidgetInfoTableModel.__f_COL_FIELD_done = true; }
  static __f_COL_VALUE_done = false;
  static get COL_VALUE() {
    if (!WidgetInfoTableModel.__f_COL_VALUE_done) { WidgetInfoTableModel.__f_COL_VALUE_done = true; WidgetInfoTableModel.__f_COL_VALUE = 1; }
    return WidgetInfoTableModel.__f_COL_VALUE;
  }
  static set COL_VALUE(v) { WidgetInfoTableModel.__f_COL_VALUE = v; WidgetInfoTableModel.__f_COL_VALUE_done = true; }
  fields = this.populateWidgetFields();
  widget = null;
  values = null;

  static __fieldAnns = {
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    client: { type: "Client", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetInfoTableModel.__clinitDone) return;
    WidgetInfoTableModel.__clinitDone = true;
  }

  setWidget(w) {
    this.clientThread.invoke(() => {
      let newValues = ((w == null) ? null : this.fields.stream().collect(ImmutableMap.toImmutableMap(Function.identity(), (i) => i.getValue(w))));
      SwingUtilities.invokeLater(() => {
        (this.widget = w);
        (this.values = newValues);
        fireTableStructureChanged();
  });
});
  }

  getColumnName(col) {
    switch (col) {
      case (typeof COL_FIELD === 'undefined' ? null : COL_FIELD):
      case (typeof COL_VALUE === 'undefined' ? null : COL_VALUE):
      default:
    }
  }

  getColumnCount() {
    return 2;
  }

  getRowCount() {
    if ((this.values == null))
    {
      return 0;
    }
    return this.values.size();
  }

  getValueAt(rowIndex, columnIndex) {
    let field = this.fields.get_(rowIndex);
    switch (columnIndex) {
      case (typeof COL_FIELD === 'undefined' ? null : COL_FIELD):
      case (typeof COL_VALUE === 'undefined' ? null : COL_VALUE):
      default:
    }
  }

  isCellEditable(rowIndex, columnIndex) {
    if ((columnIndex == WidgetInfoTableModel.COL_VALUE))
    {
      let field = this.fields.get_(rowIndex);
      return field.isSettable();
    }
    return false;
  }

  setValueAt(value_, rowIndex, columnIndex) {
    let field = this.fields.get_(rowIndex);
    this.clientThread.invoke(() => {
      field.setValue(this.widget, value_);
      this.setWidget(this.widget);
});
  }

  populateWidgetFields() {
    let out = new ArrayList();
    out.add(new WidgetField("Id", __mref(Widget, "getId")));
    out.add(new WidgetField("Type", __mref(Widget, "getType"), __mref(Widget, "setType"), (Integer).class));
    out.add(new WidgetField("ContentType", __mref(Widget, "getContentType"), __mref(Widget, "setContentType"), (Integer).class));
    out.add(new WidgetField("ParentId", __mref(Widget, "getParentId")));
    out.add(new WidgetField("SelfHidden", __mref(Widget, "isSelfHidden"), __mref(Widget, "setHidden"), (Boolean).class));
    out.add(new WidgetField("Hidden", __mref(Widget, "isHidden")));
    out.add(new WidgetField("Text", __mref(Widget, "getText"), __mref(Widget, "setText"), (String).class));
    out.add(new WidgetField("TextColor", (w) => Integer.toString(w.getTextColor(), 16), (w, str) => w.setTextColor(Integer.parseInt(str, 16)), (String).class));
    out.add(new WidgetField("Opacity", __mref(Widget, "getOpacity"), __mref(Widget, "setOpacity"), (Integer).class));
    out.add(new WidgetField("FontId", __mref(Widget, "getFontId"), __mref(Widget, "setFontId"), (Integer).class));
    out.add(new WidgetField("TextShadowed", __mref(Widget, "getTextShadowed"), __mref(Widget, "setTextShadowed"), (Boolean).class));
    out.add(new WidgetField("Name", (w) => w.getName().trim(), __mref(Widget, "setName"), (String).class));
    out.add(new WidgetField("ItemId", __mref(Widget, "getItemId"), __mref(Widget, "setItemId"), (Integer).class));
    out.add(new WidgetField("ItemQuantity", __mref(Widget, "getItemQuantity"), __mref(Widget, "setItemQuantity"), (Integer).class));
    out.add(new WidgetField("ItemQuantityMode", __mref(Widget, "getItemQuantityMode"), __mref(Widget, "setItemQuantityMode"), (Integer).class));
    out.add(new WidgetField("ModelId", __mref(Widget, "getModelId"), __mref(Widget, "setModelId"), (Integer).class));
    out.add(new WidgetField("ModelType", __mref(Widget, "getModelType"), __mref(Widget, "setModelType"), (Integer).class));
    out.add(new WidgetField("AnimationId", __mref(Widget, "getAnimationId"), __mref(Widget, "setAnimationId"), (Integer).class));
    out.add(new WidgetField("RotationX", __mref(Widget, "getRotationX"), __mref(Widget, "setRotationX"), (Integer).class));
    out.add(new WidgetField("RotationY", __mref(Widget, "getRotationY"), __mref(Widget, "setRotationY"), (Integer).class));
    out.add(new WidgetField("RotationZ", __mref(Widget, "getRotationZ"), __mref(Widget, "setRotationZ"), (Integer).class));
    out.add(new WidgetField("ModelZoom", __mref(Widget, "getModelZoom"), __mref(Widget, "setModelZoom"), (Integer).class));
    out.add(new WidgetField("SpriteId", __mref(Widget, "getSpriteId"), __mref(Widget, "setSpriteId"), (Integer).class));
    out.add(new WidgetField("SpriteTiling", __mref(Widget, "getSpriteTiling"), __mref(Widget, "setSpriteTiling"), (Boolean).class));
    out.add(new WidgetField("BorderType", __mref(Widget, "getBorderType"), __mref(Widget, "setBorderType"), (Integer).class));
    out.add(new WidgetField("IsIf3", __mref(Widget, "isIf3")));
    out.add(new WidgetField("HasListener", __mref(Widget, "hasListener"), __mref(Widget, "setHasListener"), (Boolean).class));
    out.add(new WidgetField("Filled", __mref(Widget, "isFilled"), __mref(Widget, "setFilled"), (Boolean).class));
    out.add(new WidgetField("OriginalX", __mref(Widget, "getOriginalX"), __mref(Widget, "setOriginalX"), (Integer).class));
    out.add(new WidgetField("OriginalY", __mref(Widget, "getOriginalY"), __mref(Widget, "setOriginalY"), (Integer).class));
    out.add(new WidgetField("OriginalWidth", __mref(Widget, "getOriginalWidth"), __mref(Widget, "setOriginalWidth"), (Integer).class));
    out.add(new WidgetField("OriginalHeight", __mref(Widget, "getOriginalHeight"), __mref(Widget, "setOriginalHeight"), (Integer).class));
    out.add(new WidgetField("XPositionMode", __mref(Widget, "getXPositionMode"), __mref(Widget, "setXPositionMode"), (Integer).class));
    out.add(new WidgetField("YPositionMode", __mref(Widget, "getYPositionMode"), __mref(Widget, "setYPositionMode"), (Integer).class));
    out.add(new WidgetField("WidthMode", __mref(Widget, "getWidthMode"), __mref(Widget, "setWidthMode"), (Integer).class));
    out.add(new WidgetField("HeightMode", __mref(Widget, "getHeightMode"), __mref(Widget, "setHeightMode"), (Integer).class));
    out.add(new WidgetField("LineHeight", __mref(Widget, "getLineHeight"), __mref(Widget, "setLineHeight"), (Integer).class));
    out.add(new WidgetField("XTextAlignment", __mref(Widget, "getXTextAlignment"), __mref(Widget, "setXTextAlignment"), (Integer).class));
    out.add(new WidgetField("YTextAlignment", __mref(Widget, "getYTextAlignment"), __mref(Widget, "setYTextAlignment"), (Integer).class));
    out.add(new WidgetField("RelativeX", __mref(Widget, "getRelativeX"), __mref(Widget, "setRelativeX"), (Integer).class));
    out.add(new WidgetField("RelativeY", __mref(Widget, "getRelativeY"), __mref(Widget, "setRelativeY"), (Integer).class));
    out.add(new WidgetField("Width", __mref(Widget, "getWidth"), __mref(Widget, "setWidth"), (Integer).class));
    out.add(new WidgetField("Height", __mref(Widget, "getHeight"), __mref(Widget, "setHeight"), (Integer).class));
    out.add(new WidgetField("CanvasLocation", __mref(Widget, "getCanvasLocation")));
    out.add(new WidgetField("Bounds", __mref(Widget, "getBounds")));
    out.add(new WidgetField("ScrollX", __mref(Widget, "getScrollX"), __mref(Widget, "setScrollX"), (Integer).class));
    out.add(new WidgetField("ScrollY", __mref(Widget, "getScrollY"), __mref(Widget, "setScrollY"), (Integer).class));
    out.add(new WidgetField("ScrollWidth", __mref(Widget, "getScrollWidth"), __mref(Widget, "setScrollWidth"), (Integer).class));
    out.add(new WidgetField("ScrollHeight", __mref(Widget, "getScrollHeight"), __mref(Widget, "setScrollHeight"), (Integer).class));
    out.add(new WidgetField("DragDeadZone", __mref(Widget, "getDragDeadZone"), __mref(Widget, "setDragDeadZone"), (Integer).class));
    out.add(new WidgetField("DragDeadTime", __mref(Widget, "getDragDeadTime"), __mref(Widget, "setDragDeadTime"), (Integer).class));
    out.add(new WidgetField("NoClickThrough", __mref(Widget, "getNoClickThrough"), __mref(Widget, "setNoClickThrough"), (Boolean).class));
    out.add(new WidgetField("NoScrollThrough", __mref(Widget, "getNoScrollThrough"), __mref(Widget, "setNoScrollThrough"), (Boolean).class));
    out.add(new WidgetField("TargetVerb", __mref(Widget, "getTargetVerb"), __mref(Widget, "setTargetVerb"), (String).class));
    out.add(new WidgetField("DragParent", __mref(Widget, "getDragParent")));
    out.add(new WidgetField("ModalMode", (w) => {
      let attachment = this.client.getComponentTable().get_(w.getParentId());
      if ((attachment != null))
      {
        return attachment.getModalMode();
      }
      return null;
}));
    out.add(new WidgetField("OnOpListener", __mref(Widget, "getOnOpListener")));
    out.add(new WidgetField("OnKeyListener", __mref(Widget, "getOnKeyListener")));
    out.add(new WidgetField("OnLoadListener", __mref(Widget, "getOnLoadListener")));
    out.add(new WidgetField("OnInvTransmitListener", __mref(Widget, "getOnInvTransmitListener")));
    out.add(new WidgetField("OnVarTransmitListener", __mref(Widget, "getOnVarTransmitListener")));
    return out;
  }

}

