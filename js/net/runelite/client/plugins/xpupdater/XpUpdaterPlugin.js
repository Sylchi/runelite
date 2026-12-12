import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpUpdaterConfig } from './XpUpdaterConfig.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Player } from '../../../api/Player.js';
import { WorldType } from '../../../api/WorldType.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { HttpUrl } from '../../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Long } from '../../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpUpdaterPlugin extends Plugin {
  static __f_XP_THRESHOLD_done = false;
  static get XP_THRESHOLD() {
    if (!XpUpdaterPlugin.__f_XP_THRESHOLD_done) { XpUpdaterPlugin.__f_XP_THRESHOLD_done = true; XpUpdaterPlugin.__f_XP_THRESHOLD = 10000; }
    return XpUpdaterPlugin.__f_XP_THRESHOLD;
  }
  static set XP_THRESHOLD(v) { XpUpdaterPlugin.__f_XP_THRESHOLD = v; XpUpdaterPlugin.__f_XP_THRESHOLD_done = true; }
  client;
  config;
  okHttpClient;
  lastAccount;
  lastDisplayName;
  fetchXp;
  lastXp;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "XpUpdaterConfig", anns: ["Inject"] },
    okHttpClient: { type: "OkHttpClient", anns: ["Inject"], ctor: () => OkHttpClient },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpUpdaterPlugin.__clinitDone) return;
    XpUpdaterPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((XpUpdaterConfig).class);
  }

  startUp() {
    (this.fetchXp = true);
    (this.lastAccount = (-1));
  }

  onGameStateChanged(gameStateChanged) {
    let state = gameStateChanged.getGameState();
    if ((state == GameState.LOGGED_IN))
    {
      if ((this.lastAccount != this.client.getAccountHash()))
      {
        (this.lastAccount = this.client.getAccountHash());
        (this.fetchXp = true);
      }
    }
    else
    if (((state == GameState.LOGIN_SCREEN) || (state == GameState.HOPPING)))
    {
      let totalXp = this.client.getOverallExperience();
      if (((this.lastDisplayName != null) && (Math.abs((totalXp - this.lastXp)) > XpUpdaterPlugin.XP_THRESHOLD)))
      {
        XpUpdaterPlugin.log.debug("Submitting update for {} accountHash {}", this.lastDisplayName, this.lastAccount);
        this.update(this.lastAccount, this.lastDisplayName);
        (this.lastXp = totalXp);
      }
    }
  }

  onGameTick(gameTick) {
    if (this.fetchXp)
    {
      (this.lastXp = this.client.getOverallExperience());
      let local = this.client.getLocalPlayer();
      if ((local != null))
      {
        (this.lastDisplayName = local.getName());
        (this.fetchXp = false);
      }
    }
  }

  update(accountHash, username) {
    let worldTypes = this.client.getWorldType();
    (username = username.replace(" ", "_"));
    this.updateCml(username, worldTypes);
    this.updateTempleosrs(accountHash, username, worldTypes);
    this.updateWom(accountHash, username, worldTypes);
  }

  updateCml(username, worldTypes) {
    if ((((((this.config.cml() && (!worldTypes.contains(WorldType.SEASONAL))) && (!worldTypes.contains(WorldType.DEADMAN))) && (!worldTypes.contains(WorldType.NOSAVE_MODE))) && (!worldTypes.contains(WorldType.FRESH_START_WORLD))) && (!worldTypes.contains(WorldType.TOURNAMENT_WORLD))))
    {
      let url = new HttpUrl.Builder().scheme("https").host("crystalmathlabs.com").addPathSegment("tracker").addPathSegment("api.php").addQueryParameter("type", "update").addQueryParameter("player", username).build();
      let request = new Request.Builder().header("User-Agent", "RuneLite").url(url).build();
      this.sendRequest("CrystalMathLabs", request);
    }
  }

  updateTempleosrs(accountHash, username, worldTypes) {
    if (((((this.config.templeosrs() && (!worldTypes.contains(WorldType.SEASONAL))) && (!worldTypes.contains(WorldType.DEADMAN))) && (!worldTypes.contains(WorldType.NOSAVE_MODE))) && (!worldTypes.contains(WorldType.TOURNAMENT_WORLD))))
    {
      let url = new HttpUrl.Builder().scheme("https").host("templeosrs.com").addPathSegment("php").addPathSegment("add_datapoint.php").addQueryParameter("player", username).addQueryParameter("accountHash", Long.toString(accountHash));
      if (worldTypes.contains(WorldType.FRESH_START_WORLD))
      {
        url.addQueryParameter("worldType", "fsw");
      }
      let request = new Request.Builder().header("User-Agent", "RuneLite").url(url.build()).build();
      this.sendRequest("TempleOSRS", request);
    }
  }

  updateWom(accountHash, username, worldTypes) {
    if ((((this.config.wiseoldman() && (!worldTypes.contains(WorldType.DEADMAN))) && (!worldTypes.contains(WorldType.NOSAVE_MODE))) && (!worldTypes.contains(WorldType.TOURNAMENT_WORLD))))
    {
      let url = new HttpUrl.Builder().scheme("https").host("api.wiseoldman.net").addPathSegment((worldTypes.contains(WorldType.SEASONAL) ? "league" : "v2")).addPathSegment("players").addPathSegment(username).build();
      let formBody = new FormBody.Builder().add("accountHash", Long.toString(accountHash)).build();
      let request = new Request.Builder().header("User-Agent", "RuneLite").url(url).post(formBody).build();
      this.sendRequest("Wise Old Man", request);
    }
  }

  sendRequest(platform, request) {
    this.okHttpClient.newCall(request).enqueue(new (class extends Callback { onFailure(call, e) {
      XpUpdaterPlugin.log.warn("Error submitting {} update, caused by {}.", platform, e.getMessage());
}
onResponse(call, response) {
      response.close();
}
 })());
  }

}

