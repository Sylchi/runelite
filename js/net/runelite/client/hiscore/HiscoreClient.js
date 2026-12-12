import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HiscoreEndpoint } from './HiscoreEndpoint.js';
import { HiscoreResponse } from './HiscoreResponse.js';
import { HiscoreResult } from './HiscoreResult.js';
import { HiscoreSkill } from './HiscoreSkill.js';
import { Skill } from './Skill.js';
import { ImmutableMap } from '../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../tools/runtime/java/util/stream/Collectors.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class HiscoreClient {
  client;
  gson;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "Gson" }],
  };

  constructor(client, gson) {
    (this.client = client);
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreClient.__clinitDone) return;
    HiscoreClient.__clinitDone = true;
  }

  lookup(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.lookup$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && __args[1] instanceof HiscoreEndpoint) return this.lookup$2(...__args);
      if (typeof __args[0] === 'string' && __args[1] instanceof HttpUrl) return this.lookup$2(...__args);
    }
  }

  lookup$1(username) {
    return this.lookup(username, HiscoreEndpoint.NORMAL);
  }

  lookup$2(username, endpoint) {
    return this.lookup(username, endpoint.getHiscoreURL());
  }

  lookup$2(username, url) {
    {
      const response = this.client.newCall(HiscoreClient.buildRequest(username, url)).execute();
      try {
        return this.processResponse(username, response);
      }
      finally
      {
        response.close();
      }
    }
  }

  lookupAsync(username, endpoint) {
    let future = new CompletableFuture();
    this.client.newCall(HiscoreClient.buildRequest(username, endpoint.getHiscoreURL())).enqueue(new (class extends Callback { onFailure(call, e) {
      future.completeExceptionally(e);
}
onResponse(call, response) {
      {
        const response = response;
        try {
          future.complete(this.processResponse(username, response));
        }
        finally
        {
          response.close();
        }
      }
}
 })());
    return future;
  }

  static buildRequest(username, hiscoreUrl) {
    HiscoreClient.__clinit();
    let url = hiscoreUrl.newBuilder().addQueryParameter("player", username).build();
    HiscoreClient.log.debug("Built URL {}", url);
    return new Request.Builder().url(url).build();
  }

  processResponse(username, response) {
    if ((!response.isSuccessful()))
    {
      if ((response.code() == 404))
      {
        return null;
      }
      throw new IOException(("Error retrieving data from hiscores: " + response));
    }
    let hiscoreResponse;
    try {
      (hiscoreResponse = this.gson.fromJson(response.body().charStream(), (HiscoreResponse).class));
    }
    catch (ex)
    {
      throw new IOException("Error deserializing hiscore response", ex);
    }
    if ((hiscoreResponse == null))
    {
      throw new IOException(("Error retrieving data from hiscores: " + response));
    }
    let skillMap = Arrays.stream(HiscoreSkill.values()).collect(Collectors.toMap(__mref(HiscoreSkill, "getName"), Function.identity()));
    let skills = ImmutableMap.builder();
    for (const skill of hiscoreResponse.skills)
    {
      let s = skillMap.get_(skill.name);
      if ((s == null))
      {
        HiscoreClient.log.debug("unknown skill in hiscore: {}", skill.name);
        continue;
      }
      skills.put(s, new Skill(skill.rank, skill.level, skill.xp));
    }
    for (const activity of hiscoreResponse.activities)
    {
      let s = skillMap.get_(activity.name);
      if ((s == null))
      {
        HiscoreClient.log.debug("unknown activity in hiscore: {}", activity.name);
        continue;
      }
      skills.put(s, new Skill(activity.rank, ((activity.score) | 0), (-1)));
    }
    return new HiscoreResult(username, skills.build());
  }

}

