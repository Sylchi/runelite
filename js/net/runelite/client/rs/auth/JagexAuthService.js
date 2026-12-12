import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JagexAuthJwt } from './JagexAuthJwt.js';
import { Session } from './Session.js';
import { BufferedReader } from '../../../../../../tools/runtime/java/io/BufferedReader.js';
import { IOException } from '../../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { Files } from '../../../../../../tools/runtime/java/nio/file/Files.js';
import { Path } from '../../../../../../tools/runtime/java/nio/file/Path.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { OSType } from '../../util/OSType.js';
import { Exception } from '../../../../../../tools/runtime/java/lang/Exception.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { Account } from './Account.js';
import { JagexAuthClient } from './JagexAuthClient.js';
import { SessionStore } from './SessionStore.js';

export class JagexAuthService {
  client;
  clientThread;
  authClient;
  sessionStore;
  gson;
  executor;
  sessions = new ArrayList();
  accounts = new HashMap();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (JagexAuthService.__clinitDone) return;
    JagexAuthService.__clinitDone = true;
  }

  loadFromStore() {
    return CompletableFuture.runAsync(() => {
      try {
        let sessions = this.sessionStore.load();
        {
          this.sessions.clear();
          this.accounts.clear();
          for (const session of sessions)
          {
            this.loadSession(session);
          }
        }
      }
      catch (e)
      {
        JagexAuthService.log.error("Unable to load saved Jagex accounts", e);
      }
}, this.executor);
  }

  getSessions() {
    return new ArrayList(this.sessions);
  }

  getAccounts(sessionId) {
    return this.accounts.get_(sessionId);
  }

  removeSession(session) {
    let updatedAccounts = new ArrayList(this.sessions);
    if ((!updatedAccounts.remove(session)))
    {
      return;
    }
    try {
      this.sessionStore.save(updatedAccounts);
    }
    catch (e)
    {
      JagexAuthService.log.error("Unable to remove Jagex account session for {}", session.getNickname(), e);
      return;
    }
    this.sessions.clear();
    this.sessions.addAll(updatedAccounts);
    this.accounts.remove(session.getSessionId());
  }

  performJagexAuthFlow() {
    let idToken = this.launchJagexAuth();
    this.handleJagexAuthCompletion(idToken);
  }

  launchJagexAuth() {
    let url = JagexAuthService.getJagexAuthURL();
    if ((url == null))
    {
      throw new RuntimeException("jagexauth not found");
    }
    let temp;
    {
      const in_ = url.openStream();
      try {
        (temp = Files.createTempFile("runelite_jagexauth", ""));
        Files.copy(in_, temp, StandardCopyOption.REPLACE_EXISTING);
      }
      finally
      {
        in_.close();
      }
    }
    temp.toFile().setExecutable(true);
    let process = new ProcessBuilder(temp.toAbsolutePath().toString(), "--prompt=login").redirectErrorStream(true).start();
    let idToken = "";
    {
      const in_ = new BufferedReader(new InputStreamReader(process.getInputStream()));
      try {
        for (let s = undefined; ((s = in_.readLine()) != null); )
        {
          (s = s.trim());
          let split = s.split(" ");
          if (((split.length > 1) && __eq(split[0], "id_token:")))
          {
            (idToken = split[1]);
          }
        }
      }
      finally
      {
        in_.close();
      }
    }
    if (idToken.isBlank())
    {
      throw new RuntimeException("Login did not return an id token");
    }
    process.waitFor();
    Files.delete_(temp);
    return idToken;
  }

  handleJagexAuthCompletion(idToken) {
    let jwt = JagexAuthJwt.decode(idToken, this.gson);
    let subject = jwt.getSub();
    let nickname = jwt.getNickname();
    let sessionId = this.authClient.getSessionId(idToken);
    let session = new Session(sessionId, subject, nickname);
    {
      if (this.sessions.stream().anyMatch((a) => __eq(subject, a.getSub())))
      {
        JagexAuthService.log.info("Jagex account {} ({}) already exists", subject, nickname);
        return;
      }
      this.loadSession(session);
      this.sessionStore.save(this.sessions);
    }
  }

  loadSession(session) {
    try {
      let characters = this.authClient.getAccounts(session.getSessionId());
      this.sessions.add(session);
      this.accounts.put(session.getSessionId(), characters);
    }
    catch (e)
    {
      JagexAuthService.log.error("Unable to load characters for Jagex account {}", session.getNickname(), e);
    }
  }

  switchJagexAccount(sessionId, sub, displayName) {
    this.clientThread.invoke(() => this.client.switchJagexAccount(sessionId, sub, displayName));
  }

  static getJagexAuthURL() {
    JagexAuthService.__clinit();
    let propOverride = System.getProperty("runelite.jagexauth");
    if ((propOverride != null))
    {
      let path = Path.of_(propOverride);
      try {
        return path.toUri().toURL();
      }
      catch (e)
      {
        throw new RuntimeException(e);
      }
    }
    let os;
    let ext = "";
    switch (OSType.getOSType()) {
      case (typeof Windows === 'undefined' ? null : Windows):
      case (typeof MacOS === 'undefined' ? null : MacOS):
      case (typeof Linux === 'undefined' ? null : Linux):
      default:
    }
    let arch = System.getProperty("os.arch");
    return (JagexAuthService).class.getResource((((("/net/runelite/jagexauth/JagexAuth-" + os) + "-") + arch) + ext));
  }

}

