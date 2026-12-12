import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { OkHttpClient } from '../../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class CrowdsourcingManager {
  static __f_CROWDSOURCING_BASE_done = false;
  static get CROWDSOURCING_BASE() {
    if (!CrowdsourcingManager.__f_CROWDSOURCING_BASE_done) { CrowdsourcingManager.__f_CROWDSOURCING_BASE_done = true; CrowdsourcingManager.__f_CROWDSOURCING_BASE = "https://crowdsource.runescape.wiki/runelite"; }
    return CrowdsourcingManager.__f_CROWDSOURCING_BASE;
  }
  static set CROWDSOURCING_BASE(v) { CrowdsourcingManager.__f_CROWDSOURCING_BASE = v; CrowdsourcingManager.__f_CROWDSOURCING_BASE_done = true; }
  static __f_JSON_done = false;
  static get JSON() {
    if (!CrowdsourcingManager.__f_JSON_done) { CrowdsourcingManager.__f_JSON_done = true; CrowdsourcingManager.__f_JSON = MediaType.get_("application/json; charset=utf-8"); }
    return CrowdsourcingManager.__f_JSON;
  }
  static set JSON(v) { CrowdsourcingManager.__f_JSON = v; CrowdsourcingManager.__f_JSON_done = true; }
  okHttpClient;
  gson;
  data = new ArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    okHttpClient: { type: "OkHttpClient", anns: ["Inject"], ctor: () => OkHttpClient },
    gson: { type: "Gson", anns: ["Inject"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingManager.__clinitDone) return;
    CrowdsourcingManager.__clinitDone = true;
  }

  storeEvent(event) {
    {
      this.data.add(event);
    }
  }

  submitToAPI() {
    let temp;
    {
      if (__isEmpty(this.data))
      {
        return;
      }
      (temp = this.data);
      (this.data = new ArrayList());
    }
    let r = new Request.Builder().url(CrowdsourcingManager.CROWDSOURCING_BASE).post(RequestBody.create(CrowdsourcingManager.JSON, this.gson.toJson(temp))).build();
    this.okHttpClient.newCall(r).enqueue(new (class extends Callback { onFailure(call, e) {
      CrowdsourcingManager.log.debug("Error sending crowdsourcing data", e);
}
onResponse(call, response) {
      CrowdsourcingManager.log.debug("Successfully sent crowdsourcing data");
      response.close();
}
 })());
  }

}

