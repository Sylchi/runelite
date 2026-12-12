import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Message } from './Message.js';
import { BufferedReader } from '../../../../../../../tools/runtime/java/io/BufferedReader.js';
import { IOException } from '../../../../../../../tools/runtime/java/io/IOException.js';
import { InputStreamReader } from '../../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { OutputStreamWriter } from '../../../../../../../tools/runtime/java/io/OutputStreamWriter.js';
import { Writer } from '../../../../../../../tools/runtime/java/io/Writer.js';
import { StandardCharsets } from '../../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { AutoCloseable } from '../../../../../../../tools/runtime/java/lang/AutoCloseable.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';
import { Thread } from '../../../../../../../tools/runtime/java/lang/Thread.js';
import { TwitchListener } from './TwitchListener.js';

export class TwitchIRCClient extends Thread {
  static __f_HOST_done = false;
  static get HOST() {
    if (!TwitchIRCClient.__f_HOST_done) { TwitchIRCClient.__f_HOST_done = true; TwitchIRCClient.__f_HOST = "irc.chat.twitch.tv"; }
    return TwitchIRCClient.__f_HOST;
  }
  static set HOST(v) { TwitchIRCClient.__f_HOST = v; TwitchIRCClient.__f_HOST_done = true; }
  static __f_PORT_done = false;
  static get PORT() {
    if (!TwitchIRCClient.__f_PORT_done) { TwitchIRCClient.__f_PORT_done = true; TwitchIRCClient.__f_PORT = 6697; }
    return TwitchIRCClient.__f_PORT;
  }
  static set PORT(v) { TwitchIRCClient.__f_PORT = v; TwitchIRCClient.__f_PORT_done = true; }
  static __f_READ_TIMEOUT_done = false;
  static get READ_TIMEOUT() {
    if (!TwitchIRCClient.__f_READ_TIMEOUT_done) { TwitchIRCClient.__f_READ_TIMEOUT_done = true; TwitchIRCClient.__f_READ_TIMEOUT = 60000; }
    return TwitchIRCClient.__f_READ_TIMEOUT;
  }
  static set READ_TIMEOUT(v) { TwitchIRCClient.__f_READ_TIMEOUT = v; TwitchIRCClient.__f_READ_TIMEOUT_done = true; }
  static __f_PING_TIMEOUT_done = false;
  static get PING_TIMEOUT() {
    if (!TwitchIRCClient.__f_PING_TIMEOUT_done) { TwitchIRCClient.__f_PING_TIMEOUT_done = true; TwitchIRCClient.__f_PING_TIMEOUT = 20000; }
    return TwitchIRCClient.__f_PING_TIMEOUT;
  }
  static set PING_TIMEOUT(v) { TwitchIRCClient.__f_PING_TIMEOUT = v; TwitchIRCClient.__f_PING_TIMEOUT_done = true; }
  twitchListener;
  username;
  username;
  channel;
  socket;
  in_;
  out;
  last;
  pingSent;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    4: [{ type: "TwitchListener", ctor: () => TwitchListener }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(twitchListener, username, password, channel) {
    super(...arguments);
    setName("Twitch");
    (this.twitchListener = twitchListener);
    (this.username = username);
    (this.password = password);
    (this.channel = channel);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TwitchIRCClient.__clinitDone) return;
    TwitchIRCClient.__clinitDone = true;
  }

  close() {
    try {
      if ((this.socket != null))
      {
        this.socket.close();
      }
    }
    catch (ex)
    {
      TwitchIRCClient.log.warn("error closing socket", ex);
    }
    (this.in_ = null);
    (this.out = null);
  }

  run() {
    try {
      let socketFactory = SSLSocketFactory.getDefault();
      (this.socket = socketFactory.createSocket(TwitchIRCClient.HOST, TwitchIRCClient.PORT));
      this.socket.setSoTimeout(TwitchIRCClient.READ_TIMEOUT);
      (this.in_ = new BufferedReader(new InputStreamReader(this.socket.getInputStream(), StandardCharsets.UTF_8)));
      (this.out = new OutputStreamWriter(this.socket.getOutputStream(), StandardCharsets.UTF_8));
    }
    catch (ex)
    {
      TwitchIRCClient.log.warn("unable to setup irc client", ex);
      return;
    }
    try {
      this.register(this.username, password);
      this.join(this.channel);
      let line;
      while (((line = this.read()) != null))
      {
        TwitchIRCClient.log.debug("<- {}", line);
        (this.last = System.currentTimeMillis());
        (this.pingSent = false);
        let message = Message.parse(line);
        switch (message.getCommand()) {
          case "PING":
          case "PRIVMSG":
          case "ROOMSTATE":
          case "USERNOTICE":
        }
      }
    }
    catch (ex)
    {
      TwitchIRCClient.log.debug("error in twitch irc client", ex);
    }
    finally
    {
      try {
        this.socket.close();
      }
      catch (e)
      {
        TwitchIRCClient.log.warn(null, e);
      }
    }
  }

  isConnected() {
    return (((this.socket != null) && this.socket.isConnected()) && (!this.socket.isClosed()));
  }

  pingCheck() {
    if ((this.out == null))
    {
      return;
    }
    if (((!this.pingSent) && ((System.currentTimeMillis() - this.last) >= TwitchIRCClient.PING_TIMEOUT)))
    {
      try {
        this.ping("twitch");
        (this.pingSent = true);
      }
      catch (e)
      {
        TwitchIRCClient.log.debug("Ping failure, disconnecting.", e);
        this.close();
      }
    }
    else
    if (this.pingSent)
    {
      TwitchIRCClient.log.debug("Ping timeout, disconnecting.");
      this.close();
    }
  }

  register(username, oauth) {
    this.send("CAP", "REQ", "twitch.tv/commands twitch.tv/tags");
    this.send("PASS", oauth);
    this.send("USER", "runelite", ".", TwitchIRCClient.HOST, "runelite");
    this.send("NICK", username);
  }

  join(channel) {
    this.send("JOIN", channel);
  }

  ping(destination) {
    this.send("PING", destination);
  }

  privmsg(message) {
    this.send("PRIVMSG", this.channel, message);
  }

  send(command, args) {
    let stringBuilder = new StringBuilder();
    stringBuilder.append(command);
    for (let i = 0; (i < args.length); (i++))
    {
      stringBuilder.append(32);
      if (((i + 1) == args.length))
      {
        stringBuilder.append(58);
      }
      stringBuilder.append(args[i]);
    }
    TwitchIRCClient.log.debug("-> {}", stringBuilder.toString());
    stringBuilder.append("\r\n");
    this.out.write(stringBuilder.toString());
    this.out.flush();
  }

  read() {
    let line = this.in_.readLine();
    if ((line == null))
    {
      return null;
    }
    let len = line.length;
    while (((len > 0) && ((line.charCodeAt((len - 1)) == 13) || (line.charCodeAt((len - 1)) == 10))))
    {
      (len--);
    }
    return line.substring(0, len);
  }

}

