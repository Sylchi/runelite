import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { RuneLite } from './RuneLite.js';
import { RuneLiteProperties } from './RuneLiteProperties.js';
import { Instant } from '../../../../tools/runtime/java/time/Instant.js';
import { Locale } from '../../../../tools/runtime/java/util/Locale.js';
import { OkHttpClient } from '../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { MockWebServer } from '../../../../tools/runtime/okhttp3/mockwebserver/MockWebServer.js';
import { Assert } from '../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../tools/runtime/org/junit/Assert.js';
import { TemporaryFolder } from '../../../../tools/runtime/org/junit/rules/TemporaryFolder.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class OkHttpTest {
  cacheFolder = new TemporaryFolder();
  server = new MockWebServer();
  static __f_TIME_FMT_done = false;
  static get TIME_FMT() {
    if (!OkHttpTest.__f_TIME_FMT_done) { OkHttpTest.__f_TIME_FMT_done = true; OkHttpTest.__f_TIME_FMT = DateTimeFormatter.ofPattern("EEE, dd MMM yyyy HH:mm:ss z", Locale.US).withZone(ZoneId.of_("GMT")); }
    return OkHttpTest.__f_TIME_FMT;
  }
  static set TIME_FMT(v) { OkHttpTest.__f_TIME_FMT = v; OkHttpTest.__f_TIME_FMT_done = true; }
  static __f_BODY_404_done = false;
  static get BODY_404() {
    if (!OkHttpTest.__f_BODY_404_done) { OkHttpTest.__f_BODY_404_done = true; OkHttpTest.__f_BODY_404 = "<html>404 not found"; }
    return OkHttpTest.__f_BODY_404;
  }
  static set BODY_404(v) { OkHttpTest.__f_BODY_404 = v; OkHttpTest.__f_BODY_404_done = true; }
  static __f_BODY_200_done = false;
  static get BODY_200() {
    if (!OkHttpTest.__f_BODY_200_done) { OkHttpTest.__f_BODY_200_done = true; OkHttpTest.__f_BODY_200 = "{success:true}"; }
    return OkHttpTest.__f_BODY_200;
  }
  static set BODY_200(v) { OkHttpTest.__f_BODY_200 = v; OkHttpTest.__f_BODY_200_done = true; }

  static __fieldAnns = {
    cacheFolder: { type: "TemporaryFolder", anns: ["Rule"], ctor: () => TemporaryFolder },
    server: { type: "MockWebServer", anns: ["Rule"], ctor: () => MockWebServer },
  };

  static __clinitDone = false;
  static __clinit() {
    if (OkHttpTest.__clinitDone) return;
    OkHttpTest.__clinitDone = true;
  }

  testCacheSanity() {
    let client = RuneLite.buildHttpClient(false);
    let lastModified = Instant.now().minusSeconds(20);
    this.server.enqueue(new MockResponse().setResponseCode(404).setHeader("Content-Type", "text/html").setHeader("Date", OkHttpTest.TIME_FMT.format(Instant.now().minusSeconds(10))).setBody(OkHttpTest.BODY_404));
    {
      const res = client.newCall(new Request.Builder().url(this.server.url("/manifest")).build()).execute();
      try {
        Assert.assertEquals(404, res.code());
      }
      finally
      {
        res.close();
      }
    }
    let req = this.server.takeRequest(1, TimeUnit.SECONDS);
    Assert.assertNotNull("cache did not make a initial request", req);
    this.server.enqueue(new MockResponse().setResponseCode(200).setHeader("Content-Type", "text/html").setHeader("Date", OkHttpTest.TIME_FMT.format(Instant.now().minusSeconds(5))).setHeader("Last-Modified", OkHttpTest.TIME_FMT.format(lastModified)).setBody(OkHttpTest.BODY_200));
    {
      const res = client.newCall(new Request.Builder().url(this.server.url("/manifest")).build()).execute();
      try {
        Assert.assertEquals(200, res.code());
      }
      finally
      {
        res.close();
      }
    }
    (req = this.server.takeRequest(1, TimeUnit.SECONDS));
    Assert.assertNotNull("cache did not make a request", req);
    Assert.assertNull(req.getHeader("If-Modified-Since"));
    this.server.enqueue(new MockResponse().setResponseCode(304).setHeader("Content-Type", "text/html").setHeader("Date", OkHttpTest.TIME_FMT.format(Instant.now())).setHeader("Last-Modified", OkHttpTest.TIME_FMT.format(lastModified)));
    {
      const res = client.newCall(new Request.Builder().url(this.server.url("/manifest")).build()).execute();
      try {
        Assert.assertEquals(200, res.code());
      }
      finally
      {
        res.close();
      }
    }
    (req = this.server.takeRequest(1, TimeUnit.SECONDS));
    Assert.assertNotNull("cache did not make a conditional request", req);
    Assert.assertNotNull(req.getHeader("If-Modified-Since"));
  }

  testUserAgent() {
    this.server.enqueue(new MockResponse().setBody("OK"));
    let request = new Request.Builder().url(this.server.url("/")).build();
    RuneLite.buildHttpClient(false).newCall(request).execute().close();
    assertTrue(this.server.takeRequest().getHeader("User-Agent").startsWith(("RuneLite/" + RuneLiteProperties.getVersion())));
  }

}

