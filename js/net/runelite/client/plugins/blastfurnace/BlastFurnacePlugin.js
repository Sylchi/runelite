import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BlastFurnaceConfig } from './BlastFurnaceConfig.js';
import { ForemanTimer } from './ForemanTimer.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { Skill } from '../../../api/Skill.js';
import { GameObjectDespawned } from '../../../api/events/GameObjectDespawned.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BlastFurnaceClickBoxOverlay } from './BlastFurnaceClickBoxOverlay.js';
import { BlastFurnaceCofferOverlay } from './BlastFurnaceCofferOverlay.js';
import { BlastFurnaceOverlay } from './BlastFurnaceOverlay.js';

export class BlastFurnacePlugin extends Plugin {
  static __f_BAR_DISPENSER_done = false;
  static get BAR_DISPENSER() {
    if (!BlastFurnacePlugin.__f_BAR_DISPENSER_done) { BlastFurnacePlugin.__f_BAR_DISPENSER_done = true; BlastFurnacePlugin.__f_BAR_DISPENSER = ObjectID.BLAST_FURNACE_DISPENSER; }
    return BlastFurnacePlugin.__f_BAR_DISPENSER;
  }
  static set BAR_DISPENSER(v) { BlastFurnacePlugin.__f_BAR_DISPENSER = v; BlastFurnacePlugin.__f_BAR_DISPENSER_done = true; }
  static __f_FOREMAN_PERMISSION_TEXT_done = false;
  static get FOREMAN_PERMISSION_TEXT() {
    if (!BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT_done) { BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT_done = true; BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT = "Okay, you can use the furnace for ten minutes. Remember, you only need half as much coal as with a regular furnace."; }
    return BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT;
  }
  static set FOREMAN_PERMISSION_TEXT(v) { BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT = v; BlastFurnacePlugin.__f_FOREMAN_PERMISSION_TEXT_done = true; }
  conveyorBelt;
  barDispenser;
  foremanTimer;
  overlayManager;
  overlay;
  cofferOverlay;
  clickBoxOverlay;
  client;
  itemManager;
  infoBoxManager;

  static __fieldAnns = {
    conveyorBelt: { type: "GameObject", anns: ["Getter(AccessLevel.PACKAGE)"] },
    barDispenser: { type: "GameObject", anns: ["Getter(AccessLevel.PACKAGE)"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "BlastFurnaceOverlay", anns: ["Inject"], ctor: () => BlastFurnaceOverlay },
    cofferOverlay: { type: "BlastFurnaceCofferOverlay", anns: ["Inject"], ctor: () => BlastFurnaceCofferOverlay },
    clickBoxOverlay: { type: "BlastFurnaceClickBoxOverlay", anns: ["Inject"], ctor: () => BlastFurnaceClickBoxOverlay },
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastFurnacePlugin.__clinitDone) return;
    BlastFurnacePlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.cofferOverlay);
    this.overlayManager.add(this.clickBoxOverlay);
  }

  shutDown() {
    this.infoBoxManager.removeIf(__mref((ForemanTimer).class, "isInstance"));
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.cofferOverlay);
    this.overlayManager.remove(this.clickBoxOverlay);
    (this.conveyorBelt = null);
    (this.barDispenser = null);
    (this.foremanTimer = null);
  }

  provideConfig(configManager) {
    return configManager.getConfig((BlastFurnaceConfig).class);
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    switch (gameObject.getId()) {
      case ObjectID.BLAST_FURNACE_CONVEYER_BELT_CLICKABLE:
      case (typeof BAR_DISPENSER === 'undefined' ? null : BAR_DISPENSER):
    }
  }

  onGameObjectDespawned(event) {
    let gameObject = event.getGameObject();
    switch (gameObject.getId()) {
      case ObjectID.BLAST_FURNACE_CONVEYER_BELT_CLICKABLE:
      case (typeof BAR_DISPENSER === 'undefined' ? null : BAR_DISPENSER):
    }
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      (this.conveyorBelt = null);
      (this.barDispenser = null);
    }
  }

  onGameTick(event) {
    let npcDialog = this.client.getWidget(InterfaceID.ChatLeft.TEXT);
    if ((npcDialog == null))
    {
      return;
    }
    let shouldCheckForemanFee = ((this.client.getRealSkillLevel(Skill.SMITHING) < 60) && ((this.foremanTimer == null) || (Duration.between(Instant.now(), this.foremanTimer.getEndTime()).toMinutes() <= 5)));
    if (shouldCheckForemanFee)
    {
      let npcText = Text.sanitizeMultilineText(npcDialog.getText());
      if (__eq(npcText, BlastFurnacePlugin.FOREMAN_PERMISSION_TEXT))
      {
        this.infoBoxManager.removeIf(__mref((ForemanTimer).class, "isInstance"));
        (this.foremanTimer = new ForemanTimer(this, this.itemManager));
        this.infoBoxManager.addInfoBox(this.foremanTimer);
      }
    }
  }

}

