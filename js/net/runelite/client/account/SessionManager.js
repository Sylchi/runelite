import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AccountSession } from './AccountSession.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { FileInputStream } from '../../../../../tools/runtime/java/io/FileInputStream.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OutputStreamWriter } from '../../../../../tools/runtime/java/io/OutputStreamWriter.js';
import { Writer } from '../../../../../tools/runtime/java/io/Writer.js';
import { StandardCharsets } from '../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Files } from '../../../../../tools/runtime/java/nio/file/Files.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { EventBus } from '../eventbus/EventBus.js';
import { SessionClose } from '../events/SessionClose.js';
import { SessionOpen } from '../events/SessionOpen.js';
import { LinkBrowser } from '../util/LinkBrowser.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { AccountClient } from './AccountClient.js';

export class SessionManager {
  accountSession;
  eventBus;
  sessionFile;
  accountClient;
  gson;
  oauthRedirect;
  scheduledExecutorService;
  server;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    accountSession: { type: "AccountSession", anns: ["Getter"], ctor: () => AccountSession },
  };

  static __ctorParams = {
    6: [{ type: "File", ctor: () => File }, { type: "EventBus", ctor: () => EventBus }, { type: "AccountClient", ctor: () => AccountClient }, { type: "Gson" }, { type: "String", ctor: () => String }, { type: "ScheduledExecutorService" }],
  };

  constructor(sessionfile, eventBus, accountClient, gson, oauthRedirect, scheduledExecutorService) {
    (this.eventBus = eventBus);
    (this.sessionFile = sessionfile);
    (this.accountClient = accountClient);
    (this.gson = gson);
    (this.oauthRedirect = oauthRedirect);
    (this.scheduledExecutorService = scheduledExecutorService);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SessionManager.__clinitDone) return;
    SessionManager.__clinitDone = true;
  }

  loadSession() {
    if ((!this.sessionFile.exists()))
    {
      SessionManager.log.info("No session file exists");
      return;
    }
    let session;
    {
      const in_ = new FileInputStream(this.sessionFile);
      try {
        (session = this.gson.fromJson(new InputStreamReader(in_, StandardCharsets.UTF_8), (AccountSession).class));
        SessionManager.log.debug("Loaded session for {}", session.getUsername());
      }
      catch (ex)
      {
        SessionManager.log.warn("Unable to load session file", ex);
        return;
      }
      finally
      {
        in_.close();
      }
    }
    this.accountClient.setUuid(session.getUuid());
    if ((!this.accountClient.sessionCheck()))
    {
      SessionManager.log.debug("Loaded session {} is invalid", session.getUuid());
      return;
    }
    (this.accountSession = session);
  }

  saveSession() {
    if ((this.accountSession == null))
    {
      return;
    }
    {
      const fw = new OutputStreamWriter(Files.newOutputStream(this.sessionFile.toPath()), StandardCharsets.UTF_8);
      try {
        this.gson.toJson(this.accountSession, fw);
        SessionManager.log.debug("Saved session to {}", this.sessionFile);
      }
      catch (ex)
      {
        SessionManager.log.warn("Unable to save session file", ex);
      }
      finally
      {
        fw.close();
      }
    }
  }

  deleteSession() {
    this.sessionFile.delete_();
  }

  openSession(session) {
    (this.accountSession = session);
    this.eventBus.post(new SessionOpen());
  }

  closeSession() {
    if ((this.accountSession == null))
    {
      return;
    }
    SessionManager.log.debug("Logging out of account {}", this.accountSession.getUsername());
    this.accountClient.setUuid(this.accountSession.getUuid());
    try {
      this.accountClient.logout();
    }
    catch (ex)
    {
      SessionManager.log.warn("Unable to sign out of session", ex);
    }
    (this.accountSession = null);
    this.eventBus.post(new SessionClose());
  }

  login() {
    if ((this.server == null))
    {
      try {
        this.startServer();
      }
      catch (ex)
      {
        SessionManager.log.error("Unable to start http server", ex);
        return;
      }
    }
    let login;
    try {
      (login = this.accountClient.login(this.server.getAddress().getPort()));
    }
    catch (ex)
    {
      SessionManager.log.error("Unable to get oauth url", ex);
      return;
    }
    LinkBrowser.browse(login.getOauthUrl());
  }

  logout() {
    this.closeSession();
    this.deleteSession();
  }

  startServer() {
    (this.server = HttpServer.create(new InetSocketAddress("localhost", 0), 1));
    this.server.createContext("/oauth", (req) => {
      try {
        let url = HttpUrl.get_(("http://localhost" + req.getRequestURI()));
        let username = url.queryParameter("username");
        let sessionId = UUID.fromString(url.queryParameter("sessionId"));
        SessionManager.log.debug("Now signed in as {}", username);
        let session = new AccountSession(sessionId, Instant.now(), username);
        this.openSession(session);
        this.saveSession();
        let redirect = HttpUrl.get_(this.oauthRedirect).newBuilder().addQueryParameter("username", username).addQueryParameter("sessionId", sessionId.toString()).build();
        req.getResponseHeaders().set_("Location", redirect.toString());
        req.sendResponseHeaders(302, 0);
      }
      catch (e)
      {
        SessionManager.log.warn("failure serving oauth response", e);
        req.sendResponseHeaders(400, 0);
        req.getResponseBody().write(__getBytes(e.getMessage()));
      }
      finally
      {
        req.close();
        this.scheduledExecutorService.execute(__mref(this, "stopServer"));
      }
});
    SessionManager.log.debug("Starting server {}", this.server);
    this.server.start();
  }

  stopServer() {
    SessionManager.log.debug("Stopping server {}", this.server);
    this.server.stop(0);
    (this.server = null);
  }

}

