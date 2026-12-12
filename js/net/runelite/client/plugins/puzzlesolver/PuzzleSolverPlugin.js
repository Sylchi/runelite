import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PuzzleSolverConfig } from './PuzzleSolverConfig.js';
import { VarrockMuseumAnswer } from './VarrockMuseumAnswer.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { Combination } from './lightbox/Combination.js';
import { LightBox } from './lightbox/LightBox.js';
import { LightboxSolution } from './lightbox/LightboxSolution.js';
import { LightboxSolver } from './lightbox/LightboxSolver.js';
import { LightboxState } from './lightbox/LightboxState.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Text } from '../../util/Text.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PuzzleSolverOverlay } from './PuzzleSolverOverlay.js';

export class PuzzleSolverPlugin extends Plugin {
  static __f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR_done = false;
  static get CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR() {
    if (!PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR_done) { PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR_done = true; PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR = new Color(0, 248, 128); }
    return PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR;
  }
  static set CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR(v) { PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR = v; PuzzleSolverPlugin.__f_CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR_done = true; }
  overlayManager;
  overlay;
  client;
  lightbox;
  changes = new Array(LightBox.COMBINATIONS_POWER);
  lastClick;
  lastClickInvalid;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "PuzzleSolverOverlay", anns: ["Inject"], ctor: () => PuzzleSolverOverlay },
    client: { type: "Client", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleSolverPlugin.__clinitDone) return;
    PuzzleSolverPlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

  provideConfig(configManager) {
    return configManager.getConfig((PuzzleSolverConfig).class);
  }

  onWidgetLoaded(widget) {
    if ((widget.getGroupId() != InterfaceID.VM_NATURAL_HISTORY))
    {
      return;
    }
    let questionWidget = this.client.getWidget(InterfaceID.VmNaturalHistory.VM_NATHIS_QUESTION);
    if ((questionWidget == null))
    {
      return;
    }
    let answerWidget = VarrockMuseumAnswer.findCorrect(this.client, questionWidget.getText(), InterfaceID.VmNaturalHistory.VM_NATHIS_ANSWER_01, InterfaceID.VmNaturalHistory.VM_NATHIS_ANSWER_02, InterfaceID.VmNaturalHistory.VM_NATHIS_ANSWER_03);
    if ((answerWidget == null))
    {
      return;
    }
    let answerText = answerWidget.getText();
    if (__eq(answerText, Text.removeTags(answerText)))
    {
      answerWidget.setText(ColorUtil.wrapWithColorTag(answerText, PuzzleSolverPlugin.CORRECT_MUSEUM_PUZZLE_ANSWER_COLOR));
    }
  }

  onMenuOptionClicked(menuOptionClicked) {
    let widgetId = menuOptionClicked.getParam1();
    if ((WidgetUtil.componentToInterface(widgetId) != InterfaceID.LIGHT_PUZZLE))
    {
      return;
    }
    let combination;
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON1))
    {
      (combination = Combination.A);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON2))
    {
      (combination = Combination.B);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON3))
    {
      (combination = Combination.C);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON4))
    {
      (combination = Combination.D);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON5))
    {
      (combination = Combination.E);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON6))
    {
      (combination = Combination.F);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON7))
    {
      (combination = Combination.G);
    }
    else
    if ((widgetId == InterfaceID.LightPuzzle.BUTTON8))
    {
      (combination = Combination.H);
    }
    else
    {
      return;
    }
    if ((this.lastClick != null))
    {
      (this.lastClickInvalid = true);
    }
    else
    {
      (this.lastClick = combination);
    }
  }

  onGameTick(event) {
    let lightboxWidget = this.client.getWidget(InterfaceID.LightPuzzle.LIGHTS);
    if ((lightboxWidget == null))
    {
      if ((lightbox != null))
      {
        (this.lastClick = null);
        (this.lastClickInvalid = false);
        (lightbox = null);
        Arrays.fill(this.changes, null);
      }
      return;
    }
    let lightboxState = new LightboxState();
    let index = 0;
    for (const light of lightboxWidget.getDynamicChildren())
    {
      let lit = (light.getItemId() == LightBox.LIGHT_BULB_ON);
      lightboxState.setState((Math.trunc(index / LightBox.WIDTH)), (index % LightBox.HEIGHT), lit);
      (index++);
    }
    if (__eq(lightboxState, lightbox))
    {
      return;
    }
    PuzzleSolverPlugin.log.debug("Lightbox changed!");
    let prev = lightbox;
    (lightbox = lightboxState);
    if (((this.lastClick == null) || this.lastClickInvalid))
    {
      (this.lastClick = null);
      (this.lastClickInvalid = false);
      return;
    }
    let diff = lightboxState.diff(prev);
    (this.changes[this.lastClick.ordinal()] = diff);
    PuzzleSolverPlugin.log.debug("Recorded diff for {}", this.lastClick);
    (this.lastClick = null);
    let solver = new LightboxSolver();
    solver.setInitial(lightbox);
    let idx = 0;
    for (const state of this.changes)
    {
      /* unhandled stmt postinc */;
      idx;
    }
    let solution = solver.solve();
    if ((solution != null))
    {
      PuzzleSolverPlugin.log.debug("Got solution: {}", solution);
    }
    let lightbox = this.client.getWidget(InterfaceID.LightPuzzle.STEEL_BORDER);
    if ((lightbox != null))
    {
      let title = lightbox.getChild(1);
      if (((solution != null) && (solution.numMoves() > 0)))
      {
        title.setText(("Light box - Solution: " + solution));
      }
      else
      if ((solution != null))
      {
        title.setText("Light box - Solution: solved!");
      }
      else
      {
        title.setText("Light box - Solution: unknown");
      }
    }
  }

}

