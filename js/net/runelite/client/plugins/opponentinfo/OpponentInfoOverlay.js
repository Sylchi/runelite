import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HitpointsDisplayStyle } from './HitpointsDisplayStyle.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { ParamID } from '../../../api/ParamID.js';
import { Player } from '../../../api/Player.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { NPCManager } from '../../game/NPCManager.js';
import { HiscoreManager } from '../../hiscore/HiscoreManager.js';
import { HiscoreResult } from '../../hiscore/HiscoreResult.js';
import { HiscoreSkill } from '../../hiscore/HiscoreSkill.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentConstants } from '../../ui/overlay/components/ComponentConstants.js';
import { ProgressBarComponent } from '../../ui/overlay/components/ProgressBarComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { OpponentInfoConfig } from './OpponentInfoConfig.js';
import { OpponentInfoPlugin } from './OpponentInfoPlugin.js';

export class OpponentInfoOverlay extends OverlayPanel {
  static __f_HP_GREEN_done = false;
  static get HP_GREEN() {
    if (!OpponentInfoOverlay.__f_HP_GREEN_done) { OpponentInfoOverlay.__f_HP_GREEN_done = true; OpponentInfoOverlay.__f_HP_GREEN = new Color(0, 146, 54, 230); }
    return OpponentInfoOverlay.__f_HP_GREEN;
  }
  static set HP_GREEN(v) { OpponentInfoOverlay.__f_HP_GREEN = v; OpponentInfoOverlay.__f_HP_GREEN_done = true; }
  static __f_HP_RED_done = false;
  static get HP_RED() {
    if (!OpponentInfoOverlay.__f_HP_RED_done) { OpponentInfoOverlay.__f_HP_RED_done = true; OpponentInfoOverlay.__f_HP_RED = new Color(102, 15, 16, 230); }
    return OpponentInfoOverlay.__f_HP_RED;
  }
  static set HP_RED(v) { OpponentInfoOverlay.__f_HP_RED = v; OpponentInfoOverlay.__f_HP_RED_done = true; }
  client;
  opponentInfoPlugin;
  opponentInfoConfig;
  hiscoreManager;
  npcManager;
  lastMaxHealth;
  lastRatio = 0;
  lastHealthScale = 0;
  opponentName;

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "OpponentInfoPlugin", ctor: () => OpponentInfoPlugin }, { type: "OpponentInfoConfig", ctor: () => OpponentInfoConfig }, { type: "HiscoreManager", ctor: () => HiscoreManager }, { type: "NPCManager", ctor: () => NPCManager }],
  };

  constructor(client, opponentInfoPlugin, opponentInfoConfig, hiscoreManager, npcManager) {
    super(this.opponentInfoPlugin);
    (this.client = client);
    (this.opponentInfoPlugin = opponentInfoPlugin);
    (this.opponentInfoConfig = opponentInfoConfig);
    (this.hiscoreManager = hiscoreManager);
    (this.npcManager = npcManager);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_HIGH);
    panelComponent.setBorder(new Rectangle(2, 2, 2, 2));
    panelComponent.setGap(new Point(0, 2));
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Opponent info overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (OpponentInfoOverlay.__clinitDone) return;
    OpponentInfoOverlay.__clinitDone = true;
  }

  render(graphics) {
    let opponent = this.opponentInfoPlugin.getLastOpponent();
    if ((opponent == null))
    {
      (this.opponentName = null);
      return null;
    }
    if (((opponent.getName() != null) && (opponent.getHealthScale() > 0)))
    {
      (this.lastRatio = opponent.getHealthRatio());
      (this.lastHealthScale = opponent.getHealthScale());
      (this.opponentName = Text.removeTags(opponent.getName()));
      (this.lastMaxHealth = null);
      if ((opponent instanceof NPC))
      {
        let composition = opponent.getTransformedComposition();
        if ((composition != null))
        {
          let longName = composition.getStringValue(ParamID.NPC_HP_NAME);
          if ((!Strings.isNullOrEmpty(longName)))
          {
            (this.opponentName = longName);
          }
        }
        (this.lastMaxHealth = this.npcManager.getHealth(opponent.getId()));
      }
      else
      if ((opponent instanceof Player))
      {
        let hiscoreResult = this.hiscoreManager.lookupAsync(this.opponentName, this.opponentInfoPlugin.getHiscoreEndpoint());
        if ((hiscoreResult != null))
        {
          let hp = hiscoreResult.getSkill(HiscoreSkill.HITPOINTS).getLevel();
          if ((hp > 0))
          {
            (this.lastMaxHealth = hp);
          }
        }
      }
    }
    if ((((this.opponentName == null) || this.hasHpHud(opponent)) || (!this.opponentInfoConfig.showOpponentHealthOverlay())))
    {
      return null;
    }
    let fontMetrics = graphics.getFontMetrics();
    let panelWidth = Math.max(ComponentConstants.STANDARD_WIDTH, ((fontMetrics.stringWidth(this.opponentName) + ComponentConstants.STANDARD_BORDER) + ComponentConstants.STANDARD_BORDER));
    panelComponent.setPreferredSize(new Dimension(panelWidth, 0));
    panelComponent.getChildren().add(TitleComponent.builder().text(this.opponentName).build());
    if (((this.lastRatio >= 0) && (this.lastHealthScale > 0)))
    {
      let progressBarComponent = new ProgressBarComponent();
      progressBarComponent.setBackgroundColor(OpponentInfoOverlay.HP_RED);
      progressBarComponent.setForegroundColor(OpponentInfoOverlay.HP_GREEN);
      let displayStyle = this.opponentInfoConfig.hitpointsDisplayStyle();
      if ((((displayStyle == HitpointsDisplayStyle.HITPOINTS) || (displayStyle == HitpointsDisplayStyle.BOTH)) && (this.lastMaxHealth != null)))
      {
        let health = 0;
        if ((this.lastRatio > 0))
        {
          let minHealth = 1;
          let maxHealth;
          if ((this.lastHealthScale > 1))
          {
            if ((this.lastRatio > 1))
            {
              (minHealth = (Math.trunc((((this.lastMaxHealth * (this.lastRatio - 1)) + this.lastHealthScale) - 2) / (this.lastHealthScale - 1))));
            }
            (maxHealth = (Math.trunc(((this.lastMaxHealth * this.lastRatio) - 1) / (this.lastHealthScale - 1))));
            if ((maxHealth > this.lastMaxHealth))
            {
              (maxHealth = this.lastMaxHealth);
            }
          }
          else
          {
            (maxHealth = this.lastMaxHealth);
          }
          (health = (Math.trunc(((minHealth + maxHealth) + 1) / 2)));
        }
        let progressBarDisplayMode = ((displayStyle == HitpointsDisplayStyle.BOTH) ? ProgressBarComponent.LabelDisplayMode.BOTH : ProgressBarComponent.LabelDisplayMode.FULL);
        progressBarComponent.setLabelDisplayMode(progressBarDisplayMode);
        progressBarComponent.setMaximum(this.lastMaxHealth);
        progressBarComponent.setValue(health);
      }
      else
      {
        let floatRatio = (this.lastRatio / this.lastHealthScale);
        progressBarComponent.setValue((floatRatio * 100));
      }
      panelComponent.getChildren().add(progressBarComponent);
    }
    return super.render(graphics);
  }

  hasHpHud(opponent) {
    let settingEnabled = (this.client.getVarbitValue(VarbitID.HPBAR_HUD_BOSS_DISABLED) == 0);
    if ((settingEnabled && (opponent instanceof NPC)))
    {
      let opponentId = this.client.getVarpValue(VarPlayerID.HPBAR_HUD_NPC);
      let npc = opponent;
      return (((opponentId != (-1)) && (npc.getComposition() != null)) && (opponentId == npc.getComposition().getId()));
    }
    return false;
  }

}

