import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { AmbientSoundComposition } from '../../../api/AmbientSoundComposition.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { AmbientSoundChanged } from '../../../api/events/AmbientSoundChanged.js';
import { AreaSoundEffectPlayed } from '../../../api/events/AreaSoundEffectPlayed.js';
import { SoundEffectPlayed } from '../../../api/events/SoundEffectPlayed.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class SoundEffectOverlay extends OverlayPanel {
  static __f_MAX_LINES_done = false;
  static get MAX_LINES() {
    if (!SoundEffectOverlay.__f_MAX_LINES_done) { SoundEffectOverlay.__f_MAX_LINES_done = true; SoundEffectOverlay.__f_MAX_LINES = 16; }
    return SoundEffectOverlay.__f_MAX_LINES;
  }
  static set MAX_LINES(v) { SoundEffectOverlay.__f_MAX_LINES = v; SoundEffectOverlay.__f_MAX_LINES_done = true; }
  static __f_COLOR_SOUND_EFFECT_done = false;
  static get COLOR_SOUND_EFFECT() {
    if (!SoundEffectOverlay.__f_COLOR_SOUND_EFFECT_done) { SoundEffectOverlay.__f_COLOR_SOUND_EFFECT_done = true; SoundEffectOverlay.__f_COLOR_SOUND_EFFECT = Color.WHITE; }
    return SoundEffectOverlay.__f_COLOR_SOUND_EFFECT;
  }
  static set COLOR_SOUND_EFFECT(v) { SoundEffectOverlay.__f_COLOR_SOUND_EFFECT = v; SoundEffectOverlay.__f_COLOR_SOUND_EFFECT_done = true; }
  static __f_COLOR_AREA_SOUND_EFFECT_done = false;
  static get COLOR_AREA_SOUND_EFFECT() {
    if (!SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT_done) { SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT_done = true; SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT = Color.YELLOW; }
    return SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT;
  }
  static set COLOR_AREA_SOUND_EFFECT(v) { SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT = v; SoundEffectOverlay.__f_COLOR_AREA_SOUND_EFFECT_done = true; }
  static __f_COLOR_SILENT_SOUND_EFFECT_done = false;
  static get COLOR_SILENT_SOUND_EFFECT() {
    if (!SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT_done) { SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT_done = true; SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT = Color.GRAY; }
    return SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT;
  }
  static set COLOR_SILENT_SOUND_EFFECT(v) { SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT = v; SoundEffectOverlay.__f_COLOR_SILENT_SOUND_EFFECT_done = true; }
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
    panelComponent.getChildren().add(LineComponent.builder().left("Sound Effects").leftColor(Color.CYAN).build());
    setClearChildren(false);
    setPosition(OverlayPosition.TOP_LEFT);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SoundEffectOverlay.__clinitDone) return;
    SoundEffectOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.getSoundEffects().isActive()))
    {
      return null;
    }
    return super.render(graphics);
  }

  onSoundEffectPlayed(event) {
    if ((!this.plugin.getSoundEffects().isActive()))
    {
      return;
    }
    let text = ((("Id: " + event.getSoundId()) + " - D: ") + event.getDelay());
    panelComponent.getChildren().add(LineComponent.builder().left(text).leftColor(SoundEffectOverlay.COLOR_SOUND_EFFECT).build());
    this.checkMaxLines();
  }

  onAreaSoundEffectPlayed(event) {
    if ((!this.plugin.getSoundEffects().isActive()))
    {
      return;
    }
    let textColor = SoundEffectOverlay.COLOR_AREA_SOUND_EFFECT;
    let localPlayer = this.client.getLocalPlayer();
    if ((localPlayer != null))
    {
      let lp = localPlayer.getLocalLocation();
      if ((lp != null))
      {
        let sceneX = lp.getSceneX();
        let sceneY = lp.getSceneY();
        let distance = (Math.abs((sceneX - event.getSceneX())) + Math.abs((sceneY - event.getSceneY())));
        if ((distance > event.getRange()))
        {
          (textColor = SoundEffectOverlay.COLOR_SILENT_SOUND_EFFECT);
        }
      }
    }
    let text = ((((((((((("Id: " + event.getSoundId()) + " - S: ") + ((event.getSource() != null) ? event.getSource().getName() : "<none>")) + " - L: ") + event.getSceneX()) + ",") + event.getSceneY()) + " - R: ") + event.getRange()) + " - D: ") + event.getDelay());
    panelComponent.getChildren().add(LineComponent.builder().left(text).leftColor(textColor).build());
    this.checkMaxLines();
  }

  onAmbientSoundChanged(event) {
    if ((!this.plugin.getSoundEffects().isActive()))
    {
      return;
    }
    let sound = event.getAmbientSound();
    let text = ("Ambient Sound ID: " + sound.getId());
    panelComponent.getChildren().add(LineComponent.builder().left(text).leftColor(SoundEffectOverlay.COLOR_AREA_SOUND_EFFECT).build());
    this.checkMaxLines();
  }

  checkMaxLines() {
    while ((panelComponent.getChildren().size() > SoundEffectOverlay.MAX_LINES))
    {
      panelComponent.getChildren().remove(1);
    }
  }

}

