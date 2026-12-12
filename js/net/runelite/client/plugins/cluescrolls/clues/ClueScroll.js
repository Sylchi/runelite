import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { TITLED_CONTENT_COLOR } from '../ClueScrollOverlay.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { LineComponent } from '../../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../../ui/overlay/components/PanelComponent.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { Enemy } from './Enemy.js';

export class ClueScroll {
  requiresSpade;
  requiresLight;
  firePitVarbitId = (-1);
  enemy;

  static __fieldAnns = {
    requiresSpade: { type: "boolean", anns: ["Setter(AccessLevel.PROTECTED)","Getter(AccessLevel.PUBLIC)"] },
    requiresLight: { type: "boolean", anns: ["Setter(AccessLevel.PROTECTED)","Getter(AccessLevel.PUBLIC)"] },
    firePitVarbitId: { type: "int", anns: ["Setter(AccessLevel.PROTECTED)","Getter(onMethod_={@Varbit},value=AccessLevel.PUBLIC)"] },
    enemy: { type: "Enemy", anns: ["Setter(AccessLevel.PROTECTED)","Getter(AccessLevel.PUBLIC)"], ctor: () => Enemy },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClueScroll.__clinitDone) return;
    ClueScroll.__clinitDone = true;
  }

  makeOverlayHint(panelComponent, plugin) {
  }

  makeWorldOverlayHint(graphics, plugin) {
  }

  getConfigKeys() {
    return null;
  }

  renderOverlayNote(panelComponent, plugin) {
    let keys = this.getConfigKeys();
    if ((keys == null))
    {
      return;
    }
    let note = plugin.getClueNote(keys[0]);
    if ((!Strings.isNullOrEmpty(note)))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Note:").build());
      panelComponent.getChildren().add(LineComponent.builder().left(note).leftColor(TITLED_CONTENT_COLOR).build());
    }
  }

}

