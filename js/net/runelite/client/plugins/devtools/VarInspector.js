import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DevToolsFrame } from './DevToolsFrame.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';
import { HashMultimap } from '../../../../../../tools/runtime/com/google/common/collect/HashMultimap.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { IndexDataBase } from '../../../api/IndexDataBase.js';
import { VarbitComposition } from '../../../api/VarbitComposition.js';
import { VarClientIntChanged } from '../../../api/events/VarClientIntChanged.js';
import { VarClientStrChanged } from '../../../api/events/VarClientStrChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class VarInspector extends DevToolsFrame {
  static __f_MAX_LOG_ENTRIES_done = false;
  static get MAX_LOG_ENTRIES() {
    if (!VarInspector.__f_MAX_LOG_ENTRIES_done) { VarInspector.__f_MAX_LOG_ENTRIES_done = true; VarInspector.__f_MAX_LOG_ENTRIES = 10000; }
    return VarInspector.__f_MAX_LOG_ENTRIES;
  }
  static set MAX_LOG_ENTRIES(v) { VarInspector.__f_MAX_LOG_ENTRIES = v; VarInspector.__f_MAX_LOG_ENTRIES_done = true; }
  static __f_VARBITS_ARCHIVE_ID_done = false;
  static get VARBITS_ARCHIVE_ID() {
    if (!VarInspector.__f_VARBITS_ARCHIVE_ID_done) { VarInspector.__f_VARBITS_ARCHIVE_ID_done = true; VarInspector.__f_VARBITS_ARCHIVE_ID = 14; }
    return VarInspector.__f_VARBITS_ARCHIVE_ID;
  }
  static set VARBITS_ARCHIVE_ID(v) { VarInspector.__f_VARBITS_ARCHIVE_ID = v; VarInspector.__f_VARBITS_ARCHIVE_ID_done = true; }
  static __f_VARBIT_NAMES_done = false;
  static get VARBIT_NAMES() {
    if (!VarInspector.__f_VARBIT_NAMES_done) { VarInspector.__f_VARBIT_NAMES_done = true; VarInspector.__f_VARBIT_NAMES = DevToolsPlugin.loadFieldNames((VarbitID).class); }
    return VarInspector.__f_VARBIT_NAMES;
  }
  static set VARBIT_NAMES(v) { VarInspector.__f_VARBIT_NAMES = v; VarInspector.__f_VARBIT_NAMES_done = true; }
  static __f_VARC_NAMES_done = false;
  static get VARC_NAMES() {
    if (!VarInspector.__f_VARC_NAMES_done) { VarInspector.__f_VARC_NAMES_done = true; VarInspector.__f_VARC_NAMES = DevToolsPlugin.loadFieldNames((VarClientID).class); }
    return VarInspector.__f_VARC_NAMES;
  }
  static set VARC_NAMES(v) { VarInspector.__f_VARC_NAMES = v; VarInspector.__f_VARC_NAMES_done = true; }
  static __f_VARP_NAMES_done = false;
  static get VARP_NAMES() {
    if (!VarInspector.__f_VARP_NAMES_done) { VarInspector.__f_VARP_NAMES_done = true; VarInspector.__f_VARP_NAMES = DevToolsPlugin.loadFieldNames((VarPlayerID).class); }
    return VarInspector.__f_VARP_NAMES;
  }
  static set VARP_NAMES(v) { VarInspector.__f_VARP_NAMES = v; VarInspector.__f_VARP_NAMES_done = true; }
  client;
  clientThread;
  eventBus;
  tracker = new JPanel();
  lastTick = 0;
  oldVarps = null;
  oldVarps2 = null;
  varbits;
  varcs = null;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, clientThread, eventBus) {
    super(...arguments);
    (this.client = client);
    (this.clientThread = clientThread);
    (this.eventBus = eventBus);
    setTitle("RuneLite Var Inspector");
    setLayout(new BorderLayout());
    this.tracker.setLayout(new DynamicGridLayout(0, 1, 0, 3));
    let trackerWrapper = new JPanel();
    trackerWrapper.setLayout(new BorderLayout());
    trackerWrapper.add(this.tracker, BorderLayout.NORTH);
    let trackerScroller = new JScrollPane(trackerWrapper);
    trackerScroller.setPreferredSize(new Dimension(400, 400));
    let vertical = trackerScroller.getVerticalScrollBar();
    vertical.addAdjustmentListener(new (class extends AdjustmentListener { actualMax() {
      return (vertical.getMaximum() - vertical.getModel().getExtent());
}
adjustmentValueChanged(e) {
      if ((vertical.getValue() >= lastMaximum))
      {
        vertical.setValue(actualMax());
      }
      (lastMaximum = actualMax());
}
 })());
    add(trackerScroller, BorderLayout.CENTER);
    let trackerOpts = new JPanel();
    trackerOpts.setLayout(new FlowLayout());
    for (const cb of VarType.values())
    {
      trackerOpts.add(cb.getCheckBox());
    }
    let clearBtn = new JButton("Clear");
    clearBtn.addActionListener((e) => {
      this.tracker.removeAll();
      this.tracker.revalidate();
});
    trackerOpts.add(clearBtn);
    add(trackerOpts, BorderLayout.SOUTH);
    pack();
  }

  static __clinitDone = false;
  static __clinit() {
    if (VarInspector.__clinitDone) return;
    VarInspector.__clinitDone = true;
  }

  addVarLog(...__args) {
    if (__args.length === 4) {
      if (typeof __args[1] === 'string' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.addVarLog$4(...__args);
      if (typeof __args[1] === 'string' && typeof __args[2] === 'string' && typeof __args[3] === 'string') return this.addVarLog$4(...__args);
    }
  }

  addVarLog$4(type, name, old, neew) {
    this.addVarLog(type, name, Integer.toString(old), Integer.toString(neew));
  }

  addVarLog$4(type, name, old, neew) {
    if ((!type.getCheckBox().isSelected()))
    {
      return;
    }
    let tick = this.client.getTickCount();
    SwingUtilities.invokeLater(() => {
      if ((tick != this.lastTick))
      {
        (this.lastTick = tick);
        let header = new JLabel(("Tick " + tick));
        header.setFont(FontManager.getRunescapeSmallFont());
        header.setBorder(new CompoundBorder(BorderFactory.createMatteBorder(0, 0, 1, 0, ColorScheme.LIGHT_GRAY_COLOR), BorderFactory.createEmptyBorder(3, 6, 0, 0)));
        this.tracker.add(header);
      }
      this.tracker.add(new JLabel(String.format("%s %s changed: %s -> %s", type.getName(), name, old, neew)));
      while ((this.tracker.getComponentCount() > VarInspector.MAX_LOG_ENTRIES))
      {
        this.tracker.remove(0);
      }
      this.tracker.revalidate();
});
  }

  onVarbitChanged(varbitChanged) {
    let index = varbitChanged.getIndex();
    let varps = this.client.getVarps();
    for (const i of this.varbits.get_(index))
    {
      let old = this.client.getVarbitValue(this.oldVarps, i);
      let neew = this.client.getVarbitValue(varps, i);
      if ((old != neew))
      {
        this.client.setVarbitValue(this.oldVarps2, i, neew);
        let name = VarInspector.VARBIT_NAMES.getOrDefault(i, Integer.toString(i));
        this.addVarLog(VarType.VARBIT, name, old, neew);
      }
    }
    let old = this.oldVarps2[index];
    let neew = varps[index];
    if ((old != neew))
    {
      let name = VarInspector.VARP_NAMES.get_(index);
      if ((name != null))
      {
        (name += (("(" + index) + ")"));
      }
      else
      {
        (name = Integer.toString(index));
      }
      this.addVarLog(VarType.VARP, name, old, neew);
    }
    System.arraycopy(this.client.getVarps(), 0, this.oldVarps, 0, this.oldVarps.length);
    System.arraycopy(this.client.getVarps(), 0, this.oldVarps2, 0, this.oldVarps2.length);
  }

  onVarClientIntChanged(e) {
    let idx = e.getIndex();
    let neew = this.client.getVarcMap().getOrDefault(idx, 0);
    let old = this.varcs.getOrDefault(idx, 0);
    this.varcs.put(idx, neew);
    if ((old != neew))
    {
      let name = VarInspector.VARC_NAMES.getOrDefault(idx, Integer.toString(idx));
      this.addVarLog(VarType.VARCINT, name, old, neew);
    }
  }

  onVarClientStrChanged(e) {
    let idx = e.getIndex();
    let neew = this.client.getVarcMap().getOrDefault(idx, "");
    let old = this.varcs.getOrDefault(idx, "");
    this.varcs.put(idx, neew);
    if ((!__eq(Objects, old, neew)))
    {
      let name = VarInspector.VARC_NAMES.getOrDefault(idx, Integer.toString(idx));
      if ((old != null))
      {
        (old = (("\"" + old) + "\""));
      }
      else
      {
        (old = "null");
      }
      if ((neew != null))
      {
        (neew = (("\"" + neew) + "\""));
      }
      else
      {
        (neew = "null");
      }
      this.addVarLog(VarType.VARCSTR, name, old, neew);
    }
  }

  open() {
    if ((this.oldVarps == null))
    {
      (this.oldVarps = new Int32Array(this.client.getVarps().length));
      (this.oldVarps2 = new Int32Array(this.client.getVarps().length));
    }
    System.arraycopy(this.client.getVarps(), 0, this.oldVarps, 0, this.oldVarps.length);
    System.arraycopy(this.client.getVarps(), 0, this.oldVarps2, 0, this.oldVarps2.length);
    (this.varcs = new HashMap(this.client.getVarcMap()));
    (this.varbits = HashMultimap.create());
    this.clientThread.invoke(() => {
      let indexVarbits = this.client.getIndexConfig();
      let varbitIds = indexVarbits.getFileIds(VarInspector.VARBITS_ARCHIVE_ID);
      for (const id of varbitIds)
      {
        let varbit = this.client.getVarbit(id);
        if ((varbit != null))
        {
          this.varbits.put(varbit.getIndex(), id);
        }
      }
});
    this.eventBus.register(this);
    super.open();
  }

  close() {
    super.close();
    this.tracker.removeAll();
    this.eventBus.unregister(this);
    (this.varcs = null);
    (this.varbits = null);
  }

}


export class VarType {
  static VARBIT = Object.assign(new VarType(), { __enumName: "VARBIT" });
  static VARP = Object.assign(new VarType(), { __enumName: "VARP" });
  static VARCINT = Object.assign(new VarType(), { __enumName: "VARCINT" });
  static VARCSTR = Object.assign(new VarType(), { __enumName: "VARCSTR" });
  name() { return this.__enumName; }
  static values() { return [VarType.VARBIT, VarType.VARP, VarType.VARCINT, VarType.VARCSTR]; }

  name;
  checkBox;

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
    (this.checkBox = new JCheckBox(name, true));
  }

  static __clinitDone = false;
  static __clinit() {
    if (VarType.__clinitDone) return;
    VarType.__clinitDone = true;
  }

}

