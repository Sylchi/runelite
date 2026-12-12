import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RoofRemovalConfig } from './RoofRemovalConfig.js';
import { RoofRemovalConfigOverride } from './RoofRemovalConfigOverride.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { ROOF_FLAG_BETWEEN } from '../../../api/Constants.js';
import { ROOF_FLAG_DESTINATION } from '../../../api/Constants.js';
import { ROOF_FLAG_HOVERED } from '../../../api/Constants.js';
import { ROOF_FLAG_POSITION } from '../../../api/Constants.js';
import { GameState } from '../../../api/GameState.js';
import { Scene } from '../../../api/Scene.js';
import { Tile } from '../../../api/Tile.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { PreMapLoad } from '../../../api/events/PreMapLoad.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';

export class RoofRemovalPlugin extends Plugin {
  client;
  clientThread;
  gson;
  config;
  overrides = new HashMap();
  configOverrideRegions = new HashSet();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    gson: { type: "Gson", anns: ["Inject"] },
    config: { type: "RoofRemovalConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RoofRemovalPlugin.__clinitDone) return;
    RoofRemovalPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((RoofRemovalConfig).class);
  }

  startUp() {
    this.buildConfigOverrides();
    this.loadRoofOverrides();
    this.clientThread.invoke(() => {
      let scene = this.client.getScene();
      if ((scene == null))
      {
        return false;
      }
      scene.setRoofRemovalMode(this.buildRoofRemovalFlags());
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        this.client.setGameState(GameState.LOADING);
      }
      return true;
});
  }

  shutDown() {
    this.overrides.clear();
    this.clientThread.invoke(() => {
      this.client.getScene().setRoofRemovalMode(0);
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        this.client.setGameState(GameState.LOADING);
      }
});
  }

  onPreMapLoad(preMapLoad) {
    this.performRoofRemoval(preMapLoad.getScene());
  }

  onConfigChanged(e) {
    if ((!__eq(e.getGroup(), RoofRemovalConfig.CONFIG_GROUP)))
    {
      return;
    }
    if (e.getKey().startsWith("remove"))
    {
      this.client.getScene().setRoofRemovalMode(this.buildRoofRemovalFlags());
    }
    else
    if (e.getKey().startsWith("override"))
    {
      this.buildConfigOverrides();
      this.clientThread.invoke(() => {
        if ((this.client.getGameState() == GameState.LOGGED_IN))
        {
          this.client.setGameState(GameState.LOADING);
        }
});
    }
  }

  buildRoofRemovalFlags() {
    let roofRemovalMode = 0;
    if (this.config.removePosition())
    {
      (roofRemovalMode |= ROOF_FLAG_POSITION);
    }
    if (this.config.removeHovered())
    {
      (roofRemovalMode |= ROOF_FLAG_HOVERED);
    }
    if (this.config.removeDestination())
    {
      (roofRemovalMode |= ROOF_FLAG_DESTINATION);
    }
    if (this.config.removeBetween())
    {
      (roofRemovalMode |= ROOF_FLAG_BETWEEN);
    }
    return roofRemovalMode;
  }

  buildConfigOverrides() {
    this.configOverrideRegions.clear();
    for (const configOverride of RoofRemovalConfigOverride.values())
    {
      if (configOverride.getEnabled().test(this.config))
      {
        this.configOverrideRegions.addAll(configOverride.getRegions());
      }
    }
  }

  performRoofRemoval(scene) {
    this.applyRoofOverrides(scene);
    let sw = Stopwatch.createStarted();
    scene.buildRoofs();
    RoofRemovalPlugin.log.debug("Roof building duration: {}", sw.stop());
  }

  loadRoofOverrides() {
    {
      const in_ = getClass().getResourceAsStream("overrides.jsonc");
      try {
        let data = new InputStreamReader(in_, StandardCharsets.UTF_8);
        let type = new TypeToken().getType();
        let parsed = this.gson.fromJson(data, type);
        this.overrides.clear();
        for (const entry of parsed.entrySet())
        {
          for (const fla of entry.getValue())
          {
            for (let z = fla.z1; (z <= fla.z2); (z++))
            {
              let packedRegion = ((entry.getKey() << 2) | z);
              let regionData = this.overrides.computeIfAbsent(packedRegion, (k) => new Float64Array(Constants.REGION_SIZE));
              for (let y = fla.ry1; (y <= fla.ry2); (y++))
              {
                let row = regionData[y];
                for (let x = fla.rx1; (x <= fla.rx2); (x++))
                {
                  (row |= (1 << x));
                }
                (regionData[y] = row);
              }
            }
          }
        }
      }
      finally
      {
        in_.close();
      }
    }
  }

  applyRoofOverrides(scene) {
    let sw = Stopwatch.createStarted();
    let regionsHaveOverrides = false;
    outer:
    for (const regionID of scene.getMapRegions())
    {
      if (this.configOverrideRegions.contains(regionID))
      {
        (regionsHaveOverrides = true);
        break;
      }
      for (let z = 0; (z < Constants.MAX_Z); (z++))
      {
        if (this.overrides.containsKey(((regionID << 2) | z)))
        {
          (regionsHaveOverrides = true);
          break;
          outer;
        }
      }
    }
    if ((!regionsHaveOverrides))
    {
      return;
    }
    let tiles = scene.getExtendedTiles();
    let settings = scene.getExtendedTileSettings();
    for (let z = 0; (z < Constants.MAX_Z); (z++))
    {
      for (let x = 0; (x < Constants.EXTENDED_SCENE_SIZE); (x++))
      {
        for (let y = 0; (y < Constants.EXTENDED_SCENE_SIZE); (y++))
        {
          let tile = tiles[z][x][y];
          if ((tile == null))
          {
            continue;
          }
          let wp = WorldPoint.fromLocalInstance(scene, tile.getLocalLocation(), tile.getPlane());
          let regionAndPlane = ((wp.getRegionID() << 2) | wp.getPlane());
          if (this.configOverrideRegions.contains(wp.getRegionID()))
          {
            (settings[z][x][y] |= Constants.TILE_FLAG_UNDER_ROOF);
          }
          else
          if (this.overrides.containsKey(regionAndPlane))
          {
            let rx = wp.getRegionX();
            let ry = wp.getRegionY();
            let region = this.overrides.get_(regionAndPlane);
            if (((region[ry] & (1 << rx)) != 0))
            {
              (settings[z][x][y] |= Constants.TILE_FLAG_UNDER_ROOF);
            }
          }
        }
      }
    }
    RoofRemovalPlugin.log.debug("Roof override duration: {}", sw.stop());
  }

}


export class FlaggedArea {
  rx1 = 0;
  ry1 = 0;
  rx2 = 0;
  ry2 = 0;
  z1 = 0;
  z2 = 0;

  static __clinitDone = false;
  static __clinit() {
    if (FlaggedArea.__clinitDone) return;
    FlaggedArea.__clinitDone = true;
  }

}

