import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InstanceMapInputListener } from './InstanceMapInputListener.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { MenuManager } from '../../menus/MenuManager.js';
import { WidgetMenuOption } from '../../menus/WidgetMenuOption.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InstanceMapOverlay } from './InstanceMapOverlay.js';

export class InstanceMapPlugin extends Plugin {
  openMapOption = new WidgetMenuOption("Show", "Instance Map", InterfaceID.Orbs.WORLDMAP, InterfaceID.OrbsNomap.WORLDMAP);
  inputListener;
  overlayManager;
  overlay;
  menuManager;
  keyManager;
  mouseManager;

  static __fieldAnns = {
    inputListener: { type: "InstanceMapInputListener", anns: ["Inject"], ctor: () => InstanceMapInputListener },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "InstanceMapOverlay", anns: ["Inject"], ctor: () => InstanceMapOverlay },
    menuManager: { type: "MenuManager", anns: ["Inject"], ctor: () => MenuManager },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InstanceMapPlugin.__clinitDone) return;
    InstanceMapPlugin.__clinitDone = true;
  }

  configure(binder) {
    binder.bind((InstanceMapInputListener).class);
  }

  addCustomOptions() {
    this.menuManager.addManagedCustomMenu(this.openMapOption, (entry) => {
      if (this.overlay.isMapShown())
      {
        this.closeMap();
      }
      else
      {
        this.showMap();
      }
});
  }

  removeCustomOptions() {
    this.menuManager.removeManagedCustomMenu(this.openMapOption);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.addCustomOptions();
    this.keyManager.registerKeyListener(this.inputListener);
    this.mouseManager.registerMouseListener(this.inputListener);
    this.mouseManager.registerMouseWheelListener(this.inputListener);
  }

  shutDown() {
    this.overlay.setShowMap(false);
    this.overlayManager.remove(this.overlay);
    this.removeCustomOptions();
    this.keyManager.unregisterKeyListener(this.inputListener);
    this.mouseManager.unregisterMouseListener(this.inputListener);
    this.mouseManager.unregisterMouseWheelListener(this.inputListener);
  }

  onGameStateChanged(event) {
    this.overlay.onGameStateChange(event);
  }

  showMap() {
    this.overlay.setShowMap(true);
    this.openMapOption.setMenuOption("Hide");
  }

  closeMap() {
    this.overlay.setShowMap(false);
    this.openMapOption.setMenuOption("Show");
  }

  ascendMap() {
    this.overlay.onAscend();
  }

  descendMap() {
    this.overlay.onDescend();
  }

}

