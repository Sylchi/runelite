/** java.awt.TrayIcon — headless stub with the MessageType enum. */

export class MessageType {
  constructor(name) { this.name = name; }
  toString() { return this.name; }
}

MessageType.NONE = new MessageType('NONE');
MessageType.INFO = new MessageType('INFO');
MessageType.WARNING = new MessageType('WARNING');
MessageType.ERROR = new MessageType('ERROR');

export class TrayIcon {
  constructor(image = null, tooltip = '') {
    this.image = image;
    this.tooltip = tooltip;
  }

  displayMessage(title, text) { /* headless */ }
  displayBalloon(title, text) { /* headless */ }
}

TrayIcon.MessageType = MessageType;