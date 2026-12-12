import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skybox } from './Skybox.js';
import { SkyboxPluginConfig } from './SkyboxPluginConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';

export class SkyboxPlugin extends Plugin {
  client;
  config;
  skybox;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "SkyboxPluginConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkyboxPlugin.__clinitDone) return;
    SkyboxPlugin.__clinitDone = true;
  }

  startUp() {
    {
      const in_ = (SkyboxPlugin).class.getResourceAsStream("skybox.txt");
      try {
        (this.skybox = new Skybox(in_, "skybox.txt"));
      }
      finally
      {
        in_.close();
      }
    }
  }

  shutDown() {
    this.client.setSkyboxColor(0);
    (this.skybox = null);
  }

  provideConfig(configManager) {
    return configManager.getConfig((SkyboxPluginConfig).class);
  }

  mapChunk(cx, cy, plane) {
    (cx -= (Math.trunc(this.client.getBaseX() / 8)));
    (cy -= (Math.trunc(this.client.getBaseY() / 8)));
    let instanceTemplateChunks = this.client.getInstanceTemplateChunks()[plane];
    if (((((cx < 0) || (cx >= instanceTemplateChunks.length)) || (cy < 0)) || (cy >= instanceTemplateChunks[cx].length)))
    {
      return (-1);
    }
    return instanceTemplateChunks[cx][cy];
  }

  onBeforeRender(r) {
    if (((this.skybox == null) || (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return;
    }
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return;
    }
    let overrideColor = ((WorldPoint.getMirrorPoint(player.getWorldLocation(), true).getY() < Constants.OVERWORLD_MAX_Y) ? this.config.customOverworldColor() : this.config.customOtherColor());
    if ((overrideColor != null))
    {
      this.client.setSkyboxColor(overrideColor.getRGB());
      return;
    }
    let px;
    let py;
    if ((this.client.getOculusOrbState() == 1))
    {
      (px = this.client.getOculusOrbFocalPointX());
      (py = this.client.getOculusOrbFocalPointY());
    }
    else
    {
      let p = player.getLocalLocation();
      (px = p.getX());
      (py = p.getY());
    }
    let spx = (-((this.client.getCameraX() - px) >> 1));
    let spy = (-((this.client.getCameraY() - py) >> 1));
    let baseX = this.client.getBaseX();
    let baseY = this.client.getBaseY();
    this.client.setSkyboxColor(this.skybox.getColorForPoint((baseX + ((px + spx) / 128)), (baseY + ((py + spy) / 128)), (baseX + (Math.trunc(px / 128))), (baseY + (Math.trunc(py / 128))), this.client.getPlane(), this.client.getTextureProvider().getBrightness(), (this.client.isInInstancedRegion() ? __mref(this, "mapChunk") : null)));
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOGIN_SCREEN))
    {
      this.client.setSkyboxColor(0);
    }
  }

}

